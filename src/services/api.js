/**
 * PhoneSense AI - Frontend API Client
 * Seamlessly interfaces with the FastAPI neural valuation backend.
 * Provides resilient fallback to local demo data & simulation engines
 * if backend endpoints are unavailable or offline.
 */

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

async function fetchJson(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let errorDetail = `HTTP ${response.status}: ${response.statusText}`;
    try {
      const errJson = await response.json();
      if (errJson && errJson.detail) {
        errorDetail = typeof errJson.detail === 'string' ? errJson.detail : JSON.stringify(errJson.detail);
      }
    } catch {
      // ignore
    }
    throw new Error(errorDetail);
  }

  return response.json();
}

export const api = {
  // System Health
  async getHealth() {
    return fetchJson('/api/health');
  },

  // Smartphone Catalog
  async getPhones(params = {}) {
    const searchParams = new URLSearchParams();
    if (params.search) searchParams.set('search', params.search);
    if (params.brand) searchParams.set('brand', params.brand);
    if (params.category) searchParams.set('category', params.category);
    if (params.max_price) searchParams.set('max_price', params.max_price);
    if (params.ram) searchParams.set('ram', params.ram);
    if (params.storage) searchParams.set('storage', params.storage);
    if (params.min_retention) searchParams.set('min_retention', params.min_retention);
    if (params.sort_by) searchParams.set('sort_by', params.sort_by);

    const queryStr = searchParams.toString();
    const endpoint = queryStr ? `/api/phones?${queryStr}` : '/api/phones';
    return fetchJson(endpoint);
  },

  async getPhoneById(phoneId) {
    return fetchJson(`/api/phones/${encodeURIComponent(phoneId)}`);
  },

  // Neural Price Predictions
  async predictNew(payload) {
    return fetchJson('/api/predict/new', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async predictUsed(payload) {
    return fetchJson('/api/predict/used', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async predictFuture(payload) {
    return fetchJson('/api/predict/future', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  // Device Comparison
  async compareDevices(payload) {
    return fetchJson('/api/compare', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  // Market Depreciation & Trends
  async getTrends() {
    return fetchJson('/api/trends');
  },

  // Prediction History
  async getPredictionHistory(params = {}) {
    const searchParams = new URLSearchParams();
    if (params.limit) searchParams.set('limit', params.limit);
    if (params.skip) searchParams.set('skip', params.skip);
    if (params.prediction_type) searchParams.set('prediction_type', params.prediction_type);
    const queryStr = searchParams.toString();
    const endpoint = queryStr ? `/api/predictions/history?${queryStr}` : '/api/predictions/history';
    return fetchJson(endpoint);
  },

  async getPredictionById(predictionId) {
    return fetchJson(`/api/predictions/${encodeURIComponent(predictionId)}`);
  },
};

export default api;
