import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, ArrowRight, Check, TrendingDown } from 'lucide-react';

export default function SmartphoneCard({ phone, isComparing, onToggleCompare }) {
  const navigate = useNavigate();

  const handleEstimateResale = () => {
    navigate(`/ai-predictor?model=${encodeURIComponent(phone.name)}&brand=${encodeURIComponent(phone.brand)}`);
  };

  return (
    <article className="bg-[#101E30] rounded-xl p-4 md:p-5 border border-surface-container-high/60 hover:border-secondary/60 shadow-lg hover:shadow-[0_8px_30px_rgba(6,214,240,0.18)] transition-all duration-300 flex flex-col justify-between group relative overflow-hidden">
      {/* Subtle Glow Bloom */}
      <div className="absolute -right-10 -top-10 w-28 h-28 bg-secondary/10 rounded-full blur-2xl pointer-events-none transition-opacity duration-300 group-hover:opacity-100"></div>

      <div>
        {/* Top Header: Brand & Confidence Badge */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded bg-surface-container text-secondary font-label-mono text-[10px] uppercase font-bold tracking-wider border border-secondary/20">
              {phone.brand}
            </span>
            <span className="px-1.5 py-0.5 rounded bg-surface-container-high text-outline font-label-mono text-[10px]">
              {phone.year}
            </span>
          </div>
          <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-secondary/10 border border-secondary/30 text-secondary font-label-mono text-[11px] font-bold">
            <Zap className="w-3 h-3 text-secondary fill-secondary" />
            <span>{phone.badge || `${phone.confidence}% AI`}</span>
          </div>
        </div>

        {/* Studio Image Container */}
        <div className="w-full h-44 rounded-lg bg-surface-container-lowest/80 border border-surface-container-high/40 flex items-center justify-center p-3 mb-3.5 relative overflow-hidden shadow-inner">
          <img
            alt={phone.name}
            className="h-full w-auto object-contain max-h-36 drop-shadow-[0_8px_20px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-transform duration-300"
            src={phone.image}
            loading="lazy"
          />
          <div className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded bg-[#07111F]/90 backdrop-blur-sm text-secondary font-label-mono text-[10px] border border-secondary/20">
            {phone.chipset}
          </div>
        </div>

        {/* Title & Core Specs */}
        <div className="flex flex-col gap-1 mb-3">
          <h2 className="font-headline-sm text-base md:text-[17px] text-on-surface font-bold group-hover:text-secondary transition-colors tracking-tight line-clamp-1">
            {phone.name}
          </h2>
          <div className="flex flex-wrap gap-1 mt-0.5">
            <span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-mono text-[10px]">
              {phone.ram} RAM
            </span>
            <span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-mono text-[10px]">
              {phone.storage}
            </span>
            <span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-mono text-[10px]">
              {phone.battery}
            </span>
          </div>
        </div>
      </div>

      {/* Pricing & Telemetry Footer */}
      <div className="pt-2 border-t border-surface-container-high/50 flex flex-col gap-2.5">
        <div className="flex items-end justify-between">
          <div className="flex flex-col">
            <span className="font-label-mono text-[10px] text-outline uppercase tracking-wider">
              Est. Market Fair Value
            </span>
            <div className="font-metric-lg text-xl md:text-[22px] text-secondary font-bold tracking-tight leading-none mt-1">
              ₹{phone.marketPrice?.toLocaleString('en-IN')}
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="font-label-mono text-[10px] text-outline uppercase tracking-wider">
              1-Yr Projected
            </span>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="font-metric-md text-[13px] text-on-surface font-semibold">
                ₹{phone.predictedResale1Yr?.toLocaleString('en-IN')}
              </span>
              <span className="font-label-mono text-[10px] text-emerald-400 bg-emerald-950/60 px-1 py-0.2 rounded border border-emerald-500/30">
                {phone.resaleRetentionPct}%
              </span>
            </div>
          </div>
        </div>

        {/* 6M Stability Indicator */}
        <div className="flex items-center justify-between text-[11px] text-outline font-label-mono py-1 bg-surface-container-lowest/60 px-2 rounded border border-surface-container-high/40">
          <div className="flex items-center gap-1.5">
            <span>6M Stability:</span>
            {/* SVG Sparkline */}
            <svg className="w-12 h-3.5 text-secondary stroke-current" fill="none" viewBox="0 0 50 14">
              <path d="M 0 11 L 10 9 L 20 10 L 30 6 L 40 7 L 50 3" strokeLinecap="round" strokeWidth="2" />
            </svg>
          </div>
          <span className="text-secondary font-semibold text-[10px]">{phone.stability}</span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between gap-2 pt-1">
          {onToggleCompare ? (
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isComparing}
                onChange={() => onToggleCompare(phone)}
                className="w-3.5 h-3.5 rounded bg-surface-container border-surface-container-high text-primary-container accent-primary-container cursor-pointer"
              />
              <span className="font-label-ui text-xs text-on-surface-variant hover:text-on-surface">
                Compare
              </span>
            </label>
          ) : (
            <Link
              to={`/compare?p1=${phone.id}`}
              className="text-xs text-on-surface-variant hover:text-secondary font-label-ui"
            >
              Compare
            </Link>
          )}

          <button
            onClick={handleEstimateResale}
            className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary font-label-ui text-xs font-semibold hover:bg-inverse-primary transition-all shadow-md flex items-center gap-1 group/btn"
            type="button"
          >
            <span>Valuation Matrix</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
