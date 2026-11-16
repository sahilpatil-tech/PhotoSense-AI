"""
PhoneSense AI - Sample Dataset Generator for Development and API Testing
Generates structured, realistic sample datasets for:
1. New Smartphone Price Estimation
2. Used Smartphone Resale Valuation
3. Future Price Forecasting

Note: These datasets are explicitly curated for local development, API verification,
and demonstration of machine learning regression pipelines.
"""

import os
import random
import pandas as pd
import numpy as np

# Set deterministic seed for reproducibility
random.seed(42)
np.random.seed(42)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATASET_DIR = os.path.join(BASE_DIR, "datasets")
os.makedirs(DATASET_DIR, exist_ok=True)

# -------------------------------------------------------------
# 1. NEW SMARTPHONES DATASET
# -------------------------------------------------------------
def generate_new_smartphones_dataset():
    print("Generating sample_new_smartphones.csv...")
    
    brands_data = {
        "Apple": {
            "models": ["iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16 Plus", "iPhone 16", "iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15", "iPhone 14"],
            "processors": ["Apple A18 Pro", "Apple A18", "Apple A17 Pro", "Apple A16 Bionic"],
            "nm": 3,
            "base_price": 79900,
            "tier_multiplier": 1.45
        },
        "Samsung": {
            "models": ["Galaxy S25 Ultra", "Galaxy S25+", "Galaxy S25", "Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S24", "Galaxy Z Fold 6", "Galaxy Z Flip 6", "Galaxy A55"],
            "processors": ["Snapdragon 8 Elite", "Snapdragon 8 Gen 3", "Exynos 2400", "Exynos 1480"],
            "nm": 3,
            "base_price": 42000,
            "tier_multiplier": 1.35
        },
        "OnePlus": {
            "models": ["OnePlus 13", "OnePlus 12", "OnePlus 12R", "OnePlus Open", "OnePlus Nord 4"],
            "processors": ["Snapdragon 8 Elite", "Snapdragon 8 Gen 3", "Snapdragon 8 Gen 2", "Snapdragon 7+ Gen 3"],
            "nm": 3,
            "base_price": 32999,
            "tier_multiplier": 1.25
        },
        "Google Pixel": {
            "models": ["Pixel 9 Pro XL", "Pixel 9 Pro", "Pixel 9", "Pixel 8 Pro", "Pixel 8a"],
            "processors": ["Google Tensor G4", "Google Tensor G3"],
            "nm": 4,
            "base_price": 52999,
            "tier_multiplier": 1.30
        },
        "Xiaomi": {
            "models": ["Xiaomi 15 Pro", "Xiaomi 15", "Xiaomi 14 Ultra", "Redmi Note 14 Pro+", "Xiaomi 14 Civi"],
            "processors": ["Snapdragon 8 Elite", "Snapdragon 8 Gen 3", "Dimensity 7300-Ultra", "Snapdragon 8s Gen 3"],
            "nm": 3,
            "base_price": 28999,
            "tier_multiplier": 1.22
        },
        "Nothing": {
            "models": ["Nothing Phone (3)", "Nothing Phone (2)", "Nothing Phone (2a) Plus", "Nothing Phone (2a)"],
            "processors": ["Snapdragon 8s Gen 4", "Snapdragon 8+ Gen 1", "Dimensity 7350 Pro", "Dimensity 7200 Pro"],
            "nm": 4,
            "base_price": 23999,
            "tier_multiplier": 1.18
        },
        "Vivo": {
            "models": ["Vivo X200 Pro", "Vivo X100 Pro", "Vivo V40 Pro", "Vivo T3 Ultra"],
            "processors": ["Dimensity 9400", "Dimensity 9300", "Dimensity 9200+", "Dimensity 9200"],
            "nm": 3,
            "base_price": 31999,
            "tier_multiplier": 1.28
        }
    }

    records = []
    
    for brand, info in brands_data.items():
        for model in info["models"]:
            for ram in [8, 12, 16]:
                for storage in [128, 256, 512, 1024]:
                    # Filter out unrealistic low/high pairings
                    if ram == 8 and storage == 1024:
                        continue
                    if ram == 16 and storage == 128:
                        continue

                    proc = random.choice(info["processors"])
                    is_pro_ultra = any(keyword in model.lower() for keyword in ["pro", "ultra", "fold", "open"])
                    
                    screen_size = 6.8 if is_pro_ultra else 6.36
                    battery = random.choice([4500, 4800, 5000, 5400, 6000]) if not brand == "Apple" else random.choice([3500, 4400, 4685])
                    camera_mp = 200 if "ultra" in model.lower() else (48 if brand == "Apple" else 50)
                    
                    # Compute realistic launch price
                    brand_premium = 1.35 if brand == "Apple" else (1.20 if brand == "Samsung" else 1.05)
                    ram_addon = (ram - 8) * 3500
                    storage_addon = ((storage - 128) / 128) * 7500
                    pro_addon = 35000 if is_pro_ultra else 0
                    
                    noise = random.randint(-1500, 1500)
                    launch_msrp = int(info["base_price"] * brand_premium + ram_addon + storage_addon + pro_addon + noise)
                    launch_msrp = round(launch_msrp / 100) * 100
                    
                    records.append({
                        "brand": brand,
                        "model": model,
                        "ram_gb": ram,
                        "storage_gb": storage,
                        "processor": proc,
                        "lithography_nm": info["nm"],
                        "screen_size_inches": screen_size,
                        "battery_mah": battery,
                        "camera_primary_mp": camera_mp,
                        "has_5g": 1,
                        "launch_msrp": launch_msrp
                    })

    df = pd.DataFrame(records)
    output_path = os.path.join(DATASET_DIR, "sample_new_smartphones.csv")
    df.to_csv(output_path, index=False)
    print(f"-> Saved {len(df)} records to {output_path}")

