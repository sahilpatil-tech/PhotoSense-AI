"""
End-to-End API Test Suite for PhoneSense AI Platform
Runs with TestClient to verify all routes, schemas, ML predictions, and error handling.
"""

import sys
import os
import json

# Ensure backend directory is in python path
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from fastapi.testclient import TestClient
from app.main import app

def run_tests():
    print("=" * 60)
    print("PHONESENSE AI - BACKEND ENDPOINT TEST SUITE")
    print("=" * 60)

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
        # 1. GET /api/health
        print("\n--- 1. Testing System Health & Telemetry ---")
        res = client.get("/api/health")
        assert_test(res.status_code == 200, "GET /api/health returns HTTP 200", f"Status: {res.status_code}")
        data = res.json()
        assert_test(data.get("status") == "online", "Health status is 'online'")
        models = data.get("models_loaded", {})
        assert_test(models.get("new_price_model") is True, "New Price ML Model is loaded")
        assert_test(models.get("used_resale_model") is True, "Used Resale ML Model is loaded")
        assert_test(models.get("future_forecast_model") is True, "Future Forecast ML Model is loaded")

    # 2. GET /api/phones
    print("\n--- 2. Testing Smartphone Catalog List & Filters ---")
    res = client.get("/api/phones")
    assert_test(res.status_code == 200, "GET /api/phones returns HTTP 200")
    data = res.json()
    assert_test(data.get("total", 0) >= 12, "Catalog contains at least 12 smartphones")
    assert_test(len(data.get("items", [])) >= 12, "List items returned properly")

    # Filter by brand
    res_apple = client.get("/api/phones?brand=Apple")
    assert_test(res_apple.status_code == 200, "GET /api/phones?brand=Apple returns HTTP 200")
    apple_data = res_apple.json()
    assert_test(all(p["brand"] == "Apple" for p in apple_data.get("items", [])), "All returned phones are Apple")

    # Search query
    res_search = client.get("/api/phones?search=ultra")
    assert_test(res_search.status_code == 200, "GET /api/phones?search=ultra returns HTTP 200")
    search_data = res_search.json()
    assert_test(len(search_data.get("items", [])) > 0, "Search for 'ultra' returns matching phones")

    # 3. GET /api/phones/{phone_id}
    print("\n--- 3. Testing Single Smartphone Fetch & 404 Error ---")
    res_phone = client.get("/api/phones/iphone-16-pro")
    assert_test(res_phone.status_code == 200, "GET /api/phones/iphone-16-pro returns HTTP 200")
    phone_data = res_phone.json()
    assert_test("iPhone 16 Pro" in phone_data.get("name", ""), "Correct phone retrieved (iPhone 16 Pro)")

    # 404 test
    res_404 = client.get("/api/phones/non-existent-device-xyz")
    assert_test(res_404.status_code == 404, "GET non-existent phone returns HTTP 404")

    # 4. POST /api/predict/new
    print("\n--- 4. Testing New Smartphone Price Prediction ---")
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
    new_res_data = res_new.json()
    assert_test(new_res_data.get("mode") == "new", "Response mode is 'new'")
    assert_test(new_res_data.get("fairMarket") > 0, f"fairMarket value is valid: ₹{new_res_data.get('fairMarket')}")
    assert_test(new_res_data.get("quickClearing") < new_res_data.get("fairMarket"), "quickClearing < fairMarket corridor")
    assert_test(new_res_data.get("peakRetail") > new_res_data.get("fairMarket"), "peakRetail > fairMarket corridor")
    assert_test(len(new_res_data.get("factors", [])) > 0, "Attribution factors are returned")
    assert_test(new_res_data.get("modelMetrics") is not None, "Real ML evaluation metrics attached")

    # Validation error test
    res_new_bad = client.post("/api/predict/new", json={"brand": "Apple", "model": "iPhone", "msrp": -500})
    assert_test(res_new_bad.status_code == 422, "POST /api/predict/new with negative MSRP returns HTTP 422")

    # 5. POST /api/predict/used
    print("\n--- 5. Testing Used Smartphone Resale Valuation ---")
    used_payload = {
        "brand": "Samsung",
        "model": "Galaxy S24 Ultra",
        "ram": "12GB",
        "storage": "256GB",
        "originalPrice": 129999,
        "purchaseYear": 2024,
        "condition": "excellent",
        "batteryHealth": 91,
        "warranty": "active",
        "screenStatus": "flawless"
    }
    res_used = client.post("/api/predict/used", json=used_payload)
    assert_test(res_used.status_code == 200, "POST /api/predict/used returns HTTP 200")
    used_res_data = res_used.json()
    assert_test(used_res_data.get("mode") == "used", "Response mode is 'used'")
    assert_test(used_res_data.get("fairMarket") > 0, f"resale fairMarket is valid: ₹{used_res_data.get('fairMarket')}")
    assert_test(used_res_data.get("verdictBadge") == "S-RANK LIQUIDITY", "Correct verdict badge returned")
    assert_test(used_res_data.get("modelMetrics") is not None, "Used resale ML metrics attached")

    # Validation error test (battery > 100)
    res_used_bad = client.post("/api/predict/used", json={
        "brand": "Samsung",
        "model": "S24",
        "originalPrice": 100000,
        "batteryHealth": 150
    })
    assert_test(res_used_bad.status_code == 422, "POST /api/predict/used with battery > 100 returns HTTP 422")

    # 6. POST /api/predict/future
    print("\n--- 6. Testing Future Price Forecasting ---")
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
    future_res_data = res_future.json()
    assert_test(future_res_data.get("mode") == "future", "Response mode is 'future'")
    assert_test(len(future_res_data.get("timelinePoints", [])) == 5, "5 timeline curve points returned")
    assert_test(future_res_data.get("horizonMonths") == 6, "Horizon months matches 6")
    assert_test(future_res_data.get("pctChange") is not None, "pctChange percentage computed")

    # 7. POST /api/compare
    print("\n--- 7. Testing Device Confrontation / Compare ---")
    compare_payload = {
        "phoneA_id": "iphone-16-pro",
        "phoneB_id": "samsung-galaxy-s25-ultra"
    }
    res_compare = client.post("/api/compare", json=compare_payload)
    assert_test(res_compare.status_code == 200, "POST /api/compare returns HTTP 200")
    compare_data = res_compare.json()
    assert_test("iPhone 16 Pro" in compare_data.get("phoneA", {}).get("name", ""), "phoneA matches")
    assert_test(compare_data.get("phoneB", {}).get("name") == "Samsung Galaxy S25 Ultra", "phoneB matches")
    assert_test("overall" in compare_data.get("winnerMap", {}), "winnerMap includes overall evaluation")
    assert_test(len(compare_data.get("recommendationVerdict", "")) > 10, "Verdict string returned")

    # 8. GET /api/trends
    print("\n--- 8. Testing Market Trends & Telemetry Index ---")
    res_trends = client.get("/api/trends")
    assert_test(res_trends.status_code == 200, "GET /api/trends returns HTTP 200")
    trends_data = res_trends.json()
    assert_test(len(trends_data.get("historical", [])) == 12, "12 historical months data points returned")
    assert_test(len(trends_data.get("categories", [])) == 7, "7 category depreciation milestone points returned")
    assert_test(len(trends_data.get("rankings", [])) >= 5, "Brand retention rankings returned")
    assert_test(len(trends_data.get("feed", [])) >= 5, "Live telemetry market feed returned")

    print("\n" + "=" * 60)
    print(f"TEST RESULTS: {passed_tests} / {total_tests} passed ({(passed_tests/total_tests)*100:.1f}%)")
    print("=" * 60)

    if passed_tests < total_tests:
        sys.exit(1)

if __name__ == "__main__":
    run_tests()
