"""Build the data that visitors of the public dashboard see.

The customers and emails are the invented ones from evals/golden_emails*.py, with the
answers the AI gave in a stored eval run. Only answers that passed every check are used.

Run: uv run python -m scripts.build_demo_data
"""

import json
import random
import re
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RUN = ROOT / "evals" / "results" / "rag-1.json"
OUTPUT = ROOT / "app" / "data" / "demo.json"
DAYS = 30


def read_knowledge_base() -> list[dict]:
    entries = []
    now = datetime.now(timezone.utc).isoformat()
    for path in sorted((ROOT / "knowledge_base").glob("*.md")):
        for block in path.read_text(encoding="utf-8").split("\n## ")[1:]:
            title, _, content = block.partition("\n")
            entries.append({
                "id": len(entries) + 1,
                "section": path.stem,
                "title": title.strip(),
                "content": content.strip(),
                "updated_at": now,
            })
    return entries


def read_messages(email: str) -> tuple[str, str, list[dict]]:
    """Split a test email into its subject, the customer's address, and the messages."""
    subject, _, thread = email.partition("\n\n")
    parts = re.split(r"(?:^|\n\n)(Customer|ZeaNova Support) \((.*?)\):\n", thread)[1:]
    messages = [
        {
            "direction": "in" if role == "Customer" else "out",
            "from_address": re.sub(r".*<(.*)>", r"\1", sender),
            "body": body.strip(),
        }
        for role, sender, body in zip(parts[::3], parts[1::3], parts[2::3], strict=True)
    ]
    address = next(m["from_address"] for m in messages if m["direction"] == "in")
    if not address.endswith("@example.com"):
        raise ValueError(f"Not an invented address: {address}")
    return subject.removeprefix("Subject: "), address, messages


def main() -> None:
    pick = random.Random(7)
    results = [
        result
        for result in json.loads(RUN.read_text(encoding="utf-8"))["results"]
        if all(result["checks"].values())
    ]
    pick.shuffle(results)
    times = sorted(
        ((pick.randrange(DAYS), pick.randrange(24 * 60)) for _ in results),
        key=lambda time: (-time[0], time[1]),
    )

    tickets = []
    for number, (result, (days_ago, minute)) in enumerate(zip(results, times), start=1):
        output = result["output"]
        subject, address, messages = read_messages(result["email"])
        messages.append({
            "direction": "out",
            "from_address": "support@example.com",
            "body": output["reply"],
        })
        tickets.append({
            "id": number,
            "days_ago": days_ago,
            "minute": minute,
            "subject": subject,
            "customer_email": address,
            "category": output["section"],
            "status": "answered" if output["action"] == "reply" else "escalated",
            "proposed_action": output["proposed_action"],
            "messages": messages,
            "decision": {key: output[key] for key in ("action", "reason", "sources")},
        })

    data = {"tickets": tickets, "knowledge_base": read_knowledge_base()}
    OUTPUT.parent.mkdir(exist_ok=True)
    OUTPUT.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{len(tickets)} tickets and {len(data['knowledge_base'])} articles in {OUTPUT.name}")


if __name__ == "__main__":
    main()
