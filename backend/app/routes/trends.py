from fastapi import APIRouter, HTTPException
from app.models.schemas import TrendsResponse
from app.services.trend_service import get_trends_data

router = APIRouter(prefix="/trends", tags=["Market Telemetry & Trends"])

@router.get("", response_model=TrendsResponse, summary="Retrieve Market Deprecation & Trajectory Index")
async def fetch_market_trends():
    """
    Fetch 24-month historical brand depreciation trajectories, tier lifecycle curves,
    manufacturer retention rankings, and live secondary market telemetry feed.
    """
    try:
        return await get_trends_data()
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Failed to fetch market trends: {str(exc)}")
