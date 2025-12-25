
import React, { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.tsx';

// Lazy load pages for performance with explicit extensions
const Home = lazy(() => import('./pages/Home.tsx'));
const Library = lazy(() => import('./pages/Library.tsx'));
const Connect = lazy(() => import('./pages/Connect.tsx'));
const Events = lazy(() => import('./pages/Events.tsx'));
const Donate = lazy(() => import('./pages/Donate.tsx'));
const Profile = lazy(() => import('./pages/Profile.tsx'));

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Suspense fallback={
          <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-brand-100 border-t-brand-800 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-2 h-2 bg-brand-800 rounded-full"></div>
              </div>
            </div>
            <p className="text-stone-400 font-serif italic animate-pulse">Grace is on the way...</p>
          </div>
        }>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/library" element={<Library />} />
            <Route path="/connect" element={<Connect />} />
            <Route path="/events" element={<Events />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
};

export default App;
