"""
PhoneSense AI - Machine Learning Model Training Pipeline
Trains 3 separate regression models:
1. New Smartphone Price Estimation Model
2. Used Smartphone Resale Valuation Model
3. Future Price Forecasting Model

Saves serialized models and evaluation metrics (MAE, RMSE, R²) to trained_models/.
"""

import os
import json
import joblib
import pandas as pd
import numpy as np

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.ensemble import GradientBoostingRegressor, RandomForestRegressor
from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATASET_DIR = os.path.join(BASE_DIR, "datasets")
MODEL_DIR = os.path.join(BASE_DIR, "trained_models")
os.makedirs(MODEL_DIR, exist_ok=True)

# -------------------------------------------------------------
# 1. TRAIN NEW SMARTPHONE PRICE MODEL
# -------------------------------------------------------------
def train_new_price_model():
    print("\n--- Training Model 1: New Smartphone Price Model ---")
    data_path = os.path.join(DATASET_DIR, "sample_new_smartphones.csv")
    df = pd.read_csv(data_path)
    
    features = ["brand", "model", "ram_gb", "storage_gb", "processor", "lithography_nm", "screen_size_inches", "battery_mah"]
    target = "launch_msrp"
    
    X = df[features]
    y = df[target]
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    cat_cols = ["brand", "model", "processor"]
    num_cols = ["ram_gb", "storage_gb", "lithography_nm", "screen_size_inches", "battery_mah"]
    
    preprocessor = ColumnTransformer(
        transformers=[
            ("cat", OneHotEncoder(handle_unknown="ignore", sparse_output=False), cat_cols),
            ("num", StandardScaler(), num_cols)
        ]
    )
    
    pipeline = Pipeline(
        steps=[
            ("preprocessor", preprocessor),
            ("regressor", GradientBoostingRegressor(n_estimators=120, max_depth=5, learning_rate=0.08, random_state=42))
        ]
    )
    
    pipeline.fit(X_train, y_train)
    y_pred = pipeline.predict(X_test)
    
    mae = float(mean_absolute_error(y_test, y_pred))
    rmse = float(root_mean_squared_error(y_test, y_pred))
    r2 = float(r2_score(y_test, y_pred))
    
    metrics = {
        "model_name": "New Smartphone Price Regressor (Gradient Boosting)",
        "algorithm": "GradientBoostingRegressor",
        "dataset_samples": len(df),
        "test_samples": len(y_test),
        "mae_inr": round(mae, 2),
        "rmse_inr": round(rmse, 2),
        "r2_score": round(r2, 4),
        "note": "Trained on sample smartphone launch dataset for development & API evaluation."
    }
    
    model_path = os.path.join(MODEL_DIR, "new_price_model.joblib")
    metrics_path = os.path.join(MODEL_DIR, "new_price_metrics.json")
    
    joblib.dump(pipeline, model_path)
    with open(metrics_path, "w") as f:
        json.dump(metrics, f, indent=2)
        
    print(f"Model saved to: {model_path}")
    print(f"Metrics: MAE=₹{mae:.2f}, RMSE=₹{rmse:.2f}, R²={r2:.4f}")

