"""Check the search alone: does it return the article that answers the email?

    uv run python -m evals.run_retrieval

Uses the raw email text as the query, so the result does not depend on the agent.
"""

import sys
from concurrent.futures import ThreadPoolExecutor

from app.ai import retrieval
from evals.golden_emails_large import GOLDEN_EMAILS_LARGE


def find_rank(case: dict, hybrid: bool) -> int | None:
    """Position of the first article that answers the email, or None when it is not in the top 10."""
    entries = retrieval.search(case["email"].split(":\n", 1)[1], limit=10, hybrid=hybrid)
    found = [f"{entry['section']}/{entry['title']}" for entry in entries]
    return min((found.index(s) + 1 for s in case["sources"] if s in found), default=None)


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    retrieval.get_store()  # Create it once, before the threads start.
    cases = [case for case in GOLDEN_EMAILS_LARGE if case["sources"]]
    for name, hybrid in (("vector only", False), ("hybrid", True)):
        with ThreadPoolExecutor(max_workers=4) as pool:
            ranks = list(pool.map(lambda case: find_rank(case, hybrid), cases))
        for case, rank in zip(cases, ranks):
            if rank is None or rank > retrieval.ARTICLES_PER_SEARCH:
                print(f"  {name}: missed {case['name']} (rank {rank})")
        hits = {k: sum(rank is not None and rank <= k for rank in ranks) for k in (1, 3, 5)}
        mrr = sum(1 / rank for rank in ranks if rank) / len(ranks)
        print(f"{name}: " + ", ".join(f"hit@{k} {n}/{len(ranks)}" for k, n in hits.items())
              + f", MRR {mrr:.2f}", flush=True)


if __name__ == "__main__":
    main()
