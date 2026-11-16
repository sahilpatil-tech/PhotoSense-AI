import React from 'react';
import { Search, X, SlidersHorizontal, LayoutGrid, List } from 'lucide-react';

export default function SearchBar({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  presets,
  activePreset,
  onSelectPreset,
}) {
  return (
    <div className="bg-surface-container-low rounded-xl p-4 border border-surface-container-high/60 shadow-xl flex flex-col gap-4">
      {/* Top Search & Controls Row */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3.5">
        
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline w-4 h-4 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by model, chip (e.g. Snapdragon 8 Elite), or brand..."
            className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-surface-container-lowest border border-surface-container-high text-on-surface text-sm placeholder:text-outline/70 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/50 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface p-0.5"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort & View Mode Switches */}
        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-label-mono text-xs text-outline uppercase whitespace-nowrap">
              Sort:
            </span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                className="appearance-none bg-surface-container-lowest border border-surface-container-high text-on-surface text-xs font-label-ui px-3.5 py-2.5 pr-8 rounded-lg cursor-pointer focus:outline-none focus:border-secondary transition-colors"
              >
                <option value="retention">Best Value Retention %</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest Launch</option>
                <option value="rating">Model AI Score</option>
              </select>
              <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-outline text-xs">
                ▼
              </div>
            </div>
          </div>

          {/* Grid / List Switcher */}
          {onViewModeChange && (
            <div className="flex items-center bg-surface-container-lowest border border-surface-container-high rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => onViewModeChange('grid')}
                className={`p-1.5 rounded-md flex items-center justify-center transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-primary-container text-on-primary'
                    : 'text-outline hover:text-on-surface'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onViewModeChange('list')}
                className={`p-1.5 rounded-md flex items-center justify-center transition-colors ${
                  viewMode === 'list'
                    ? 'bg-primary-container text-on-primary'
                    : 'text-outline hover:text-on-surface'
                }`}
                title="Dense Table View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filter Presets Strip */}
      {presets && presets.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none w-full border-t border-surface-container-high/40 pt-2.5">
          <span className="font-label-mono text-[10px] text-outline uppercase tracking-wider mr-1 shrink-0">
            Presets:
          </span>
          {presets.map((preset) => {
            const isSelected = activePreset === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => onSelectPreset(preset)}
                className={`shrink-0 px-3 py-1 rounded-full font-label-ui text-xs transition-all whitespace-nowrap ${
                  isSelected
                    ? 'bg-primary-container text-on-primary font-semibold shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-bright border border-surface-container-high/40'
                }`}
              >
                {preset}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
