from typing import List, Optional, Union, Dict, Any
from pydantic import BaseModel, Field, field_validator

# -------------------------------------------------------------
# Health Check Schema
# -------------------------------------------------------------
class HealthResponse(BaseModel):
    status: str
    version: str
    environment: str
    database_connected: bool
    models_loaded: Dict[str, bool]
    database_info: Optional[Dict[str, Any]] = None

# -------------------------------------------------------------
# Smartphone Catalog Schemas
# -------------------------------------------------------------
class SmartphoneBase(BaseModel):
    id: str
    name: str
    brand: str
    year: int
    tier: str
    category: str
    chipset: str
    chipsetNode: str
    cpu: Optional[str] = None
    gpu: Optional[str] = None
    npu: Optional[str] = None
    ram: str
    ramType: Optional[str] = None
    storage: str
    storageType: Optional[str] = None
    display: str
    displaySpecs: Optional[str] = None
    battery: str
    charging: Optional[str] = None
    camera: str
    os: Optional[str] = None
    launchPrice: int
    marketPrice: int
    predictedResale1Yr: int
    resaleRetentionPct: int
    confidence: float
    rating: Optional[int] = None
    badge: Optional[str] = None
    stability: Optional[str] = None
    stabilitySpread: Optional[str] = None
    stabilityPoints: Optional[List[int]] = None
    image: str
    description: Optional[str] = None

class PhoneListResponse(BaseModel):
    total: int
    count: int
    items: List[SmartphoneBase]

# -------------------------------------------------------------
# Prediction Request Schemas
# -------------------------------------------------------------
def clean_numeric_price(val: Union[int, float, str]) -> float:
    if isinstance(val, (int, float)):
        return float(val)
    if isinstance(val, str):
        cleaned = "".join(ch for ch in val if ch.isdigit() or ch == ".")
        if not cleaned:
            raise ValueError("Invalid price format")
        return float(cleaned)
    raise ValueError("Invalid price type")

class NewPredictionRequest(BaseModel):
    brand: str = Field(..., description="Smartphone brand (Apple, Samsung, OnePlus, etc.)")
    model: str = Field(..., description="Target model name")
    ram: str = Field(default="8GB", description="RAM capacity (8GB, 12GB, 16GB)")
    storage: str = Field(default="256GB", description="Storage allocation (128GB, 256GB, 512GB, 1TB)")
    soc: Optional[str] = Field(default=None, description="Processor / Silicon architecture")
    msrp: Union[int, float, str] = Field(..., description="Official manufacturer MSRP price in INR")
    hasBankDiscount: Optional[bool] = Field(default=False, description="Simulate instant bank gateway discount")

    @field_validator("msrp")
    def validate_msrp(cls, v):
        num = clean_numeric_price(v)
        if num <= 0:
            raise ValueError("MSRP must be greater than zero")
        return num

class UsedPredictionRequest(BaseModel):
    brand: str = Field(..., description="Smartphone brand")
    model: str = Field(..., description="Target model name")
    ram: Optional[str] = Field(default="8GB", description="RAM capacity")
    storage: Optional[str] = Field(default="256GB", description="Storage capacity")
    originalPrice: Union[int, float, str] = Field(..., description="Original invoice purchase price in INR")
    purchaseYear: Union[int, str] = Field(default=2023, description="Purchase year (2020-2026)")
    condition: str = Field(default="good", description="Cosmetic wear grade (excellent, good, fair, poor)")
    batteryHealth: int = Field(default=85, ge=40, le=100, description="Lithium battery health percentage (40-100)")
    warranty: str = Field(default="expired", description="Warranty status (active, expired, applecare)")
    screenStatus: str = Field(default="flawless", description="Display integrity (flawless, replaced, cracked)")

    @field_validator("originalPrice")
    def validate_original_price(cls, v):
        num = clean_numeric_price(v)
        if num <= 0:
            raise ValueError("Original purchase price must be greater than zero")
        return num

class FuturePredictionRequest(BaseModel):
    brand: str = Field(..., description="Smartphone brand")
    model: str = Field(..., description="Target model name")
    baselinePrice: Union[int, float, str] = Field(..., description="Current market baseline price in INR")
    horizon: str = Field(default="3m", description="Forecast target horizon (1m, 3m, 6m, 12m)")
    lifecycleStage: str = Field(default="mid", description="Product lifecycle phase (early, mid, refresh, post)")
    volatilityIndex: int = Field(default=3, ge=1, le=10, description="Market volatility index (1-10)")

    @field_validator("baselinePrice")
    def validate_baseline(cls, v):
        num = clean_numeric_price(v)
        if num <= 0:
            raise ValueError("Baseline price must be greater than zero")
        return num

# -------------------------------------------------------------
# Prediction Response Schemas
# -------------------------------------------------------------
class FactorAttribution(BaseModel):
    name: str
    impact: str
    positive: bool
    barPct: int

class TimelinePoint(BaseModel):
    period: str
    price: int

class PredictionResponse(BaseModel):
    prediction_id: Optional[str] = None
    mode: str
    fairMarket: int
    quickClearing: int
    peakRetail: int
    confidence: float
    reliabilityText: str
    discountAmount: Optional[int] = None
    factors: List[FactorAttribution]
    verdict: str
    verdictBadge: str
    timelinePoints: Optional[List[TimelinePoint]] = None
    horizonMonths: Optional[int] = None
    pctChange: Optional[float] = None
    modelMetrics: Optional[Dict[str, Any]] = None
    isDemonstration: bool = True
    disclaimer: str = (
        "Demonstration model estimation. All prices shown are neural approximations for testing and evaluation."
    )

# -------------------------------------------------------------
# Prediction History Schemas
# -------------------------------------------------------------
class PredictionHistoryItem(BaseModel):
    prediction_id: str
    prediction_type: str
    input_features: Dict[str, Any]
    estimated_price: int
    minimum_price: int
    maximum_price: int
    factors: List[Dict[str, Any]]
    model_version: str
    created_at: str
    data_source_type: str

class PredictionHistoryResponse(BaseModel):
    total: int
    count: int
    items: List[PredictionHistoryItem]

# -------------------------------------------------------------
# Price History Schema
# -------------------------------------------------------------
class PriceHistoryItem(BaseModel):
    brand: str
    model: str
    variant: str
    observed_price: int
    observation_date: str
    source_type: str

# -------------------------------------------------------------
# Device Comparison Schemas
# -------------------------------------------------------------
class CompareRequest(BaseModel):
    phoneA_id: Optional[str] = None
    phoneB_id: Optional[str] = None
    phoneA_name: Optional[str] = None
    phoneB_name: Optional[str] = None

class CompareResponse(BaseModel):
    phoneA: SmartphoneBase
    phoneB: SmartphoneBase
    winnerMap: Dict[str, str]
    recommendationVerdict: str

# -------------------------------------------------------------
# Price Trends Schemas
# -------------------------------------------------------------
class TrendsResponse(BaseModel):
    historical: List[Dict[str, Any]]
    categories: List[Dict[str, Any]]
    rankings: List[Dict[str, Any]]
    feed: List[Dict[str, Any]]
