import logging
from typing import Dict, Any, List
from app.models.schemas import TrendsResponse

logger = logging.getLogger("phonesense.services.trends")

HISTORICAL_PRICE_TRENDS = [
    {"month": "Nov 23", "Apple": 100, "Samsung": 100, "OnePlus": 100, "Pixel": 100},
    {"month": "Jan 24", "Apple": 98, "Samsung": 95, "OnePlus": 93, "Pixel": 92},
    {"month": "Mar 24", "Apple": 96, "Samsung": 91, "OnePlus": 88, "Pixel": 87},
    {"month": "May 24", "Apple": 93, "Samsung": 87, "OnePlus": 84, "Pixel": 81},
    {"month": "Jul 24", "Apple": 91, "Samsung": 83, "OnePlus": 80, "Pixel": 77},
    {"month": "Sep 24", "Apple": 86, "Samsung": 80, "OnePlus": 77, "Pixel": 73},
    {"month": "Nov 24", "Apple": 84, "Samsung": 76, "OnePlus": 74, "Pixel": 69},
    {"month": "Jan 25", "Apple": 82, "Samsung": 73, "OnePlus": 71, "Pixel": 66},
    {"month": "Mar 25", "Apple": 80, "Samsung": 70, "OnePlus": 68, "Pixel": 63},
    {"month": "May 25", "Apple": 77, "Samsung": 67, "OnePlus": 65, "Pixel": 60},
    {"month": "Jul 25", "Apple": 75, "Samsung": 64, "OnePlus": 62, "Pixel": 57},
    {"month": "Sep 25", "Apple": 72, "Samsung": 61, "OnePlus": 59, "Pixel": 54},
]

CATEGORY_DEPRECIATION_CURVES = [
    {"month": "M0 (Launch)", "flagshipUltra": 100, "performanceKillers": 100, "compactFlagships": 100, "foldables": 100},
    {"month": "M3", "flagshipUltra": 96, "performanceKillers": 92, "compactFlagships": 93, "foldables": 88},
    {"month": "M6", "flagshipUltra": 91, "performanceKillers": 85, "compactFlagships": 87, "foldables": 78},
    {"month": "M9", "flagshipUltra": 86, "performanceKillers": 79, "compactFlagships": 81, "foldables": 70},
    {"month": "M12", "flagshipUltra": 81, "performanceKillers": 74, "compactFlagships": 76, "foldables": 63},
    {"month": "M18", "flagshipUltra": 73, "performanceKillers": 64, "compactFlagships": 67, "foldables": 52},
    {"month": "M24", "flagshipUltra": 66, "performanceKillers": 55, "compactFlagships": 58, "foldables": 44},
]

RETENTION_RANKINGS = [
    {"brand": "Apple", "retention1Yr": "82%", "avgLifespanMonths": 48, "liquidityRating": "Tier 1 (Instant)", "decayRisk": "Very Low"},
    {"brand": "Samsung (Ultra/S)", "retention1Yr": "73%", "avgLifespanMonths": 42, "liquidityRating": "Tier 1 (High)", "decayRisk": "Low"},
    {"brand": "OnePlus", "retention1Yr": "71%", "avgLifespanMonths": 36, "liquidityRating": "Tier 2 (Solid)", "decayRisk": "Moderate"},
    {"brand": "Google Pixel", "retention1Yr": "66%", "avgLifespanMonths": 36, "liquidityRating": "Tier 2 (Moderate)", "decayRisk": "Moderate"},
    {"brand": "Xiaomi (Flagship)", "retention1Yr": "64%", "avgLifespanMonths": 30, "liquidityRating": "Tier 2 (Moderate)", "decayRisk": "High"},
    {"brand": "Nothing", "retention1Yr": "68%", "avgLifespanMonths": 32, "liquidityRating": "Tier 2 (Niche)", "decayRisk": "Moderate"},
    {"brand": "Foldables (All Brands)", "retention1Yr": "58%", "avgLifespanMonths": 24, "liquidityRating": "Tier 3 (Selective)", "decayRisk": "Critical"},
]

MARKET_TELEMETRY_FEED = [
    {"id": 1, "event": "iPhone 15 Pro resale floor tightened by +1.8% following Q1 secondary volume surge.", "time": "12m ago", "type": "bullish"},
    {"id": 2, "event": "Samsung Galaxy S24 Ultra secondary inventory stabilized post-S25 launch corridor.", "time": "34m ago", "type": "neutral"},
    {"id": 3, "event": "OnePlus 12 16GB tier clearing within 48h average time-to-sale across Mumbai & Bengaluru nodes.", "time": "1h ago", "type": "bullish"},
    {"id": 4, "event": "Foldable category 18-month depreciation accelerated past 46% baseline margin.", "time": "2h ago", "type": "bearish"},
    {"id": 5, "event": "Google Pixel 8 series trade-in values updated with +₹2,500 exchange subsidy baseline.", "time": "3h ago", "type": "neutral"},
]

async def get_trends_data() -> TrendsResponse:
    """Return historical, category curves, retention rankings, and market feed."""
    return TrendsResponse(
        historical=HISTORICAL_PRICE_TRENDS,
        categories=CATEGORY_DEPRECIATION_CURVES,
        rankings=RETENTION_RANKINGS,
        feed=MARKET_TELEMETRY_FEED
    )
