# PhoneSense AI — Frontend Platform

PhoneSense AI is an intelligent smartphone market valuation and hardware telemetry platform converted from Google Stitch design specifications into a modern, responsive, high-performance React application.

---

## 🚀 Key Features

### 1. **AI Price Predictor Studio (`/ai-predictor`)**
- **Three Prediction Engines**:
  - **New Mobile Price**: Calculates calibrated retail corridors considering manufacturer MSRP, silicon architecture, storage allocation, and instant bank discounts.
  - **Used Mobile Resale Price**: Evaluates residual second-life value based on battery retention percentage, cosmetic condition grades (Flawless, Good, Fair, Poor), warranty status, and OEM display integrity.
  - **Future Price Estimation**: Models temporal 1, 3, 6, and 12-month forward depreciation horizons against product release cycles and volatility indexes.
- **Holographic Telemetry Console**:
  - Target fair value index display with high-contrast electric gradient.
  - Circular reliability confidence gauge (95% - 99%).
  - Valuation corridor with quartile pins (Quick Liquidate, Fair Market, Collector/Pristine).
  - Price trajectory SVG sparkline (Past 90d to Projected 90d).
  - 5-factor algorithmic attribution weight bars.
  - AI valuation verdict narrative.
  - Action suite: Compare, Audit PDF Dossier, Clipboard Share, and Neural Recalculation.
  - Interactive form validation, loading states, and error handling.

### 2. **Explore Smartphones (`/explore-phones`)**
- 48+ indexed flagship, performance, compact, and foldable handsets with real-world Indian pricing.
- **Real-time Search**: Search by phone model, chipset (e.g. Snapdragon 8 Elite, A18 Pro), or brand.
- **Faceted Filters**:
  - Price ceiling slider (< ₹50k, ₹50k-₹80k, ₹80k-₹120k, All Prices).
  - Manufacturer brand multi-select checkboxes (Apple, Samsung, OnePlus, Google Pixel, Xiaomi, Nothing, Vivo).
  - System RAM (8GB, 12GB, 16GB, Unified).
  - Internal storage flash tiers (128GB, 256GB, 512GB, 1TB).
  - Minimum 1-year value retention threshold (≥ 60%, ≥ 70%, ≥ 80%).
- **Interactive View Modes**: Grid View vs. Dense Telemetry Table View.
- **Compare Checkbox Integration**: Select any 2 phones directly from the catalog to launch side-by-side comparison.

### 3. **Compare Devices (`/compare`)**
- Direct 2-device hardware confrontation (defaulting to iPhone 16 Pro vs. Galaxy S25 Ultra).
- Dynamic device picker dropdowns and instant position swap button.
- Comprehensive multi-category specification matrix:
  1. Pricing & Resale Deprecation Analytics (MSRP, current market, 1-year predicted resale, retention %).
  2. Core Silicon & Computing Performance (Chipsets, TSMC nodes, RAM types, storage protocols).
  3. Visual Optics, Display & Power Dynamics (Display size, refresh rates, peak nits, battery capacity, fast charging).
  4. Computational Sensor & Optics Suite (Megapixels, sensor-shift OIS, optical zoom).
- Automated category benchmark winner badges and AI comparative verdict recommendation.

### 4. **Price Trends (`/price-trends`)**
- Interactive data visualizations powered by **Recharts**:
  - Brand-wise 12-Month Value Retention Curves (Apple vs. Samsung vs. OnePlus vs. Google Pixel).
  - Hardware Category Depreciation Curves (Flagship Ultra, Performance Killers, Compact Flagships, Foldables).
- Manufacturer Value Retention Index audit table.
- Live market telemetry feed reporting real-time secondary supply shifts.

### 5. **Home (`/`) & About (`/about`)**
- **Home**: Futuristic obsidian hero with floating flagship graphic and holographic HUD overlays, capability statistics (11+ brands, 3 modes, 2-phone comparison, 100% AI insights), 4 core feature cards, popular smartphones showcase, 4-step cybernetic workflow, and conversion banner.
- **About**: Comprehensive explanation of PhoneSense AI's data ingestion pipeline, neural regression models, client-side privacy standards, and market equilibrium mission.

---

## 🎨 Visual Identity & Design System

The application faithfully preserves the **Obsidian Telemetry** design system:
- **Palette**: Deep cosmic obsidian void (`#07111F`, `#0A1422`), elevated surface tiers (`#0B1728`, `#101E30`, `#162539`), Primary Cobalt (`#2563EB`), Electric Cyan (`#06D6F0`, `#00D4EE`), and Vibrant Electric Blue (`#3B82F6`).
- **Typography**: `Inter` for headers, narrative UI, and controls; `JetBrains Mono` for tabular metrics, currency numbers, timestamps, and model coefficients.
- **Ergonomics**: 14px calibrated card radii, glassmorphism blur filters (`backdrop-filter: blur(20px)`), surgical neon halos, and responsive layouts across mobile, tablet, and desktop screens.

---

## 🛠️ Technology Stack

- **React 18**
- **Vite**
- **React Router v6**
- **Tailwind CSS**
- **Recharts**
- **Lucide React**

---

## 💻 Instructions to Run Locally

### Prerequisites
- Node.js (v18 or newer recommended, v26 tested)
- npm (v9 or newer)

### Installation & Startup

1. Open your terminal in the project directory:
   ```bash
   cd "e:\PhotoSense AI\stitch_phonesense_ai_platform"
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Launch the local development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

### Building for Production

To create an optimized production bundle:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

---

## ⚠️ Notes & Disclaimers

All prices and valuation results generated across the platform are illustrative demonstration calculations based on sample telemetry curves and client-side models. No live financial commitments or actual backend machine learning services are active in this frontend phase.
