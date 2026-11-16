import os
import json
import logging
from typing import List, Optional, Dict, Any
from app.database.connection import get_database, db_manager
from app.models.schemas import SmartphoneBase, PhoneListResponse, PriceHistoryItem

logger = logging.getLogger("phonesense.services.phone")

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CATALOG_PATH = os.path.join(BASE_DIR, "datasets", "smartphones_catalog.json")

# In-memory cached catalog
_CATALOG_CACHE: List[Dict[str, Any]] = []

def load_local_catalog() -> List[Dict[str, Any]]:
    global _CATALOG_CACHE
    if not _CATALOG_CACHE:
        if os.path.exists(CATALOG_PATH):
            with open(CATALOG_PATH, "r", encoding="utf-8") as f:
                _CATALOG_CACHE = json.load(f)
                logger.info("Loaded %d smartphones from local catalog JSON.", len(_CATALOG_CACHE))
        else:
            logger.warning("Local catalog JSON not found at %s", CATALOG_PATH)
            _CATALOG_CACHE = []
    return _CATALOG_CACHE

def format_smartphone_document(item: Dict[str, Any]) -> Dict[str, Any]:
    """Format catalog item to include the required MongoDB schema fields while maintaining compatibility."""
    return {
        # Core required schema fields
        "id": item["id"],
        "brand": item["brand"],
        "model": item.get("model") or item["name"],
        "RAM": item.get("ram", "8GB"),
        "storage": item.get("storage", "256GB"),
        "processor": item.get("chipset", "Flagship Processor"),
        "launch_year": item.get("year", 2024),
        "specifications": {
            "display": item.get("display", ""),
            "displaySpecs": item.get("displaySpecs"),
            "battery": item.get("battery", ""),
            "charging": item.get("charging"),
            "camera": item.get("camera", ""),
            "os": item.get("os"),
            "chipset": item.get("chipset", ""),
            "chipsetNode": item.get("chipsetNode", ""),
            "cpu": item.get("cpu"),
            "gpu": item.get("gpu"),
            "npu": item.get("npu"),
            "ramType": item.get("ramType"),
            "storageType": item.get("storageType"),
        },
        # Preserved flat fields for frontend component compatibility
        "name": item["name"],
        "year": item.get("year", 2024),
        "tier": item.get("tier", "Flagship"),
        "category": item.get("category", "Flagship"),
        "chipset": item.get("chipset", "Flagship"),
        "chipsetNode": item.get("chipsetNode", "3nm"),
        "cpu": item.get("cpu"),
        "gpu": item.get("gpu"),
        "npu": item.get("npu"),
        "ram": item.get("ram", "8GB"),
        "ramType": item.get("ramType"),
        "storageType": item.get("storageType"),
        "display": item.get("display", ""),
        "displaySpecs": item.get("displaySpecs"),
        "battery": item.get("battery", ""),
        "charging": item.get("charging"),
        "camera": item.get("camera", ""),
        "os": item.get("os"),
        "launchPrice": item.get("launchPrice", 0),
        "marketPrice": item.get("marketPrice", 0),
        "predictedResale1Yr": item.get("predictedResale1Yr", 0),
        "resaleRetentionPct": item.get("resaleRetentionPct", 0),
        "confidence": item.get("confidence", 99.1),
        "rating": item.get("rating"),
        "badge": item.get("badge"),
        "stability": item.get("stability"),
        "stabilitySpread": item.get("stabilitySpread"),
        "stabilityPoints": item.get("stabilityPoints"),
        "image": item.get("image", ""),
        "description": item.get("description"),
    }

async def seed_database_if_empty():
    """
    Seed MongoDB 'smartphones' and 'price_history' collections with canonical data.
    Uses unique indexes and upserts to prevent duplicate records.
    """
    db = get_database()
    if db is None:
        return

    try:
        # 1. Unique index on smartphone ID
        await db.smartphones.create_index("id", unique=True)
        await db.smartphones.create_index("brand")
        await db.smartphones.create_index("marketPrice")

        # 2. Seed smartphones collection without duplication
        catalog = load_local_catalog()
        seeded_count = 0
        for item in catalog:
            doc = format_smartphone_document(item)
            res = await db.smartphones.update_one(
                {"id": doc["id"]},
                {"$setOnInsert": doc},
                upsert=True
            )
            if res.upserted_id:
                seeded_count += 1

        if seeded_count > 0:
            logger.info("Successfully seeded %d new smartphones into MongoDB.", seeded_count)
        else:
            logger.info("MongoDB 'smartphones' collection already contains verified records (no duplicates).")

        # 3. Seed price_history collection
        await db.price_history.create_index(
            [("brand", 1), ("model", 1), ("variant", 1), ("source_type", 1), ("observation_date", 1)],
            unique=True
        )
        for item in catalog:
            variant = f"{item.get('ram', '8GB')} / {item.get('storage', '256GB')}"
            
            # Launch MSRP entry
            await db.price_history.update_one(
                {
                    "brand": item["brand"],
                    "model": item["name"],
                    "variant": variant,
                    "source_type": "retail-msrp",
                    "observation_date": f"{item.get('year', 2024)}-01-15T00:00:00Z"
                },
                {"$setOnInsert": {
                    "brand": item["brand"],
                    "model": item["name"],
                    "variant": variant,
                    "observed_price": item.get("launchPrice", 0),
                    "observation_date": f"{item.get('year', 2024)}-01-15T00:00:00Z",
                    "source_type": "retail-msrp"
                }},
                upsert=True
            )

            # Secondary market entry
            await db.price_history.update_one(
                {
                    "brand": item["brand"],
                    "model": item["name"],
                    "variant": variant,
                    "source_type": "secondary-market-clearing",
                    "observation_date": "2026-02-01T00:00:00Z"
                },
                {"$setOnInsert": {
                    "brand": item["brand"],
                    "model": item["name"],
                    "variant": variant,
                    "observed_price": item.get("predictedResale1Yr", 0),
                    "observation_date": "2026-02-01T00:00:00Z",
                    "source_type": "secondary-market-clearing"
                }},
                upsert=True
            )
        logger.info("MongoDB 'price_history' index & records validated.")

    except Exception as exc:
        logger.warning("Could not complete MongoDB seeding: %s", str(exc))

