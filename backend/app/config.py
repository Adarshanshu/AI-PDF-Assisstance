import os

from pathlib import Path

from dotenv import load_dotenv

# Backend root directory
BASE_DIR = Path(__file__).resolve().parent.parent

# Load environment variables
load_dotenv(BASE_DIR / ".env")

GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")

if not GOOGLE_API_KEY:
    raise ValueError("GOOGLE_API_KEY is missing")

# Storage directories can point to a persistent disk in production.
UPLOAD_DIR = Path(
    os.getenv("UPLOAD_DIR", str(BASE_DIR / "uploads"))
).expanduser()

CHROMA_DIR = Path(
    os.getenv("CHROMA_DIR", str(BASE_DIR / "chroma_db"))
).expanduser()

UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

CHROMA_DIR.mkdir(parents=True, exist_ok=True)

# Model configuration
LLM_MODEL = "gemini-3.5-flash-lite"

EMBEDDING_MODEL = "models/gemini-embedding-001"
