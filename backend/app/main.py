import os
import logging
from pathlib import Path
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse
from dotenv import load_dotenv

# Explicitly load backend/.env using stable path
_BACKEND_DIR = Path(__file__).resolve().parent.parent
_ENV_FILE = _BACKEND_DIR / ".env"
if _ENV_FILE.is_file():
    load_dotenv(dotenv_path=_ENV_FILE)
else:
    load_dotenv()

from app.database.connection import connect_to_mongo, close_mongo_connection
from app.services.phone_service import seed_database_if_empty
from app.services.prediction_service import load_ml_models
from app.routes import health, phones, predict, compare, trends, predictions

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("phonesense.main")

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    logger.info("Starting up PhoneSense AI Backend Engine...")
    await connect_to_mongo()
    await seed_database_if_empty()
    load_ml_models()
    logger.info("PhoneSense AI Engine initialization complete.")
    yield
    # Shutdown
    logger.info("Shutting down PhoneSense AI Backend Engine...")
    await close_mongo_connection()

app = FastAPI(
    title="PhoneSense AI Platform API",
    version="2.0.0",
    description=(
        "Production-grade neural smartphone pricing, secondary resale valuation, "
        "and temporal depreciation forecasting platform."
    ),
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Configuration
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

env_origins = os.getenv("CORS_ORIGINS")
if env_origins:
    origins.extend([o.strip() for o in env_origins.split(",") if o.strip()])

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins if os.getenv("ENVIRONMENT") == "production" else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount API Routers
app.include_router(health.router, prefix="/api")
app.include_router(phones.router, prefix="/api")
app.include_router(predict.router, prefix="/api")
app.include_router(predictions.router, prefix="/api")
app.include_router(compare.router, prefix="/api")
app.include_router(trends.router, prefix="/api")

@app.get("/", include_in_schema=False)
async def root():
    return RedirectResponse(url="/docs")
