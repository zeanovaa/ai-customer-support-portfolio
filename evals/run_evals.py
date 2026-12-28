import asyncio
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass

from pydantic_evals import Case, Dataset
from pydantic_evals.evaluators import Evaluator, EvaluatorContext

from app.ai.decide import decide
from app.ai.schemas import Decision
from evals.golden_emails import GOLDEN_EMAILS


@dataclass
class SectionMatches(Evaluator):
    def evaluate(self, ctx: EvaluatorContext) -> bool:
        return ctx.output.section == ctx.expected_output["section"]


@dataclass
class ActionMatches(Evaluator):
    def evaluate(self, ctx: EvaluatorContext) -> bool:
        return ctx.output.action == ctx.expected_output["action"]


@dataclass
class HasFacts(Evaluator):
    def evaluate(self, ctx: EvaluatorContext) -> bool:
        reply = ctx.output.reply.lower()
        return all(fact.lower() in reply for fact in ctx.expected_output["must_include"])


executor = ThreadPoolExecutor(max_workers=1)


async def run_pipeline(email: str) -> Decision:
    loop = asyncio.get_running_loop()
    return await loop.run_in_executor(executor, decide, email)


dataset = Dataset(
    name="golden-emails",
    cases=[
        Case(
            name=case["name"],
            inputs=case["email"],
            expected_output={
                "section": case["section"],
                "action": case["action"],
                "must_include": case.get("must_include", []),
            },
        )
        for case in GOLDEN_EMAILS
    ],
    evaluators=[SectionMatches(), ActionMatches(), HasFacts()],
)

if __name__ == "__main__":
    report = dataset.evaluate_sync(run_pipeline, max_concurrency=1)
    report.print(include_input=False, include_output=True, include_durations=False)
