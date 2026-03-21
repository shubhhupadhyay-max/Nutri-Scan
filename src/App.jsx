import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProfileSetup from './pages/ProfileSetup';
import Dashboard from './pages/Dashboard';
import ScannerPage from './pages/ScannerPage';
import ProductAnalysis from './pages/ProductAnalysis';
import Navigation from './components/Navigation';
import { useUserStore } from './store/userStore';

// Future pages
const ChatView = () => <div className="p-8 pb-32">AI Chatbot Engine Loading...</div>;
const CityMap = () => <div className="p-8 pb-32">Smart City Data Visualization...</div>;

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
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
