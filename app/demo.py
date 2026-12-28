"""What visitors see without a login: invented tickets, and the knowledge base read-only.

scripts/build_demo_data.py writes the data. Real tickets never pass through this module.
"""

import json
import logging
import threading
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

from app import db

logger = logging.getLogger(__name__)
DATA = json.loads((Path(__file__).resolve().parent / "data" / "demo.json").read_text(encoding="utf-8"))
KNOWLEDGE_BASE_SECONDS = 60

_lock = threading.Lock()
_knowledge_base: list[dict] = DATA["knowledge_base"]
_loaded_at: float | None = None


def _tickets() -> list[dict]:
    """Place the tickets in the last 30 days, and leave out the ones later today."""
    now = datetime.now(timezone.utc)
    midnight = now.replace(hour=0, minute=0, second=0, microsecond=0)
    tickets = []
    for ticket in DATA["tickets"]:
        received = midnight - timedelta(days=ticket["days_ago"]) + timedelta(minutes=ticket["minute"])
        if received + timedelta(minutes=1) <= now:
            tickets.append({**ticket, "received": received})
    return sorted(tickets, key=lambda ticket: ticket["received"], reverse=True)


def list_tickets() -> list[dict]:
    fields = ("id", "subject", "customer_email", "category", "status", "proposed_action")
    return [
        {
            **{field: ticket[field] for field in fields},
            "created_at": ticket["received"],
            "updated_at": ticket["received"] + timedelta(minutes=1),
        }
        for ticket in _tickets()
    ]


def list_messages(ticket_id: int) -> list[dict]:
    ticket = next((ticket for ticket in _tickets() if ticket["id"] == ticket_id), None)
    if ticket is None:
        return []
    last = len(ticket["messages"]) - 1
    return [
        {
            "id": ticket_id * 10 + index,
            "direction": message["direction"],
            "from_address": message["from_address"],
            "body": message["body"],
            # The answer goes out a minute after the last customer email.
            "created_at": ticket["received"] + timedelta(minutes=1 if index == last else 0),
            "decision": ticket["decision"] if index == last - 1 else None,
        }
        for index, message in enumerate(ticket["messages"])
    ]


def list_events() -> list[dict]:
    return [
        {
            "id": ticket["id"],
            "status": "processed",
            "attempts": 1,
            "error": None,
            "result": ticket["decision"],
            "created_at": ticket["received"],
        }
        for ticket in _tickets()
    ]


def list_knowledge_base() -> list[dict]:
    """Return the live articles, read at most once a minute however many visitors there are."""
    global _knowledge_base, _loaded_at
    with _lock:
        if _loaded_at is None or time.monotonic() - _loaded_at > KNOWLEDGE_BASE_SECONDS:
            try:
                _knowledge_base = db.list_knowledge_base()
            except Exception:
                logger.exception("Could not load the knowledge base, showing the last copy")
            _loaded_at = time.monotonic()
        return _knowledge_base


def refresh_knowledge_base() -> None:
    """Make visitors see an edit right away."""
    global _loaded_at
    _loaded_at = None
