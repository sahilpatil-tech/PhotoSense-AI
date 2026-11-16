# PhoneSense AI - Neural Backend Platform & ML Services

Production-grade FastAPI backend providing machine learning valuation models, smartphone catalog retrieval, device confrontation comparison, depreciation trends telemetry, and MongoDB Atlas persistence.

---

## 1. Directory Structure

```
backend/
├── app/
│   ├── main.py                  # FastAPI application entrypoint & lifespan manager
│   ├── database/
│   │   ├── connection.py        # Async MongoDB Motor / PyMongo manager with offline fallback
│   ├── models/
│   │   ├── schemas.py           # Pydantic v2 validation models & request/response contracts
│   ├── routes/
│   │   ├── health.py            # GET  /api/health (System diagnostic & DB status)
│   │   ├── phones.py            # GET  /api/phones, GET /api/phones/{phone_id}
│   │   ├── predict.py           # POST /api/predict/new, /used, /future
│   │   ├── predictions.py       # GET  /api/predictions/history, GET /api/predictions/{id}
│   │   ├── compare.py           # POST /api/compare
│   │   └── trends.py            # GET  /api/trends
│   └── services/
│       ├── phone_service.py     # Catalog filtering, search, and MongoDB seeding
│       ├── prediction_service.py# Scikit-learn inference, history logging & factor attribution
│       ├── compare_service.py   # Multi-category algorithmic confrontation & comparisons logging
│       └── trend_service.py     # 24-month depreciation index & feed
├── datasets/
│   ├── sample_new_smartphones.csv         # New smartphone launch dataset
│   ├── sample_used_resale_market.csv      # Secondary transaction market dataset
│   ├── sample_historical_trajectories.csv # Temporal depreciation trajectory dataset
│   └── smartphones_catalog.json           # Canonical flagship catalog
├── trained_models/
│   ├── new_price_model.joblib             # Model 1: GradientBoostingRegressor
│   ├── new_price_metrics.json             # MAE, RMSE, R² (R²: 0.9964)
│   ├── used_resale_model.joblib           # Model 2: RandomForestRegressor
│   ├── used_resale_metrics.json           # MAE, RMSE, R² (R²: 0.9404)
│   ├── future_price_model.joblib          # Model 3: GradientBoostingRegressor
│   └── future_price_metrics.json          # MAE, RMSE, R² (R²: 0.9981)
├── scripts/
│   ├── generate_datasets.py         # Synthetic development datasets generator
│   ├── train_models.py              # ML training and model artifact serialization
│   ├── test_endpoints.py            # Core endpoint regression suite (44/44 passed)
│   └── test_mongodb_integration.py  # MongoDB integration test suite (53/53 passed)
├── requirements.txt                 # Python package dependencies
├── .env.example                     # Environment variable templates
└── .env                             # Local runtime configuration
```

---

## 2. API Endpoints Specification

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | System health, database connection status, and ML model weights verification |
| `GET` | `/api/phones` | Query smartphone catalog with search, brand, category, price, and retention filters |
| `GET` | `/api/phones/{phone_id}` | Retrieve comprehensive technical specs for a single handset |
| `POST` | `/api/predict/new` | Predict fair market clearing price for brand new devices with bank discounts |
| `POST` | `/api/predict/used` | Calculate secondary market resale value based on battery health & cosmetic grade |
| `POST` | `/api/predict/future`| Forecast depreciation trajectory over 1 to 12 months with confidence interval |
| `GET` | `/api/predictions/history` | Retrieve historical predictions sorted newest first (with pagination & type filter) |
| `GET` | `/api/predictions/{id}` | Retrieve full audit record and input features for a single prediction ID |
| `POST` | `/api/compare` | Head-to-head confrontation comparing silicon, retention, battery, and value |
| `GET` | `/api/trends` | 24-month brand curves, category curves, retention rankings, and live market feed |

---

## 3. MongoDB Collections & Schemas

### `smartphones`
- `brand` (String)
- `model` (String)
- `RAM` (String)
- `storage` (String)
- `processor` (String)
- `launch_year` (Integer)
- `specifications` (Embedded document containing display, battery, camera, chipset, etc.)
- Additional top-level compatibility fields (`id`, `name`, `marketPrice`, `resaleRetentionPct`, etc.)

### `predictions`
- `prediction_id` (String unique identifier, e.g. `pred_bdc1df58f6b4`)
- `prediction_type` (String: `"new"`, `"used"`, or `"future"`)
- `input_features` (Object with user-submitted specs)
- `estimated_price` (Integer fairMarket value)
- `minimum_price` (Integer quickClearing value)
- `maximum_price` (Integer peakRetail value)
- `factors` (Array of factor attribution objects)
- `model_version` (String model descriptor)
- `created_at` (ISO 8601 UTC timestamp string)
- `data_source_type` (String: `"scikit-learn-ml-model"`)

### `comparisons`
- `phone_a` (Object with Device Alpha specifications)
- `phone_b` (Object with Device Beta specifications)
- `comparison_result` (Object with `winnerMap` and `recommendationVerdict`)
- `created_at` (ISO 8601 UTC timestamp string)

### `price_history`
- `brand` (String)
- `model` (String)
- `variant` (String, e.g. `"8GB / 256GB"`)
- `observed_price` (Integer)
- `observation_date` (ISO 8601 UTC timestamp string)
- `source_type` (String, e.g. `"retail-msrp"`, `"secondary-market-clearing"`)

---

## 4. Windows Setup & Run Guide

### Step 1: Set up Python Virtual Environment (PowerShell)
```powershell
# Navigate to backend directory
cd backend

# Create virtual environment (if not already created)
python -m venv venv

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Install required dependencies
pip install -r requirements.txt
```

### Step 2: Configure Environment Variables
Copy `.env.example` to `.env`:
```powershell
Copy-Item .env.example .env
```
To connect to MongoDB Atlas:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/?retryWrites=true&w=majority
DATABASE_NAME=phonesense_ai
```
To connect to local MongoDB:
```env
MONGODB_URI=mongodb://127.0.0.1:27017
DATABASE_NAME=phonesense_ai
```
*(If `MONGODB_URI` is left blank or disconnected, the backend operates with automatic in-memory persistence and local catalog fallback without throwing 500 errors).*

### Step 3: Run the Backend API Server
```powershell
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```
- Interactive Swagger UI: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
- ReDoc Documentation: [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)

### Step 4: Run the Test Suites
```powershell
# 1. MongoDB Integration Test Suite (53/53 tests passed)
python scripts/test_mongodb_integration.py

# 2. General Endpoint & ML Regression Suite (44/44 tests passed)
python scripts/test_endpoints.py
```
