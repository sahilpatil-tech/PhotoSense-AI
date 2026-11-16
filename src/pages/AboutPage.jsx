import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Cpu,
  Database,
  Lock,
  Layers,
  Sparkles,
  ArrowRight,
  Zap,
  Globe2,
  LineChart
} from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen bg-surface pt-6 pb-20">
      <div className="w-full max-w-[1440px] mx-auto px-gutter md:px-gutter-desktop flex flex-col gap-12">
        
        {/* Header Block */}
        <div className="flex flex-col gap-3 max-w-3xl pb-6 border-b border-surface-container-high/60">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface-container-high border border-secondary/30 text-secondary font-label-mono text-xs uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            About PhoneSense AI // Mission & Architecture
          </div>
          <h1 className="font-headline-lg text-3xl sm:text-4xl md:text-5xl text-on-surface font-extrabold tracking-tight">
            Democratizing Smartphone <span className="text-secondary">Valuation Intelligence</span>
          </h1>
          <p className="font-body-lg text-sm md:text-base text-on-surface-variant leading-relaxed">
            PhoneSense AI was engineered to eradicate pricing asymmetry in the consumer smartphone ecosystem through rigorous algorithmic modeling, objective secondary clearing indexes, and hardware-level degradation telemetry.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-container p-6 rounded-2xl border border-surface-container-high shadow-lg flex flex-col gap-3">
            <div className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center text-secondary">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-headline-sm text-base text-on-surface font-bold">Unbiased Transparency</h3>
            <p className="font-body-md text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Standard retail trade-in platforms enforce hidden markdowns between 25% to 40% to profit on arbitrage. PhoneSense AI models true peer-to-peer equilibrium clearing rates with no commercial bias.
            </p>
          </div>

          <div className="bg-surface-container p-6 rounded-2xl border border-surface-container-high shadow-lg flex flex-col gap-3">
            <div className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center text-secondary">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="font-headline-sm text-base text-on-surface font-bold">Silicon-Level Weighting</h3>
            <p className="font-body-md text-xs md:text-sm text-on-surface-variant leading-relaxed">
              We look beyond superficial specs. Our regression models weight silicon node lithography (3nm vs 4nm), sustained thermal stability, RAM generation (LPDDR5X), and storage flash protocols (UFS 4.0 vs NVMe).
            </p>
          </div>

          <div className="bg-surface-container p-6 rounded-2xl border border-surface-container-high shadow-lg flex flex-col gap-3">
            <div className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center text-secondary">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="font-headline-sm text-base text-on-surface font-bold">Client-Side Privacy</h3>
            <p className="font-body-md text-xs md:text-sm text-on-surface-variant leading-relaxed">
              We believe your device configuration and telemetry belong to you. PhoneSense AI runs client-side diagnostic evaluations without collecting device identifiers, serials, or IMEIs.
            </p>
          </div>
        </div>

        {/* Neural Pipeline Architecture Section */}
        <div className="glass-card p-6 md:p-10 rounded-2xl border border-surface-container-high/80 shadow-2xl flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label-mono text-xs text-secondary uppercase tracking-widest font-semibold">
              System Architecture
            </span>
            <h2 className="font-headline-lg text-2xl md:text-3xl text-on-surface font-bold tracking-tight">
              The PhoneSense Telemetry Pipeline
            </h2>
            <p className="font-body-md text-xs md:text-sm text-on-surface-variant">
              How our algorithmic valuation models turn raw hardware parameters into calibrated market corridors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            <div className="flex flex-col gap-3 p-5 rounded-xl bg-surface-container-lowest/80 border border-surface-container-high">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary font-mono text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <span className="font-label-mono text-xs text-secondary font-bold uppercase">
                  Data Ingestion Layer
                </span>
              </div>
              <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                Ingests active SKU listings, refurbished transaction records, retail discount schedules, and verified trade-in portals across 14 major Indian electronics corridors.
              </p>
            </div>

            <div className="flex flex-col gap-3 p-5 rounded-xl bg-surface-container-lowest/80 border border-surface-container-high">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary font-mono text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <span className="font-label-mono text-xs text-secondary font-bold uppercase">
                  Neural Depreciation Core
                </span>
              </div>
              <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                Calibrates brand loyalty premiums, battery health decay factor, cosmetic physical grade penalties, and screen replacement deductions to isolate fair median liquidity.
              </p>
            </div>

            <div className="flex flex-col gap-3 p-5 rounded-xl bg-surface-container-lowest/80 border border-surface-container-high">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary font-mono text-xs font-bold flex items-center justify-center">
                  3
                </span>
                <span className="font-label-mono text-xs text-secondary font-bold uppercase">
                  Temporal Forecast Engine
                </span>
              </div>
              <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                Maps device lifecycle against manufacturer launch cycles to project 1, 3, 6, and 12-month residual value trajectories so users know when to hold or liquidate.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="p-8 md:p-12 rounded-2xl bg-gradient-to-r from-surface-container-high to-surface-container border border-secondary/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-xl text-center md:text-left">
            <h3 className="font-headline-lg text-xl md:text-2xl font-bold text-on-surface">
              Explore Our Smartphone Database
            </h3>
            <p className="font-body-md text-xs md:text-sm text-on-surface-variant">
              Browse over 48 indexed smartphones with live liquidity estimates, or calculate a custom diagnostic valuation in seconds.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/explore-phones"
              className="px-6 py-3 rounded-xl bg-surface-container text-on-surface hover:text-secondary border border-surface-container-high font-semibold text-xs font-label-ui transition-colors"
            >
              Explore Phones
            </Link>
            <Link
              to="/ai-predictor"
              className="px-6 py-3 rounded-xl bg-primary-container text-on-primary font-semibold text-xs font-label-ui shadow-md hover:bg-inverse-primary transition-all flex items-center gap-1.5"
            >
              <Zap className="w-4 h-4 text-secondary fill-secondary" />
              <span>Launch Predictor</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
