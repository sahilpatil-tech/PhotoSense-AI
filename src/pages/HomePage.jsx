import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Zap,
  Compass,
  ArrowRight,
  TrendingUp,
  Cpu,
  Layers,
  Sparkles,
  GitCompare,
  BatteryCharging,
  Clock,
  ShieldCheck,
  CheckCircle,
  Activity,
  Award,
  ChevronRight,
  Database,
  BarChart3,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { SMARTPHONES } from '../data/smartphones';
import SmartphoneCard from '../components/SmartphoneCard';
import api from '../services/api';

export default function HomePage() {
  const [selectedBrandFilter, setSelectedBrandFilter] = useState('All Flagships');
  const [phones, setPhones] = useState(SMARTPHONES);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dataSource, setDataSource] = useState('loading'); // 'api' | 'fallback' | 'empty'

  const brandTabs = ['All Flagships', 'Apple', 'Samsung', 'OnePlus'];

  const loadCatalog = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await api.getPhones();
      if (data && Array.isArray(data.items) && data.items.length > 0) {
        setPhones(data.items);
        setDataSource('api');
      } else {
        setPhones([]);
        setDataSource('empty');
      }
    } catch (err) {
      console.warn('API phones fetch failed on HomePage, falling back to local dataset:', err);
      setError(err.message || 'API unavailable');
      setPhones(SMARTPHONES);
      setDataSource('fallback');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCatalog();
  }, []);

  const filteredShowcase = phones.filter((phone) => {
    if (selectedBrandFilter === 'All Flagships') return true;
    return phone.brand?.toLowerCase() === selectedBrandFilter.toLowerCase();
  }).slice(0, 6);

  return (
    <div className="flex flex-col w-full min-h-screen">
      
      {/* Ambient Radial Glow Fields */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-secondary-container/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute top-80 right-10 w-[420px] h-[420px] bg-primary-container/15 rounded-full blur-[120px] pointer-events-none"></div>

        {/* HERO SECTION */}
        <section className="relative w-full max-w-[1440px] mx-auto px-gutter md:px-gutter-desktop pt-8 md:pt-16 pb-16 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Copy, CTAs & Micro-Metrics */}
            <div className="lg:col-span-6 flex flex-col gap-6 z-10">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-surface-container-high border border-secondary/25 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                <span className="font-label-mono text-[11px] text-secondary tracking-widest uppercase font-semibold">
                  NEURAL VALUATION V2.4 // REAL-TIME MARKET INTELLIGENCE
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <h1 className="font-display-hero text-3xl sm:text-4xl md:text-5xl lg:text-[52px] lg:leading-[60px] tracking-tight font-extrabold text-on-surface">
                  Predict Your Smartphone's{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-primary to-secondary-fixed drop-shadow-[0_0_24px_rgba(0,212,238,0.4)]">
                    True Market Value
                  </span>
                </h1>
                <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-xl leading-relaxed">
                  Discover smarter smartphone prices with AI-powered insights. Estimate current retail corridors, evaluate real-time resale depreciation curves, and model future liquidation benchmarks with calibrated algorithmic telemetry.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/ai-predictor"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 h-12 rounded-xl bg-primary-container text-on-primary font-headline-sm text-sm font-bold shadow-[0_0_24px_rgba(37,99,235,0.65)] hover:bg-inverse-primary hover:shadow-[0_0_32px_rgba(0,212,238,0.7)] transition-all duration-300 group"
                >
                  <Zap className="w-4 h-4 text-secondary fill-secondary group-hover:rotate-12 transition-transform" />
                  <span>Predict Mobile Price</span>
                </Link>

                <Link
                  to="/explore-phones"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 h-12 rounded-xl bg-surface-container-high text-secondary font-headline-sm text-sm font-semibold border border-secondary/30 hover:bg-surface-bright hover:text-white transition-all duration-300"
                >
                  <Compass className="w-4 h-4" />
                  <span>Explore Smartphones</span>
                </Link>
              </div>

              {/* Refined Micro-metrics beneath CTAs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 max-w-lg w-full">
                <div className="flex flex-col bg-surface-container-low p-3 rounded-lg border border-surface-container-high/60 shadow-sm">
                  <span className="font-label-mono text-[10px] text-outline uppercase tracking-wider">Benchmark Latency</span>
                  <span className="font-metric-md text-base text-secondary font-bold">~14 ms</span>
                  <span className="font-label-mono text-[10px] text-on-surface-variant">Model evaluation speed</span>
                </div>
                <div className="flex flex-col bg-surface-container-low p-3 rounded-lg border border-surface-container-high/60 shadow-sm">
                  <span className="font-label-mono text-[10px] text-outline uppercase tracking-wider">Training Corpus</span>
                  <span className="font-metric-md text-base text-on-surface font-bold">5.2M Points</span>
                  <span className="font-label-mono text-[10px] text-on-surface-variant">Synthetic & retail data</span>
                </div>
                <div className="flex flex-col bg-surface-container-low p-3 rounded-lg border border-surface-container-high/60 shadow-sm">
                  <span className="font-label-mono text-[10px] text-outline uppercase tracking-wider">Evaluation Score</span>
                  <span className="font-metric-md text-base text-secondary-fixed font-bold">98.6% R²</span>
                  <span className="font-label-mono text-[10px] text-on-surface-variant">Validation benchmark</span>
                </div>
              </div>
            </div>

            {/* Right Column: Premium Visual Center with Telemetry Overlays */}
            <div className="lg:col-span-6 relative flex items-center justify-center pt-6 lg:pt-0">
              
              {/* Radial Halo */}
              <div className="absolute -inset-4 bg-secondary-container/15 rounded-full blur-[100px] pointer-events-none"></div>

              {/* Hero Image Container */}
              <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl bg-surface-container-lowest border border-surface-container-high">
                <img
                  alt="Premium futuristic flagship smartphone floating in dark space with glowing cyan holographic rings"
                  className="w-full h-auto object-cover rounded-2xl filter drop-shadow-[0_12px_32px_rgba(0,212,238,0.35)] transition-transform duration-500 hover:scale-105"
                  src="/hero-phone.png"
                  onError={(e) => {
                    e.currentTarget.src = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBw2q80Gumc_MJ5PX2PlZYsP6S0AANFuXSqA2BbP3XBR4Zz3McagHiKK4hpG7fTQeYM-KywqVccYpzE0q7qGh4X1PcPEQkaT28mudPx5mWWQQgcSjX2BQsntwGUgXszer6ENsGYLPg8AT4hkH5kHmtd10iiWLw9_sT1ZJO9hi6QjV8kYi3-vIUs3a_pmBennMt42KyDcpcsF-YAMlzRCbUCExhEdVSOu3mKNaMeCpR3';
                  }}
                />
              </div>

              {/* Floating Overlay 1: Top Confidence Badge */}
              <div className="absolute -top-4 left-4 md:-left-4 bg-[#0b1728]/95 backdrop-blur-md px-4 py-2 rounded-full border border-secondary/40 shadow-[0_8px_24px_rgba(0,0,0,0.6)] flex items-center gap-2 z-10 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <Sparkles className="w-4 h-4 text-secondary" />
                <span className="font-label-mono text-xs text-on-surface font-semibold">
                  AI Valuation Confidence: <span className="text-secondary font-bold">99.4%</span>
                </span>
              </div>

              {/* Floating Overlay 2: Right Resale Trajectory Card */}
              <div className="absolute top-1/3 -right-2 md:-right-6 bg-[#0b1728]/95 backdrop-blur-md p-3 rounded-xl border border-secondary/30 shadow-[0_8px_24px_rgba(0,0,0,0.6)] flex flex-col gap-1 z-10 max-w-[200px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-mono text-[10px] text-outline uppercase tracking-wider">Live Resale</span>
                  <span className="px-1.5 py-0.5 rounded bg-secondary/15 text-secondary font-label-mono text-[10px] font-bold">+7.4%</span>
                </div>
                <div className="font-metric-md text-xs text-secondary font-bold">Residual Alpha</div>
                <svg className="w-full h-7 text-secondary mt-0.5" fill="none" preserveAspectRatio="none" viewBox="0 0 120 28">
                  <path d="M0,22 Q20,18 40,12 T80,14 T120,4" stroke="currentColor" strokeLinecap="round" strokeWidth="2"></path>
                  <path d="M0,22 Q20,18 40,12 T80,14 T120,4 L120,28 L0,28 Z" fill="currentColor" fillOpacity="0.12"></path>
                </svg>
              </div>

              {/* Floating Overlay 3: Bottom Fair Market Corridor Card */}
              <div className="absolute -bottom-4 left-2 right-2 md:right-auto md:left-8 bg-[#0b1728]/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-secondary/30 shadow-[0_8px_24px_rgba(0,0,0,0.6)] flex items-center gap-3 z-10">
                <div className="w-9 h-9 rounded-lg bg-primary-container/30 flex items-center justify-center text-secondary shrink-0">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                </div>
                <div className="flex flex-col">
                  <span className="font-label-mono text-[10px] text-outline uppercase tracking-wider">Algorithmic Corridor</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-metric-lg text-base text-secondary font-bold">₹79,450</span>
                    <span className="font-label-mono text-[10px] text-secondary-fixed bg-surface-container-highest px-1.5 py-0.5 rounded">
                      Tier 1 Peak Liquidity
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* TRUST & CAPABILITIES METRICS BANNER */}
      <section className="w-full bg-surface-container-lowest border-y border-surface-container-high/60 py-10 shadow-inner">
        <div className="w-full max-w-[1440px] mx-auto px-gutter md:px-gutter-desktop">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            <div className="flex flex-col gap-1 p-2">
              <div className="flex items-center justify-center md:justify-start gap-2 text-secondary">
                <Award className="w-5 h-5" />
                <span className="font-metric-xl text-3xl font-bold tracking-tight text-on-surface">11+</span>
              </div>
              <p className="font-headline-sm text-sm font-semibold text-on-surface">Supported Brands</p>
              <p className="font-body-sm text-xs text-on-surface-variant">Apple, Samsung, Google, OnePlus, Xiaomi & more.</p>
            </div>

            <div className="flex flex-col gap-1 p-2">
              <div className="flex items-center justify-center md:justify-start gap-2 text-secondary">
                <Cpu className="w-5 h-5" />
                <span className="font-metric-xl text-3xl font-bold tracking-tight text-on-surface">3 Modes</span>
              </div>
              <p className="font-headline-sm text-sm font-semibold text-on-surface">Prediction Engines</p>
              <p className="font-body-sm text-xs text-on-surface-variant">Instant Retail, Resale Matrix, and 12-Month Trajectory.</p>
            </div>

            <div className="flex flex-col gap-1 p-2">
              <div className="flex items-center justify-center md:justify-start gap-2 text-secondary">
                <GitCompare className="w-5 h-5" />
                <span className="font-metric-xl text-3xl font-bold tracking-tight text-on-surface">2-Phone</span>
              </div>
              <p className="font-headline-sm text-sm font-semibold text-on-surface">Comparison Engine</p>
              <p className="font-body-sm text-xs text-on-surface-variant">Side-by-side delta metrics with hardware value quotient.</p>
            </div>

            <div className="flex flex-col gap-1 p-2">
              <div className="flex items-center justify-center md:justify-start gap-2 text-secondary">
                <Sparkles className="w-5 h-5" />
                <span className="font-metric-xl text-3xl font-bold tracking-tight text-on-surface">100% AI</span>
              </div>
              <p className="font-headline-sm text-sm font-semibold text-on-surface">Price Insights</p>
              <p className="font-body-sm text-xs text-on-surface-variant">45+ continuous hardware parameters modeled daily.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 CORE FEATURE WORKSPACES */}
      <section className="w-full max-w-[1440px] mx-auto px-gutter md:px-gutter-desktop py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-1 max-w-xl">
            <span className="font-label-mono text-xs text-secondary uppercase tracking-widest font-semibold">
              Algorithmic Suite
            </span>
            <h2 className="font-headline-lg text-2xl md:text-3xl text-on-surface tracking-tight font-bold">
              Purpose-Built Telemetry for Smartphone Valuation
            </h2>
          </div>
          <p className="font-body-md text-sm text-on-surface-variant max-w-md">
            Designed for tech enthusiasts, second-hand traders, and upgrade planners looking for verifiable data rather than gut estimates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Feature 1 */}
          <Link
            to="/ai-predictor"
            className="flex flex-col justify-between bg-surface-container p-6 rounded-xl border border-surface-container-high/60 shadow-md hover:border-secondary/50 hover:bg-surface-container-high transition-all duration-300 group"
          >
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                <Cpu className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline-sm text-base text-on-surface font-semibold">AI Price Prediction</h3>
                <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
                  Deep neural regression evaluated across 45+ hardware attributes, silicon nodes, and storage types.
                </p>
              </div>
            </div>
            <div className="pt-6 flex items-center justify-between border-t border-surface-container-high/40 mt-4">
              <span className="font-label-mono text-[10px] text-outline">NEURAL REGRESSION</span>
              <ArrowRight className="w-4 h-4 text-secondary group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Feature 2 */}
          <Link
            to="/ai-predictor"
            className="flex flex-col justify-between bg-surface-container p-6 rounded-xl border border-surface-container-high/60 shadow-md hover:border-secondary/50 hover:bg-surface-container-high transition-all duration-300 group"
          >
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                <BatteryCharging className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline-sm text-base text-on-surface font-semibold">Resale Value Estimator</h3>
                <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
                  Real-time battery degradation curves, cosmetic wear tiering, and box accessory pricing adjustments.
                </p>
              </div>
            </div>
            <div className="pt-6 flex items-center justify-between border-t border-surface-container-high/40 mt-4">
              <span className="font-label-mono text-[10px] text-outline">DEGRADATION FACTOR</span>
              <ArrowRight className="w-4 h-4 text-secondary group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Feature 3 */}
          <Link
            to="/price-trends"
            className="flex flex-col justify-between bg-surface-container p-6 rounded-xl border border-surface-container-high/60 shadow-md hover:border-secondary/50 hover:bg-surface-container-high transition-all duration-300 group"
          >
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline-sm text-base text-on-surface font-semibold">Future Price Forecast</h3>
                <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
                  Temporal predictive forecasting mapped against annual manufacturer release cycle curves and retail promotions.
                </p>
              </div>
            </div>
            <div className="pt-6 flex items-center justify-between border-t border-surface-container-high/40 mt-4">
              <span className="font-label-mono text-[10px] text-outline">TEMPORAL SERIES</span>
              <ArrowRight className="w-4 h-4 text-secondary group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Feature 4 */}
          <Link
            to="/compare"
            className="flex flex-col justify-between bg-surface-container p-6 rounded-xl border border-surface-container-high/60 shadow-md hover:border-secondary/50 hover:bg-surface-container-high transition-all duration-300 group"
          >
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                <GitCompare className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline-sm text-base text-on-surface font-semibold">Smart Phone Comparison</h3>
                <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
                  Side-by-side delta matrix calculating exact bang-for-buck score and raw silicon value-to-cost indexes.
                </p>
              </div>
            </div>
            <div className="pt-6 flex items-center justify-between border-t border-surface-container-high/40 mt-4">
              <span className="font-label-mono text-[10px] text-outline">VALUE METRIC INDEX</span>
              <ArrowRight className="w-4 h-4 text-secondary group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      {/* POPULAR SMARTPHONES SHOWCASE */}
      <section className="w-full bg-surface-container-low py-16 md:py-20 border-t border-surface-container-high/60">
        <div className="w-full max-w-[1440px] mx-auto px-gutter md:px-gutter-desktop flex flex-col gap-8">
          
          {/* Header & Filter Tabs */}
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span className="font-label-mono text-xs text-secondary uppercase tracking-wider font-semibold">
                  Top Benchmarked Models
                </span>
                {dataSource === 'api' ? (
                  <span className="font-label-mono text-[10px] text-emerald-400 bg-surface-container-highest px-2 py-0.5 rounded border border-emerald-500/25 flex items-center gap-1.5 ml-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Live Database ({phones.length} Handsets)</span>
                  </span>
                ) : dataSource === 'fallback' ? (
                  <span className="font-label-mono text-[10px] text-secondary bg-surface-container-highest px-2 py-0.5 rounded border border-secondary/25 ml-2">
                    Catalog Baseline
                  </span>
                ) : null}
              </div>
              <h2 className="font-headline-lg text-2xl md:text-3xl text-on-surface font-bold tracking-tight">
                Popular Smartphone Valuations
              </h2>
              <p className="font-body-md text-xs md:text-sm text-on-surface-variant">
                Estimated price corridors calculated via current retail and secondary market regression models.
              </p>
            </div>

            <div className="flex items-center gap-1 bg-surface-container p-1 rounded-lg flex-wrap">
              {brandTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedBrandFilter(tab)}
                  className={`px-3.5 py-1.5 rounded-md font-label-ui text-xs transition-all ${
                    selectedBrandFilter === tab
                      ? 'bg-primary-container text-on-primary font-semibold shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Loading Skeletons */}
          {isLoading && phones.length === 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="h-80 rounded-2xl bg-surface-container/60 border border-surface-container-high/60 p-5 flex flex-col justify-between animate-pulse"
                >
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <div className="h-3 w-20 bg-surface-container-high rounded"></div>
                      <div className="h-5 w-40 bg-surface-container-high rounded"></div>
                    </div>
                    <div className="h-4 w-14 bg-surface-container-high rounded-full"></div>
                  </div>
                  <div className="h-32 w-full bg-surface-container-lowest/50 rounded-xl my-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 w-28 bg-surface-container-high rounded"></div>
                    <div className="h-3 w-full bg-surface-container-high/50 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error Banner State */}
          {error && phones.length === 0 && (
            <div className="p-8 rounded-xl bg-surface-container border border-amber-500/30 text-center flex flex-col items-center gap-3">
              <AlertCircle className="w-8 h-8 text-amber-400" />
              <h3 className="text-sm font-semibold text-on-surface">Unable to Load Live Smartphone Catalog</h3>
              <p className="text-xs text-on-surface-variant max-w-md">{error}</p>
              <button
                type="button"
                onClick={() => loadCatalog()}
                className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold flex items-center gap-2 mt-2"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry Catalog Connection</span>
              </button>
            </div>
          )}

          {/* Empty Catalog State */}
          {!isLoading && phones.length === 0 && (
            <div className="p-12 rounded-xl bg-surface-container border border-surface-container-high text-center flex flex-col items-center gap-3">
              <Database className="w-8 h-8 text-secondary" />
              <h3 className="text-sm font-semibold text-on-surface">No Smartphones Indexed</h3>
              <p className="text-xs text-on-surface-variant max-w-md">No device entries were returned from the database.</p>
              <button
                type="button"
                onClick={() => loadCatalog()}
                className="px-4 py-2 rounded-lg bg-surface-container-high text-secondary hover:text-white text-xs font-semibold"
              >
                Refresh
              </button>
            </div>
          )}

          {/* Filtered Empty State */}
          {!isLoading && phones.length > 0 && filteredShowcase.length === 0 && (
            <div className="p-8 rounded-xl bg-surface-container border border-surface-container-high text-center flex flex-col items-center gap-2">
              <p className="text-xs text-on-surface-variant">
                No smartphones currently indexed for brand "{selectedBrandFilter}".
              </p>
              <button
                type="button"
                onClick={() => setSelectedBrandFilter('All Flagships')}
                className="text-xs text-secondary underline mt-1"
              >
                View All Flagships
              </button>
            </div>
          )}

          {/* Grid of 6 Smartphone Cards */}
          {filteredShowcase.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredShowcase.map((phone) => (
                <SmartphoneCard key={phone.id} phone={phone} />
              ))}
            </div>
          )}

          {/* View More Link */}
          <div className="flex justify-center pt-4">
            <Link
              to="/explore-phones"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-container text-secondary hover:bg-surface-container-high border border-secondary/30 transition-all font-label-ui text-xs font-semibold"
            >
              <span>Explore All {phones.length > 0 ? phones.length : 48} Handsets in Database</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS: CYBERNETIC PIPELINE */}
      <section className="w-full max-w-[1440px] mx-auto px-gutter md:px-gutter-desktop py-16 md:py-24">
        <div className="flex flex-col items-center text-center gap-2 mb-12">
          <span className="font-label-mono text-xs text-secondary uppercase tracking-widest font-semibold">
            Algorithmic Workflow
          </span>
          <h2 className="font-headline-lg text-2xl md:text-3xl text-on-surface font-bold tracking-tight">
            How PhoneSense AI Values Hardware
          </h2>
          <p className="font-body-md text-sm text-on-surface-variant max-w-xl">
            From silicon benchmarks to physical condition logs, our 4-stage pipeline processes inputs through verified neural checkpoints.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Step 1 */}
          <div className="flex flex-col bg-surface-container p-6 rounded-xl border border-surface-container-high/60 shadow-md">
            <div className="flex items-center justify-between pb-4">
              <span className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center font-metric-md text-sm font-bold text-secondary border border-secondary/30">
                01
              </span>
              <span className="font-label-mono text-[10px] text-outline">INPUT STAGE</span>
            </div>
            <h3 className="font-headline-sm text-base text-on-surface font-semibold mb-1">Select Smartphone</h3>
            <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
              Choose your brand, model tier, and original regional manufacture specifications.
            </p>
            <div className="mt-4 pt-3 flex items-center gap-1.5 text-secondary font-label-mono text-[11px] border-t border-surface-container-high/40">
              <Compass className="w-3.5 h-3.5" />
              <span>11+ Brands Filtered</span>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col bg-surface-container p-6 rounded-xl border border-surface-container-high/60 shadow-md">
            <div className="flex items-center justify-between pb-4">
              <span className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center font-metric-md text-sm font-bold text-secondary border border-secondary/30">
                02
              </span>
              <span className="font-label-mono text-[10px] text-outline">METRICS STAGE</span>
            </div>
            <h3 className="font-headline-sm text-base text-on-surface font-semibold mb-1">Enter Device Info</h3>
            <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
              Input RAM/ROM configuration, battery health percentage, screen wear, and accessory availability.
            </p>
            <div className="mt-4 pt-3 flex items-center gap-1.5 text-secondary font-label-mono text-[11px] border-t border-surface-container-high/40">
              <Activity className="w-3.5 h-3.5" />
              <span>45+ Feature Matrix</span>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col bg-surface-container p-6 rounded-xl border border-surface-container-high/60 shadow-md">
            <div className="flex items-center justify-between pb-4">
              <span className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center font-metric-md text-sm font-bold text-secondary border border-secondary/30">
                03
              </span>
              <span className="font-label-mono text-[10px] text-outline">NEURAL ENGINE</span>
            </div>
            <h3 className="font-headline-sm text-base text-on-surface font-semibold mb-1">AI Analyzes Data</h3>
            <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
              Cross-references historical liquidation curves, current marketplace postings, and supply elasticity.
            </p>
            <div className="mt-4 pt-3 flex items-center gap-1.5 text-secondary font-label-mono text-[11px] border-t border-surface-container-high/40">
              <Cpu className="w-3.5 h-3.5" />
              <span>Multi-Layer Regressor</span>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex flex-col bg-surface-container p-6 rounded-xl border border-surface-container-high/60 shadow-md">
            <div className="flex items-center justify-between pb-4">
              <span className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center font-metric-md text-sm font-bold text-secondary border border-secondary/30">
                04
              </span>
              <span className="font-label-mono text-[10px] text-outline">VALUATION REPORT</span>
            </div>
            <h3 className="font-headline-sm text-base text-on-surface font-semibold mb-1">Receive Price Range</h3>
            <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
              Get instant fair value ranges, resale trade-in thresholds, and projected 12-month residual indexes.
            </p>
            <div className="mt-4 pt-3 flex items-center gap-1.5 text-secondary font-label-mono text-[11px] border-t border-surface-container-high/40">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>High-Confidence Output</span>
            </div>
          </div>
        </div>
      </section>

      {/* WHY PHONESENSE AI: SPLIT STATS & ENGINE ADVANTAGES */}
      <section className="w-full bg-surface-container-lowest py-16 md:py-24 border-t border-surface-container-high/60">
        <div className="w-full max-w-[1440px] mx-auto px-gutter md:px-gutter-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Copy */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-label-mono text-xs text-secondary uppercase tracking-widest font-semibold">
                  Why PhoneSense AI
                </span>
                <h2 className="font-headline-lg text-2xl md:text-3xl text-on-surface tracking-tight font-bold">
                  Institutional Telemetry for Consumer Handsets
                </h2>
                <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                  Standard marketplace listings suffer from extreme pricing bias, seller inflation, and arbitrary trade-in penalties. PhoneSense AI removes guesswork by running real-time regression across supply volumes and silicon deprecation.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3 bg-surface-container p-4 rounded-xl border border-surface-container-high/60 shadow-sm">
                  <ShieldCheck className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <span className="font-headline-sm text-sm font-semibold text-on-surface">
                      Unbiased Residual Modeling
                    </span>
                    <span className="font-body-sm text-xs text-on-surface-variant mt-0.5">
                      No retail trade-in markdowns. Valuations reflect actual peer-to-peer equilibrium clearing rates.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-surface-container p-4 rounded-xl border border-surface-container-high/60 shadow-sm">
                  <Clock className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <span className="font-headline-sm text-sm font-semibold text-on-surface">
                      Cycle & Upgrade Forecasting
                    </span>
                    <span className="font-body-sm text-xs text-on-surface-variant mt-0.5">
                      Know precisely whether to sell now or wait for the next generation launch announcements.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-surface-container p-4 rounded-xl border border-surface-container-high/60 shadow-sm">
                  <Layers className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <span className="font-headline-sm text-sm font-semibold text-on-surface">
                      Precision Hardware Weighting
                    </span>
                    <span className="font-body-sm text-xs text-on-surface-variant mt-0.5">
                      Accounts for rare SoC variants, cellular band limits, and regional battery degradation variance.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Telemetry Breakdown Panel */}
            <div className="lg:col-span-6 bg-surface-container p-6 md:p-8 rounded-2xl border border-surface-container-high/80 shadow-xl flex flex-col gap-6">
              <div className="flex items-center justify-between pb-2 border-b border-surface-container-high">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
                  <span className="font-headline-sm text-sm md:text-base font-bold text-on-surface">
                    Real-Time Valuation Telemetry
                  </span>
                </div>
                <span className="font-label-mono text-[10px] text-secondary bg-surface-container-highest px-2 py-0.5 rounded border border-secondary/30">
                  SYS_OK
                </span>
              </div>

              {/* Progress Meters */}
              <div className="flex flex-col gap-4">
                <div>
                  <div className="flex justify-between font-label-mono text-xs mb-1">
                    <span className="text-on-surface-variant">NEURAL REGRESSION CONFIDENCE</span>
                    <span className="text-secondary font-bold">98.4%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                    <div className="h-full bg-secondary rounded-full" style={{ width: '98.4%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-label-mono text-xs mb-1">
                    <span className="text-on-surface-variant">MARKETPLACE DEPTH INDEX</span>
                    <span className="text-primary font-bold">87.1%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                    <div className="h-full bg-primary-container rounded-full" style={{ width: '87.1%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-label-mono text-xs mb-1">
                    <span className="text-on-surface-variant">HARDWARE WEAR DETECTION SENSITIVITY</span>
                    <span className="text-secondary-fixed font-bold">94.0%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                    <div className="h-full bg-secondary-fixed rounded-full" style={{ width: '94.0%' }}></div>
                  </div>
                </div>
              </div>

              {/* Console log snippet */}
              <div className="bg-surface-container-lowest p-4 rounded-lg font-label-mono text-xs text-outline flex flex-col gap-1 border border-surface-container-high/60">
                <div className="text-secondary">&gt; INGEST: 11_BRANDS_FLAGSHIP_SERIES</div>
                <div>&gt; TENSOR: [SoC, RAM, ROM, BATT_CAP, WEAR_COEFF]</div>
                <div>&gt; OPTIMIZER: ADAM_W_LR_0.0003</div>
                <div className="text-on-surface">&gt; STATUS: CONVERGED WITH RESIDUAL VARIANCE &lt; 0.021</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION CTA BANNER */}
      <section className="w-full max-w-[1440px] mx-auto px-gutter md:px-gutter-desktop py-16 md:py-24">
        <div className="relative rounded-2xl bg-gradient-to-r from-surface-container-high via-surface-container to-surface-container-high p-8 md:p-14 overflow-hidden shadow-2xl flex flex-col items-center text-center gap-6 border border-secondary/30">
          <div className="absolute inset-0 bg-secondary/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-secondary-container/20 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="relative z-10 flex flex-col items-center gap-2 max-w-2xl">
            <span className="font-label-mono text-xs text-secondary uppercase tracking-widest font-semibold">
              Instant Market Intelligence
            </span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl text-on-surface font-bold tracking-tight">
              Ready to discover your smartphone's value?
            </h2>
            <p className="font-body-lg text-sm md:text-base text-on-surface-variant">
              Launch our neural predictor in seconds. No registration required for instant baseline market estimates.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/ai-predictor"
              className="inline-flex items-center gap-2 px-8 h-12 rounded-xl bg-primary-container text-on-primary font-headline-sm text-sm font-bold shadow-[0_0_24px_rgba(0,212,238,0.5)] hover:bg-inverse-primary hover:shadow-[0_0_32px_rgba(0,212,238,0.7)] transition-all"
            >
              <Zap className="w-4 h-4 text-secondary fill-secondary" />
              <span>Launch AI Predictor Now</span>
            </Link>

            <Link
              to="/compare"
              className="inline-flex items-center gap-2 px-8 h-12 rounded-xl bg-surface-container-lowest text-on-surface font-headline-sm text-sm font-semibold hover:bg-surface-bright transition-colors border border-surface-container-high"
            >
              <GitCompare className="w-4 h-4 text-secondary" />
              <span>Compare Devices</span>
            </Link>
          </div>

          {/* Compliance Badges */}
          <div className="relative z-10 pt-4 flex flex-wrap items-center justify-center gap-4 text-outline font-label-mono text-xs max-w-xl">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-secondary" />
              <span>Prices shown are neural approximations</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-secondary" />
              <span>Updated every 24 hours</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-secondary" />
              <span>100% Client-Side Privacy</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
