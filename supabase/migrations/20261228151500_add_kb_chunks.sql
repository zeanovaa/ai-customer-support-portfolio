create extension if not exists vector with schema extensions;

-- Search index for knowledge_base. app/ai/retrieval.py fills it.
-- 1024 is the embedding size of baai/bge-m3. Another model needs another size and a new index.
create table kb_chunks (
  langchain_id uuid primary key,
  entry_id bigint not null references knowledge_base (id) on delete cascade,
  section text not null,
  title text not null,
  content text not null,
  content_tsv tsvector,
  embedding extensions.vector(1024) not null
);

create index kb_chunks_entry_id_idx on kb_chunks (entry_id);
create index kb_chunks_content_tsv_idx on kb_chunks using gin (content_tsv);
-- No vector index: with a few hundred chunks an exact scan is fast and finds every match.

alter table kb_chunks enable row level security;
