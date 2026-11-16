import logging
from datetime import datetime, timezone
from typing import Optional, Dict
from app.models.schemas import CompareRequest, CompareResponse, SmartphoneBase
from app.services.phone_service import get_phone_by_id, load_local_catalog
from app.database.connection import get_database, db_manager

logger = logging.getLogger("phonesense.services.compare")

async def compare_devices(req: CompareRequest) -> CompareResponse:
    catalog = load_local_catalog()
    
    # 1. Resolve Phone A
    phone_a: Optional[SmartphoneBase] = None
    if req.phoneA_id:
        phone_a = await get_phone_by_id(req.phoneA_id)
    if not phone_a and req.phoneA_name:
        for p in catalog:
            if req.phoneA_name.lower() in p.get("name", "").lower():
                phone_a = SmartphoneBase(**p)
                break
    if not phone_a:
        # Default fallback: iPhone 16 Pro
        default_item = next((p for p in catalog if p.get("id") == "iphone-16-pro"), catalog[0])
        phone_a = SmartphoneBase(**default_item)

    # 2. Resolve Phone B
    phone_b: Optional[SmartphoneBase] = None
    if req.phoneB_id:
        phone_b = await get_phone_by_id(req.phoneB_id)
    if not phone_b and req.phoneB_name:
        for p in catalog:
            if req.phoneB_name.lower() in p.get("name", "").lower() and p.get("id") != phone_a.id:
                phone_b = SmartphoneBase(**p)
                break
    if not phone_b:
        # Default fallback: Galaxy S25 Ultra or second catalog item
        default_item = next((p for p in catalog if p.get("id") == "samsung-galaxy-s25-ultra"), catalog[1 if len(catalog) > 1 else 0])
        phone_b = SmartphoneBase(**default_item)

    # 3. Calculate category winners
    winner_map: Dict[str, str] = {}

    # Price efficiency
    if phone_a.marketPrice < phone_b.marketPrice:
        winner_map["pricing"] = phone_a.id
    elif phone_b.marketPrice < phone_a.marketPrice:
        winner_map["pricing"] = phone_b.id
    else:
        winner_map["pricing"] = "tie"

    # Resale Retention
    if phone_a.resaleRetentionPct > phone_b.resaleRetentionPct:
        winner_map["retention"] = phone_a.id
    elif phone_b.resaleRetentionPct > phone_a.resaleRetentionPct:
        winner_map["retention"] = phone_b.id
    else:
        winner_map["retention"] = "tie"

    # Silicon / Chipset
    # Known 3nm or newer chipsets get the edge
    silicon_weights = {
        "apple a18 pro": 98,
        "snapdragon 8 elite": 97,
        "apple a17 pro": 92,
        "snapdragon 8 gen 3": 91,
        "dimensity 9400": 93,
        "google tensor g4": 86
    }
    score_a = silicon_weights.get(phone_a.chipset.lower(), 88)
    score_b = silicon_weights.get(phone_b.chipset.lower(), 88)
    if score_a > score_b:
        winner_map["silicon"] = phone_a.id
    elif score_b > score_a:
        winner_map["silicon"] = phone_b.id
    else:
        winner_map["silicon"] = "tie"

    # Display & Battery
    batt_a = int("".join(c for c in phone_a.battery if c.isdigit()) or 4000)
    batt_b = int("".join(c for c in phone_b.battery if c.isdigit()) or 4000)
    if batt_a > batt_b + 200:
        winner_map["battery"] = phone_a.id
    elif batt_b > batt_a + 200:
        winner_map["battery"] = phone_b.id
    else:
        winner_map["battery"] = "tie"

    # Overall Verdict
    a_wins = sum(1 for v in winner_map.values() if v == phone_a.id)
    b_wins = sum(1 for v in winner_map.values() if v == phone_b.id)

    if a_wins > b_wins:
        overall_winner = phone_a.name
        winner_map["overall"] = phone_a.id
        reason = f"higher secondary price resilience ({phone_a.resaleRetentionPct}% retention) and superior architectural optimization."
    elif b_wins > a_wins:
        overall_winner = phone_b.name
        winner_map["overall"] = phone_b.id
        reason = f"greater raw hardware flexibility and extended endurance."
    else:
        overall_winner = f"{phone_a.brand} vs {phone_b.brand} Balanced Parity"
        winner_map["overall"] = "tie"
        reason = "comparable overall value density across the standard 24-month horizon."

    verdict = (
        f"Neural Comparison Synthesis: {overall_winner} offers the optimal strategic posture driven by {reason}"
    )

    # Save to MongoDB 'comparisons' collection or in-memory store
    comparison_doc = {
        "phone_a": phone_a.model_dump(),
        "phone_b": phone_b.model_dump(),
        "comparison_result": {
            "winnerMap": winner_map,
            "recommendationVerdict": verdict
        },
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    db = get_database()
    if db is not None:
        try:
            await db.comparisons.insert_one(dict(comparison_doc))
        except Exception as exc:
            logger.warning("MongoDB comparisons insertion failed: %s", str(exc))

    db_manager.in_memory_comparisons.append(dict(comparison_doc))
    if len(db_manager.in_memory_comparisons) > 200:
        db_manager.in_memory_comparisons.pop(0)

    return CompareResponse(
        phoneA=phone_a,
        phoneB=phone_b,
        winnerMap=winner_map,
        recommendationVerdict=verdict
    )
