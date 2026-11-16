import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Database, Filter, SlidersHorizontal, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { SMARTPHONES, BRANDS, CATEGORIES } from '../data/smartphones';
import SmartphoneCard from '../components/SmartphoneCard';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import api from '../services/api';

export default function ExplorePage() {
  const navigate = useNavigate();

  // Smartphone catalog state (initialized to local data, hydrated from API)
  const [phonesList, setPhonesList] = useState(SMARTPHONES);
  const [isApiLoading, setIsApiLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadCatalog() {
      try {
        setIsApiLoading(true);
        const data = await api.getPhones();
        if (isMounted && data && Array.isArray(data.items) && data.items.length > 0) {
          setPhonesList(data.items);
        }
      } catch (err) {
        // Fallback to local SMARTPHONES silently
      } finally {
        if (isMounted) setIsApiLoading(false);
      }
    }
    loadCatalog();
    return () => {
      isMounted = false;
    };
  }, []);

  // Search & Sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('retention');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [activePreset, setActivePreset] = useState('All Devices');

  // Filters
  const [maxPrice, setMaxPrice] = useState(180000);
  const [selectedBrands, setSelectedBrands] = useState(['Apple', 'Samsung', 'OnePlus', 'Google Pixel', 'Xiaomi', 'Nothing', 'Vivo']);
  const [selectedRams, setSelectedRams] = useState([]);
  const [selectedStorages, setSelectedStorages] = useState([]);
  const [minRetention, setMinRetention] = useState(0);

  // Mobile Filter Drawer Toggle
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Compare state
  const [selectedForCompare, setSelectedForCompare] = useState([]);

  const handleToggleCompare = (phone) => {
    setSelectedForCompare((prev) => {
      const exists = prev.find((p) => p.id === phone.id);
      if (exists) {
        return prev.filter((p) => p.id !== phone.id);
      }
      if (prev.length >= 2) {
        return [prev[1], phone]; // replace earliest
      }
      return [...prev, phone];
    });
  };

  const handleLaunchCompare = () => {
    if (selectedForCompare.length >= 2) {
      navigate(`/compare?p1=${selectedForCompare[0].id}&p2=${selectedForCompare[1].id}`);
    } else if (selectedForCompare.length === 1) {
      navigate(`/compare?p1=${selectedForCompare[0].id}`);
    } else {
      navigate('/compare');
    }
  };

  const handleToggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const handleToggleRam = (ram) => {
    setSelectedRams((prev) =>
      prev.includes(ram) ? prev.filter((r) => r !== ram) : [...prev, ram]
    );
  };

  const handleToggleStorage = (storage) => {
    setSelectedStorages((prev) =>
      prev.includes(storage) ? prev.filter((s) => s !== storage) : [...prev, storage]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setMaxPrice(180000);
    setSelectedBrands(['Apple', 'Samsung', 'OnePlus', 'Google Pixel', 'Xiaomi', 'Nothing', 'Vivo']);
    setSelectedRams([]);
    setSelectedStorages([]);
    setMinRetention(0);
    setActivePreset('All Devices');
  };

  // Filter & Sort Logic
  const filteredPhones = useMemo(() => {
    return phonesList.filter((phone) => {
      // Preset
      if (activePreset !== 'All Devices' && phone.category !== activePreset) {
        return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = phone.name.toLowerCase().includes(q);
        const matchesChip = phone.chipset.toLowerCase().includes(q);
        const matchesBrand = phone.brand.toLowerCase().includes(q);
        if (!matchesName && !matchesChip && !matchesBrand) return false;
      }

      // Price Ceiling
      if (phone.marketPrice > maxPrice) return false;

      // Brand
      if (!selectedBrands.includes(phone.brand)) return false;

      // RAM
      if (selectedRams.length > 0 && !selectedRams.includes(phone.ram)) return false;

      // Storage
      if (selectedStorages.length > 0 && !selectedStorages.includes(phone.storage)) return false;

      // Retention %
      if (minRetention > 0 && phone.resaleRetentionPct < minRetention) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.marketPrice - b.marketPrice;
      if (sortBy === 'price-high') return b.marketPrice - a.marketPrice;
      if (sortBy === 'newest') return b.year - a.year;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      // default: retention
      return b.resaleRetentionPct - a.resaleRetentionPct;
    });
  }, [
    phonesList,
    searchQuery,
    sortBy,
    activePreset,
    maxPrice,
    selectedBrands,
    selectedRams,
    selectedStorages,
    minRetention,
  ]);

  return (
    <div className="w-full min-h-screen bg-surface pt-6 pb-20">
      <div className="w-full max-w-[1440px] mx-auto px-gutter md:px-gutter-desktop flex flex-col gap-6">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-surface-container-high/60">
          <div className="flex flex-col gap-1 max-w-3xl">
            <div className="flex items-center gap-2 text-secondary font-label-mono text-xs uppercase tracking-widest">
              <span className="inline-block w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#06D6F0]"></span>
              Neural Hardware Index // Real-Time Liquidity & Depreciative Analytics
            </div>
            <h1 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl text-on-surface font-bold tracking-tight">
              Explore Smartphones & Market Intelligence
            </h1>
            <p className="font-body-md text-xs md:text-sm text-on-surface-variant">
              Live telemetry monitoring retail baselines, secondary liquidity velocity, and neural 12-month residual value predictions.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-surface-container-low px-4 py-2.5 rounded-xl border border-surface-container-high shadow-lg shrink-0">
            <div className="flex flex-col">
              <span className="font-label-mono text-[10px] text-outline uppercase">Active Database</span>
              <span className="font-metric-md text-sm text-secondary font-semibold">1,482 Handsets</span>
            </div>
            <div className="w-px h-7 bg-surface-container-high"></div>
            <div className="flex flex-col">
              <span className="font-label-mono text-[10px] text-outline uppercase">Regression Confidence</span>
              <span className="font-metric-md text-sm text-primary font-semibold">98.4% Median</span>
            </div>
          </div>
        </div>

        {/* Floating Compare Action Bar if devices are selected */}
        {selectedForCompare.length > 0 && (
          <div className="p-3.5 rounded-xl bg-gradient-to-r from-primary-container via-surface-container-high to-surface-container border border-secondary/40 shadow-xl flex items-center justify-between animate-fade-in">
            <div className="flex items-center gap-2">
              <span className="font-label-mono text-xs text-on-primary font-bold">
                Selected for Confrontation:
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {selectedForCompare.map((p) => (
                  <span
                    key={p.id}
                    className="px-2 py-0.5 rounded bg-black/40 text-secondary font-label-mono text-xs font-semibold"
                  >
                    {p.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedForCompare([])}
                className="px-3 py-1.5 rounded-lg text-xs font-label-ui text-on-surface-variant hover:text-white"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={handleLaunchCompare}
                className="px-4 py-1.5 rounded-lg bg-secondary text-on-secondary-fixed text-xs font-bold font-label-ui shadow-md hover:bg-white transition-all flex items-center gap-1"
              >
                <span>Compare ({selectedForCompare.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Search & Sort Bar Component */}
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          presets={CATEGORIES}
          activePreset={activePreset}
          onSelectPreset={setActivePreset}
        />

        {/* Mobile Filter Drawer Trigger */}
        <div className="lg:hidden flex items-center justify-between p-3 rounded-xl bg-surface-container-low border border-surface-container-high shadow-md">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-secondary" />
            <span className="font-headline-sm text-xs font-semibold text-on-surface">Filters</span>
            <span className="font-label-mono text-[10px] px-2 py-0.5 rounded-full bg-surface-container text-secondary font-semibold">
              {filteredPhones.length} Showing
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="px-3 py-1.5 rounded-lg bg-surface-container text-on-surface text-xs font-label-ui hover:bg-surface-container-high transition-colors flex items-center gap-1"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{mobileFilterOpen ? 'Hide Filters' : 'Show Filters'}</span>
          </button>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Faceted Filters Sidebar (Desktop or Mobile when open) */}
          <div className={`lg:col-span-3 ${mobileFilterOpen ? 'block' : 'hidden lg:block'}`}>
            <Filters
              maxPrice={maxPrice}
              onMaxPriceChange={setMaxPrice}
              selectedBrands={selectedBrands}
              onToggleBrand={handleToggleBrand}
              selectedRams={selectedRams}
              onToggleRam={handleToggleRam}
              selectedStorages={selectedStorages}
              onToggleStorage={handleToggleStorage}
              minRetention={minRetention}
              onMinRetentionChange={setMinRetention}
              allBrands={BRANDS}
              onResetAll={handleResetFilters}
            />
          </div>

          {/* Product Listing Main Column */}
          <section className="lg:col-span-9 flex flex-col gap-4">
            
            {/* Status Strip */}
            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-surface-container-low/70 border border-surface-container-high text-xs text-on-surface-variant font-label-ui">
              <div>
                Showing <span className="text-secondary font-bold">{filteredPhones.length}</span> verified handsets
              </div>
              <div className="flex items-center gap-2 font-label-mono text-[11px] text-outline">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span>NEURAL STREAM: LIVE</span>
              </div>
            </div>

            {/* Empty State */}
            {filteredPhones.length === 0 ? (
              <div className="p-12 text-center rounded-xl bg-surface-container-low border border-surface-container-high flex flex-col items-center justify-center gap-3">
                <ShieldAlert className="w-10 h-10 text-outline" />
                <h3 className="font-headline-sm text-base text-on-surface font-semibold">
                  No Smartphones Match the Selected Matrix
                </h3>
                <p className="font-body-md text-xs text-on-surface-variant max-w-sm">
                  Try widening your price ceiling, resetting brand filters, or clearing the search query.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-2 px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold shadow-md hover:bg-inverse-primary transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              /* Grid View */
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredPhones.map((phone) => (
                  <SmartphoneCard
                    key={phone.id}
                    phone={phone}
                    isComparing={selectedForCompare.some((p) => p.id === phone.id)}
                    onToggleCompare={handleToggleCompare}
                  />
                ))}
              </div>
            ) : (
              /* Dense Table View */
              <div className="bg-surface-container-low rounded-xl overflow-hidden border border-surface-container-high shadow-lg">
                <div className="overflow-x-auto w-full">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-surface-container-lowest text-outline font-label-mono uppercase tracking-wider border-b border-surface-container-high">
                        <th className="py-3 px-4">Smartphone</th>
                        <th className="py-3 px-4">Chipset</th>
                        <th className="py-3 px-4">Memory</th>
                        <th className="py-3 px-4">Est. Market</th>
                        <th className="py-3 px-4">1-Yr Resale</th>
                        <th className="py-3 px-4">Retention</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container-high/40">
                      {filteredPhones.map((phone) => (
                        <tr key={phone.id} className="hover:bg-surface-container/60 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img src={phone.image} alt={phone.name} className="w-9 h-9 object-contain" />
                              <div className="flex flex-col">
                                <span className="font-semibold text-on-surface">{phone.name}</span>
                                <span className="text-[10px] text-outline font-label-mono">{phone.brand} • {phone.year}</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 font-label-mono text-secondary">{phone.chipset}</td>
                          <td className="py-3 px-4 text-on-surface-variant">{phone.ram} / {phone.storage}</td>
                          <td className="py-3 px-4 font-mono font-bold text-secondary">
                            ₹{phone.marketPrice?.toLocaleString('en-IN')}
                          </td>
                          <td className="py-3 px-4 font-mono text-on-surface">
                            ₹{phone.predictedResale1Yr?.toLocaleString('en-IN')}
                          </td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-400 font-label-mono font-bold border border-emerald-500/30">
                              {phone.resaleRetentionPct}%
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => navigate(`/ai-predictor?model=${encodeURIComponent(phone.name)}&brand=${encodeURIComponent(phone.brand)}`)}
                              className="px-2.5 py-1 rounded bg-primary-container text-on-primary font-semibold hover:bg-inverse-primary transition-all shadow-sm"
                            >
                              Predict
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
