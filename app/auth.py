import hashlib
import hmac
import secrets
import time
from collections import deque

from fastapi import HTTPException, Request, Response

from app.config import settings

COOKIE = "session"
SESSION_SECONDS = 12 * 60 * 60
MAX_ATTEMPTS = 10
ATTEMPT_WINDOW_SECONDS = 15 * 60

# Every server has to use the same key. The database address is secret too, and always set.
_secret = settings.session_secret or settings.database_url
_attempts: deque[float] = deque()


def _sign(expires: str) -> str:
    # The credentials are part of the key, so a new password ends the old sessions.
    key = f"{_secret}:{settings.dashboard_username}:{settings.dashboard_password}"
    return hmac.new(key.encode(), expires.encode(), hashlib.sha256).hexdigest()


def is_logged_in(request: Request) -> bool:
    expires, _, signature = request.cookies.get(COOKIE, "").partition(".")
    return (
        settings.dashboard_password != ""
        and hmac.compare_digest(signature.encode(), _sign(expires).encode())
        and int(expires) > time.time()
    )


def require_login(request: Request) -> None:
    if not is_logged_in(request):
        raise HTTPException(status_code=401, detail="Log in to do this")


def _count_attempt() -> None:
    """Limit login attempts for everyone together, because a client can fake its address."""
    now = time.monotonic()
    while _attempts and _attempts[0] < now - ATTEMPT_WINDOW_SECONDS:
        _attempts.popleft()
    if len(_attempts) >= MAX_ATTEMPTS:
        raise HTTPException(status_code=429, detail="Too many attempts. Try again in 15 minutes.")
    _attempts.append(now)


def log_in(request: Request, response: Response, username: str, password: str) -> None:
    _count_attempt()
    valid_username = secrets.compare_digest(username.encode(), settings.dashboard_username.encode())
    valid_password = secrets.compare_digest(password.encode(), settings.dashboard_password.encode())
    if not (valid_username and valid_password and settings.dashboard_password):
        raise HTTPException(status_code=401, detail="Wrong username or password")
    _attempts.clear()

    expires = str(int(time.time()) + SESSION_SECONDS)
    # Behind a proxy the app itself sees http, so look at what the browser used.
    scheme = request.headers.get("x-forwarded-proto", request.url.scheme)
    response.set_cookie(
        COOKIE,
        f"{expires}.{_sign(expires)}",
        max_age=SESSION_SECONDS,
        httponly=True,
        samesite="strict",
        secure=scheme == "https",
    )


def log_out(response: Response) -> None:
    response.delete_cookie(COOKIE)
