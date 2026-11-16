"""
PhoneSense AI - End-to-End Integration Audit Script
Comprehensive test runner exercising:
1. Frontend & Backend Connectivity & CORS
2. Prediction Workflows across all 3 modes
3. MongoDB Persistence & History Retrieval (filtering, pagination, single lookup)
4. Other Pages & Endpoints (Phones, Compare, Trends)
5. Error Handling & Edge Cases (Invalid inputs, 422, 404, Offline DB fallback)
"""

import sys
import os
import json
from datetime import datetime, timezone

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from fastapi.testclient import TestClient
from app.main import app
from app.database.connection import db_manager

def run_e2e_audit():
    audit_report = {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "tests_total": 0,
        "tests_passed": 0,
        "tests_failed": 0,
        "bugs_discovered": [],
    }

    def log_test(name, passed, details=""):
        audit_report["tests_total"] += 1
        if passed:
            audit_report["tests_passed"] += 1
            print(f"  [PASS] {name}")
        else:
            audit_report["tests_failed"] += 1
            audit_report["bugs_discovered"].append({"test": name, "details": details})
            print(f"  [FAIL] {name} - Details: {details}")

    print("=" * 70)
    print("PHONESENSE AI - E2E INTEGRATION AUDIT RUNNER")
    print("=" * 70)

    with TestClient(app) as client:
        # =====================================================================
        # TASK 1: Frontend & Backend Connectivity, CORS & Environment
        # =====================================================================
        print("\n--- TASK 1: Frontend & Backend Connectivity & CORS ---")

        # 1.1 Health endpoint
        res = client.get("/api/health")
        log_test("GET /api/health responds with HTTP 200", res.status_code == 200, f"Status: {res.status_code}")
        health = res.json()
        log_test("System health status is 'online'", health.get("status") == "online")
        models_dict = health.get("models_loaded", {})
        log_test(
            f"All 3 ML models loaded in backend ({len([m for m, v in models_dict.items() if v])}/3 online)",
            all(models_dict.values())
        )
        log_test("Database connected status reported", "database_connected" in health)

        # 1.2 CORS Headers verification
        cors_req_headers = {
            "Origin": "http://localhost:5173",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "Content-Type",
        }
        cors_res = client.options("/api/predict/new", headers=cors_req_headers)
        has_cors_allow_origin = "access-control-allow-origin" in cors_res.headers
        log_test("CORS Preflight OPTIONS returns Access-Control-Allow-Origin header", has_cors_allow_origin, f"Headers: {cors_res.headers}")

        get_cors_res = client.get("/api/phones", headers={"Origin": "http://localhost:5173"})
        log_test(
            "CORS GET response allows origin http://localhost:5173",
            get_cors_res.headers.get("access-control-allow-origin") in ["*", "http://localhost:5173"]
        )

        # =====================================================================
        # TASK 2: Prediction Workflows (All 3 Modes) & UI Data Contract Match
        # =====================================================================
        print("\n--- TASK 2: Prediction Workflows (New, Used, Future) ---")

        required_result_keys = [
            "fairMarket", "quickClearing", "peakRetail", "confidence",
            "reliabilityText", "factors", "verdict", "verdictBadge"
        ]

        # 2.1 Mode 1: New Smartphone Price Prediction
        new_req = {
            "brand": "Apple",
            "model": "iPhone 16 Pro",
            "ram": "8GB",
            "storage": "256GB",
            "soc": "Apple A18 Pro",
            "msrp": 119900,
            "hasBankDiscount": True
        }
        res_new = client.post("/api/predict/new", json=new_req)
        log_test("POST /api/predict/new returns HTTP 200", res_new.status_code == 200)
        data_new = res_new.json()

        has_all_keys_new = all(k in data_new for k in required_result_keys)
        log_test("New prediction response matches React UI PredictionResultCard data contract", has_all_keys_new)
        log_test("New prediction includes unique prediction_id", bool(data_new.get("prediction_id")))
        log_test("New prediction corridor is valid (quickClearing < fairMarket < peakRetail)", data_new["quickClearing"] < data_new["fairMarket"] < data_new["peakRetail"])
        log_test("New prediction applies bank discount appropriately", data_new.get("discountAmount", 0) > 0)

        # 2.2 Mode 2: Used Smartphone Resale Prediction
        used_req = {
            "brand": "Samsung",
            "model": "Galaxy S24 Ultra",
            "ram": "12GB",
            "storage": "256GB",
            "originalPrice": 129999,
            "purchaseYear": 2024,
            "condition": "excellent",
            "batteryHealth": 88,
            "warranty": "active",
            "screenStatus": "flawless"
        }
        res_used = client.post("/api/predict/used", json=used_req)
        log_test("POST /api/predict/used returns HTTP 200", res_used.status_code == 200)
        data_used = res_used.json()
        has_all_keys_used = all(k in data_used for k in required_result_keys)
        log_test("Used prediction response matches React UI PredictionResultCard data contract", has_all_keys_used)
        log_test("Used prediction verdictBadge is 'S-RANK LIQUIDITY'", data_used.get("verdictBadge") == "S-RANK LIQUIDITY")
        log_test("Used prediction includes dynamic battery factor", any("Battery" in f["name"] for f in data_used.get("factors", [])))

        # 2.3 Mode 3: Future Smartphone Price Prediction
        future_req = {
            "brand": "OnePlus",
            "model": "OnePlus 12",
            "baselinePrice": 64999,
            "horizon": "6m",
            "lifecycleStage": "mid",
            "volatilityIndex": 4
        }
        res_future = client.post("/api/predict/future", json=future_req)
        log_test("POST /api/predict/future returns HTTP 200", res_future.status_code == 200)
        data_future = res_future.json()
        has_all_keys_future = all(k in data_future for k in required_result_keys)
        log_test("Future prediction response matches React UI PredictionResultCard data contract", has_all_keys_future)
        log_test("Future prediction contains 5 timeline trajectory points", len(data_future.get("timelinePoints", [])) == 5)
        log_test("Future prediction contains horizonMonths=6 and calculated pctChange", data_future.get("horizonMonths") == 6 and data_future.get("pctChange") is not None)

        # =====================================================================
        # TASK 3: MongoDB Persistence & History Endpoints
        # =====================================================================
        print("\n--- TASK 3: MongoDB Persistence & Prediction History ---")

        # Execute a prediction to verify persistence
        test_pred_payload = {
            "brand": "Apple",
            "model": "iPhone 15 Pro",
            "ram": "8GB",
            "storage": "256GB",
            "originalPrice": 129900,
            "purchaseYear": 2023,
            "condition": "good",
            "batteryHealth": 84,
            "warranty": "expired",
            "screenStatus": "flawless"
        }
        pred_res = client.post("/api/predict/used", json=test_pred_payload)
        pred_json = pred_res.json()
        created_pred_id = pred_json.get("prediction_id")
        log_test(f"Prediction created with ID: {created_pred_id}", bool(created_pred_id))

        # Verify prediction history retrieval
        hist_res = client.get("/api/predictions/history?limit=10")
        log_test("GET /api/predictions/history returns HTTP 200", hist_res.status_code == 200)
        hist_data = hist_res.json()
        hist_items = hist_data.get("items", [])
        log_test("Prediction history contains saved prediction items", len(hist_items) > 0)

        # Check newest first order
        first_item = hist_items[0] if hist_items else {}
        log_test(
            "Newest prediction appears at the top of history",
            first_item.get("prediction_id") == created_pred_id,
            f"Top: {first_item.get('prediction_id')}, Expected: {created_pred_id}"
        )

        # Check all required collection schema fields
        history_schema_fields = [
            "prediction_id", "prediction_type", "input_features", "estimated_price",
            "minimum_price", "maximum_price", "factors", "model_version",
            "created_at", "data_source_type"
        ]
        has_all_schema_fields = all(f in first_item for f in history_schema_fields)
        log_test("Saved prediction record contains all 10 required schema fields", has_all_schema_fields)

        # Single prediction retrieval
        single_res = client.get(f"/api/predictions/{created_pred_id}")
        log_test(f"GET /api/predictions/{created_pred_id} returns HTTP 200", single_res.status_code == 200)
        single_data = single_res.json()
        log_test("Individual prediction retrieval matches created record", single_data.get("prediction_id") == created_pred_id)

        # Test prediction history filtering
        filter_res = client.get("/api/predictions/history?prediction_type=used")
        log_test("GET /api/predictions/history?prediction_type=used filters correctly", all(it.get("prediction_type") == "used" for it in filter_res.json().get("items", [])))

        # Test pagination
        paginated_res = client.get("/api/predictions/history?limit=2&skip=1")
        log_test("GET /api/predictions/history supports limit & skip pagination", len(paginated_res.json().get("items", [])) <= 2)

        # =====================================================================
        # TASK 4: Other Pages & Endpoints (Phones, Compare, Trends)
        # =====================================================================
        print("\n--- TASK 4: Other Pages & Endpoints ---")

        # 4.1 Phones Catalog
        phones_res = client.get("/api/phones")
        log_test("GET /api/phones returns HTTP 200", phones_res.status_code == 200)
        phones_data = phones_res.json()
        phones_count = phones_data.get("count", 0)
        log_test(f"Catalog returns {phones_count} verified handsets", phones_count >= 12)

        # Explore search & filtering
        search_res = client.get("/api/phones?search=galaxy")
        log_test("Search query 'galaxy' returns matching phones", len(search_res.json().get("items", [])) > 0)

        filter_brand_res = client.get("/api/phones?brand=Samsung&max_price=150000")
        log_test(
            "Filter by brand=Samsung and max_price=150000 returns valid filtered subset",
            all(p["brand"] == "Samsung" and p["marketPrice"] <= 150000 for p in filter_brand_res.json().get("items", []))
        )

        # 4.2 Compare endpoint
        compare_res = client.post("/api/compare", json={"phoneA_id": "iphone-16-pro", "phoneB_id": "samsung-galaxy-s25-ultra"})
        log_test("POST /api/compare returns HTTP 200", compare_res.status_code == 200)
        comp_data = compare_res.json()
        log_test(
            "Comparison returns phoneA, phoneB, winnerMap and recommendationVerdict",
            "phoneA" in comp_data and "phoneB" in comp_data and "winnerMap" in comp_data and "recommendationVerdict" in comp_data
        )

        # 4.3 Trends endpoint
        trends_res = client.get("/api/trends")
        log_test("GET /api/trends returns HTTP 200", trends_res.status_code == 200)
        trends_data = trends_res.json()
        log_test(
            "Trends returns historical, categories, rankings, and live market feed",
            all(k in trends_data for k in ["historical", "categories", "rankings", "feed"])
        )

        # =====================================================================
        # TASK 5: Error Handling & Resilience
        # =====================================================================
        print("\n--- TASK 5: Error Handling & Edge Cases ---")

        # 5.1 Invalid prediction inputs (HTTP 422)
        bad_msrp = client.post("/api/predict/new", json={"brand": "Apple", "model": "iPhone", "msrp": -1000})
        log_test("Negative MSRP returns HTTP 422 Unprocessable Entity", bad_msrp.status_code == 422)

        bad_battery = client.post("/api/predict/used", json={"brand": "Apple", "model": "iPhone", "originalPrice": 50000, "batteryHealth": 150})
        log_test("Battery health > 100 returns HTTP 422 Unprocessable Entity", bad_battery.status_code == 422)

        missing_fields = client.post("/api/predict/future", json={"brand": "Apple"})
        log_test("Missing required baselinePrice returns HTTP 422", missing_fields.status_code == 422)

        # 5.2 404 on invalid IDs
        not_found_phone = client.get("/api/phones/completely-non-existent-phone-xyz")
        log_test("GET non-existent phone ID returns HTTP 404", not_found_phone.status_code == 404)

        not_found_pred = client.get("/api/predictions/pred_non_existent_99999")
        log_test("GET non-existent prediction ID returns HTTP 404", not_found_pred.status_code == 404)

        # 5.3 Empty search results
        empty_search = client.get("/api/phones?search=quantum_phone_3000_unmatched")
        log_test(
            "Empty search returns HTTP 200 with 0 count items (clean empty state)",
            empty_search.status_code == 200 and empty_search.json().get("count") == 0
        )

        # 5.4 Database unavailable fallback simulation
        real_db = db_manager.db
        real_connected = db_manager.is_connected
        try:
            db_manager.db = None
            db_manager.is_connected = False
            
            offline_phone_res = client.get("/api/phones")
            log_test(
                "Catalog API gracefully serves local catalog when MongoDB is unavailable",
                offline_phone_res.status_code == 200 and offline_phone_res.json().get("count") >= 12
            )
            
            offline_pred_res = client.post("/api/predict/new", json=new_req)
            log_test(
                "Prediction API functions and generates prediction_id when MongoDB is unavailable",
                offline_pred_res.status_code == 200 and offline_pred_res.json().get("prediction_id") is not None
            )
            
            offline_hist_res = client.get("/api/predictions/history")
            log_test(
                "Prediction history seamlessly serves from in-memory fallback when MongoDB is unavailable",
                offline_hist_res.status_code == 200
            )
        finally:
            db_manager.db = real_db
            db_manager.is_connected = real_connected

    print("\n" + "=" * 70)
    print(f"AUDIT EXECUTION SUMMARY: {audit_report['tests_passed']} / {audit_report['tests_total']} tests passed ({(audit_report['tests_passed'] / audit_report['tests_total']) * 100:.1f}%)")
    print("=" * 70)

    if audit_report["tests_failed"] > 0:
        print(f"\n[WARNING] {audit_report['tests_failed']} tests failed. See details above.")
        sys.exit(1)
    else:
        print("\n[SUCCESS] All E2E integration test assertions PASSED!")

if __name__ == "__main__":
    run_e2e_audit()
