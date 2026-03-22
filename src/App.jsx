import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProfileSetup from './pages/ProfileSetup';
import Dashboard from './pages/Dashboard';
import ScannerPage from './pages/ScannerPage';
import ProductAnalysis from './pages/ProductAnalysis';
import Navigation from './components/Navigation';
import { useUserStore } from './store/userStore';

import ChatView from './pages/ChatView';
import CityMap from './pages/CityMap';
import DailyTracker from './pages/DailyTracker';
import Alternatives from './pages/Alternatives';
import MyHealth from './pages/MyHealth';
import Insights from './pages/Insights';

const ProtectedRoute = ({ children }) => {
  const profile = useUserStore((state) => state.profile);
  
  // Enforce profile setup
  if (!profile) return <Navigate to="/setup" replace />;
  
  // Return the main app shell layout (Offsetting content away from the navigation bars)
  return (
    <div className="md:pl-64 pb-20 md:pb-0 min-h-screen bg-slate-100/50">
       <Navigation />
       {children}
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <div className="font-sans antialiased text-slate-900 min-h-screen">
        <Routes>
          {/* Public / Entry Route */}
          <Route path="/setup" element={<ProfileSetup />} />
          
          {/* Protected Main Routes wrapped in layout engine */}
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/scan" element={<ProtectedRoute><ScannerPage /></ProtectedRoute>} />
          <Route path="/product/:ean" element={<ProtectedRoute><ProductAnalysis /></ProtectedRoute>} />
          
          {/* New Expanded Features */}
          <Route path="/chat" element={<ProtectedRoute><ChatView /></ProtectedRoute>} />
          <Route path="/city" element={<ProtectedRoute><CityMap /></ProtectedRoute>} />
          <Route path="/tracker" element={<ProtectedRoute><DailyTracker /></ProtectedRoute>} />
          <Route path="/alternatives" element={<ProtectedRoute><Alternatives /></ProtectedRoute>} />
          <Route path="/health" element={<ProtectedRoute><MyHealth /></ProtectedRoute>} />
          <Route path="/insights" element={<ProtectedRoute><Insights /></ProtectedRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
