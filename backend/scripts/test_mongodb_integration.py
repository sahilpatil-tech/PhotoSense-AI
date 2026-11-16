"""
PhoneSense AI - MongoDB Integration Test Suite
Validates:
1. MongoDB Connection & Diagnostic Reporting
2. Smartphone Insertion, Upsert Idempotency (no duplicates), and Query Retrieval
3. Prediction History Storage with Full Schema
4. Prediction History Retrieval (Newest first, Pagination, Single Item Lookup & 404)
5. Database Unavailable / Offline Fallback Resilience
6. Full Verification of All Three Prediction Endpoints
"""

import sys
import os
import asyncio
from datetime import datetime, timezone

# Ensure backend directory is in sys.path
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from fastapi.testclient import TestClient
from app.main import app
from app.database.connection import db_manager, connect_to_mongo, get_database, get_db_status
from app.services.phone_service import seed_database_if_empty, get_all_phones, get_phone_by_id, insert_smartphone
from app.services.prediction_service import get_prediction_history, get_prediction_by_id

def run_mongodb_tests():
    print("=" * 70)
    print("PHONESENSE AI - MONGODB INTEGRATION TEST SUITE")
    print("=" * 70)

    total_tests = 0
    passed_tests = 0

    def assert_test(condition, name, details=""):
        nonlocal total_tests, passed_tests
        total_tests += 1
        if condition:
            passed_tests += 1
            print(f"  [PASS] {name}")
        else:
            print(f"  [FAIL] {name} - Details: {details}")

    with TestClient(app) as client:
        # -------------------------------------------------------------
        # 1. MongoDB Connection & Status Verification
        # -------------------------------------------------------------
        print("\n--- 1. Testing MongoDB Connection & Status ---")
        health_res = client.get("/api/health")
        assert_test(health_res.status_code == 200, "GET /api/health returns HTTP 200")
        health_data = health_res.json()
        assert_test(health_data.get("status") == "online", "System status is 'online'")
        assert_test("database_connected" in health_data, "'database_connected' field reported")
        
        db_status = health_data.get("database_info", {})
        assert_test("database_name" in db_status, "Database name reported in diagnostic status")
        assert_test("password" not in db_status.get("configured_uri", "").lower(), "Database URI is safely masked without password exposure")
        print(f"       -> MongoDB Connected: {health_data.get('database_connected')} (DB: {db_status.get('database_name')})")

        # -------------------------------------------------------------
        # 2. Smartphone Insertion, Seeding & Retrieval
        # -------------------------------------------------------------
        print("\n--- 2. Testing Smartphone Insertion, Seeding & Retrieval ---")
        phones_res = client.get("/api/phones")
        assert_test(phones_res.status_code == 200, "GET /api/phones returns HTTP 200")
        phones_data = phones_res.json()
        initial_count = phones_data.get("count", 0)
        assert_test(initial_count >= 12, f"Smartphones retrieved from database/fallback: {initial_count} items")

        # Verify schema of returned smartphones (required fields)
        sample_phone = phones_data.get("items", [])[0]
        assert_test("brand" in sample_phone, "Smartphone contains 'brand'")
        assert_test("model" in sample_phone or "name" in sample_phone, "Smartphone contains 'model'/'name'")
        assert_test("ram" in sample_phone, "Smartphone contains 'ram'")
        assert_test("storage" in sample_phone, "Smartphone contains 'storage'")
        assert_test("chipset" in sample_phone or "processor" in sample_phone, "Smartphone contains 'processor'/'chipset'")
        assert_test("year" in sample_phone or "launch_year" in sample_phone, "Smartphone contains 'year'/'launch_year'")

        # Test Idempotent Seeding (run seed again, ensure count does NOT double)
        asyncio.run(seed_database_if_empty())
        phones_res_after_seed = client.get("/api/phones")
        assert_test(
            phones_res_after_seed.json().get("count") == initial_count,
            "Re-seeding database does NOT create duplicate smartphones (Idempotency Verified)"
        )

        # Single phone lookup
        phone_single_res = client.get("/api/phones/iphone-16-pro")
        assert_test(phone_single_res.status_code == 200, "GET /api/phones/iphone-16-pro returns HTTP 200")
        assert_test(phone_single_res.json().get("brand") == "Apple", "Single phone brand matches 'Apple'")

        # -------------------------------------------------------------
        # 3. Prediction History Storage with Complete Schema
        # -------------------------------------------------------------
        print("\n--- 3. Testing Prediction Storage (New, Used, Future) ---")
        # 3A. Predict New
        new_payload = {
            "brand": "Apple",
            "model": "iPhone 16 Pro",
            "ram": "8GB",
            "storage": "256GB",
            "soc": "Apple A18 Pro",
            "msrp": 119900,
            "hasBankDiscount": True
        }
        res_new = client.post("/api/predict/new", json=new_payload)
        assert_test(res_new.status_code == 200, "POST /api/predict/new returns HTTP 200")
        new_data = res_new.json()
        new_pred_id = new_data.get("prediction_id")
        assert_test(new_pred_id is not None and new_pred_id.startswith("pred_"), f"Prediction ID generated: {new_pred_id}")

        # 3B. Predict Used
        used_payload = {
            "brand": "Samsung",
            "model": "Galaxy S24 Ultra",
            "ram": "12GB",
            "storage": "256GB",
            "originalPrice": 129999,
            "purchaseYear": 2024,
            "condition": "excellent",
            "batteryHealth": 90,
            "warranty": "active",
            "screenStatus": "flawless"
        }
        res_used = client.post("/api/predict/used", json=used_payload)
        assert_test(res_used.status_code == 200, "POST /api/predict/used returns HTTP 200")
        used_pred_id = res_used.json().get("prediction_id")
        assert_test(used_pred_id is not None, f"Used Prediction ID generated: {used_pred_id}")

        # 3C. Predict Future
        future_payload = {
            "brand": "OnePlus",
            "model": "OnePlus 12",
            "baselinePrice": 64999,
            "horizon": "6m",
            "lifecycleStage": "mid",
            "volatilityIndex": 3
        }
        res_future = client.post("/api/predict/future", json=future_payload)
        assert_test(res_future.status_code == 200, "POST /api/predict/future returns HTTP 200")
        future_pred_id = res_future.json().get("prediction_id")
        assert_test(future_pred_id is not None, f"Future Prediction ID generated: {future_pred_id}")

        # -------------------------------------------------------------
        # 4. Prediction History Retrieval Endpoints
        # -------------------------------------------------------------
        print("\n--- 4. Testing Prediction History Retrieval Endpoints ---")
        # GET /api/predictions/history
        history_res = client.get("/api/predictions/history?limit=10")
        assert_test(history_res.status_code == 200, "GET /api/predictions/history returns HTTP 200")
        history_data = history_res.json()
        assert_test(history_data.get("count", 0) >= 3, f"Prediction history contains at least 3 records (Found: {history_data.get('count')})")

        # Verify sorted newest first
        history_items = history_data.get("items", [])
        timestamps = [item.get("created_at") for item in history_items]
        is_sorted_desc = all(timestamps[i] >= timestamps[i+1] for i in range(len(timestamps)-1))
        assert_test(is_sorted_desc, "Prediction history is sorted by newest first (created_at DESC)")

        # Verify required schema on retrieved prediction item
        first_item = history_items[0]
        assert_test("prediction_id" in first_item, "History record contains 'prediction_id'")
        assert_test("prediction_type" in first_item, "History record contains 'prediction_type'")
        assert_test("input_features" in first_item, "History record contains 'input_features'")
        assert_test("estimated_price" in first_item, "History record contains 'estimated_price'")
        assert_test("minimum_price" in first_item, "History record contains 'minimum_price'")
        assert_test("maximum_price" in first_item, "History record contains 'maximum_price'")
        assert_test("factors" in first_item, "History record contains 'factors'")
        assert_test("model_version" in first_item, "History record contains 'model_version'")
        assert_test("created_at" in first_item, "History record contains 'created_at'")
        assert_test("data_source_type" in first_item, "History record contains 'data_source_type'")

        # GET /api/predictions/{prediction_id}
        single_pred_res = client.get(f"/api/predictions/{new_pred_id}")
        assert_test(single_pred_res.status_code == 200, f"GET /api/predictions/{new_pred_id} returns HTTP 200")
        assert_test(single_pred_res.json().get("prediction_id") == new_pred_id, "Retrieved prediction ID matches requested ID")

        # 404 test on invalid prediction ID
        not_found_res = client.get("/api/predictions/pred_invalid_nonexistent_xyz")
        assert_test(not_found_res.status_code == 404, "GET /api/predictions/{non_existent} returns HTTP 404")

        # Filter history by type
        filter_history_res = client.get("/api/predictions/history?prediction_type=used")
        assert_test(filter_history_res.status_code == 200, "GET /api/predictions/history?prediction_type=used returns HTTP 200")
        assert_test(all(it["prediction_type"] == "used" for it in filter_history_res.json().get("items", [])), "All filtered history items are 'used'")

        # -------------------------------------------------------------
        # 5. Testing Database Unavailable / Offline Fallback Resilience
        # -------------------------------------------------------------
        print("\n--- 5. Testing Offline / Database Unavailable Fallback Resilience ---")
        # Temporarily simulate DB disconnect
        real_db = db_manager.db
        real_connected = db_manager.is_connected
        try:
            db_manager.db = None
            db_manager.is_connected = False

            # Test phone retrieval fallback
            phones_offline_res = client.get("/api/phones")
            assert_test(phones_offline_res.status_code == 200, "GET /api/phones succeeds with local fallback when DB is disconnected")
            assert_test(phones_offline_res.json().get("count") >= 12, "All catalog phones served from local fallback")

            # Test prediction execution with DB offline (should save to in-memory store)
            pred_offline_res = client.post("/api/predict/new", json=new_payload)
            assert_test(pred_offline_res.status_code == 200, "POST /api/predict/new succeeds when DB is offline")
            offline_pred_id = pred_offline_res.json().get("prediction_id")
            assert_test(offline_pred_id is not None, "Prediction ID still generated during offline mode")

            # Test history retrieval with DB offline (should serve from in-memory store)
            history_offline_res = client.get("/api/predictions/history")
            assert_test(history_offline_res.status_code == 200, "GET /api/predictions/history succeeds with in-memory fallback when DB is offline")
            assert_test(len(history_offline_res.json().get("items", [])) > 0, "In-memory history items returned when DB is offline")

            # Single lookup from in-memory
            single_offline_res = client.get(f"/api/predictions/{offline_pred_id}")
            assert_test(single_offline_res.status_code == 200, "GET /api/predictions/{id} retrieves record from in-memory store when DB is offline")
        finally:
            # Restore live connection state
            db_manager.db = real_db
            db_manager.is_connected = real_connected

        # -------------------------------------------------------------
        # 6. Existing Three Prediction Endpoints Verification
        # -------------------------------------------------------------
        print("\n--- 6. Verifying Existing Three Prediction Endpoints ---")
        # Verify Model 1 outputs
        p1 = client.post("/api/predict/new", json=new_payload).json()
        assert_test(p1.get("fairMarket") > 0 and p1.get("quickClearing") < p1.get("peakRetail"), "Model 1 (New) computes valid price corridor")
        assert_test(len(p1.get("factors", [])) == 5, "Model 1 attaches 5 factor attributions")

        # Verify Model 2 outputs
        p2 = client.post("/api/predict/used", json=used_payload).json()
        assert_test(p2.get("fairMarket") > 0 and p2.get("verdictBadge") == "S-RANK LIQUIDITY", "Model 2 (Used) computes valid resale valuation & liquidity badge")
        assert_test(p2.get("confidence") > 90.0, "Model 2 confidence is computed")

        # Verify Model 3 outputs
        p3 = client.post("/api/predict/future", json=future_payload).json()
        assert_test(len(p3.get("timelinePoints", [])) == 5, "Model 3 (Future) returns 5-point trajectory timeline")
        assert_test(p3.get("pctChange") is not None, "Model 3 returns pctChange delta")

    print("\n" + "=" * 70)
    print(f"MONGODB INTEGRATION RESULTS: {passed_tests} / {total_tests} passed ({(passed_tests/total_tests)*100:.1f}%)")
    print("=" * 70)

    if passed_tests < total_tests:
        sys.exit(1)

if __name__ == "__main__":
    run_mongodb_tests()
