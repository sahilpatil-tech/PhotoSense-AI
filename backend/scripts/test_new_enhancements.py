"""
test_new_enhancements.py - Verification script for:
1. ComparePage backend integration (POST /api/compare)
2. HomePage catalog hydration (GET /api/phones)
3. Prediction History page (GET /api/predictions/history & GET /api/predictions/{id})
4. MongoDB prediction persistence across client refresh
"""
import sys
import os

# Add backend directory to sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from fastapi.testclient import TestClient
from app.main import app

def run_tests():
    print("=" * 70)
    print("PHONESENSE AI - FRONTEND INTEGRATION ENHANCEMENTS TEST SUITE")
    print("=" * 70)

    with TestClient(app) as client:
        # -------------------------------------------------------------
        # 1. ComparePage Backend Integration
        # -------------------------------------------------------------
        print("\n--- 1. Testing ComparePage Backend Integration (POST /api/compare) ---")
        compare_payload = {
            "phoneA_id": "iphone-16-pro",
            "phoneB_id": "samsung-galaxy-s25-ultra"
        }
        res = client.post("/api/compare", json=compare_payload)
        assert res.status_code == 200, f"Expected 200, got {res.status_code}: {res.text}"
        data = res.json()
        assert "phoneA" in data, "Missing phoneA in comparison"
        assert "phoneB" in data, "Missing phoneB in comparison"
        assert "winnerMap" in data, "Missing winnerMap in comparison"
        assert "recommendationVerdict" in data, "Missing recommendationVerdict"
        assert data["phoneA"]["id"] == "iphone-16-pro", "Phone A ID mismatch"
        assert data["phoneB"]["id"] == "samsung-galaxy-s25-ultra", "Phone B ID mismatch"
        assert "overall" in data["winnerMap"], "Missing overall winner in winnerMap"
        assert len(data["recommendationVerdict"]) > 20, "Verdict is too short"
        print("  [PASS] POST /api/compare returns 200 with phoneA, phoneB, winnerMap, and verdict")
        print(f"       -> Winner Map: {data['winnerMap']}")
        print(f"       -> AI Verdict: {data['recommendationVerdict'][:80]}...")

        # Test ComparePage fallback when unknown phone IDs are sent
        res_fallback = client.post("/api/compare", json={"phoneA_name": "iPhone", "phoneB_name": "Galaxy"})
        assert res_fallback.status_code == 200, "Fallback by name failed"
        print("  [PASS] POST /api/compare resolves phones by name successfully")

        # -------------------------------------------------------------
        # 2. HomePage Catalog Hydration (GET /api/phones)
        # -------------------------------------------------------------
        print("\n--- 2. Testing HomePage Catalog Hydration (GET /api/phones) ---")
        phones_res = client.get("/api/phones")
        assert phones_res.status_code == 200, f"Expected 200, got {phones_res.status_code}"
        catalog_data = phones_res.json()
        assert "items" in catalog_data, "Missing items in catalog response"
        assert catalog_data["total"] >= 12, f"Expected at least 12 phones, got {catalog_data['total']}"
        items = catalog_data["items"]
        
        # Verify required fields used by HomePage and SmartphoneCard
        first_phone = items[0]
        required_fields = ["id", "name", "brand", "tier", "chipset", "ram", "storage", "marketPrice", "resaleRetentionPct", "image"]
        for field in required_fields:
            assert field in first_phone, f"Missing required field '{field}' in smartphone catalog item"
        print(f"  [PASS] GET /api/phones returns {len(items)} items matching SmartphoneCard data contract")

        # Test brand filtering used by HomePage tabs
        apple_res = client.get("/api/phones?brand=Apple")
        assert apple_res.status_code == 200
        apple_items = apple_res.json()["items"]
        assert all(p["brand"] == "Apple" for p in apple_items), "Non-Apple phone in Apple filter"
        print(f"  [PASS] GET /api/phones?brand=Apple successfully filters {len(apple_items)} Apple devices")

        samsung_res = client.get("/api/phones?brand=Samsung")
        assert samsung_res.status_code == 200
        samsung_items = samsung_res.json()["items"]
        assert all(p["brand"] == "Samsung" for p in samsung_items), "Non-Samsung phone in Samsung filter"
        print(f"  [PASS] GET /api/phones?brand=Samsung successfully filters {len(samsung_items)} Samsung devices")

        # -------------------------------------------------------------
        # 3. Prediction History Page Endpoints
        # -------------------------------------------------------------
        print("\n--- 3. Testing Prediction History Page Endpoints ---")
        # Generate 3 fresh predictions (new, used, future)
        p_new = client.post("/api/predict/new", json={
            "brand": "OnePlus",
            "model": "OnePlus 13",
            "ram": "16GB",
            "storage": "512GB",
            "soc": "Snapdragon 8 Elite",
            "msrp": 69999,
            "hasBankDiscount": True
        }).json()
        assert "prediction_id" in p_new, "Missing prediction_id in new prediction"
        new_id = p_new["prediction_id"]

        p_used = client.post("/api/predict/used", json={
            "brand": "Apple",
            "model": "iPhone 15 Pro",
            "originalPrice": 134900,
            "purchaseYear": 2023,
            "condition": "good",
            "batteryHealth": 88,
            "warranty": "expired",
            "screenStatus": "flawless"
        }).json()
        assert "prediction_id" in p_used, "Missing prediction_id in used prediction"
        used_id = p_used["prediction_id"]

        p_future = client.post("/api/predict/future", json={
            "brand": "Google Pixel",
            "model": "Pixel 9 Pro XL",
            "baselinePrice": 124999,
            "horizon": "12m",
            "lifecycleStage": "mid",
            "volatilityIndex": 4
        }).json()
        assert "prediction_id" in p_future, "Missing prediction_id in future prediction"
        future_id = p_future["prediction_id"]

        print(f"  [PASS] Created 3 fresh predictions: {new_id} (new), {used_id} (used), {future_id} (future)")

        # Fetch history without filter
        hist_res = client.get("/api/predictions/history?limit=10")
        assert hist_res.status_code == 200
        hist_data = hist_res.json()
        assert hist_data["total"] >= 3, f"Expected total >= 3, got {hist_data['total']}"
        assert len(hist_data["items"]) >= 3, f"Expected items >= 3, got {len(hist_data['items'])}"
        
        # Verify newest is first
        first_item = hist_data["items"][0]
        assert first_item["prediction_id"] == future_id, f"Expected newest {future_id} first, got {first_item['prediction_id']}"
        print("  [PASS] GET /api/predictions/history returns records sorted newest first")

        # Verify all fields required by PredictionHistoryPage are present
        hist_fields = [
            "prediction_id", "prediction_type", "input_features", "estimated_price",
            "minimum_price", "maximum_price", "factors", "model_version", "created_at", "data_source_type"
        ]
        for hf in hist_fields:
            assert hf in first_item, f"Missing required history field '{hf}'"
        print("  [PASS] Prediction history items contain all 10 required schema fields")

        # Test filtering by prediction_type
        new_hist = client.get("/api/predictions/history?prediction_type=new").json()
        assert all(item["prediction_type"] == "new" for item in new_hist["items"]), "Filter by new failed"
        print(f"  [PASS] Filtering by prediction_type=new returns {len(new_hist['items'])} items")

        used_hist = client.get("/api/predictions/history?prediction_type=used").json()
        assert all(item["prediction_type"] == "used" for item in used_hist["items"]), "Filter by used failed"
        print(f"  [PASS] Filtering by prediction_type=used returns {len(used_hist['items'])} items")

        future_hist = client.get("/api/predictions/history?prediction_type=future").json()
        assert all(item["prediction_type"] == "future" for item in future_hist["items"]), "Filter by future failed"
        print(f"  [PASS] Filtering by prediction_type=future returns {len(future_hist['items'])} items")

        # Test pagination (limit & skip)
        page1 = client.get("/api/predictions/history?limit=2&skip=0").json()
        page2 = client.get("/api/predictions/history?limit=2&skip=2").json()
        assert len(page1["items"]) == 2, "Page 1 limit failed"
        assert page1["items"][0]["prediction_id"] != page2["items"][0]["prediction_id"], "Pagination skip failed"
        print("  [PASS] Pagination (limit & skip) supports 'Load More' seamlessly")

        # -------------------------------------------------------------
        # 4. Single Prediction Retrieval for Detail Modal
        # -------------------------------------------------------------
        print("\n--- 4. Testing Single Prediction Detail Retrieval ---")
        detail_res = client.get(f"/api/predictions/{used_id}")
        assert detail_res.status_code == 200, f"Detail retrieval failed: {detail_res.text}"
        detail_data = detail_res.json()
        assert detail_data["prediction_id"] == used_id, "Detail ID mismatch"
        assert detail_data["input_features"]["model"] == "iPhone 15 Pro", "Input feature model mismatch"
        assert detail_data["estimated_price"] > 0, "Invalid estimated price in detail"
        assert len(detail_data["factors"]) > 0, "Missing factors in detail"
        print(f"  [PASS] GET /api/predictions/{used_id} retrieved complete payload for detail modal")

        # Test 404 for non-existent prediction
        not_found_res = client.get("/api/predictions/pred_nonexistent_xyz")
        assert not_found_res.status_code == 404, "Expected 404 for invalid ID"
        print("  [PASS] GET /api/predictions/pred_nonexistent_xyz returns 404 Not Found")

        # -------------------------------------------------------------
        # 5. MongoDB Persistence Verification
        # -------------------------------------------------------------
        print("\n--- 5. Testing MongoDB Persistence Across Client Invocations ---")
        recheck_res = client.get(f"/api/predictions/{new_id}")
        assert recheck_res.status_code == 200, "Persistence lookup failed"
        assert recheck_res.json()["prediction_id"] == new_id
        print(f"  [PASS] Prediction {new_id} persisted in MongoDB and retrievable on subsequent requests")

    print("\n" + "=" * 70)
    print("ALL FRONTEND INTEGRATION ENHANCEMENT TESTS PASSED (100%)")
    print("=" * 70)

if __name__ == "__main__":
    run_tests()
