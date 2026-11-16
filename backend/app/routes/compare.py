from fastapi import APIRouter, HTTPException
from app.models.schemas import CompareRequest, CompareResponse
from app.services.compare_service import compare_devices

router = APIRouter(prefix="/compare", tags=["Device Confrontation"])

@router.post("", response_model=CompareResponse, summary="Compare Two Smartphones Head-to-Head")
async def compare_smartphones(request: CompareRequest):
    """
    Compare technical specifications, price-to-performance ratio, resale resilience,
    and silicon node between two devices.
    """
    try:
        return await compare_devices(request)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Comparison evaluation failed: {str(exc)}")
