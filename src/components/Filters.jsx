import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';

export default function Filters({
  maxPrice,
  onMaxPriceChange,
  selectedBrands,
  onToggleBrand,
  selectedRams,
  onToggleRam,
  selectedStorages,
  onToggleStorage,
  minRetention,
  onMinRetentionChange,
  allBrands,
  onResetAll,
}) {
  return (
    <aside className="bg-surface-container-low rounded-xl p-4 md:p-5 border border-surface-container-high/60 shadow-xl flex flex-col gap-5 w-full">
      
      {/* Header & Reset */}
      <div className="flex items-center justify-between pb-3 border-b border-surface-container-high/60">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-secondary" />
          <h2 className="font-headline-sm text-sm md:text-base text-on-surface font-semibold">
            Faceted Filters
          </h2>
        </div>
        <button
          onClick={onResetAll}
          className="text-secondary font-label-mono text-[11px] hover:text-primary transition-colors uppercase tracking-wider font-semibold flex items-center gap-1"
          type="button"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset All</span>
        </button>
      </div>

      {/* Price Range Slider */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <label className="font-label-mono text-[11px] text-outline uppercase tracking-wider">
            Price Ceiling
          </label>
          <span className="font-metric-md text-xs text-secondary font-semibold">
            Up to ₹{maxPrice.toLocaleString('en-IN')}
          </span>
        </div>
        <input
          type="range"
          min="20000"
          max="180000"
          step="5000"
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          className="w-full accent-secondary bg-surface-container-highest h-1.5 rounded-lg cursor-pointer"
        />
        <div className="grid grid-cols-2 gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => onMaxPriceChange(50000)}
            className={`py-1 px-1.5 text-center rounded text-[11px] font-label-mono transition-all border ${
              maxPrice <= 50000
                ? 'bg-primary-container text-on-primary border-primary-container'
                : 'bg-surface-container text-on-surface-variant hover:text-secondary border-surface-container-high'
            }`}
          >
            &lt; ₹50k
          </button>
          <button
            type="button"
            onClick={() => onMaxPriceChange(80000)}
            className={`py-1 px-1.5 text-center rounded text-[11px] font-label-mono transition-all border ${
              maxPrice > 50000 && maxPrice <= 80000
                ? 'bg-primary-container text-on-primary border-primary-container'
                : 'bg-surface-container text-on-surface-variant hover:text-secondary border-surface-container-high'
            }`}
          >
            ₹50k-₹80k
          </button>
          <button
            type="button"
            onClick={() => onMaxPriceChange(120000)}
            className={`py-1 px-1.5 text-center rounded text-[11px] font-label-mono transition-all border ${
              maxPrice > 80000 && maxPrice <= 120000
                ? 'bg-primary-container text-on-primary border-primary-container'
                : 'bg-surface-container text-on-surface-variant hover:text-secondary border-surface-container-high'
            }`}
          >
            ₹80k-₹120k
          </button>
          <button
            type="button"
            onClick={() => onMaxPriceChange(180000)}
            className={`py-1 px-1.5 text-center rounded text-[11px] font-label-mono transition-all border ${
              maxPrice >= 180000
                ? 'bg-primary-container text-on-primary border-primary-container'
                : 'bg-surface-container text-on-surface-variant hover:text-secondary border-surface-container-high'
            }`}
          >
            All Prices
          </button>
        </div>
      </div>

      {/* Manufacturer Brand Multi-select */}
      <div className="flex flex-col gap-1.5">
        <span className="font-label-mono text-[11px] text-outline uppercase tracking-wider mb-1">
          Manufacturer Brand
        </span>
        {allBrands.filter((b) => b !== 'All Brands').map((brand) => {
          const isChecked = selectedBrands.includes(brand);
          return (
            <label
              key={brand}
              className="flex items-center justify-between cursor-pointer group py-1 select-none"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggleBrand(brand)}
                  className="w-4 h-4 rounded bg-surface-container-lowest border-surface-container-high text-primary-container focus:ring-0 cursor-pointer accent-primary-container"
                />
                <span className="text-xs text-on-surface group-hover:text-secondary transition-colors font-medium">
                  {brand}
                </span>
              </div>
            </label>
          );
        })}
      </div>

      {/* System RAM */}
      <div className="flex flex-col gap-2">
        <span className="font-label-mono text-[11px] text-outline uppercase tracking-wider">
          System RAM
        </span>
        <div className="grid grid-cols-4 gap-1.5">
          {['8GB', '12GB', '16GB', 'Unified'].map((ram) => {
            const isSelected = selectedRams.includes(ram);
            return (
              <button
                key={ram}
                type="button"
                onClick={() => onToggleRam(ram)}
                className={`py-1 rounded text-center font-label-mono text-[11px] transition-all border ${
                  isSelected
                    ? 'bg-primary-container text-on-primary font-bold shadow-sm border-primary-container'
                    : 'bg-surface-container text-on-surface-variant border-surface-container-high hover:border-secondary'
                }`}
              >
                {ram}
              </button>
            );
          })}
        </div>
      </div>

      {/* Internal Storage */}
      <div className="flex flex-col gap-2">
        <span className="font-label-mono text-[11px] text-outline uppercase tracking-wider">
          Internal Storage
        </span>
        <div className="grid grid-cols-4 gap-1.5">
          {['128GB', '256GB', '512GB', '1TB'].map((storage) => {
            const isSelected = selectedStorages.includes(storage);
            return (
              <button
                key={storage}
                type="button"
                onClick={() => onToggleStorage(storage)}
                className={`py-1 rounded text-center font-label-mono text-[11px] transition-all border ${
                  isSelected
                    ? 'bg-primary-container text-on-primary font-bold shadow-sm border-primary-container'
                    : 'bg-surface-container text-on-surface-variant border-surface-container-high hover:border-secondary'
                }`}
              >
                {storage}
              </button>
            );
          })}
        </div>
      </div>

      {/* Min Retention Rate */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <span className="font-label-mono text-[11px] text-outline uppercase tracking-wider">
            Min. Retention Rate
          </span>
          <span className="font-label-mono text-[11px] text-secondary font-semibold">
            ≥ {minRetention}%
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[60, 70, 80].map((rate) => {
            const isSelected = minRetention === rate;
            return (
              <button
                key={rate}
                type="button"
                onClick={() => onMinRetentionChange(isSelected ? 0 : rate)}
                className={`py-1 rounded text-center font-label-mono text-[11px] transition-all border ${
                  isSelected
                    ? 'bg-primary-container text-on-primary font-bold border-primary-container'
                    : 'bg-surface-container text-on-surface-variant border-surface-container-high hover:text-on-surface'
                }`}
              >
                ≥ {rate}%
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
