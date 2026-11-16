import React, { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  History,
  Clock,
  Sparkles,
  Zap,
  TrendingUp,
  BatteryCharging,
  Smartphone,
  Search,
  Filter,
  Eye,
  RefreshCw,
  AlertCircle,
  Check,
  Copy,
  X,
  ExternalLink,
  ChevronRight,
  Database,
  SlidersHorizontal,
  Layers,
  Cpu
} from 'lucide-react';
import api from '../services/api';

export default function PredictionHistoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // State
  const [predictions, setPredictions] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  // Filters & Search
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  // Detail Modal State
  const [selectedPrediction, setSelectedPrediction] = useState(null);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [detailError, setDetailError] = useState(null);
  const [copiedId, setCopiedId] = useState(false);

  const PAGE_SIZE = 9;

  // Fetch history from backend
  const fetchHistory = useCallback(async (typeFilter, skip = 0, isAppend = false) => {
    try {
      if (isAppend) {
        setIsLoadingMore(true);
      } else {
        setIsLoading(true);
      }
      setError(null);

      const params = {
        limit: PAGE_SIZE,
        skip: skip,
      };
      if (typeFilter && typeFilter !== 'all') {
        params.prediction_type = typeFilter;
      }

      const response = await api.getPredictionHistory(params);

      if (response && Array.isArray(response.items)) {
        if (isAppend) {
          setPredictions((prev) => [...prev, ...response.items]);
        } else {
          setPredictions(response.items);
        }
        setTotalCount(response.total || response.count || 0);
      } else {
        if (!isAppend) setPredictions([]);
        setTotalCount(0);
      }
    } catch (err) {
      console.warn('Failed to fetch prediction history:', err);
      setError(err.message || 'Unable to connect to prediction history service');
      if (!isAppend) setPredictions([]);
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  }, []);

  // Initial load and filter change
  useEffect(() => {
    fetchHistory(selectedType, 0, false);
  }, [selectedType, fetchHistory]);

  // Handle URL deep link to a specific prediction ID: /history?id=pred_...
  useEffect(() => {
    const targetId = searchParams.get('id');
    if (targetId) {
      handleOpenDetailById(targetId);
    }
  }, [searchParams]);

  // Load more pagination
  const handleLoadMore = () => {
    if (isLoadingMore || predictions.length >= totalCount) return;
    fetchHistory(selectedType, predictions.length, true);
  };

  // Open detail modal by fetching exact record
  const handleOpenDetailById = async (predId) => {
    try {
      setIsLoadingDetail(true);
      setDetailError(null);
      // First check if already in local list
      const existing = predictions.find((p) => p.prediction_id === predId);
      if (existing) {
        setSelectedPrediction(existing);
      }

      // Fetch fresh record from backend
      const record = await api.getPredictionById(predId);
      if (record) {
        setSelectedPrediction(record);
      }
    } catch (err) {
      console.warn('Failed to load prediction detail:', err);
      setDetailError(err.message || 'Could not retrieve prediction record');
    } finally {
      setIsLoadingDetail(false);
    }
  };

  const handleCopyId = (id) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  const handleTypeTabChange = (type) => {
    setSelectedType(type);
    setSearchParams(type !== 'all' ? { type } : {});
  };

  // Filter list by search query (Brand, Model, or ID)
  const filteredPredictions = predictions.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const brand = (item.input_features?.brand || '').toLowerCase();
    const model = (item.input_features?.model || '').toLowerCase();
    const id = (item.prediction_id || '').toLowerCase();
    return brand.includes(q) || model.includes(q) || id.includes(q);
  });

  // Helpers for display badges
  const getTypeBadge = (type) => {
    switch (type) {
      case 'new':
        return {
          label: 'New Smartphone',
          color: 'bg-secondary/15 text-secondary border-secondary/30',
          icon: Zap,
        };
      case 'used':
        return {
          label: 'Used Resale',
          color: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
          icon: BatteryCharging,
        };
      case 'future':
        return {
          label: 'Future Forecast',
          color: 'bg-primary/20 text-primary border-primary/30',
          icon: TrendingUp,
        };
      default:
        return {
          label: type?.toUpperCase() || 'VALUATION',
          color: 'bg-surface-container-high text-on-surface-variant border-outline-variant/40',
          icon: Sparkles,
        };
    }
  };

  const formatDate = (isoString) => {
    if (!isoString) return 'Recent';
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="w-full min-h-screen bg-surface pt-6 pb-20">
      <div className="w-full max-w-[1440px] mx-auto px-gutter md:px-gutter-desktop flex flex-col gap-6">
        
        {/* Header Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#00d4ee]"></span>
            <span className="font-label-mono text-xs text-secondary tracking-widest uppercase font-semibold">
              Telemetry Audit Registry // MongoDB Atlas
            </span>
            <span className="text-outline font-label-mono text-xs">/</span>
            <span className="font-label-mono text-xs text-on-surface-variant">
              {totalCount} Total Inferences Stored
            </span>
          </div>

          <Link
            to="/ai-predictor"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-inverse-primary transition-colors"
          >
            <Zap className="w-3.5 h-3.5 text-secondary fill-secondary" />
            <span>Run New Prediction</span>
          </Link>
        </div>

        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl text-on-surface tracking-tight font-bold mb-2">
              Smartphone Prediction Audit History
            </h1>
            <p className="font-body-lg text-sm md:text-base text-on-surface-variant">
              Inspect historical neural price corridor estimations, hardware regression factors, and residual forecasts saved to the MongoDB persistence layer.
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchHistory(selectedType, 0, false)}
            className="self-start md:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high border border-surface-container-high text-xs font-label-ui text-secondary transition-colors"
            title="Refresh from MongoDB"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh Audit Log</span>
          </button>
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-4 rounded-xl bg-surface-container-low border border-surface-container-high shadow-lg">
          
          {/* Type Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: 'All Predictions' },
              { id: 'new', label: 'New Smartphone' },
              { id: 'used', label: 'Used Resale' },
              { id: 'future', label: 'Future Forecast' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTypeTabChange(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-label-ui transition-all ${
                  selectedType === tab.id
                    ? 'bg-primary-container text-on-primary font-semibold shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by model or prediction ID..."
              className="w-full bg-surface-container-lowest border border-surface-container-high text-on-surface text-xs rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:border-secondary"
            />
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs font-label-ui flex items-center justify-between gap-3 shadow-md">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => fetchHistory(selectedType, 0, false)}
              className="px-3 py-1 rounded-md bg-rose-500/20 hover:bg-rose-500/30 font-semibold transition-colors shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading Skeletons */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-64 rounded-xl bg-surface-container/60 border border-surface-container-high/60 p-5 flex flex-col justify-between animate-pulse"
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <div className="h-3 w-20 bg-surface-container-high rounded"></div>
                    <div className="h-5 w-44 bg-surface-container-high rounded"></div>
                  </div>
                  <div className="h-4 w-16 bg-surface-container-high rounded-full"></div>
                </div>
                <div className="h-20 bg-surface-container-lowest/50 rounded-lg p-3 my-2"></div>
                <div className="flex justify-between items-center pt-2">
                  <div className="h-3 w-24 bg-surface-container-high rounded"></div>
                  <div className="h-7 w-24 bg-surface-container-high rounded-lg"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredPredictions.length === 0 && (
          <div className="p-16 rounded-xl bg-surface-container-low border border-surface-container-high text-center flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center text-secondary border border-secondary/20 shadow-md">
              <History className="w-7 h-7" />
            </div>
            <div className="max-w-md">
              <h2 className="font-headline-sm text-lg text-on-surface font-semibold">
                {searchQuery
                  ? `No predictions found matching "${searchQuery}"`
                  : 'No Saved Predictions Recorded Yet'}
              </h2>
              <p className="font-body-md text-xs text-on-surface-variant mt-1.5">
                {searchQuery
                  ? 'Try clearing your search query or switching to "All Predictions".'
                  : 'Predictions evaluated in the AI Price Predictor are automatically recorded into MongoDB with model evaluation metrics.'}
              </p>
            </div>
            <Link
              to="/ai-predictor"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-container text-on-primary text-xs font-semibold shadow-[0_0_16px_rgba(37,99,235,0.4)] hover:bg-inverse-primary transition-all mt-2"
            >
              <Zap className="w-4 h-4 text-secondary fill-secondary" />
              <span>Launch AI Predictor</span>
            </Link>
          </div>
        )}

        {/* Predictions Grid */}
        {!isLoading && filteredPredictions.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPredictions.map((item) => {
              const badge = getTypeBadge(item.prediction_type);
              const BadgeIcon = badge.icon;
              const features = item.input_features || {};
              const brand = features.brand || 'Device';
              const model = features.model || 'Smartphone';

              return (
                <div
                  key={item.prediction_id}
                  className="bg-surface-container/90 backdrop-blur-xl rounded-xl p-5 border border-surface-container-high shadow-xl flex flex-col justify-between hover:border-secondary/40 transition-all group"
                >
                  {/* Card Header */}
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-label-mono font-bold border ${badge.color}`}
                      >
                        <BadgeIcon className="w-3 h-3" />
                        <span>{badge.label}</span>
                      </span>

                      <div className="flex items-center gap-1 text-outline font-label-mono text-[10px]">
                        <Clock className="w-3 h-3" />
                        <span>{formatDate(item.created_at)}</span>
                      </div>
                    </div>

                    {/* Smartphone Title */}
                    <div className="mb-3">
                      <h3 className="font-headline-md text-base md:text-lg text-on-surface font-bold group-hover:text-secondary transition-colors line-clamp-1">
                        {brand} {model}
                      </h3>
                      <div className="flex items-center gap-2 mt-0.5 font-label-mono text-[11px] text-outline">
                        <span>{features.ram || '8GB'}</span>
                        <span>•</span>
                        <span>{features.storage || '256GB'}</span>
                        {features.condition && (
                          <>
                            <span>•</span>
                            <span className="capitalize">{features.condition}</span>
                          </>
                        )}
                        {features.horizon && (
                          <>
                            <span>•</span>
                            <span>{features.horizon} horizon</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Valuation Display */}
                    <div className="bg-surface-container-low p-3.5 rounded-lg border border-surface-container-high/60 mb-4">
                      <div className="flex items-baseline justify-between mb-1.5">
                        <span className="font-label-mono text-[10px] text-outline uppercase tracking-wider">
                          Estimated Market Value
                        </span>
                        <span className="font-label-mono text-[10px] text-secondary font-semibold">
                          Corridor Spread
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between">
                        <span className="font-metric-lg text-xl md:text-2xl text-secondary font-bold">
                          ₹{item.estimated_price?.toLocaleString('en-IN')}
                        </span>
                        <span className="font-label-mono text-xs text-on-surface-variant font-medium">
                          ₹{item.minimum_price?.toLocaleString('en-IN')} – ₹{item.maximum_price?.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    {/* Quick Factors Snapshot */}
                    {item.factors && item.factors.length > 0 && (
                      <div className="flex flex-col gap-1.5 mb-4">
                        <span className="font-label-mono text-[10px] text-outline uppercase tracking-wider">
                          Key Influence Drivers:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {item.factors.slice(0, 2).map((factor, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded bg-surface-container-lowest text-on-surface-variant text-[10px] font-label-mono border border-surface-container-high truncate max-w-full"
                            >
                              {factor.name?.split('(')[0]?.trim()}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="pt-3 border-t border-surface-container-high flex items-center justify-between gap-2">
                    <span
                      onClick={() => handleCopyId(item.prediction_id)}
                      className="font-label-mono text-[10px] text-outline hover:text-secondary cursor-pointer transition-colors"
                      title="Click to copy ID"
                    >
                      {item.prediction_id}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleOpenDetailById(item.prediction_id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-bright text-secondary hover:text-white text-xs font-semibold font-label-ui border border-surface-container-high transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect Details</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Load More Pagination */}
        {!isLoading && predictions.length > 0 && (
          <div className="flex flex-col items-center justify-center gap-2 pt-6">
            <span className="font-label-mono text-xs text-outline">
              Showing {predictions.length} of {totalCount} total audit records
            </span>

            {predictions.length < totalCount && (
              <button
                type="button"
                onClick={handleLoadMore}
                disabled={isLoadingMore}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-secondary hover:text-white border border-secondary/30 text-xs font-semibold font-label-ui transition-all disabled:opacity-50 mt-1"
              >
                {isLoadingMore ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Loading Next Telemetry Batch...</span>
                  </>
                ) : (
                  <>
                    <span>Load More Predictions</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>

      {/* DETAIL MODAL DIALOG */}
      {selectedPrediction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface-container border border-surface-container-high shadow-2xl p-6 flex flex-col gap-5 relative text-on-surface"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-surface-container-high">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-label-mono font-bold border ${
                      getTypeBadge(selectedPrediction.prediction_type).color
                    }`}
                  >
                    {getTypeBadge(selectedPrediction.prediction_type).label}
                  </span>

                  <span className="font-label-mono text-[11px] text-outline">
                    {formatDate(selectedPrediction.created_at)}
                  </span>
                </div>

                <h2 className="font-headline-md text-xl font-bold text-on-surface mt-1">
                  {selectedPrediction.input_features?.brand} {selectedPrediction.input_features?.model}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPrediction(null)}
                className="p-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-outline hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Valuation Corridor */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-surface-container-low p-3.5 rounded-xl border border-surface-container-high">
                <span className="font-label-mono text-[10px] text-outline uppercase block mb-1">
                  Quick Liquidate (Min)
                </span>
                <span className="font-metric-md text-base text-on-surface font-semibold">
                  ₹{selectedPrediction.minimum_price?.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="bg-surface-container-high p-3.5 rounded-xl border border-secondary/30 shadow-sm">
                <span className="font-label-mono text-[10px] text-secondary uppercase block mb-1 font-bold">
                  Estimated Fair Market
                </span>
                <span className="font-metric-lg text-xl text-secondary font-extrabold">
                  ₹{selectedPrediction.estimated_price?.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="bg-surface-container-low p-3.5 rounded-xl border border-surface-container-high">
                <span className="font-label-mono text-[10px] text-outline uppercase block mb-1">
                  Peak Retail (Max)
                </span>
                <span className="font-metric-md text-base text-on-surface font-semibold">
                  ₹{selectedPrediction.maximum_price?.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Input Features Breakdown */}
            <div className="flex flex-col gap-2">
              <span className="font-label-mono text-xs uppercase tracking-wider text-secondary font-bold flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-secondary" />
                <span>Input Parameters Vector</span>
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-surface-container-low p-3.5 rounded-xl border border-surface-container-high/60 text-xs font-label-ui">
                {Object.entries(selectedPrediction.input_features || {}).map(([key, value]) => {
                  if (typeof value === 'object' && value !== null) return null;
                  return (
                    <div key={key} className="flex flex-col p-1.5 bg-surface-container-lowest/50 rounded">
                      <span className="text-[10px] font-label-mono text-outline capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <span className="font-semibold text-on-surface truncate">
                        {typeof value === 'boolean'
                          ? value ? 'Yes' : 'No'
                          : String(value)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Factor Attributions */}
            {selectedPrediction.factors && selectedPrediction.factors.length > 0 && (
              <div className="flex flex-col gap-2">
                <span className="font-label-mono text-xs uppercase tracking-wider text-secondary font-bold flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-secondary" />
                  <span>Algorithmic Factor Weights</span>
                </span>

                <div className="flex flex-col gap-2 bg-surface-container-low p-3.5 rounded-xl border border-surface-container-high/60">
                  {selectedPrediction.factors.map((factor, idx) => (
                    <div key={idx} className="flex flex-col gap-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-on-surface-variant font-medium">{factor.name}</span>
                        <span
                          className={`font-label-mono font-bold ${
                            factor.positive !== false ? 'text-secondary' : 'text-amber-400'
                          }`}
                        >
                          {factor.impact}
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            factor.positive !== false ? 'bg-secondary' : 'bg-amber-400'
                          }`}
                          style={{ width: `${Math.min(100, factor.barPct || 50)}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Model Metadata */}
            <div className="bg-surface-container-lowest p-3.5 rounded-xl border border-surface-container-high/60 text-xs font-label-mono text-outline flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Database className="w-3.5 h-3.5 text-secondary" />
                <span>Source: {selectedPrediction.data_source_type || 'MongoDB Atlas'}</span>
              </div>
              <div>
                <span>Model: {selectedPrediction.model_version || 'v2.0.0'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>ID: {selectedPrediction.prediction_id}</span>
                <button
                  type="button"
                  onClick={() => handleCopyId(selectedPrediction.prediction_id)}
                  className="hover:text-secondary transition-colors"
                  title="Copy ID"
                >
                  {copiedId ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-surface-container-high">
              <Link
                to={`/ai-predictor?mode=${selectedPrediction.prediction_type}&brand=${encodeURIComponent(
                  selectedPrediction.input_features?.brand || ''
                )}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary-container text-on-primary text-xs font-semibold hover:bg-inverse-primary transition-colors"
                onClick={() => setSelectedPrediction(null)}
              >
                <Zap className="w-3.5 h-3.5 text-secondary fill-secondary" />
                <span>Re-run in Predictor</span>
              </Link>

              <button
                type="button"
                onClick={() => setSelectedPrediction(null)}
                className="px-4 py-2 rounded-xl bg-surface-container-high hover:bg-surface-bright text-on-surface text-xs font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
