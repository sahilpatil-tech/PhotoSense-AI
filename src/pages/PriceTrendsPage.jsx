import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Activity,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  BarChart2,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import PriceChart from '../components/PriceChart';
import {
  HISTORICAL_PRICE_TRENDS,
  CATEGORY_DEPRECIATION_CURVES,
  RETENTION_RANKINGS,
  MARKET_TELEMETRY_FEED
} from '../data/trendsData';
import api from '../services/api';

export default function PriceTrendsPage() {
  const [activeTab, setActiveTab] = useState('brands'); // 'brands' | 'categories'
  const [historicalData, setHistoricalData] = useState(HISTORICAL_PRICE_TRENDS);
  const [categoryData, setCategoryData] = useState(CATEGORY_DEPRECIATION_CURVES);
  const [rankingsData, setRankingsData] = useState(RETENTION_RANKINGS);
  const [feedData, setFeedData] = useState(MARKET_TELEMETRY_FEED);

  useEffect(() => {
    let isMounted = true;
    async function loadTrends() {
      try {
        const res = await api.getTrends();
        if (isMounted && res) {
          if (Array.isArray(res.historical) && res.historical.length > 0) setHistoricalData(res.historical);
          if (Array.isArray(res.categories) && res.categories.length > 0) setCategoryData(res.categories);
          if (Array.isArray(res.rankings) && res.rankings.length > 0) setRankingsData(res.rankings);
          if (Array.isArray(res.feed) && res.feed.length > 0) setFeedData(res.feed);
        }
      } catch (err) {
        // Fallback to local trendsData silently
      }
    }
    loadTrends();
    return () => {
      isMounted = false;
    };
  }, []);

  const brandLines = [
    { key: 'Apple', name: 'Apple iOS Series', color: '#00d4ee' },
    { key: 'Samsung', name: 'Samsung Galaxy Series', color: '#3b82f6' },
    { key: 'OnePlus', name: 'OnePlus Flagship', color: '#22c55e' },
    { key: 'Pixel', name: 'Google Pixel', color: '#f59e0b' },
  ];

  const categoryLines = [
    { key: 'flagshipUltra', name: 'Flagship Ultra', color: '#00d4ee' },
    { key: 'compactFlagships', name: 'Compact Flagships', color: '#3b82f6' },
    { key: 'performanceKillers', name: 'Performance Killers', color: '#a855f7' },
    { key: 'foldables', name: 'Foldables', color: '#ef4444' },
  ];

  return (
    <div className="w-full min-h-screen bg-surface pt-6 pb-20">
      <div className="w-full max-w-[1440px] mx-auto px-gutter md:px-gutter-desktop flex flex-col gap-8">
        
        {/* Header Ribbon */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-surface-container-high/60">
          <div className="flex flex-col gap-1 max-w-3xl">
            <div className="flex items-center gap-2 text-secondary font-label-mono text-xs uppercase tracking-widest font-semibold">
              <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#00d4ee]"></span>
              Temporal Price Trajectory // 24-Month Secondary Index
            </div>
            <h1 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl text-on-surface font-bold tracking-tight">
              Smartphone Market Price Trends & Depreciation Intelligence
            </h1>
            <p className="font-body-md text-xs md:text-sm text-on-surface-variant">
              Continuous multi-marketplace ingestion tracking hardware depreciation curves, secondary liquidity clearing cycles, and category volatility.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-surface-container-low px-4 py-2.5 rounded-xl border border-surface-container-high shadow-lg shrink-0">
            <div className="flex flex-col">
              <span className="font-label-mono text-[10px] text-outline uppercase">Median Annual Drop</span>
              <span className="font-metric-md text-sm text-secondary font-semibold">18.4% Flagship</span>
            </div>
            <div className="w-px h-7 bg-surface-container-high"></div>
            <div className="flex flex-col">
              <span className="font-label-mono text-[10px] text-outline uppercase">Liquidity Velocity</span>
              <span className="font-metric-md text-sm text-emerald-400 font-semibold">4.2 Days Avg</span>
            </div>
          </div>
        </div>

        {/* Interactive Chart Section */}
        <div className="glass-card p-5 md:p-7 rounded-2xl border border-surface-container-high/80 shadow-2xl flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-surface-container-high/60">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-secondary" />
              <h2 className="font-headline-sm text-base md:text-lg text-on-surface font-bold">
                {activeTab === 'brands' ? 'Brand-Wise 12-Month Value Retention Curves' : 'Category Deprecation Trajectories'}
              </h2>
            </div>

            {/* Toggle Tabs */}
            <div className="flex items-center bg-surface-container-lowest p-1 rounded-xl border border-surface-container-high self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setActiveTab('brands')}
                className={`px-3 py-1.5 rounded-lg text-xs font-label-ui transition-all ${
                  activeTab === 'brands'
                    ? 'bg-primary-container text-on-primary font-semibold shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Top Brands Comparison
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('categories')}
                className={`px-3 py-1.5 rounded-lg text-xs font-label-ui transition-all ${
                  activeTab === 'categories'
                    ? 'bg-primary-container text-on-primary font-semibold shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Hardware Form Factors
              </button>
            </div>
          </div>

          {/* Recharts Component */}
          {activeTab === 'brands' ? (
            <PriceChart
              data={historicalData}
              lines={brandLines}
              dataKeyX="month"
            />
          ) : (
            <PriceChart
              data={categoryData}
              lines={categoryLines}
              dataKeyX="month"
            />
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-surface-container-high/40 text-xs text-outline font-label-mono">
            <span>Indexed to Base 100 at Official Retail Launch Date</span>
            <span className="text-secondary">Source: PhoneSense Continuous Market Telemetry</span>
          </div>
        </div>

        {/* 2-Column: Retention Rankings & Live Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Retention Rankings Table */}
          <div className="lg:col-span-8 bg-surface-container-low p-5 md:p-6 rounded-2xl border border-surface-container-high/70 shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-secondary" />
                <h3 className="font-headline-sm text-sm md:text-base font-bold text-on-surface">
                  Manufacturer Value Retention Index
                </h3>
              </div>
              <span className="font-label-mono text-[10px] text-outline uppercase">
                1-YEAR AUDIT
              </span>
            </div>

            <div className="overflow-x-auto w-full">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-surface-container-lowest text-outline font-label-mono uppercase tracking-wider border-b border-surface-container-high">
                    <th className="py-2.5 px-3">Brand Tier</th>
                    <th className="py-2.5 px-3">1-Yr Hold %</th>
                    <th className="py-2.5 px-3">Avg Lifespan</th>
                    <th className="py-2.5 px-3">Liquidity Rating</th>
                    <th className="py-2.5 px-3">Decay Risk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-high/40">
                  {rankingsData.map((row) => (
                    <tr key={row.brand} className="hover:bg-surface-container/60 transition-colors">
                      <td className="py-3 px-3 font-semibold text-on-surface">{row.brand}</td>
                      <td className="py-3 px-3 font-mono text-secondary font-bold">{row.retention1Yr}</td>
                      <td className="py-3 px-3 text-on-surface-variant font-mono">{row.avgLifespanMonths} Mos</td>
                      <td className="py-3 px-3 text-on-surface-variant">{row.liquidityRating}</td>
                      <td className="py-3 px-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-label-mono font-bold ${
                            row.decayRisk === 'Very Low' || row.decayRisk === 'Low'
                              ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/30'
                              : row.decayRisk === 'Moderate'
                              ? 'bg-amber-950/60 text-amber-400 border border-amber-500/30'
                              : 'bg-red-950/60 text-red-400 border border-red-500/30'
                          }`}
                        >
                          {row.decayRisk}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: Live Feed Stream */}
          <div className="lg:col-span-4 bg-surface-container-low p-5 rounded-2xl border border-surface-container-high/70 shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between pb-2 border-b border-surface-container-high">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                <h3 className="font-headline-sm text-sm font-bold text-on-surface">
                  Live Market Telemetry Feed
                </h3>
              </div>
              <span className="font-label-mono text-[10px] text-secondary">ACTIVE</span>
            </div>

            <div className="flex flex-col gap-3">
              {feedData.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-surface-container border border-surface-container-high/50 flex flex-col gap-1.5"
                >
                  <p className="font-body-md text-xs text-on-surface leading-relaxed">
                    {item.event}
                  </p>
                  <div className="flex items-center justify-between font-label-mono text-[10px] text-outline pt-1 border-t border-surface-container-high/30">
                    <span className="capitalize">{item.type} Signal</span>
                    <span>{item.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/ai-predictor"
              className="mt-2 w-full py-2.5 rounded-xl bg-primary-container text-on-primary font-headline-sm text-xs font-semibold shadow-md hover:bg-inverse-primary transition-all flex items-center justify-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5 text-secondary fill-secondary" />
              <span>Predict Your Handset Now</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
