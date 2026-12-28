import json
import logging
from pathlib import Path

from fastapi import APIRouter, Depends, FastAPI, HTTPException, Request, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from app import db, demo
from app.auth import is_logged_in, log_in, log_out, require_login
from app.config import settings

logger = logging.getLogger(__name__)
app = FastAPI(title="AI customer support")
api = APIRouter(prefix="/api")
EVAL_SUMMARY = Path(__file__).resolve().parent / "data" / "eval_summary.json"


class Login(BaseModel):
    username: str
    password: str


class EntryUpdate(BaseModel):
    title: str
    content: str


@api.get("/session")
def session(request: Request) -> dict:
    logged_in = is_logged_in(request)
    return {
        "logged_in": logged_in,
        "can_check_inbox": logged_in and settings.google_refresh_token != "",
    }


@api.post("/login")
def login(credentials: Login, request: Request, response: Response) -> dict:
    log_in(request, response, credentials.username, credentials.password)
    return {"ok": True}


@api.post("/logout")
def logout(response: Response) -> dict:
    log_out(response)
    return {"ok": True}


# Visitors get invented data here. Only a login reads the real tickets.


@api.get("/events")
def events(logged_in: bool = Depends(is_logged_in)) -> list[dict]:
    return db.list_events() if logged_in else demo.list_events()


@api.get("/tickets")
def tickets(logged_in: bool = Depends(is_logged_in)) -> list[dict]:
    return db.list_tickets() if logged_in else demo.list_tickets()


@api.get("/tickets/{ticket_id}/messages")
def ticket_messages(ticket_id: int, logged_in: bool = Depends(is_logged_in)) -> list[dict]:
    return db.list_messages(ticket_id) if logged_in else demo.list_messages(ticket_id)


@api.get("/knowledge-base")
def knowledge_base(logged_in: bool = Depends(is_logged_in)) -> list[dict]:
    return db.list_knowledge_base() if logged_in else demo.list_knowledge_base()


@api.get("/evals")
def evals() -> list[dict]:
    """Return the test results that evals.compare wrote."""
    if not EVAL_SUMMARY.exists():
        return []
    return json.loads(EVAL_SUMMARY.read_text(encoding="utf-8"))


@api.put("/knowledge-base/{entry_id}", dependencies=[Depends(require_login)])
def update_entry(entry_id: int, update: EntryUpdate) -> dict:
    # Imported here because it is slow to load, and visitors never need it.
    from app.ai import retrieval

    entry = db.update_knowledge_base_entry(entry_id, update.title, update.content)
    if entry is None:
        raise HTTPException(status_code=404, detail="Entry not found")
    demo.refresh_knowledge_base()
    # Keep the search index in step with the text. The edit itself is already saved.
    try:
        retrieval.index_entries([entry])
    except Exception:
        logger.exception("Could not index entry %s", entry_id)
        raise HTTPException(status_code=502, detail="Saved, but the search index was not updated. Save again.")
    return entry


@api.post("/poll", dependencies=[Depends(require_login)])
def poll() -> dict:
    if not settings.google_refresh_token:
        raise HTTPException(status_code=503, detail="This server has no access to the inbox.")
    from app.poller import poll_once

    return {"messages": poll_once()}


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}


app.include_router(api)

# The built dashboard. Mounted last, so the API routes above take precedence.
dashboard = Path(__file__).resolve().parent.parent / "dashboard" / "dist"
if dashboard.exists():
    app.mount("/", StaticFiles(directory=dashboard, html=True), name="dashboard")
