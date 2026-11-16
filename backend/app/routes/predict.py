from fastapi import APIRouter, HTTPException
from app.models.schemas import (
    NewPredictionRequest,
    UsedPredictionRequest,
    FuturePredictionRequest,
    PredictionResponse
)
from app.services.prediction_service import (
    predict_new_price,
    predict_used_price,
    predict_future_price
)

router = APIRouter(prefix="/predict", tags=["Neural Price Valuation"])

@router.post("/new", response_model=PredictionResponse, summary="Predict New Smartphone Price")
async def estimate_new_smartphone_price(request: NewPredictionRequest):
    """
    Estimate fair market retail price for a new smartphone using hardware specifications,
    silicon tier, storage, and promotional banking gateway adjustments.
    """
    try:
        return await predict_new_price(request)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Prediction inference failure: {str(exc)}")

@router.post("/used", response_model=PredictionResponse, summary="Valuate Used Secondary Resale Price")
async def valuate_used_smartphone_resale(request: UsedPredictionRequest):
    """
    Compute real-time secondary market valuation based on purchase year, lithium battery
    health degradation, cosmetic physical condition, and display/warranty integrity.
    """
    try:
        return await predict_used_price(request)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Valuation inference failure: {str(exc)}")

@router.post("/future", response_model=PredictionResponse, summary="Forecast Future Smartphone Price Horizon")
async def forecast_future_smartphone_price(request: FuturePredictionRequest):
    """
    Simulate future depreciation curve over 1 to 12-month horizon using lifecycle positioning,
    historical secondary decay trajectories, and market volatility calibration.
    """
    try:
        return await predict_future_price(request)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Forecast inference failure: {str(exc)}")
