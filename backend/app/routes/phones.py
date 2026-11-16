from typing import Optional
from fastapi import APIRouter, HTTPException, Query, Path
from app.models.schemas import PhoneListResponse, SmartphoneBase
from app.services.phone_service import get_all_phones, get_phone_by_id

router = APIRouter(prefix="/phones", tags=["Smartphone Catalog"])

@router.get("", response_model=PhoneListResponse, summary="Query Smartphone Catalog")
async def list_smartphones(
    search: Optional[str] = Query(None, description="Free-text search query across name, brand, silicon"),
    brand: Optional[str] = Query(None, description="Filter by manufacturer brand (e.g., Apple, Samsung, OnePlus)"),
    category: Optional[str] = Query(None, description="Filter by classification tier (e.g., Flagship, Compact, Performance)"),
    max_price: Optional[int] = Query(None, ge=0, description="Upper threshold on market retail price"),
    ram: Optional[str] = Query(None, description="Filter by RAM allocation (e.g., 8GB, 12GB, 16GB)"),
    storage: Optional[str] = Query(None, description="Filter by storage capacity (e.g., 256GB, 512GB, 1TB)"),
    min_retention: Optional[int] = Query(None, ge=0, le=100, description="Minimum 1-year resale retention percentage"),
    sort_by: Optional[str] = Query("retention", pattern="^(retention|price-asc|price-desc|name)$", description="Sorting criterion")
):
    """Retrieve catalog of verified smartphones with rich filtering, text search, and ranking."""
    return await get_all_phones(
        search=search,
        brand=brand,
        category=category,
        max_price=max_price,
        ram=ram,
        storage=storage,
        min_retention=min_retention,
        sort_by=sort_by
    )

@router.get("/{phone_id}", response_model=SmartphoneBase, summary="Get Smartphone by Identifier")
async def get_smartphone(
    phone_id: str = Path(..., description="Unique slug or device ID (e.g., 'iphone-16-pro', 'samsung-galaxy-s25-ultra')")
):
    """Fetch complete technical specifications and telemetry for a single device."""
    phone = await get_phone_by_id(phone_id)
    if not phone:
        raise HTTPException(
            status_code=404,
            detail=f"Smartphone with ID or slug '{phone_id}' not found in catalog."
        )
    return phone