# -------------------------------------------------------------
# 2. USED SMARTPHONE RESALE DATASET
# -------------------------------------------------------------
def generate_used_resale_dataset():
    print("Generating sample_used_resale_market.csv...")
    
    brands = ["Apple", "Samsung", "OnePlus", "Google Pixel", "Xiaomi", "Nothing", "Vivo"]
    conditions = ["excellent", "good", "fair", "poor"]
    warranties = ["active", "expired", "applecare"]
    screens = ["flawless", "replaced", "cracked"]
    
    records = []
    
    for _ in range(450):
        brand = random.choice(brands)
        purchase_year = random.choice([2022, 2023, 2024, 2025])
        age_months = (2026 - purchase_year) * 12 + random.randint(1, 10)
        age_years = age_months / 12.0
        
        # Original price distribution by brand
        if brand == "Apple":
            orig_price = random.choice([79900, 89900, 119900, 129900, 144900, 159900])
            annual_depr = 0.14
        elif brand == "Samsung":
            orig_price = random.choice([69999, 79999, 109999, 124999, 134999, 164999])
            annual_depr = 0.20
        elif brand == "OnePlus":
            orig_price = random.choice([39999, 49999, 64999, 69999])
            annual_depr = 0.22
        elif brand == "Google Pixel":
            orig_price = random.choice([59999, 79999, 106999, 124999])
            annual_depr = 0.23
        else:
            orig_price = random.choice([29999, 39999, 49999, 64999])
            annual_depr = 0.25

        battery_health = max(55, min(100, int(100 - (age_months * 0.7) + random.randint(-4, 4))))
        condition = random.choice(conditions)
        warranty = "applecare" if (brand == "Apple" and random.random() < 0.25) else random.choice(["active", "expired"])
        if age_months > 12 and warranty == "active":
            warranty = "expired"
        
        screen = random.choice(screens) if random.random() < 0.3 else "flawless"
        
        # Calculate realistic resale price
        base_depreciated = orig_price * ((1.0 - annual_depr) ** age_years)
        
        cond_mult = {"excellent": 1.08, "good": 0.98, "fair": 0.85, "poor": 0.68}[condition]
        batt_mult = 1.03 if battery_health >= 95 else (1.0 if battery_health >= 85 else (0.92 if battery_health >= 75 else 0.82))
        screen_mult = {"flawless": 1.0, "replaced": 0.87, "cracked": 0.64}[screen]
        warr_mult = 1.08 if warranty in ["active", "applecare"] else 0.98
        
        noise = random.uniform(0.97, 1.03)
        resale_price = int(base_depreciated * cond_mult * batt_mult * screen_mult * warr_mult * noise)
        resale_price = round(resale_price / 100) * 100
        
        records.append({
            "brand": brand,
            "original_price": orig_price,
            "purchase_year": purchase_year,
            "age_months": age_months,
            "battery_health": battery_health,
            "condition": condition,
            "warranty_status": warranty,
            "screen_status": screen,
            "resale_price": resale_price
        })

    df = pd.DataFrame(records)
    output_path = os.path.join(DATASET_DIR, "sample_used_resale_market.csv")
    df.to_csv(output_path, index=False)
    print(f"-> Saved {len(df)} records to {output_path}")

# -------------------------------------------------------------
# 3. FUTURE PRICE FORECASTING DATASET
# -------------------------------------------------------------
def generate_future_forecast_dataset():
    print("Generating sample_historical_trajectories.csv...")
    
    records = []
    brands = ["Apple", "Samsung", "OnePlus", "Google Pixel", "Xiaomi", "Nothing", "Vivo"]
    lifecycles = ["early", "mid", "refresh", "post"]
    horizons = [1, 3, 6, 12]
    
    for _ in range(400):
        brand = random.choice(brands)
        baseline_price = random.choice([35000, 48000, 62000, 74500, 89000, 114000, 138000])
        horizon = random.choice(horizons)
        lifecycle = random.choice(lifecycles)
        volatility = random.randint(1, 10)
        
        # Monthly decay rate
        brand_decay = {"Apple": 0.011, "Samsung": 0.016, "OnePlus": 0.018, "Google Pixel": 0.019, "Xiaomi": 0.022, "Nothing": 0.019, "Vivo": 0.021}[brand]
        lifecycle_factor = {"early": 0.85, "mid": 1.0, "refresh": 1.45, "post": 1.2}[lifecycle]
        vol_factor = 1.0 + (volatility - 3) * 0.02
        
        effective_monthly_decay = brand_decay * lifecycle_factor * vol_factor
        total_retention = (1.0 - effective_monthly_decay) ** horizon
        
        noise = random.uniform(0.98, 1.02)
        future_price = int(baseline_price * total_retention * noise)
        future_price = round(future_price / 100) * 100
        
        depreciation_pct = round(((baseline_price - future_price) / baseline_price) * 100, 2)
        
        records.append({
            "brand": brand,
            "baseline_price": baseline_price,
            "horizon_months": horizon,
            "lifecycle_stage": lifecycle,
            "volatility_index": volatility,
            "future_price": future_price,
            "depreciation_pct": depreciation_pct
        })

    df = pd.DataFrame(records)
    output_path = os.path.join(DATASET_DIR, "sample_historical_trajectories.csv")
    df.to_csv(output_path, index=False)
    print(f"-> Saved {len(df)} records to {output_path}")

if __name__ == "__main__":
    generate_new_smartphones_dataset()
    generate_used_resale_dataset()
    generate_future_forecast_dataset()
    print("All datasets generated successfully in", DATASET_DIR)
