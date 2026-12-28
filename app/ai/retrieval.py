"""Vector search over the knowledge base, with LangChain and pgvector.

Every article is split into chunks, and each chunk gets an embedding in the kb_chunks table.
A search finds the best chunks by meaning and by keyword, then returns the full articles.
"""

import logging
import re
from functools import lru_cache
from uuid import NAMESPACE_URL, uuid5

from langchain_core.documents import Document
from langchain_openai import OpenAIEmbeddings
from langchain_postgres import PGEngine, PGVectorStore
from langchain_postgres.v2.hybrid_search_config import HybridSearchConfig
from langchain_text_splitters import RecursiveCharacterTextSplitter
from sqlalchemy import make_url
from sqlalchemy.exc import DBAPIError

from app import db
from app.config import settings

logger = logging.getLogger(__name__)

# The agent always gets these in full, so they are not part of the search.
CORE_SECTIONS = ("brand-and-tone", "escalation-rules")

ARTICLES_PER_SEARCH = 5
CANDIDATES = 10

# Meaning leads, keywords break ties. With equal weights the search got worse, because a model
# code such as HP-S5 appears in many articles. Checked with evals.run_retrieval.
KEYWORD_WEIGHT = 0.2
RANK_OFFSET = 5

# Model codes and part numbers, such as HP-S5, ZN-L1, PB-FIN, or HP-S3-04.
CODE = re.compile(r"\b[A-Z]{2}-[A-Z0-9]+(?:-\d+)?\b")

splitter = RecursiveCharacterTextSplitter(chunk_size=900, chunk_overlap=100)


@lru_cache
def get_store() -> PGVectorStore:
    embeddings = OpenAIEmbeddings(
        model=settings.embedding_model,
        base_url="https://openrouter.ai/api/v1",
        api_key=settings.openrouter_api_key,
        check_embedding_ctx_length=False,  # Send text. OpenRouter does not accept token ids.
    )
    # asyncpg, because async psycopg does not run on the default event loop of Windows.
    url = make_url(settings.database_url).set(drivername="postgresql+asyncpg")
    return PGVectorStore.create_sync(
        engine=PGEngine.from_connection_string(
            url, pool_size=2, max_overflow=1, pool_recycle=240, isolation_level="AUTOCOMMIT"
        ),
        embedding_service=embeddings,
        table_name="kb_chunks",
        metadata_columns=["entry_id", "section", "title"],
        hybrid_search_config=HybridSearchConfig(tsv_column="content_tsv"),
    )


def index_entries(entries: list[dict]) -> int:
    """Replace the chunks of these knowledge base entries. Returns the number of chunks."""
    documents = []
    for entry in entries:
        if entry["section"] in CORE_SECTIONS:
            continue
        for number, text in enumerate(splitter.split_text(entry["content"])):
            documents.append(
                Document(
                    id=str(uuid5(NAMESPACE_URL, f"kb/{entry['id']}/{number}")),
                    # The title carries the product and the topic, so every chunk starts with it.
                    page_content=f"{entry['section']}: {entry['title']}\n{text}",
                    metadata={
                        "entry_id": entry["id"],
                        "section": entry["section"],
                        "title": entry["title"],
                    },
                )
            )
    if documents:
        # Overwrites chunks with the same id. Embeds first, so a failure leaves the old index.
        get_store().add_documents(documents)
    db.delete_other_chunks([entry["id"] for entry in entries], [doc.id for doc in documents])
    return len(documents)


def fuse(by_meaning: list, by_keyword: list, fetch_top_k: int, **_: object) -> list[dict]:
    """Merge two ranked lists with weighted reciprocal rank fusion."""
    merged: dict[str, dict] = {}
    for rows, weight in ((by_meaning, 1.0), (by_keyword, KEYWORD_WEIGHT)):
        for rank, row in enumerate(rows):
            item = merged.setdefault(str(row["langchain_id"]), {**row, "distance": 0.0})
            item["distance"] += weight / (RANK_OFFSET + rank)
    return sorted(merged.values(), key=lambda item: item["distance"], reverse=True)[:fetch_top_k]


def search_chunks(query: str, hybrid: bool = True) -> list[Document]:
    # A new config for every search: PGVectorStore keeps the first keyword query in a shared one.
    config = None
    if hybrid:
        config = HybridSearchConfig(
            tsv_column="content_tsv",
            fts_query=" ".join(CODE.findall(query)) or query,
            fusion_function=fuse,
            primary_top_k=2 * CANDIDATES,
            secondary_top_k=CANDIDATES,
        )
    store = get_store()
    embedding = store.embeddings.embed_query(query)
    for attempt in (1, 2):
        try:
            return store.similarity_search_by_vector(
                embedding, k=CANDIDATES, hybrid_search_config=config
            )
        except DBAPIError as error:
            # The pooler sometimes drops an idle connection. A second try opens a new one.
            if attempt == 2 or not error.connection_invalidated:
                raise
            logger.warning("Database connection lost during a search, trying again")


def search(query: str, limit: int = ARTICLES_PER_SEARCH, hybrid: bool = True) -> list[dict]:
    """Return the full knowledge base entries that fit the query best."""
    entry_ids = [chunk.metadata["entry_id"] for chunk in search_chunks(query, hybrid)]
    return db.get_entries(list(dict.fromkeys(entry_ids))[:limit])
