import os
import re
import logging
from typing import Optional, Dict, Any
from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger("phonesense.database")

MONGODB_URI = os.getenv("MONGODB_URI", "").strip()
DATABASE_NAME = os.getenv("DATABASE_NAME") or os.getenv("MONGODB_DB_NAME", "phonesense_ai")

def mask_mongo_uri(uri: str) -> str:
    """Mask credentials in MongoDB URI for safe logging without exposing secrets."""
    if not uri:
        return "(empty/offline)"
    return re.sub(r"://([^:]+):([^@]+)@", r"://\1:****@", uri)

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
    if not MONGODB_URI:
        db_manager.is_connected = False
        logger.info(
            "MONGODB_URI is not configured. Operating with resilient in-memory store & local catalog fallback."
        )
        return

    masked = mask_mongo_uri(MONGODB_URI)
    logger.info("Connecting to MongoDB at %s (Database: %s)...", masked, DATABASE_NAME)
    try:
        db_manager.client = AsyncIOMotorClient(
            MONGODB_URI,
            serverSelectionTimeoutMS=2500,
            connectTimeoutMS=2500,
            socketTimeoutMS=2500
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
        logger.warning(
            "MongoDB not reachable at %s (%s). Falling back to in-memory store for offline/demo operation.",
            masked,
            str(exc)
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