# -------------------------------------------------------------
# 2. TRAIN USED RESALE VALUATION MODEL
# -------------------------------------------------------------
def train_used_resale_model():
    print("\n--- Training Model 2: Used Smartphone Resale Model ---")
    data_path = os.path.join(DATASET_DIR, "sample_used_resale_market.csv")
    df = pd.read_csv(data_path)
    
    features = ["brand", "original_price", "purchase_year", "age_months", "battery_health", "condition", "warranty_status", "screen_status"]
    target = "resale_price"
    
    X = df[features]
    y = df[target]
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    cat_cols = ["brand", "condition", "warranty_status", "screen_status"]
    num_cols = ["original_price", "purchase_year", "age_months", "battery_health"]
    
    preprocessor = ColumnTransformer(
        transformers=[
            ("cat", OneHotEncoder(handle_unknown="ignore", sparse_output=False), cat_cols),
            ("num", StandardScaler(), num_cols)
        ]
    )
    
    pipeline = Pipeline(
        steps=[
            ("preprocessor", preprocessor),
            ("regressor", RandomForestRegressor(n_estimators=140, max_depth=8, random_state=42))
        ]
    )
    
    pipeline.fit(X_train, y_train)
    y_pred = pipeline.predict(X_test)
    
    mae = float(mean_absolute_error(y_test, y_pred))
    rmse = float(root_mean_squared_error(y_test, y_pred))
    r2 = float(r2_score(y_test, y_pred))
    
    metrics = {
        "model_name": "Used Smartphone Resale Regressor (Random Forest)",
        "algorithm": "RandomForestRegressor",
        "dataset_samples": len(df),
        "test_samples": len(y_test),
        "mae_inr": round(mae, 2),
        "rmse_inr": round(rmse, 2),
        "r2_score": round(r2, 4),
        "note": "Trained on sample secondary market transactions for development & API evaluation."
    }
    
    model_path = os.path.join(MODEL_DIR, "used_resale_model.joblib")
    metrics_path = os.path.join(MODEL_DIR, "used_resale_metrics.json")
    
    joblib.dump(pipeline, model_path)
    with open(metrics_path, "w") as f:
        json.dump(metrics, f, indent=2)
        
    print(f"Model saved to: {model_path}")
    print(f"Metrics: MAE=₹{mae:.2f}, RMSE=₹{rmse:.2f}, R²={r2:.4f}")

# -------------------------------------------------------------
# 3. TRAIN FUTURE PRICE FORECASTING MODEL
# -------------------------------------------------------------
def train_future_forecast_model():
    print("\n--- Training Model 3: Future Smartphone Price Forecast Model ---")
    data_path = os.path.join(DATASET_DIR, "sample_historical_trajectories.csv")
    df = pd.read_csv(data_path)
    
    features = ["brand", "baseline_price", "horizon_months", "lifecycle_stage", "volatility_index"]
    target = "future_price"
    
    X = df[features]
    y = df[target]
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    cat_cols = ["brand", "lifecycle_stage"]
    num_cols = ["baseline_price", "horizon_months", "volatility_index"]
    
    preprocessor = ColumnTransformer(
        transformers=[
            ("cat", OneHotEncoder(handle_unknown="ignore", sparse_output=False), cat_cols),
            ("num", StandardScaler(), num_cols)
        ]
    )
    
    pipeline = Pipeline(
        steps=[
            ("preprocessor", preprocessor),
            ("regressor", GradientBoostingRegressor(n_estimators=100, max_depth=4, learning_rate=0.1, random_state=42))
        ]
    )
    
    pipeline.fit(X_train, y_train)
    y_pred = pipeline.predict(X_test)
    
    mae = float(mean_absolute_error(y_test, y_pred))
    rmse = float(root_mean_squared_error(y_test, y_pred))
    r2 = float(r2_score(y_test, y_pred))
    
    metrics = {
        "model_name": "Future Price Forecasting Regressor (Gradient Boosting)",
        "algorithm": "GradientBoostingRegressor",
        "dataset_samples": len(df),
        "test_samples": len(y_test),
        "mae_inr": round(mae, 2),
        "rmse_inr": round(rmse, 2),
        "r2_score": round(r2, 4),
        "note": "Trained on sample historical depreciation trajectories for temporal forecasting."
    }
    
    model_path = os.path.join(MODEL_DIR, "future_price_model.joblib")
    metrics_path = os.path.join(MODEL_DIR, "future_price_metrics.json")
    
    joblib.dump(pipeline, model_path)
    with open(metrics_path, "w") as f:
        json.dump(metrics, f, indent=2)
        
    print(f"Model saved to: {model_path}")
    print(f"Metrics: MAE=₹{mae:.2f}, RMSE=₹{rmse:.2f}, R²={r2:.4f}")

if __name__ == "__main__":
    train_new_price_model()
    train_used_resale_model()
    train_future_forecast_model()
    print("\nAll 3 models trained and exported successfully!")
