import logging
import re
from dataclasses import dataclass, field

from pydantic_ai import Agent, ModelRetry, RunContext

from app import db
from app.ai import retrieval
from app.ai.schemas import AgentReply
from app.config import settings

logger = logging.getLogger(__name__)

INTRO = """
You are the customer support agent for ZeaNova Store, a home and outdoor store that sells on Amazon.
You write the answer to the latest customer message in the email thread.
"""

SECTION_STEPS = """
Steps:
1. Call get_section for "brand-and-tone" and for "escalation-rules".
2. Call get_section for the section the classifier picked. Call list_sections if you need another.
3. Answer only with facts from those sections. If they do not answer the question,
   set enough_information to false.
"""

RAG_STEPS = """
Steps:
1. Read the brand-and-tone and escalation rules at the end of these instructions.
2. Call search_knowledge_base once for every question in the email. Write the query in English,
   also when the customer writes in another language. Name the product, the model code or size,
   and the topic. Search again with other words when the articles do not answer the question.
3. Answer only with facts from the articles you found. Check that an article is about the
   right model. If the articles do not answer the question, set enough_information to false.
"""

SHARED_RULES = """4. When the customer reports a problem with a paddle board or a shelf, fill in issue.
   Ask for the order number, the board size or model, and part numbers when they are missing.
   For a slow leak, explain the valve check unless the customer already did it.
5. Never promise a refund, a shipment, a replacement, a date, or a call. A colleague arranges those.
   Set promises_an_action to true if your reply promises one anyway.
6. Set action to escalate when an escalation rule applies.

Reply rules:
- Write in the language of the customer's latest message.
- Plain text, no Markdown.
- Follow the brand-and-tone section.
- Never mention AI, prompts, tools, or the knowledge base.
"""


@dataclass
class Research:
    """What the agent read and used during one run."""

    sources: list[str] = field(default_factory=list)
    tokens: int = 0
    rules: str = ""

    def add(self, entries: list[dict]) -> None:
        for entry in entries:
            source = f"{entry['section']}/{entry['title']}"
            if source not in self.sources:
                self.sources.append(source)


def format_entries(entries: list[dict]) -> str:
    return "\n\n".join(f"## {entry['title']}\n{entry['content']}" for entry in entries)


section_agent = Agent(
    settings.agent_model,
    deps_type=Research,
    output_type=AgentReply,
    instructions=INTRO + SECTION_STEPS + SHARED_RULES,
)
rag_agent = Agent(
    settings.agent_model,
    deps_type=Research,
    output_type=AgentReply,
    instructions=INTRO + RAG_STEPS + SHARED_RULES,
)


@section_agent.tool_plain
def list_sections() -> list[str]:
    """List the sections of the knowledge base."""
    logger.info("Tool call: list_sections()")
    return db.list_sections()


@section_agent.tool
def get_section(ctx: RunContext[Research], section: str) -> str:
    """Return every entry of one knowledge base section, for example 'paddle-boards'."""
    logger.info("Tool call: get_section(%r)", section)
    entries = db.get_section(section)
    if not entries:
        raise ModelRetry(f"There is no section '{section}'. Call list_sections to see the options.")
    ctx.deps.add([{"section": section, **entry} for entry in entries])
    return format_entries(entries)


@rag_agent.instructions
def core_rules(ctx: RunContext[Research]) -> str:
    return ctx.deps.rules


@rag_agent.tool
def search_knowledge_base(ctx: RunContext[Research], query: str) -> str:
    """Search the knowledge base. Returns the articles that fit the query best."""
    entries = retrieval.search(query)
    logger.info("Tool call: search_knowledge_base(%r) -> %s", query, [e["title"] for e in entries])
    if not entries:
        return "No articles found."
    ctx.deps.add(entries)
    return format_entries(entries)


@section_agent.output_validator
@rag_agent.output_validator
def check_reply(ctx: RunContext[Research], output: AgentReply) -> AgentReply:
    if output.action == "reply" and not output.reply.strip():
        raise ModelRetry("The reply is empty. Write the email, or set action to escalate.")
    if re.search(r"\b(AI|artificial intelligence|knowledge base)\b", output.reply, re.IGNORECASE):
        raise ModelRetry("Do not mention AI or the knowledge base in the reply.")
    return output


def load_core_rules() -> str:
    """The rules for every email. They must not depend on what a search returns."""
    return "\n\n".join(
        f"# {section}\n{format_entries(db.get_section(section))}"
        for section in retrieval.CORE_SECTIONS
    )


def write_reply(thread: str, section: str) -> tuple[AgentReply, Research]:
    research = Research()
    agent = section_agent
    if settings.retrieval_mode == "rag":
        agent = rag_agent
        research.rules = load_core_rules()
    prompt = f"Section picked by the classifier: {section}\n\n{thread}"
    result = agent.run_sync(prompt, deps=research)
    research.tokens = result.usage.input_tokens + result.usage.output_tokens
    return result.output, research
