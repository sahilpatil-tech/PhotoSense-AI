import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PredictorPage from './pages/PredictorPage';
import ExplorePage from './pages/ExplorePage';
import ComparePage from './pages/ComparePage';
import PriceTrendsPage from './pages/PriceTrendsPage';
import AboutPage from './pages/AboutPage';
import PredictionHistoryPage from './pages/PredictionHistoryPage';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-surface text-on-surface antialiased selection:bg-secondary selection:text-on-secondary-fixed">
        <Navbar />
        <main className="flex-1 pt-20">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/ai-predictor" element={<PredictorPage />} />
            <Route path="/explore-phones" element={<ExplorePage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/price-trends" element={<PriceTrendsPage />} />
            <Route path="/history" element={<PredictionHistoryPage />} />
            <Route path="/prediction-history" element={<PredictionHistoryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
