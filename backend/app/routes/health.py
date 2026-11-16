import os
from fastapi import APIRouter
from app.models.schemas import HealthResponse
from app.database.connection import db_manager, get_db_status
from app.services.prediction_service import get_models_status

router = APIRouter(tags=["System Health"])

@router.get("/health", response_model=HealthResponse, summary="System Health & Diagnostic Telemetry")
async def health_check():
    """Verify runtime status, MongoDB persistence layer, and ML model weights availability."""
    return HealthResponse(
        status="online",
        version="2.0.0",
        environment=os.getenv("ENVIRONMENT", "development"),
        database_connected=db_manager.is_connected,
        models_loaded=get_models_status(),
        database_info=get_db_status()
    )
