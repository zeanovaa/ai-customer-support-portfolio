"""Run the golden emails through the pipeline and save the result.

    uv run python -m evals.run_evals --label baseline
    uv run python -m evals.run_evals --label rag-1 --emails all --mode rag

Compare runs with evals.compare. Writes evals/results/<label>.md (to read) and evals/results/<label>.json (to compare runs).
"""

import argparse
import asyncio
import json
import sys
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from datetime import datetime
from pathlib import Path
from statistics import median

from pydantic_evals import Case, Dataset
from pydantic_evals.evaluators import EvaluationReason, Evaluator, EvaluatorContext
from pydantic_evals.reporting import EvaluationReport

from app.ai.decide import decide
from app.ai.schemas import Decision
from app.config import settings
from evals.golden_emails import GOLDEN_EMAILS
from evals.golden_emails_large import GOLDEN_EMAILS_LARGE

RESULTS = Path(__file__).parent / "results"


def normalize(text: str) -> str:
    """Make typographic variants equal, so 3–7 matches 3-7 and 11’ matches 11'."""
    for old, new in {"’": "'", "′": "'", "″": '"', "–": "-", "‑": "-", "\u00a0": " "}.items():
        text = text.replace(old, new)
    return text.lower()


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
    def evaluate(self, ctx: EvaluatorContext) -> EvaluationReason | dict:
        facts = ctx.expected_output["must_include"]
        if not facts:
            return {}  # Nothing to check, so do not count it as a pass.
        reply = normalize(ctx.output.reply)
        missing = []
        for fact in facts:
            options = [fact] if isinstance(fact, str) else fact
            if not any(normalize(option) in reply for option in options):
                missing.append(" / ".join(options))
        return EvaluationReason(not missing, f"Missing: {', '.join(missing)}" if missing else None)


@dataclass
class FoundSource(Evaluator):
    """The agent read at least one of the articles that hold the answer."""

    def evaluate(self, ctx: EvaluatorContext) -> bool | dict:
        expected, read = ctx.expected_output["sources"], ctx.output.sources
        if not expected or read is None:
            return {}
        return any(source in read for source in expected)


# One worker thread, because run_sync binds the model client to a single event loop.
executor = ThreadPoolExecutor(max_workers=1)


async def run_pipeline(email: str) -> Decision:
    loop = asyncio.get_running_loop()
    return await loop.run_in_executor(executor, decide, email)


def build_dataset(cases: list[dict]) -> Dataset:
    return Dataset(
        name="golden-emails",
        cases=[
            Case(
                name=case["name"],
                inputs=case["email"],
                expected_output={
                    "section": case["section"],
                    "action": case["action"],
                    "must_include": case.get("must_include", []),
                    "sources": case.get("sources", []),
                },
            )
            for case in cases
        ],
        evaluators=[SectionMatches(), ActionMatches(), HasFacts(), FoundSource()],
    )


def summarize(report: EvaluationReport, label: str) -> dict:
    checks: dict[str, list[bool]] = defaultdict(list)
    for case in report.cases:
        for name, result in case.assertions.items():
            checks[name].append(result.value)
    durations = [case.task_duration for case in report.cases]
    tokens = [case.output.agent_tokens for case in report.cases if case.output.agent_tokens]
    return {
        "label": label,
        "retrieval_mode": settings.retrieval_mode,
        "created_at": datetime.now().astimezone().isoformat(timespec="seconds"),
        "classifier_model": settings.classifier_model,
        "agent_model": settings.agent_model,
        "cases": len(report.cases) + len(report.failures),
        "crashed": len(report.failures),
        "cases_fully_passed": sum(
            all(result.value for result in case.assertions.values()) for case in report.cases
        ),
        "checks": {
            name: {"passed": sum(values), "total": len(values)} for name, values in checks.items()
        },
        "median_seconds": round(median(durations), 1) if durations else None,
        "median_agent_tokens": round(median(tokens)) if tokens else None,
        "results": [
            {
                "name": case.name,
                "email": case.inputs,
                "expected": case.expected_output,
                "output": case.output.model_dump(),
                "checks": {name: result.value for name, result in case.assertions.items()},
                "notes": [r.reason for r in case.assertions.values() if r.reason],
                "seconds": round(case.task_duration, 1),
            }
            for case in report.cases
        ],
        "crashes": [{"name": f.name, "error": f.error_message} for f in report.failures],
    }


def to_markdown(summary: dict) -> str:
    lines = [
        f"# Eval: {summary['label']}",
        "",
        f"- Run: {summary['created_at']}",
        f"- Retrieval: {summary['retrieval_mode']}",
        f"- Models: {summary['classifier_model']} (classifier), {summary['agent_model']} (agent)",
        f"- Cases fully passed: {summary['cases_fully_passed']} of {summary['cases']}",
        f"- Crashed: {summary['crashed']}",
        f"- Median time per email: {summary['median_seconds']} s",
        f"- Median agent tokens per email: {summary['median_agent_tokens']}",
        "",
        "| Check | Passed |",
        "| --- | --- |",
        *(f"| {name} | {c['passed']} / {c['total']} |" for name, c in summary["checks"].items()),
        "",
        "| Case | Section | Action | Checks |",
        "| --- | --- | --- | --- |",
    ]
    for result in summary["results"]:
        failed = [name for name, passed in result["checks"].items() if not passed]
        status = "✗ " + ", ".join(failed) if failed else "✓"
        output = result["output"]
        lines.append(f"| {result['name']} | {output['section']} | {output['action']} | {status} |")
    lines += [f"| {crash['name']} | | | crashed |" for crash in summary["crashes"]]
    lines += ["", "## Replies", ""]
    for result in summary["results"]:
        output = result["output"]
        reply = "\n".join(f"> {line}".rstrip() for line in output["reply"].splitlines())
        lines += [f"### {result['name']}", "", reply, "", f"Reason: {output['reason']}", ""]
        lines += [f"Check: {note}\n" for note in result["notes"]]
    lines += [f"### {c['name']} (crashed)\n\n{c['error']}\n" for c in summary["crashes"]]
    return "\n".join(lines).rstrip() + "\n"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--label", default="latest", help="Name of the files in evals/results")
    parser.add_argument("--emails", choices=["small", "all"], default="small")
    parser.add_argument("--mode", choices=["sections", "rag"], default=settings.retrieval_mode)
    args = parser.parse_args()
    label = args.label
    settings.retrieval_mode = args.mode
    cases = GOLDEN_EMAILS + (GOLDEN_EMAILS_LARGE if args.emails == "all" else [])

    # Windows redirects output in a legacy encoding, which breaks the check marks.
    sys.stdout.reconfigure(encoding="utf-8")

    report = build_dataset(cases).evaluate_sync(run_pipeline, max_concurrency=1)
    summary = summarize(report, label)
    RESULTS.mkdir(exist_ok=True)
    data = json.dumps(summary, indent=2, ensure_ascii=False)
    (RESULTS / f"{label}.json").write_text(data, encoding="utf-8")
    (RESULTS / f"{label}.md").write_text(to_markdown(summary), encoding="utf-8")

    print(f"{summary['cases_fully_passed']} of {summary['cases']} cases fully passed, "
          f"{summary['crashed']} crashed")
    for name, check in summary["checks"].items():
        print(f"  {name}: {check['passed']}/{check['total']}")
    print(f"Saved evals/results/{label}.md and {label}.json")


if __name__ == "__main__":
    main()
