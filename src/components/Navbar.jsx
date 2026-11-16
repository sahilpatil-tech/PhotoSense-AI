import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Zap, Menu, X, Cpu, SlidersHorizontal } from 'lucide-react';

const LOGO_URL = 'https://lh3.googleusercontent.com/aida/AEtjO1UzqCrV9rdYLJ0jcuGChUg-uyyQ008-Hn55Gbk559XYA2GdnbJU250bhXbj8cuFQGq5uHtisxEpBhV9AKj8Mrz-KSETnqWwGp2xPlOla_nZHVx4tkGIcw0YT-BYdu_zhRcJW6UhlIir5LdOMgnKNUSpIh4gCdJbLeKwsMwCya_SeEnqqQwEeG5jJos385Ab9sESaBiJtWFSbR4aObayd1Hx5m7M63n-2Fbw23xhF6-dNQ';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'AI Predictor', path: '/ai-predictor' },
    { name: 'Explore Phones', path: '/explore-phones' },
    { name: 'Compare', path: '/compare' },
    { name: 'Price Trends', path: '/price-trends' },
    { name: 'History', path: '/history' },
    { name: 'About', path: '/about' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#07111f]/90 backdrop-blur-xl border-b border-surface-container-high/60 shadow-[0_1px_16px_rgba(0,0,0,0.5)]">
      <div className="h-20 w-full px-gutter md:px-gutter-desktop max-w-[1440px] mx-auto flex items-center justify-between gap-space-md">
        
        {/* Brand Logo & Version Chip */}
        <div className="flex items-center gap-space-sm shrink-0">
          <Link to="/" className="flex items-center gap-2.5 group">
            <img 
              alt="PhoneSense AI Emblem" 
              className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
              src={LOGO_URL} 
            />
            <div className="flex items-center gap-2">
              <span className="font-headline-sm text-lg md:text-xl text-on-surface tracking-tight font-bold">
                PhoneSense <span className="text-secondary">AI</span>
              </span>
              <span className="hidden sm:inline-block font-label-mono text-[10px] px-2 py-0.5 rounded-full bg-surface-container text-secondary border border-secondary/25 uppercase tracking-wider">
                v2.4 Neural
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5 px-space-xs">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-xs font-medium font-label-ui transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container font-semibold shadow-[0_0_12px_rgba(37,99,235,0.4)]'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-space-sm shrink-0">
          <Link
            to="/ai-predictor"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold font-label-ui shadow-[0_0_16px_rgba(0,212,238,0.35)] transition-all hover:shadow-[0_0_24px_rgba(0,212,238,0.6)] hover:bg-inverse-primary"
          >
            <Zap className="w-4 h-4 text-secondary fill-secondary" />
            <span>Get Price Prediction</span>
          </Link>

          {/* Telemetry Stream Badge */}
          <div className="hidden xl:flex items-center gap-2 pl-2 border-l border-surface-container-high/60">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
            </span>
            <span className="font-label-mono text-[10px] text-outline">ENGINE ONLINE</span>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            aria-label="Toggle mobile menu"
            className="lg:hidden p-2 rounded-lg bg-surface-container text-on-surface-variant hover:text-secondary hover:bg-surface-container-high border border-outline-variant/40 transition-colors flex items-center justify-center min-h-[40px] min-w-[40px]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-secondary" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden flex flex-col gap-1.5 px-gutter py-4 bg-[#07111f]/98 backdrop-blur-2xl border-b border-surface-container-high/80 shadow-2xl">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg text-sm font-label-ui transition-all flex items-center justify-between min-h-[44px] ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container font-semibold shadow-[0_0_12px_rgba(37,99,235,0.4)]'
                      : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                  }`
                }
              >
                <span>{link.name}</span>
                <span className="text-outline text-xs">→</span>
              </NavLink>
            ))}
            <div className="pt-2 mt-1 border-t border-surface-container-high">
              <Link
                to="/ai-predictor"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary-container text-on-primary font-semibold text-sm shadow-[0_0_16px_rgba(0,212,238,0.35)]"
              >
                <Zap className="w-4 h-4 text-secondary fill-secondary" />
                <span>Get Price Prediction</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
