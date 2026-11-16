from typing import Optional
from fastapi import APIRouter, HTTPException, Query, Path
from app.models.schemas import PredictionHistoryResponse, PredictionHistoryItem
from app.services.prediction_service import get_prediction_history, get_prediction_by_id

router = APIRouter(prefix="/predictions", tags=["Prediction History"])

@router.get("/history", response_model=PredictionHistoryResponse, summary="Retrieve Prediction Audit History")
async def list_prediction_history(
    limit: int = Query(20, ge=1, le=100, description="Maximum number of historical records to retrieve"),
    skip: int = Query(0, ge=0, description="Number of historical records to skip for pagination"),
    prediction_type: Optional[str] = Query(None, description="Filter by prediction mode: 'new', 'used', or 'future'")
):
    """
    Retrieve historical smartphone valuation and price forecasting telemetry records,
    sorted by newest first (created_at DESC).
    """
    try:
        return await get_prediction_history(limit=limit, skip=skip, prediction_type=prediction_type)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Failed to fetch prediction history: {str(exc)}")

@router.get("/{prediction_id}", response_model=PredictionHistoryItem, summary="Get Single Prediction Record by ID")
async def retrieve_prediction(
    prediction_id: str = Path(..., description="Unique prediction identifier (e.g. 'pred_a1b2c3d4e5f6')")
):
    """
    Retrieve the complete technical input features and valuation outputs for a specific prediction ID.
    """
    record = await get_prediction_by_id(prediction_id)
    if not record:
        raise HTTPException(
            status_code=404,
            detail=f"Prediction record with ID '{prediction_id}' not found in MongoDB or memory store."
        )
    return record
