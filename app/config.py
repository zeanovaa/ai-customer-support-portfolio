from typing import Literal

from dotenv import load_dotenv
from pydantic_settings import BaseSettings

# Load .env into the environment, so Pydantic AI also finds ANTHROPIC_API_KEY.
load_dotenv()


class Settings(BaseSettings):
    # Only the email bot needs these. The public dashboard runs without them.
    google_client_id: str = ""
    google_client_secret: str = ""
    google_refresh_token: str = ""
    database_url: str
    classifier_model: str = "openrouter:nvidia/nemotron-3.5-super-vl:free"
    agent_model: str = "openrouter:nvidia/nemotron-3.5-super-vl:free"
    poll_interval_seconds: int = 60
    # "rag" searches the knowledge base per question, "sections" reads whole sections.
    retrieval_mode: Literal["sections", "rag"] = "rag"
    embedding_model: str = "baai/bge-m3"
    openrouter_api_key: str = ""
    dashboard_username: str = "admin"
    dashboard_password: str = ""
    session_secret: str = ""


settings = Settings()