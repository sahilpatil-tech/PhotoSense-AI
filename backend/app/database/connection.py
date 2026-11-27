import os
import re
import logging
from pathlib import Path
from typing import Optional, Dict, Any
from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from dotenv import load_dotenv

# Explicitly load backend/.env using stable path relative to this file
_BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
_ENV_FILE = _BACKEND_DIR / ".env"
if _ENV_FILE.is_file():
    load_dotenv(dotenv_path=_ENV_FILE)
else:
    load_dotenv()

# Verify certifi CA bundle availability
try:
    import certifi
    _CERTIFI_CA = certifi.where()
except Exception:
    _CERTIFI_CA = None

logger = logging.getLogger("phonesense.database")

def get_mongodb_uri() -> str:
    return os.getenv("MONGODB_URI", "").strip()

def get_database_name() -> str:
    return os.getenv("DATABASE_NAME") or os.getenv("MONGODB_DB_NAME", "phonesense_ai")

MONGODB_URI = get_mongodb_uri()
DATABASE_NAME = get_database_name()

def mask_mongo_uri(uri: str) -> str:
    """Mask credentials in MongoDB URI for safe logging without exposing secrets."""
    if not uri:
        return "(empty/offline)"
    return re.sub(r"://([^:]+):([^@]+)@", r"://\1:****@", uri)

def sanitize_error_message(msg: str) -> str:
    """Ensure any connection string or credentials embedded in error messages are safely redacted."""
    if not msg:
        return ""
    return re.sub(r"://([^:]+):([^@]+)@", r"://\1:****@", str(msg))

class DatabaseManager:
    client: Optional[AsyncIOMotorClient] = None
    db: Optional[AsyncIOMotorDatabase] = None
    is_connected: bool = False
    
    # In-memory store fallback for offline development / test environments without active MongoDB
    in_memory_smartphones: list = []
    in_memory_predictions: list = []
    in_memory_comparisons: list = []
    in_memory_price_history: list = []

db_manager = DatabaseManager()

async def connect_to_mongo():
    """Connect to MongoDB Atlas or local MongoDB; falls back gracefully to in-memory store if unavailable."""
    global MONGODB_URI, DATABASE_NAME
    MONGODB_URI = get_mongodb_uri()
    DATABASE_NAME = get_database_name()

    if not MONGODB_URI:
        db_manager.is_connected = False
        logger.info(
            "MONGODB_URI is not configured. Operating with resilient in-memory store & local catalog fallback."
        )
        return

    masked = mask_mongo_uri(MONGODB_URI)
    logger.info("Connecting to MongoDB at %s (Database: %s)...", masked, DATABASE_NAME)
    try:
        client_options: Dict[str, Any] = {
            "serverSelectionTimeoutMS": 5000,
            "connectTimeoutMS": 5000,
            "socketTimeoutMS": 5000,
        }

        # Apply certifi CA bundle for TLS-enabled connections (Atlas SRV or tls/ssl=true)
        is_tls = (
            MONGODB_URI.startswith("mongodb+srv://")
            or "tls=true" in MONGODB_URI.lower()
            or "ssl=true" in MONGODB_URI.lower()
        )
        if is_tls and _CERTIFI_CA:
            client_options["tlsCAFile"] = _CERTIFI_CA

        db_manager.client = AsyncIOMotorClient(
            MONGODB_URI,
            **client_options
        )
        # Verify connection by issuing a ping command
        await db_manager.client.admin.command('ping')
        db_manager.db = db_manager.client[DATABASE_NAME]
        db_manager.is_connected = True
        logger.info("Successfully connected to MongoDB database '%s'.", DATABASE_NAME)
    except Exception as exc:
        db_manager.is_connected = False
        if db_manager.client:
            db_manager.client.close()
            db_manager.client = None
        exc_type = type(exc).__name__
        sanitized_err = sanitize_error_message(str(exc))
        logger.warning(
            "MongoDB not reachable at %s [%s: %s]. Falling back to in-memory store for offline/demo operation.",
            masked,
            exc_type,
            sanitized_err
        )

async def close_mongo_connection():
    if db_manager.client:
        logger.info("Closing MongoDB connection.")
        db_manager.client.close()
        db_manager.is_connected = False
        db_manager.client = None

def get_database() -> Optional[AsyncIOMotorDatabase]:
    return db_manager.db if db_manager.is_connected else None

def get_db_status() -> Dict[str, Any]:
    return {
        "connected": db_manager.is_connected,
        "database_name": DATABASE_NAME,
        "configured_uri": mask_mongo_uri(MONGODB_URI),
    }
