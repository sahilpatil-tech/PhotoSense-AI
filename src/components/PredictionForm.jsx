import React, { useState } from 'react';
import { Sparkles, RotateCcw, BatteryCharging, CheckCircle, ShieldCheck, Tag, Cpu, AlertCircle } from 'lucide-react';

export default function PredictionForm({
  mode,
  onModeChange,
  formData,
  onFormChange,
  onSubmit,
  onReset,
  isLoading,
  error,
}) {
  const brands = ['Apple', 'Samsung', 'OnePlus', 'Google Pixel', 'Xiaomi', 'Nothing', 'Vivo'];

  const modelsByBrand = {
    Apple: ['iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 16', 'iPhone 15 Pro', 'iPhone 15', 'iPhone 14 Pro'],
    Samsung: ['Galaxy S25 Ultra', 'Galaxy S25', 'Galaxy S24 Ultra', 'Galaxy S24', 'Galaxy Z Fold 6'],
    OnePlus: ['OnePlus 13', 'OnePlus 12', 'OnePlus 12R', 'OnePlus Open'],
    'Google Pixel': ['Pixel 9 Pro XL', 'Pixel 9 Pro', 'Pixel 9', 'Pixel 8 Pro'],
    Xiaomi: ['Xiaomi 15 Pro', 'Xiaomi 15', 'Xiaomi 14 Ultra'],
    Nothing: ['Nothing Phone (3)', 'Nothing Phone (2)', 'Nothing Phone (2a)'],
    Vivo: ['Vivo X200 Pro', 'Vivo X100 Pro'],
  };

  const currentModels = modelsByBrand[formData.brand] || modelsByBrand.Apple;

  const handleBrandChange = (e) => {
    const newBrand = e.target.value;
    const available = modelsByBrand[newBrand] || [];
    onFormChange({
      brand: newBrand,
      model: available[0] || 'Flagship Model',
    });
  };

  return (
    <div className="glass-card p-5 md:p-7 rounded-2xl shadow-2xl relative flex flex-col gap-6">
      
      {/* Header Matrix Status */}
      <div className="flex items-center justify-between pb-3 border-b border-surface-container-high/60">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-secondary" />
          <h2 className="font-headline-sm text-base md:text-lg text-on-surface font-bold">
            Device Diagnostics Matrix
          </h2>
        </div>
        <span className="font-label-mono text-xs text-secondary px-2.5 py-0.5 rounded bg-surface-container-high border border-secondary/30">
          {mode === 'new' && 'MODE 01: RETAIL BASELINE'}
          {mode === 'used' && 'MODE 02: SECOND-LIFE RESALE'}
          {mode === 'future' && 'MODE 03: TEMPORAL FORECAST'}
        </span>
      </div>

      {/* Mode Selector Tabs */}
      <div className="w-full bg-surface-container-lowest p-1.5 rounded-xl border border-surface-container-highest/80 shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => onModeChange('new')}
            className={`py-2.5 px-3 rounded-lg font-label-mono text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
              mode === 'new'
                ? 'bg-primary-container text-on-primary-container shadow-[0_0_12px_rgba(37,99,235,0.4)]'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
            }`}
          >
            <span>1. New Mobile Price</span>
          </button>

          <button
            type="button"
            onClick={() => onModeChange('used')}
            className={`py-2.5 px-3 rounded-lg font-label-mono text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
              mode === 'used'
                ? 'bg-gradient-to-r from-secondary-container to-blue-600 text-on-secondary font-bold shadow-[0_0_15px_rgba(0,212,238,0.35)]'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
            }`}
          >
            <span>2. Used Resale Price</span>
            <span className="text-[9px] px-1 py-0.2 rounded bg-black/30 text-white font-bold">DEMO</span>
          </button>

          <button
            type="button"
            onClick={() => onModeChange('future')}
            className={`py-2.5 px-3 rounded-lg font-label-mono text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
              mode === 'future'
                ? 'bg-primary-container text-on-primary-container shadow-[0_0_12px_rgba(37,99,235,0.4)]'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
            }`}
          >
            <span>3. Future Forecast</span>
          </button>
        </div>
      </div>

      {/* Validation Error Alert */}
      {error && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-red-200 text-xs font-label-ui">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Form Inputs */}
      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        
        {/* Universal Brand & Model Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider flex items-center justify-between">
              <span>Target Brand <span className="text-secondary">*</span></span>
              <span className="text-emerald-400 text-[10px] flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Indexed
              </span>
            </label>
            <div className="relative">
              <select
                value={formData.brand}
                onChange={handleBrandChange}
                className="w-full h-11 px-3.5 bg-surface-container-lowest text-on-surface text-sm rounded-xl border border-surface-container-high appearance-none cursor-pointer focus:outline-none focus:border-secondary transition-all"
              >
                {brands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-outline text-xs">▼</div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider flex items-center justify-between">
              <span>Model Variant <span className="text-secondary">*</span></span>
              <span className="text-emerald-400 text-[10px] flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Active SKU
              </span>
            </label>
            <div className="relative">
              <select
                value={formData.model}
                onChange={(e) => onFormChange({ model: e.target.value })}
                className="w-full h-11 px-3.5 bg-surface-container-lowest text-on-surface text-sm rounded-xl border border-surface-container-high appearance-none cursor-pointer focus:outline-none focus:border-secondary transition-all"
              >
                {currentModels.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-outline text-xs">▼</div>
            </div>
          </div>
        </div>

        {/* RAM & Storage Allocation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider">
              RAM Capacity
            </label>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-surface-container-lowest rounded-xl border border-surface-container-high">
              {['8GB', '12GB', '16GB'].map((ram) => (
                <button
                  key={ram}
                  type="button"
                  onClick={() => onFormChange({ ram })}
                  className={`py-2 text-center rounded-lg font-label-mono text-xs transition-all ${
                    formData.ram === ram
                      ? 'bg-primary-container text-on-primary font-bold shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {ram}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider">
              Storage Tier
            </label>
            <div className="grid grid-cols-4 gap-1 p-1 bg-surface-container-lowest rounded-xl border border-surface-container-high">
              {['128GB', '256GB', '512GB', '1TB'].map((storage) => (
                <button
                  key={storage}
                  type="button"
                  onClick={() => onFormChange({ storage })}
                  className={`py-2 text-center rounded-lg font-label-mono text-[11px] transition-all ${
                    formData.storage === storage
                      ? 'bg-primary-container text-on-primary font-bold shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {storage}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* MODE 1: New Mobile Price specific inputs */}
        {mode === 'new' && (
          <div className="flex flex-col gap-4 p-4 rounded-xl bg-surface-container-lowest/60 border border-surface-container-high/60">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider">
                  Official Launch MSRP (INR)
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 font-metric-md text-secondary">₹</span>
                  <input
                    type="number"
                    value={formData.newMsrp}
                    onChange={(e) => onFormChange({ newMsrp: e.target.value })}
                    className="w-full h-11 pl-8 pr-3.5 bg-surface-container-lowest text-on-surface font-metric-md text-sm rounded-xl border border-surface-container-high focus:outline-none focus:border-secondary"
                    placeholder="e.g. 79900"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider">
                  Silicon Architecture Node
                </label>
                <div className="relative">
                  <select
                    value={formData.soc}
                    onChange={(e) => onFormChange({ soc: e.target.value })}
                    className="w-full h-11 px-3.5 bg-surface-container-lowest text-on-surface text-sm rounded-xl border border-surface-container-high appearance-none cursor-pointer focus:outline-none focus:border-secondary"
                  >
                    <option value="Apple A18 Pro">Apple A18 Pro (3nm TSMC N3E)</option>
                    <option value="Snapdragon 8 Elite">Qualcomm Snapdragon 8 Elite</option>
                    <option value="MediaTek Dimensity 9400">MediaTek Dimensity 9400</option>
                    <option value="Google Tensor G4">Google Tensor G4</option>
                  </select>
                  <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-outline text-xs">▼</div>
                </div>
              </div>
            </div>

            {/* Instant Bank Concession Toggle */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container border border-surface-container-high">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-secondary" />
                <span className="font-label-mono text-xs text-on-surface">
                  Simulate Bank Gateway & Exchange Incentive (Up to ₹5,000)
                </span>
              </div>
              <input
                type="checkbox"
                checked={formData.hasBankDiscount}
                onChange={(e) => onFormChange({ hasBankDiscount: e.target.checked })}
                className="w-4 h-4 rounded text-secondary accent-secondary cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* MODE 2: Used Mobile Resale Price specific inputs */}
        {mode === 'used' && (
          <div className="flex flex-col gap-4">
            
            {/* Purchase Price & Year */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider">
                  Original Invoice Price (INR)
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 font-metric-md text-secondary">₹</span>
                  <input
                    type="number"
                    value={formData.originalPrice}
                    onChange={(e) => onFormChange({ originalPrice: e.target.value })}
                    className="w-full h-11 pl-8 pr-3.5 bg-surface-container-lowest text-on-surface font-metric-md text-sm rounded-xl border border-surface-container-high focus:outline-none focus:border-secondary"
                    placeholder="e.g. 119900"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider">
                  Purchase Year
                </label>
                <div className="grid grid-cols-4 gap-1 p-1 bg-surface-container-lowest rounded-xl border border-surface-container-high">
                  {['2022', '2023', '2024', '2025'].map((year) => (
                    <button
                      key={year}
                      type="button"
                      onClick={() => onFormChange({ purchaseYear: year })}
                      className={`py-2 text-center rounded-lg font-label-mono text-xs transition-all ${
                        formData.purchaseYear === year
                          ? 'bg-surface-container-high text-secondary font-bold border border-secondary/40 shadow-sm'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Cosmetic Wear Tier */}
            <div className="flex flex-col gap-2">
              <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider flex items-center justify-between">
                <span>Cosmetic Wear Grade</span>
                <span className="text-secondary text-[11px] font-label-mono">15% Resale Weight</span>
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {[
                  { id: 'excellent', name: 'FLAWLESS', desc: 'Grade A+ Pristine', hint: 'No scratches' },
                  { id: 'good', name: 'GOOD', desc: 'Micro Scratches', hint: 'Minor pocket wear' },
                  { id: 'fair', name: 'FAIR', desc: 'Visible Wear', hint: 'Bezel scuffs' },
                  { id: 'poor', name: 'POOR', desc: 'Heavy Marks', hint: 'Dents / chips' },
                ].map((tier) => {
                  const isSelected = formData.condition === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => onFormChange({ condition: tier.id })}
                      className={`p-3 text-left rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-surface-container-high border-secondary/60 shadow-[0_0_12px_rgba(0,212,238,0.2)]'
                          : 'bg-surface-container-lowest border-surface-container-high hover:bg-surface-container'
                      }`}
                    >
                      <span className={`font-label-mono text-[11px] font-bold block ${isSelected ? 'text-secondary' : 'text-on-surface-variant'}`}>
                        {tier.name}
                      </span>
                      <span className="font-body-sm text-xs text-on-surface font-semibold block mt-0.5">
                        {tier.desc}
                      </span>
                      <span className="font-label-mono text-[10px] text-outline block mt-0.5">
                        {tier.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Lithium Battery Health Slider */}
            <div className="flex flex-col gap-2 bg-surface-container-lowest p-4 rounded-xl border border-surface-container-high">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BatteryCharging className="w-5 h-5 text-secondary" />
                  <label className="font-label-mono text-xs text-on-surface uppercase tracking-wider font-semibold">
                    Lithium Battery Health Retention
                  </label>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container border border-secondary/30">
                  <span className="w-2 h-2 rounded-full bg-secondary"></span>
                  <span className="font-metric-md text-sm font-bold text-secondary">
                    {formData.batteryHealth}%
                  </span>
                </div>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={formData.batteryHealth}
                onChange={(e) => onFormChange({ batteryHealth: Number(e.target.value) })}
                className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-secondary mt-1"
              />
              <div className="w-full flex justify-between font-label-mono text-[10px] text-outline px-1 mt-1">
                <span className="text-amber-400">50% Heavy Wear</span>
                <span className="text-blue-300">80% Service Level</span>
                <span className="text-emerald-400">100% Factory Peak</span>
              </div>
            </div>

            {/* Warranty & Screen Status */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider">
                  Warranty Status
                </label>
                <div className="grid grid-cols-3 gap-1.5 bg-surface-container-lowest p-1 rounded-xl border border-surface-container-high">
                  {[
                    { id: 'active', label: 'Under 6 Mo' },
                    { id: 'expired', label: 'Expired' },
                    { id: 'applecare', label: 'Brand Care+' },
                  ].map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => onFormChange({ warranty: w.id })}
                      className={`py-2 text-center rounded-lg font-label-mono text-[11px] transition-all ${
                        formData.warranty === w.id
                          ? 'bg-surface-container-high text-secondary font-bold border border-secondary/30'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider">
                  Screen / Display Condition
                </label>
                <div className="grid grid-cols-3 gap-1.5 bg-surface-container-lowest p-1 rounded-xl border border-surface-container-high">
                  {[
                    { id: 'flawless', label: 'Flawless OEM' },
                    { id: 'replaced', label: 'Replaced OEM' },
                    { id: 'cracked', label: 'Cracked' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => onFormChange({ screenStatus: s.id })}
                      className={`py-2 text-center rounded-lg font-label-mono text-[11px] transition-all ${
                        formData.screenStatus === s.id
                          ? 'bg-primary-container text-on-primary font-bold shadow-sm'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MODE 3: Future Forecast specific inputs */}
        {mode === 'future' && (
          <div className="flex flex-col gap-4 p-4 rounded-xl bg-surface-container-lowest/60 border border-surface-container-high/60">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider">
                  Current Market Baseline (INR)
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 font-metric-md text-secondary">₹</span>
                  <input
                    type="number"
                    value={formData.baselinePrice}
                    onChange={(e) => onFormChange({ baselinePrice: e.target.value })}
                    className="w-full h-11 pl-8 pr-3.5 bg-surface-container-lowest text-on-surface font-metric-md text-sm rounded-xl border border-surface-container-high focus:outline-none focus:border-secondary"
                    placeholder="e.g. 74500"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider">
                  Forecast Horizon Window
                </label>
                <div className="grid grid-cols-4 gap-1 p-1 bg-surface-container-lowest rounded-xl border border-surface-container-high">
                  {[
                    { id: '1m', label: '1 Mo' },
                    { id: '3m', label: '3 Mos' },
                    { id: '6m', label: '6 Mos' },
                    { id: '12m', label: '12 Mos' },
                  ].map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => onFormChange({ horizon: h.id })}
                      className={`py-2 text-center rounded-lg font-label-mono text-xs transition-all ${
                        formData.horizon === h.id
                          ? 'bg-secondary-container text-on-secondary font-bold shadow-sm'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {h.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider">
                  Lifecycle Phase
                </label>
                <div className="relative">
                  <select
                    value={formData.lifecycleStage}
                    onChange={(e) => onFormChange({ lifecycleStage: e.target.value })}
                    className="w-full h-11 px-3.5 bg-surface-container-lowest text-on-surface text-sm rounded-xl border border-surface-container-high appearance-none cursor-pointer focus:outline-none focus:border-secondary"
                  >
                    <option value="early">Early Lifecycle (&lt; 6 months post-launch)</option>
                    <option value="mid">Mid-Lifecycle (Peak Sales Period)</option>
                    <option value="refresh">Pre-Refresh Window (Successor Announced Soon)</option>
                    <option value="post">Post-Refresh Legacy Cycle</option>
                  </select>
                  <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-outline text-xs">▼</div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-mono text-xs text-on-surface-variant uppercase tracking-wider flex items-center justify-between">
                  <span>Market Volatility Index</span>
                  <span className="text-secondary font-label-mono text-xs">±{formData.volatilityIndex * 1.1}% Variance</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={formData.volatilityIndex}
                  onChange={(e) => onFormChange({ volatilityIndex: Number(e.target.value) })}
                  className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-secondary mt-3"
                />
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 border-t border-surface-container-high/60">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full sm:flex-1 h-12 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-container via-blue-600 to-secondary-container text-on-primary font-headline-sm text-sm font-bold shadow-[0_0_24px_rgba(37,99,235,0.5)] hover:shadow-[0_0_36px_rgba(0,212,238,0.7)] transition-all cursor-pointer disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span>Synthesizing Neural Telemetry...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-secondary" />
                <span>Calculate AI Valuation Engine</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onReset}
            className="w-full sm:w-auto px-5 h-12 flex items-center justify-center gap-1.5 rounded-xl bg-surface-container-high text-on-surface-variant hover:text-on-surface border border-outline-variant/40 transition-colors font-label-mono text-xs uppercase tracking-wider"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Matrix</span>
          </button>
        </div>
      </form>
    </div>
  );
}
