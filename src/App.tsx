import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './components/landing/LandingPage';
import { ScrollToTop } from './components/common/ScrollToTop';
import { RouteFallback } from './components/common/RouteFallback';

const WeddingSlugPage = lazy(() => import('./pages/WeddingSlugPage').then(m => ({ default: m.WeddingSlugPage })));
const TryoutPage = lazy(() => import('./pages/TryoutPage').then(m => ({ default: m.TryoutPage })));
const DemoPreviewPage = lazy(() => import('./pages/DemoPreviewPage').then(m => ({ default: m.DemoPreviewPage })));
const HostDashboardPage = lazy(() => import('./pages/HostDashboardPage').then(m => ({ default: m.HostDashboardPage })));

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      {/* Global Scroll Restoration on Route Change & Floating Scroll-to-Top Button */}
      <ScrollToTop />

      <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* 1. Main Company Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* 2. Instant Free Tryout Generator */}
          <Route path="/tryout" element={<TryoutPage />} />
          <Route path="/create-demo" element={<TryoutPage />} />

          {/* 3. Live Custom Invitation Preview */}
          <Route path="/preview" element={<DemoPreviewPage />} />

          {/* 4. Host Management Portal & RSVP Dashboard */}
          <Route path="/host-dashboard" element={<HostDashboardPage />} />
          <Route path="/dashboard" element={<HostDashboardPage />} />

          {/* 5. Dynamic Client Invitation Slugs (e.g. /anirban-weds-deboleena, /sandeep-weds-priya) */}
          <Route path="/:slug" element={<WeddingSlugPage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
