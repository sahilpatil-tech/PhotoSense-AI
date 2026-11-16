import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { GitCompare, Sparkles, Layers, ArrowLeftRight, RefreshCw, AlertCircle, Smartphone } from 'lucide-react';
import { SMARTPHONES } from '../data/smartphones';
import ComparisonTable from '../components/ComparisonTable';
import api from '../services/api';

export default function ComparePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Catalog state
  const [allPhones, setAllPhones] = useState(SMARTPHONES);
  const [isLoadingCatalog, setIsLoadingCatalog] = useState(true);
  const [catalogError, setCatalogError] = useState(null);

  // Selected phones state
  const [phoneA, setPhoneA] = useState(null);
  const [phoneB, setPhoneB] = useState(null);

  // Backend comparison state
  const [comparisonResult, setComparisonResult] = useState(null);
  const [isComparing, setIsComparing] = useState(false);
  const [compareError, setCompareError] = useState(null);

  // 1. Fetch smartphone catalog on mount
  useEffect(() => {
    let isMounted = true;

    async function fetchCatalog() {
      try {
        setIsLoadingCatalog(true);
        setCatalogError(null);
        const data = await api.getPhones();
        if (isMounted) {
          if (data && Array.isArray(data.items) && data.items.length > 0) {
            setAllPhones(data.items);
            resolveInitialPhones(data.items);
          } else {
            setAllPhones(SMARTPHONES);
            resolveInitialPhones(SMARTPHONES);
          }
        }
      } catch (err) {
        if (isMounted) {
          console.warn('API catalog unavailable, falling back to local dataset:', err);
          setCatalogError(err.message || 'API unavailable');
          setAllPhones(SMARTPHONES);
          resolveInitialPhones(SMARTPHONES);
        }
      } finally {
        if (isMounted) setIsLoadingCatalog(false);
      }
    }

    function resolveInitialPhones(catalog) {
      const p1Id = searchParams.get('p1');
      const p2Id = searchParams.get('p2');
      const modelParam = searchParams.get('model');

      let initialA = null;
      let initialB = null;

      if (p1Id) {
        initialA = catalog.find((p) => p.id === p1Id);
      } else if (modelParam) {
        initialA = catalog.find((p) => p.name.toLowerCase().includes(modelParam.toLowerCase()));
      }

      if (!initialA) {
        initialA = catalog.find((p) => p.id === 'iphone-16-pro') || catalog[0];
      }

      if (p2Id) {
        initialB = catalog.find((p) => p.id === p2Id);
      }
      if (!initialB) {
        initialB = catalog.find((p) => p.id === 'samsung-galaxy-s25-ultra') || catalog[1] || catalog[0];
      }

      setPhoneA(initialA);
      setPhoneB(initialB);
    }

    fetchCatalog();

    return () => {
      isMounted = false;
    };
  }, []); // Run on mount

  // 2. Perform backend comparison whenever phoneA or phoneB changes
  const runComparison = useCallback(async (deviceA, deviceB) => {
    if (!deviceA || !deviceB) return;

    try {
      setIsComparing(true);
      setCompareError(null);

      const payload = {
        phoneA_id: deviceA.id,
        phoneB_id: deviceB.id,
        phoneA_name: deviceA.name,
        phoneB_name: deviceB.name,
      };

      const response = await api.compareDevices(payload);
      if (response) {
        setComparisonResult(response);
      }
    } catch (err) {
      console.warn('Backend compare API call failed, using client heuristic fallback:', err);
      setCompareError(err.message || 'Comparison service request failed');
      setComparisonResult(null);
    } finally {
      setIsComparing(false);
    }
  }, []);

  useEffect(() => {
    if (phoneA && phoneB) {
      runComparison(phoneA, phoneB);
      // Synchronize URL query parameters
      setSearchParams({ p1: phoneA.id, p2: phoneB.id }, { replace: true });
    }
  }, [phoneA?.id, phoneB?.id, runComparison]);

  const handleSwap = () => {
    const temp = phoneA;
    setPhoneA(phoneB);
    setPhoneB(temp);
  };

  const handleRetryCompare = () => {
    if (phoneA && phoneB) {
      runComparison(phoneA, phoneB);
    }
  };

  return (
    <div className="w-full min-h-screen bg-surface pt-6 pb-20">
      <div className="w-full max-w-[1440px] mx-auto px-gutter md:px-gutter-desktop flex flex-col gap-6">
        
        {/* Header Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#00d4ee]"></span>
            <span className="font-label-mono text-xs text-secondary tracking-widest uppercase font-semibold">
              Dual-Node Hardware Confrontation v2.4
            </span>
            <span className="text-outline font-label-mono text-xs">/</span>
            <span className="font-label-mono text-xs text-on-surface-variant">
              {comparisonResult ? 'Backend AI Model Online' : 'Neural Telemetry Active'}
            </span>
          </div>

          <div className="flex items-center gap-2 bg-surface-container px-3 py-1 rounded-full border border-secondary/20 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-secondary" />
            <span className="font-label-mono text-xs text-on-surface-variant">
              Confrontation Status:{' '}
              <span className="text-secondary font-bold">
                {isComparing ? 'Computing...' : comparisonResult ? 'API Verified' : 'Baseline Fallback'}
              </span>
            </span>
          </div>
        </div>

        {/* Title Block */}
        <div className="max-w-3xl">
          <h1 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl text-on-surface tracking-tight font-bold mb-2">
            Side-by-Side Smartphone Intelligence Comparison
          </h1>
          <p className="font-body-lg text-sm md:text-base text-on-surface-variant">
            Direct hardware confrontation, pricing analytics, and AI value index comparison between two devices.
          </p>
        </div>

        {/* Loading State for initial catalog fetch */}
        {isLoadingCatalog && !phoneA && (
          <div className="p-12 rounded-xl bg-surface-container-low border border-surface-container-high flex flex-col items-center justify-center gap-3">
            <RefreshCw className="w-6 h-6 animate-spin text-secondary" />
            <span className="font-label-mono text-xs text-on-surface-variant">
              Synchronizing smartphone intelligence database...
            </span>
          </div>
        )}

        {/* Empty Catalog State */}
        {!isLoadingCatalog && allPhones.length === 0 && (
          <div className="p-12 rounded-xl bg-surface-container-low border border-surface-container-high text-center flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-secondary">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-headline-sm text-base text-on-surface font-semibold">
                No Smartphones Available for Comparison
              </h2>
              <p className="font-body-md text-xs text-on-surface-variant mt-1 max-w-md">
                The device catalog is currently empty. Please verify backend database connectivity.
              </p>
            </div>
            <Link
              to="/explore-phones"
              className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold"
            >
              Go to Explore Catalog
            </Link>
          </div>
        )}

        {/* Comparison Table Component */}
        {phoneA && phoneB && (
          <ComparisonTable
            phoneA={phoneA}
            phoneB={phoneB}
            allPhones={allPhones}
            onSelectPhoneA={setPhoneA}
            onSelectPhoneB={setPhoneB}
            onSwap={handleSwap}
            backendResult={comparisonResult}
            isComparing={isComparing}
            compareError={compareError}
            onRetryCompare={handleRetryCompare}
          />
        )}
      </div>
    </div>
  );
}
