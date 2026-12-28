"""Compare groups of eval runs, for example three runs without and three with RAG.

    uv run python -m evals.compare sections rag

Reads evals/results/<group>-*.json and writes evals/results/comparison.md.
"""

import json
import sys
from collections import defaultdict
from pathlib import Path
from statistics import mean

RESULTS = Path(__file__).parent / "results"


def load(group: str) -> list[dict]:
    paths = sorted(RESULTS.glob(f"{group}-*.json"))
    if not paths:
        raise SystemExit(f"No results found for {group}")
    return [json.loads(path.read_text(encoding="utf-8")) for path in paths]


def summary_rows(runs: list[dict]) -> dict[str, str]:
    rows = {"Runs": str(len(runs)), "Emails per run": str(runs[0]["cases"])}
    passed = [100 * run["cases_fully_passed"] / run["cases"] for run in runs]
    rows["Fully passed"] = f"{mean(passed):.1f}% ({min(passed):.1f} to {max(passed):.1f})"
    for check in ("SectionMatches", "ActionMatches", "HasFacts", "FoundSource"):
        done = [run["checks"][check] for run in runs if check in run["checks"]]
        total = sum(c["total"] for c in done)
        rows[check] = f"{100 * sum(c['passed'] for c in done) / total:.1f}%" if total else "-"
    rows["Crashed"] = str(sum(run["crashed"] for run in runs))
    rows["Median agent tokens"] = f"{mean(run['median_agent_tokens'] for run in runs):,.0f}"
    rows["Median seconds"] = f"{mean(run['median_seconds'] for run in runs):.1f}"
    return rows


def failures(runs: list[dict]) -> dict[str, list[str]]:
    failed = defaultdict(list)
    for run in runs:
        for result in run["results"]:
            checks = [name for name, passed in result["checks"].items() if not passed]
            if checks:
                failed[result["name"]].append(", ".join(checks))
        for crash in run["crashes"]:
            failed[crash["name"]].append("crashed")
    return failed


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    groups = {name: load(name) for name in sys.argv[1:]}
    rows = {name: summary_rows(runs) for name, runs in groups.items()}
    lines = ["# Comparison", "", f"| | {' | '.join(groups)} |", f"| --- |{' --- |' * len(groups)}"]
    for key in next(iter(rows.values())):
        lines.append(f"| {key} | {' | '.join(rows[name][key] for name in groups)} |")
    failed = {name: failures(runs) for name, runs in groups.items()}
    lines += ["", "Failed runs per email:", "", f"| Email | {' | '.join(groups)} |",
              f"| --- |{' --- |' * len(groups)}"]
    for case in sorted(set().union(*failed.values())):
        cells = []
        for name, runs in groups.items():
            reasons = failed[name].get(case, [])
            cells.append(f"{len(reasons)}/{len(runs)} {'; '.join(sorted(set(reasons)))}".strip())
        lines.append(f"| {case} | {' | '.join(cells)} |")
    text = "\n".join(lines) + "\n"
    (RESULTS / "comparison.md").write_text(text, encoding="utf-8")
    print(text)


if __name__ == "__main__":
    main()
