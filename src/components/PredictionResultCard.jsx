import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  Download,
  Share2,
  RefreshCw,
  GitCompare,
  BrainCircuit,
  Info
} from 'lucide-react';

export default function PredictionResultCard({ result, formData, onRecalculate }) {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [notification, setNotification] = useState('');

  if (!result) return null;

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleCopy = () => {
    const text = `PhoneSense AI Valuation for ${formData.brand} ${formData.model}:\nMode: ${result.mode.toUpperCase()}\nEstimated Value: ₹${result.fairMarket.toLocaleString('en-IN')}\nCorridor: ₹${result.quickClearing.toLocaleString('en-IN')} - ₹${result.peakRetail.toLocaleString('en-IN')}\nConfidence: ${result.confidence}%`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    showToast('Valuation telemetry copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadDossier = () => {
    showToast('Compiling Precision PDF Dossier...');
  };

  const handleCompare = () => {
    navigate(`/compare?model=${encodeURIComponent(formData.model)}`);
  };

  // Compute dynamic trajectory curve if timelinePoints are returned
  const points = result.timelinePoints;
  let dynamicPath = "M 0,45 Q 60,38 120,40 T 220,24 T 340,16";
  let dynamicArea = "M 0,45 Q 60,38 120,40 T 220,24 T 340,16 L 340,60 L 0,60 Z";
  let renderedCircles = null;

  if (Array.isArray(points) && points.length >= 2) {
    const prices = points.map((p) => p.price);
    const minP = Math.min(...prices) * 0.96;
    const maxP = Math.max(...prices) * 1.04;
    const range = maxP - minP || 1;
    const coords = points.map((p, idx) => {
      const x = Math.round((idx / (points.length - 1)) * 340);
      const y = Math.round(50 - ((p.price - minP) / range) * 40);
      return { x, y, price: p.price, period: p.period };
    });
    dynamicPath = coords.reduce((acc, pt, idx) => (idx === 0 ? `M ${pt.x},${pt.y}` : `${acc} L ${pt.x},${pt.y}`), '');
    dynamicArea = `${dynamicPath} L 340,60 L 0,60 Z`;
    renderedCircles = coords.map((pt, idx) => (
      <circle
        key={idx}
        cx={pt.x}
        cy={pt.y}
        fill={idx === coords.length - 1 ? '#86ecff' : idx === 3 ? '#ffffff' : '#00d4ee'}
        r={idx === 3 ? 4 : 3}
        stroke="#2563eb"
        strokeWidth="1.5"
      />
    ));
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Toast Notification Banner */}
      {notification && (
        <div className="p-3 rounded-xl bg-secondary/15 border border-secondary/40 text-secondary text-xs font-label-mono flex items-center justify-between shadow-lg animate-fade-in">
          <span>{notification}</span>
          <span className="w-2 h-2 rounded-full bg-secondary animate-ping"></span>
        </div>
      )}

      {/* Holographic HUD Status Bar */}
      <div className="flex items-center justify-between p-3.5 rounded-xl bg-surface-container-high/90 border border-secondary/30 shadow-[0_0_15px_rgba(0,212,238,0.15)]">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-80"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
          </span>
          <div className="flex flex-col">
            <span className="font-label-mono text-xs text-on-surface font-bold uppercase tracking-wider flex items-center gap-1.5">
              <span>{result.mode === 'new' ? 'RETAIL VALUATION' : result.mode === 'used' ? 'USED RESALE VALUATION' : 'FUTURE FORECAST MATRIX'}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            </span>
            <span className="font-label-mono text-[10px] text-outline">
              {formData.brand} {formData.model} • {formData.storage || '256GB'} • {formData.ram || '12GB'}
            </span>
          </div>
        </div>
        {result.prediction_id ? (
          <Link
            to={`/history?id=${result.prediction_id}`}
            className="font-label-mono text-[10px] text-secondary hover:text-white bg-surface-container hover:bg-surface-container-highest px-2.5 py-1 rounded-md border border-secondary/30 transition-colors flex items-center gap-1 shadow-sm"
            title="Inspect persisted record in MongoDB Audit History"
          >
            <span>Saved: {result.prediction_id}</span>
            <span className="text-secondary">→</span>
          </Link>
        ) : (
          <span className="font-label-mono text-[10px] text-secondary bg-surface-container px-2 py-1 rounded border border-secondary/30">
            SYNCHRONIZED
          </span>
        )}
      </div>

      {/* Main Valuation Console Card */}
      <div className="glass-card p-5 md:p-6 rounded-2xl shadow-2xl flex flex-col gap-5 relative overflow-hidden neon-border">
        <div className="absolute -right-16 -top-16 w-48 h-48 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none"></div>

        {/* Target Fair Value & Confidence Ring Gauge */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col">
            <span className="font-label-mono text-xs text-secondary uppercase tracking-widest flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-secondary" />
              <span>Target Fair Valuation Index</span>
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-metric-xl text-3xl md:text-4xl text-on-surface font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-secondary">
                ₹{result.fairMarket?.toLocaleString('en-IN')}
              </span>
              <span className="font-label-mono text-xs text-secondary font-bold">INR</span>
            </div>
            <span className="font-label-mono text-[11px] text-outline mt-0.5">
              Calibrated algorithmic market equilibrium
            </span>
          </div>

          {/* Confidence Ring Gauge */}
          <div className="flex items-center gap-2.5 bg-surface-container-low px-3 py-2 rounded-xl border border-secondary/30 shadow-[0_0_12px_rgba(0,212,238,0.2)]">
            <svg className="w-9 h-9 -rotate-90 text-secondary shrink-0" viewBox="0 0 36 36">
              <path
                className="text-surface-container-high"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
              />
              <path
                className="text-secondary"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeDasharray={`${result.confidence || 96}, 100`}
                strokeLinecap="round"
                strokeWidth="3.5"
              />
            </svg>
            <div className="flex flex-col">
              <span className="font-metric-md text-sm font-bold text-secondary leading-none">
                {result.confidence}%
              </span>
              <span className="font-label-mono text-[9px] text-outline tracking-wider mt-0.5">
                {result.reliabilityText || 'VERIFIED'}
              </span>
            </div>
          </div>
        </div>

        {/* Estimated Price Range Window & Distribution Bar */}
        <div className="flex flex-col gap-2 bg-surface-container-lowest/90 p-3.5 rounded-xl border border-outline-variant/60">
          <div className="flex items-center justify-between">
            <span className="font-label-mono text-xs text-outline uppercase tracking-wider">
              Estimated Valuation Corridor
            </span>
            <span className="font-metric-md text-xs md:text-sm font-bold text-secondary">
              ₹{result.quickClearing?.toLocaleString('en-IN')} – ₹{result.peakRetail?.toLocaleString('en-IN')}
            </span>
          </div>

          {/* Quartile Bar */}
          <div className="relative w-full h-3 bg-surface-container-high rounded-full overflow-hidden mt-1 p-0.5">
            <div className="h-full bg-gradient-to-r from-blue-600 via-secondary to-cyan-300 rounded-full shadow-[0_0_12px_#00d4ee]"></div>
            <div className="absolute left-[52%] top-0 bottom-0 w-1.5 bg-white rounded-full shadow-[0_0_8px_#ffffff]"></div>
          </div>

          {/* Quartile Markers */}
          <div className="flex justify-between font-label-mono text-[10px] text-outline mt-1">
            <span className="text-blue-300">Quick Liquidate (₹{Math.round(result.quickClearing / 1000)}k)</span>
            <span className="text-secondary font-bold">Fair Market (₹{Math.round(result.fairMarket / 1000)}k)</span>
            <span className="text-cyan-200">Collector / Top (₹{Math.round(result.peakRetail / 1000)}k)</span>
          </div>
        </div>

        {/* Visual Sparkline */}
        <div className="flex flex-col gap-1.5 bg-surface-container-lowest/80 p-3 rounded-xl border border-outline-variant/40">
          <div className="flex items-center justify-between">
            <span className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-secondary" />
              <span>Price Trajectory & Momentum Curve</span>
            </span>
            <span className="font-label-mono text-[10px] text-emerald-400 font-bold">
              +2.4% Safe Corridor
            </span>
          </div>

          <div className="h-16 w-full relative pt-1">
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 340 60">
              <defs>
                <linearGradient id="sparklineGrad" x1="0%" x2="100%" y1="0%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#00d4ee" stopOpacity="1" />
                  <stop offset="100%" stopColor="#86ecff" stopOpacity="0.9" />
                </linearGradient>
                <linearGradient id="areaGrad" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#00d4ee" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#00d4ee" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={dynamicArea} fill="url(#areaGrad)" />
              <path d={dynamicPath} fill="none" stroke="url(#sparklineGrad)" strokeLinecap="round" strokeWidth="2.5" />
              {renderedCircles ? (
                renderedCircles
              ) : (
                <>
                  <line stroke="#434655" strokeDasharray="3 3" strokeWidth="1.5" x1="220" x2="220" y1="5" y2="55" />
                  <circle cx="60" cy="39" fill="#3b82f6" r="3" />
                  <circle cx="120" cy="40" fill="#00d4ee" r="3" />
                  <circle cx="220" cy="24" fill="#ffffff" r="4.5" stroke="#00d4ee" strokeWidth="2" />
                  <circle cx="300" cy="18" fill="#86ecff" r="3.5" stroke="#2563eb" />
                </>
              )}
            </svg>
          </div>
          <div className="flex justify-between font-label-mono text-[9px] text-outline px-1">
            <span>-90 Days</span>
            <span className="text-secondary font-bold">TODAY (₹{Math.round(result.fairMarket / 1000)}k)</span>
            <span>+90 Days Forecast</span>
          </div>
        </div>

        {/* 5 Factor Attribution Bars */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider">
              Algorithmic Factor Attribution Weights
            </span>
            <span className="font-label-mono text-[10px] text-secondary">
              5 Telemetry Signals
            </span>
          </div>

          <div className="space-y-2">
            {result.factors?.map((f, i) => (
              <div key={i}>
                <div className="flex justify-between font-label-mono text-[11px] mb-1">
                  <span className="text-on-surface">{f.name}</span>
                  <span className={`font-bold ${f.positive ? 'text-secondary' : 'text-amber-400'}`}>
                    {f.impact}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-surface-container-lowest rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${f.positive ? 'bg-secondary' : 'bg-amber-400'}`}
                    style={{ width: `${f.barPct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Valuation Verdict Card */}
        <div className="flex gap-3 p-3.5 rounded-xl bg-surface-container-high/80 border border-secondary/20 backdrop-blur-md">
          <div className="p-2 rounded-lg bg-surface-container text-secondary shrink-0 self-start">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="font-label-mono text-xs font-bold text-secondary uppercase tracking-wider">
                AI Valuation Verdict
              </span>
              <span className="px-2 py-0.5 rounded text-[9px] bg-secondary/15 text-secondary font-bold border border-secondary/30">
                {result.verdictBadge || 'VERIFIED'}
              </span>
            </div>
            <p className="font-body-sm text-xs text-on-surface leading-relaxed">
              {result.verdict}
            </p>
          </div>
        </div>

        {/* 4 Flagship Action Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          <button
            type="button"
            onClick={handleCompare}
            className="p-2.5 min-h-[44px] flex flex-col items-center justify-center gap-1 rounded-xl bg-surface-container-high text-on-surface-variant hover:text-secondary hover:bg-surface-variant border border-outline-variant/40 transition-all font-label-mono text-[11px]"
          >
            <GitCompare className="w-4 h-4" />
            <span>Compare</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadDossier}
            className="p-2.5 min-h-[44px] flex flex-col items-center justify-center gap-1 rounded-xl bg-surface-container-high text-on-surface-variant hover:text-secondary hover:bg-surface-variant border border-outline-variant/40 transition-all font-label-mono text-[11px]"
          >
            <Download className="w-4 h-4" />
            <span>Audit PDF</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="p-2.5 min-h-[44px] flex flex-col items-center justify-center gap-1 rounded-xl bg-surface-container-high text-on-surface-variant hover:text-secondary hover:bg-surface-variant border border-outline-variant/40 transition-all font-label-mono text-[11px]"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Share'}</span>
          </button>

          <button
            type="button"
            onClick={onRecalculate}
            className="p-2.5 min-h-[44px] flex flex-col items-center justify-center gap-1 rounded-xl bg-secondary/15 text-secondary hover:bg-secondary hover:text-on-secondary-fixed border border-secondary/40 transition-all font-label-mono text-[11px] font-bold"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Recalculate</span>
          </button>
        </div>
      </div>

      {/* Demo Mode Notice */}
      <div className="flex items-center gap-2 p-3 rounded-lg bg-surface-container-lowest border border-outline-variant/40 text-outline text-[11px] font-label-mono">
        <Info className="w-4 h-4 text-secondary shrink-0" />
        <span>Demonstration analytics: Calculated using sample market telemetry and calibrated depreciation curves.</span>
      </div>
    </div>
  );
}
