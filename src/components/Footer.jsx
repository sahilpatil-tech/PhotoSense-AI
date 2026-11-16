import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, RefreshCw, Cpu, Activity } from 'lucide-react';

const LOGO_URL = 'https://lh3.googleusercontent.com/aida/AEtjO1UzqCrV9rdYLJ0jcuGChUg-uyyQ008-Hn55Gbk559XYA2GdnbJU250bhXbj8cuFQGq5uHtisxEpBhV9AKj8Mrz-KSETnqWwGp2xPlOla_nZHVx4tkGIcw0YT-BYdu_zhRcJW6UhlIir5LdOMgnKNUSpIh4gCdJbLeKwsMwCya_SeEnqqQwEeG5jJos385Ab9sESaBiJtWFSbR4aObayd1Hx5m7M63n-2Fbw23xhF6-dNQ';

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-lowest border-t border-surface-container-high/60 py-space-2xl shadow-[0_-1px_12px_rgba(0,0,0,0.5)]">
      <div className="w-full max-w-[1440px] mx-auto px-gutter md:px-gutter-desktop">
        
        {/* Top Split: Brand narrative & Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-space-xl pb-space-xl border-b border-surface-container-high/40">
          <div className="md:col-span-5 flex flex-col gap-space-sm">
            <div className="flex items-center gap-space-sm">
              <img alt="PhoneSense AI Emblem" className="h-7 w-auto object-contain" src={LOGO_URL} />
              <span className="font-headline-sm text-lg text-on-surface font-bold tracking-tight">
                PhoneSense <span className="text-secondary">AI</span>
              </span>
            </div>
            <p className="text-on-surface-variant font-body-md text-sm max-w-sm leading-relaxed">
              Smarter Prices. Smarter Decisions. Advanced algorithmic telemetry and hardware depreciation modeling forecasting consumer smartphone valuation dynamics in real time.
            </p>
            <div className="flex items-center gap-3 pt-1 text-xs text-outline font-label-mono">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container border border-surface-container-high">
                <Cpu className="w-3.5 h-3.5 text-secondary" />
                <span>v2.4 Neural Matrix</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container border border-surface-container-high">
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                <span>Latency: 14ms</span>
              </span>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-wrap gap-x-space-2xl gap-y-space-md justify-start md:justify-end items-center">
            <nav className="flex flex-wrap gap-x-space-lg gap-y-space-sm">
              <Link to="/" className="text-on-surface-variant font-label-ui text-xs hover:text-secondary transition-colors">
                Home
              </Link>
              <Link to="/ai-predictor" className="text-on-surface-variant font-label-ui text-xs hover:text-secondary transition-colors">
                AI Predictor
              </Link>
              <Link to="/explore-phones" className="text-on-surface-variant font-label-ui text-xs hover:text-secondary transition-colors">
                Explore Phones
              </Link>
              <Link to="/compare" className="text-on-surface-variant font-label-ui text-xs hover:text-secondary transition-colors">
                Compare
              </Link>
              <Link to="/price-trends" className="text-on-surface-variant font-label-ui text-xs hover:text-secondary transition-colors">
                Price Trends
              </Link>
              <Link to="/about" className="text-on-surface-variant font-label-ui text-xs hover:text-secondary transition-colors">
                About
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom Disclaimers & Copyright */}
        <div className="pt-space-md flex flex-col md:flex-row items-center justify-between gap-space-sm text-center md:text-left">
          <div className="flex items-center gap-2 text-outline font-label-mono text-[11px] max-w-xl">
            <Shield className="w-4 h-4 text-secondary shrink-0 hidden sm:block" />
            <p>
              <strong>Important Disclaimer:</strong> All prices and predictions shown in demo mode are illustrative neural estimates calculated from sample parameters and may differ from actual retail or secondary market clearing prices.
            </p>
          </div>
          <p className="text-outline font-label-mono text-xs shrink-0">
            © 2026 PhoneSense AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