async def get_all_phones(
    search: Optional[str] = None,
    brand: Optional[str] = None,
    category: Optional[str] = None,
    max_price: Optional[int] = None,
    ram: Optional[str] = None,
    storage: Optional[str] = None,
    min_retention: Optional[int] = None,
    sort_by: Optional[str] = "retention"
) -> PhoneListResponse:
    """Retrieve filtered and sorted list of smartphones from MongoDB with fallback to local catalog."""
    db = get_database()
    phones: List[Dict[str, Any]] = []

    if db is not None:
        try:
            query: Dict[str, Any] = {}
            if brand:
                query["brand"] = {"$regex": f"^{brand}$", "$options": "i"}
            if category and category.lower() != "all":
                query["category"] = {"$regex": f"^{category}$", "$options": "i"}
            if max_price:
                query["marketPrice"] = {"$lte": max_price}
            if min_retention:
                query["resaleRetentionPct"] = {"$gte": min_retention}
            if ram:
                query["ram"] = {"$regex": ram, "$options": "i"}
            if storage:
                query["storage"] = {"$regex": storage, "$options": "i"}

            cursor = db.smartphones.find(query, {"_id": 0})
            phones = await cursor.to_list(length=200)
        except Exception as exc:
            logger.warning("MongoDB query failed, falling back to local catalog: %s", str(exc))
            phones = load_local_catalog()
    else:
        phones = load_local_catalog()

    # In-memory filtering if fallback or for text search
    if search:
        s = search.lower()
        phones = [
            p for p in phones
            if s in p.get("name", "").lower()
            or s in p.get("brand", "").lower()
            or s in p.get("processor", "").lower()
            or s in p.get("chipset", "").lower()
            or s in p.get("category", "").lower()
        ]

    if brand and (db is None):
        phones = [p for p in phones if p.get("brand", "").lower() == brand.lower()]

    if max_price and (db is None):
        phones = [p for p in phones if p.get("marketPrice", 0) <= max_price]

    if min_retention and (db is None):
        phones = [p for p in phones if p.get("resaleRetentionPct", 0) >= min_retention]

    if ram and (db is None):
        phones = [p for p in phones if ram.lower() in p.get("ram", "").lower()]

    if storage and (db is None):
        phones = [p for p in phones if storage.lower() in p.get("storage", "").lower()]

    # Sorting
    if sort_by == "retention":
        phones.sort(key=lambda x: x.get("resaleRetentionPct", 0), reverse=True)
    elif sort_by == "price-asc":
        phones.sort(key=lambda x: x.get("marketPrice", 0), reverse=False)
    elif sort_by == "price-desc":
        phones.sort(key=lambda x: x.get("marketPrice", 0), reverse=True)
    elif sort_by == "name":
        phones.sort(key=lambda x: x.get("name", "").lower(), reverse=False)

    validated_items = [SmartphoneBase(**p) for p in phones]
    return PhoneListResponse(
        total=len(load_local_catalog()),
        count=len(validated_items),
        items=validated_items
    )

async def get_phone_by_id(phone_id: str) -> Optional[SmartphoneBase]:
    """Retrieve single smartphone by ID from MongoDB or local catalog fallback."""
    db = get_database()
    if db is not None:
        try:
            doc = await db.smartphones.find_one({"id": phone_id}, {"_id": 0})
            if doc:
                return SmartphoneBase(**doc)
        except Exception as exc:
            logger.warning("MongoDB find_one failed: %s", str(exc))

    catalog = load_local_catalog()
    for item in catalog:
        if item.get("id") == phone_id:
            return SmartphoneBase(**item)

    norm_id = phone_id.lower().replace(" ", "-")
    for item in catalog:
        if item.get("id").lower() == norm_id or norm_id in item.get("id").lower():
            return SmartphoneBase(**item)

    return None

async def insert_smartphone(phone_data: Dict[str, Any]) -> SmartphoneBase:
    """Insert a new smartphone document into MongoDB (or in-memory store)."""
    doc = format_smartphone_document(phone_data)
    db = get_database()
    if db is not None:
        await db.smartphones.update_one(
            {"id": doc["id"]},
            {"$set": doc},
            upsert=True
        )
    else:
        # In-memory store
        db_manager.in_memory_smartphones = [p for p in db_manager.in_memory_smartphones if p.get("id") != doc["id"]]
        db_manager.in_memory_smartphones.append(doc)
    return SmartphoneBase(**doc)
