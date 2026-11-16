import React from 'react';
import { ArrowLeftRight, CheckCircle, Award, Zap, ShieldAlert, Cpu, Sparkles, RefreshCw, AlertCircle } from 'lucide-react';

export default function ComparisonTable({
  phoneA,
  phoneB,
  allPhones,
  onSelectPhoneA,
  onSelectPhoneB,
  onSwap,
  backendResult = null,
  isComparing = false,
  compareError = null,
  onRetryCompare = null,
}) {
  if (!phoneA || !phoneB) return null;

  const winnerMap = backendResult?.winnerMap || {};
  const isRetentionWinnerA = winnerMap.retention ? winnerMap.retention === phoneA.id : phoneA.resaleRetentionPct >= phoneB.resaleRetentionPct;
  const isRetentionWinnerB = winnerMap.retention ? winnerMap.retention === phoneB.id : phoneB.resaleRetentionPct > phoneA.resaleRetentionPct;

  const isSiliconWinnerA = winnerMap.silicon ? winnerMap.silicon === phoneA.id : false;
  const isSiliconWinnerB = winnerMap.silicon ? winnerMap.silicon === phoneB.id : false;

  const isBatteryWinnerA = winnerMap.battery ? winnerMap.battery === phoneA.id : false;
  const isBatteryWinnerB = winnerMap.battery ? winnerMap.battery === phoneB.id : false;

  const verdictText = backendResult?.recommendationVerdict || (
    phoneA.resaleRetentionPct >= phoneB.resaleRetentionPct
      ? `${phoneA.name} offers superior monetary value retention (+${phoneA.resaleRetentionPct - phoneB.resaleRetentionPct}% over 1 year), making it the safer secondary asset. Conversely, ${phoneB.name} delivers higher silicon throughput and battery longevity.`
      : `${phoneB.name} offers superior value preservation (+${phoneB.resaleRetentionPct - phoneA.resaleRetentionPct}% over 1 year) along with competitive hardware specifications.`
  );

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Error state alert if comparison endpoint failed */}
      {compareError && (
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs font-label-ui flex items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              Backend confrontation service notice: {compareError}. Showing client-side comparison calculations.
            </span>
          </div>
          {onRetryCompare && (
            <button
              type="button"
              onClick={onRetryCompare}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-500/20 hover:bg-amber-500/30 text-amber-100 font-semibold transition-colors shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry API</span>
            </button>
          )}
        </div>
      )}

      {/* Top Device Switcher / Ribbon */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-surface-container-low border border-surface-container-high shadow-lg">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="font-label-mono text-xs text-outline uppercase">Device Alpha:</span>
            <select
              value={phoneA.id}
              onChange={(e) => {
                const found = allPhones.find((p) => p.id === e.target.value);
                if (found) onSelectPhoneA(found);
              }}
              className="bg-surface-container-lowest border border-surface-container-high text-on-surface text-xs font-semibold px-3 py-2 rounded-lg focus:outline-none focus:border-secondary cursor-pointer"
            >
              {allPhones.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onSwap}
            className="p-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-secondary hover:text-white transition-all flex items-center gap-1 text-xs font-label-ui border border-surface-container-high"
            title="Swap positions"
          >
            <ArrowLeftRight className="w-4 h-4" />
            <span className="hidden sm:inline">Swap</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="font-label-mono text-xs text-outline uppercase">Device Beta:</span>
            <select
              value={phoneB.id}
              onChange={(e) => {
                const found = allPhones.find((p) => p.id === e.target.value);
                if (found) onSelectPhoneB(found);
              }}
              className="bg-surface-container-lowest border border-surface-container-high text-on-surface text-xs font-semibold px-3 py-2 rounded-lg focus:outline-none focus:border-secondary cursor-pointer"
            >
              {allPhones.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isComparing ? (
            <span className="font-label-mono text-[11px] text-secondary bg-surface-container px-2.5 py-1 rounded-full border border-secondary/20 flex items-center gap-1.5 animate-pulse">
              <RefreshCw className="w-3 h-3 animate-spin text-secondary" />
              <span>Evaluating Confrontation...</span>
            </span>
          ) : backendResult ? (
            <span className="font-label-mono text-[11px] text-emerald-400 bg-surface-container px-2.5 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Backend AI Evaluated</span>
            </span>
          ) : (
            <span className="font-label-mono text-[11px] text-secondary bg-surface-container px-2.5 py-1 rounded-full border border-secondary/20">
              96.4% Algorithmic Confrontation
            </span>
          )}
        </div>
      </div>

      {/* Dual Hero Confrontation Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-center">
        
        {/* Left Device Card */}
        <div className="lg:col-span-5 bg-surface-container/90 backdrop-blur-xl rounded-xl p-5 border border-surface-container-high shadow-xl relative overflow-hidden group">
          <div className="absolute -top-20 -left-20 w-52 h-52 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary font-bold">
                  Neural Node Alpha
                </span>
              </div>
              <h2 className="font-headline-md text-lg md:text-xl text-on-surface font-bold">
                {phoneA.name}
              </h2>
              <p className="font-label-mono text-[11px] text-outline">
                {phoneA.storage} • {phoneA.chipset}
              </p>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-secondary font-label-mono text-[10px] border border-secondary/20">
              {phoneA.tier}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 relative flex items-center justify-center p-2 rounded-lg bg-surface-container-low h-40">
              <img
                src={phoneA.image}
                alt={phoneA.name}
                className="max-h-32 w-auto object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="sm:col-span-7 flex flex-col gap-2">
              <div className="bg-surface-container-low p-2.5 rounded-lg">
                <span className="font-label-mono text-[10px] text-outline uppercase block">Launch Price</span>
                <span className="font-metric-md text-sm text-on-surface">₹{phoneA.launchPrice?.toLocaleString('en-IN')}</span>
              </div>
              <div className="bg-surface-container-low p-2.5 rounded-lg">
                <span className="font-label-mono text-[10px] text-outline uppercase block">Current Est. Market</span>
                <div className="flex items-baseline gap-2">
                  <span className="font-metric-md text-sm text-on-surface font-semibold">₹{phoneA.marketPrice?.toLocaleString('en-IN')}</span>
                  <span className="font-label-mono text-[10px] text-secondary">Fair Range</span>
                </div>
              </div>
              <div className="bg-surface-container-high p-2.5 rounded-lg border border-secondary/20">
                <div className="flex items-center justify-between">
                  <span className="font-label-mono text-[10px] text-secondary uppercase font-semibold">1-Yr Forecast Resale</span>
                  <span className="font-label-mono text-[9px] px-1.5 py-0.2 rounded bg-secondary-container/20 text-secondary font-bold">
                    {phoneA.resaleRetentionPct}% Hold
                  </span>
                </div>
                <span className="font-metric-lg text-base text-secondary font-bold">
                  ₹{phoneA.predictedResale1Yr?.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Center VS Badge */}
        <div className="lg:col-span-1 flex flex-col items-center justify-center my-2 lg:my-0 relative z-10 shrink-0">
          <div className="w-12 h-12 rounded-full bg-surface-container-highest shadow-[0_0_20px_rgba(0,212,238,0.35)] flex flex-col items-center justify-center border border-secondary/30">
            <span className="font-metric-lg text-base text-secondary font-extrabold tracking-tighter leading-none">
              VS
            </span>
            <span className="font-label-mono text-[8px] text-outline uppercase tracking-wider leading-none mt-0.5">
              AI RUN
            </span>
          </div>
        </div>

        {/* Right Device Card */}
        <div className="lg:col-span-5 bg-surface-container/90 backdrop-blur-xl rounded-xl p-5 border border-surface-container-high shadow-xl relative overflow-hidden group">
          <div className="absolute -top-20 -right-20 w-52 h-52 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary font-bold">
                  Neural Node Beta
                </span>
              </div>
              <h2 className="font-headline-md text-lg md:text-xl text-on-surface font-bold">
                {phoneB.name}
              </h2>
              <p className="font-label-mono text-[11px] text-outline">
                {phoneB.storage} • {phoneB.chipset}
              </p>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-secondary font-label-mono text-[10px] border border-secondary/20">
              {phoneB.tier}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 relative flex items-center justify-center p-2 rounded-lg bg-surface-container-low h-40">
              <img
                src={phoneB.image}
                alt={phoneB.name}
                className="max-h-32 w-auto object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="sm:col-span-7 flex flex-col gap-2">
              <div className="bg-surface-container-low p-2.5 rounded-lg">
                <span className="font-label-mono text-[10px] text-outline uppercase block">Launch Price</span>
                <span className="font-metric-md text-sm text-on-surface">₹{phoneB.launchPrice?.toLocaleString('en-IN')}</span>
              </div>
              <div className="bg-surface-container-low p-2.5 rounded-lg">
                <span className="font-label-mono text-[10px] text-outline uppercase block">Current Est. Market</span>
                <div className="flex items-baseline gap-2">
                  <span className="font-metric-md text-sm text-on-surface font-semibold">₹{phoneB.marketPrice?.toLocaleString('en-IN')}</span>
                  <span className="font-label-mono text-[10px] text-secondary">Fair Range</span>
                </div>
              </div>
              <div className="bg-surface-container-high p-2.5 rounded-lg border border-secondary/20">
                <div className="flex items-center justify-between">
                  <span className="font-label-mono text-[10px] text-secondary uppercase font-semibold">1-Yr Forecast Resale</span>
                  <span className="font-label-mono text-[9px] px-1.5 py-0.2 rounded bg-secondary-container/20 text-secondary font-bold">
                    {phoneB.resaleRetentionPct}% Hold
                  </span>
                </div>
                <span className="font-metric-lg text-base text-secondary font-bold">
                  ₹{phoneB.predictedResale1Yr?.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Multi-Category Comparison Table */}
      <div className="bg-surface-container/80 backdrop-blur-xl rounded-xl overflow-hidden shadow-xl border border-surface-container-high">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left min-w-[640px]">
            <thead>
              <tr className="bg-surface-container-lowest text-outline font-label-mono text-xs uppercase tracking-wider border-b border-surface-container-high">
                <th className="py-3 px-5 w-2/5">Metric Parameter</th>
                <th className="py-3 px-5 w-[30%] text-secondary">{phoneA.name}</th>
                <th className="py-3 px-5 w-[30%] text-secondary">{phoneB.name}</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              
              {/* Category 1: Pricing & Resale */}
              <tr className="bg-surface-container-high/60 border-b border-surface-container-high">
                <td colSpan={3} className="py-2.5 px-5 font-label-mono text-xs uppercase tracking-wider text-secondary font-bold">
                  1. Pricing & Resale Depreciation Dynamics
                </td>
              </tr>
              <tr className="border-b border-surface-container-high/40 hover:bg-surface-container-high/30 transition-colors">
                <td className="py-3 px-5 text-on-surface-variant font-medium">Launch Price (MSRP)</td>
                <td className="py-3 px-5 font-mono">₹{phoneA.launchPrice?.toLocaleString('en-IN')}</td>
                <td className="py-3 px-5 font-mono">₹{phoneB.launchPrice?.toLocaleString('en-IN')}</td>
              </tr>
              <tr className="border-b border-surface-container-high/40 hover:bg-surface-container-high/30 transition-colors">
                <td className="py-3 px-5 text-on-surface-variant font-medium">Current Estimated Market</td>
                <td className="py-3 px-5 font-mono">₹{phoneA.marketPrice?.toLocaleString('en-IN')}</td>
                <td className="py-3 px-5 font-mono">₹{phoneB.marketPrice?.toLocaleString('en-IN')}</td>
              </tr>
              <tr className="border-b border-surface-container-high/40 hover:bg-surface-container-high/30 transition-colors">
                <td className="py-3 px-5 text-on-surface-variant font-medium">
                  <div>1-Year Predicted Resale Value</div>
                  <div className="font-label-mono text-[10px] text-outline">Neural Trajectory Model</div>
                </td>
                <td className={`py-3 px-5 ${isRetentionWinnerA ? 'bg-secondary/10' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-mono font-bold text-secondary">₹{phoneA.predictedResale1Yr?.toLocaleString('en-IN')}</div>
                      <div className="font-label-mono text-[11px] text-secondary">{phoneA.resaleRetentionPct}% Retention</div>
                    </div>
                    {isRetentionWinnerA && (
                      <span className="px-2 py-0.5 rounded text-[9px] bg-secondary text-on-secondary-fixed font-bold font-label-mono">
                        WINNER
                      </span>
                    )}
                  </div>
                </td>
                <td className={`py-3 px-5 ${isRetentionWinnerB ? 'bg-secondary/10' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-mono font-bold text-secondary">₹{phoneB.predictedResale1Yr?.toLocaleString('en-IN')}</div>
                      <div className="font-label-mono text-[11px] text-secondary">{phoneB.resaleRetentionPct}% Retention</div>
                    </div>
                    {isRetentionWinnerB && (
                      <span className="px-2 py-0.5 rounded text-[9px] bg-secondary text-on-secondary-fixed font-bold font-label-mono">
                        WINNER
                      </span>
                    )}
                  </div>
                </td>
              </tr>

              {/* Category 2: Core Silicon */}
              <tr className="bg-surface-container-high/60 border-b border-surface-container-high">
                <td colSpan={3} className="py-2.5 px-5 font-label-mono text-xs uppercase tracking-wider text-secondary font-bold">
                  2. Core Computing & Silicon Architecture
                </td>
              </tr>
              <tr className="border-b border-surface-container-high/40 hover:bg-surface-container-high/30 transition-colors">
                <td className="py-3 px-5 text-on-surface-variant font-medium">Chipset & Node</td>
                <td className={`py-3 px-5 ${isSiliconWinnerA ? 'bg-secondary/10' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-secondary">{phoneA.chipset}</span>
                      <span className="block font-label-mono text-[11px] text-outline">{phoneA.chipsetNode}</span>
                    </div>
                    {isSiliconWinnerA && (
                      <span className="px-2 py-0.5 rounded text-[9px] bg-secondary text-on-secondary-fixed font-bold font-label-mono">
                        EDGE
                      </span>
                    )}
                  </div>
                </td>
                <td className={`py-3 px-5 ${isSiliconWinnerB ? 'bg-secondary/10' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-secondary">{phoneB.chipset}</span>
                      <span className="block font-label-mono text-[11px] text-outline">{phoneB.chipsetNode}</span>
                    </div>
                    {isSiliconWinnerB && (
                      <span className="px-2 py-0.5 rounded text-[9px] bg-secondary text-on-secondary-fixed font-bold font-label-mono">
                        EDGE
                      </span>
                    )}
                  </div>
                </td>
              </tr>
              <tr className="border-b border-surface-container-high/40 hover:bg-surface-container-high/30 transition-colors">
                <td className="py-3 px-5 text-on-surface-variant font-medium">System RAM</td>
                <td className="py-3 px-5">{phoneA.ram} {phoneA.ramType}</td>
                <td className="py-3 px-5">{phoneB.ram} {phoneB.ramType}</td>
              </tr>
              <tr className="border-b border-surface-container-high/40 hover:bg-surface-container-high/30 transition-colors">
                <td className="py-3 px-5 text-on-surface-variant font-medium">Internal Flash Storage</td>
                <td className="py-3 px-5">{phoneA.storage} {phoneA.storageType}</td>
                <td className="py-3 px-5">{phoneB.storage} {phoneB.storageType}</td>
              </tr>

              {/* Category 3: Display & Battery */}
              <tr className="bg-surface-container-high/60 border-b border-surface-container-high">
                <td colSpan={3} className="py-2.5 px-5 font-label-mono text-xs uppercase tracking-wider text-secondary font-bold">
                  3. Display, Optics & Power Dynamics
                </td>
              </tr>
              <tr className="border-b border-surface-container-high/40 hover:bg-surface-container-high/30 transition-colors">
                <td className="py-3 px-5 text-on-surface-variant font-medium">Display Specification</td>
                <td className="py-3 px-5">
                  <div>{phoneA.display}</div>
                  <div className="font-label-mono text-[11px] text-outline">{phoneA.displaySpecs}</div>
                </td>
                <td className="py-3 px-5">
                  <div>{phoneB.display}</div>
                  <div className="font-label-mono text-[11px] text-outline">{phoneB.displaySpecs}</div>
                </td>
              </tr>
              <tr className="border-b border-surface-container-high/40 hover:bg-surface-container-high/30 transition-colors">
                <td className="py-3 px-5 text-on-surface-variant font-medium">Battery Cell Capacity</td>
                <td className={`py-3 px-5 ${isBatteryWinnerA ? 'bg-secondary/10' : ''}`}>
                  <div className="flex items-center justify-between">
                    <span>{phoneA.battery}</span>
                    {isBatteryWinnerA && (
                      <span className="px-2 py-0.5 rounded text-[9px] bg-secondary text-on-secondary-fixed font-bold font-label-mono">
                        LONGER
                      </span>
                    )}
                  </div>
                </td>
                <td className={`py-3 px-5 ${isBatteryWinnerB ? 'bg-secondary/10' : ''}`}>
                  <div className="flex items-center justify-between">
                    <span>{phoneB.battery}</span>
                    {isBatteryWinnerB && (
                      <span className="px-2 py-0.5 rounded text-[9px] bg-secondary text-on-secondary-fixed font-bold font-label-mono">
                        LONGER
                      </span>
                    )}
                  </div>
                </td>
              </tr>
              <tr className="border-b border-surface-container-high/40 hover:bg-surface-container-high/30 transition-colors">
                <td className="py-3 px-5 text-on-surface-variant font-medium">Fast Charging</td>
                <td className="py-3 px-5">{phoneA.charging}</td>
                <td className="py-3 px-5">{phoneB.charging}</td>
              </tr>
              <tr className="border-b border-surface-container-high/40 hover:bg-surface-container-high/30 transition-colors">
                <td className="py-3 px-5 text-on-surface-variant font-medium">Camera Optics Suite</td>
                <td className="py-3 px-5 text-xs">{phoneA.camera}</td>
                <td className="py-3 px-5 text-xs">{phoneB.camera}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Recommendation Verdict Summary */}
      <div className="p-5 rounded-xl bg-surface-container-low border border-secondary/30 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-lg bg-primary-container text-on-primary shrink-0">
            <Sparkles className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <h3 className="font-headline-sm text-sm md:text-base font-bold text-on-surface flex items-center gap-2">
              <span>PhoneSense AI Comparative Verdict</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-secondary/15 text-secondary font-label-mono font-bold">
                RECOMMENDATION
              </span>
            </h3>
            <p className="font-body-md text-xs md:text-sm text-on-surface-variant mt-1 max-w-3xl leading-relaxed">
              {verdictText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
