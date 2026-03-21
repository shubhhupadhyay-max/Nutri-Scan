import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Html5QrcodeScanner, Html5QrcodeSupportedFormats } from 'html5-qrcode';
import { ArrowLeft, Search, Camera } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ScannerPage() {
  const navigate = useNavigate();
  const [eanInput, setEanInput] = useState('');
  
  useEffect(() => {
    // Basic setup for html5-qrcode
    const scanner = new Html5QrcodeScanner(
      "reader",
      { 
        fps: 10, 
        qrbox: { width: 250, height: 150 },
        formatsToSupport: [Html5QrcodeSupportedFormats.EAN_13, Html5QrcodeSupportedFormats.EAN_8, Html5QrcodeSupportedFormats.UPC_A]
      },
      false
    );

    scanner.render(
      (decodedText) => {
        scanner.clear();
        navigate(`/product/${decodedText}`);
      },
      (error) => {
        // Ignored in standard polling
      }
    );

    return () => {
      scanner.clear().catch(error => console.error("Failed to clear scanner", error));
    };
  }, [navigate]);

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (eanInput.trim()) {
      navigate(`/product/${eanInput.trim()}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      <div className="p-4 flex items-center gap-4 bg-slate-900 border-b border-slate-800 z-10 sticky top-0 shadow-lg">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 transition">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-semibold flex items-center gap-2"><Camera size={18}/> Scan Product Barcode</h1>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-4">
        {/* Scanner Container */}
        <div id="reader" className="w-full max-w-sm rounded-3xl overflow-hidden bg-black mb-8 border-4 border-slate-800 shadow-2xl [&>*]:text-white"></div>

        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-sm">
          <div className="bg-slate-800 p-6 rounded-3xl mb-4 text-center border border-slate-700/50 shadow-xl">
            <h3 className="text-slate-300 font-medium mb-4 text-sm uppercase tracking-wider">Or enter EAN manually</h3>
            <form onSubmit={handleManualSubmit} className="flex gap-2">
              <input 
                type="text" 
                value={eanInput} 
                onChange={(e) => setEanInput(e.target.value)}
                placeholder="E.g. 5449000000996"
                className="flex-1 bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono"
              />
              <button type="submit" className="bg-blue-600 hover:bg-blue-500 p-3 rounded-xl transition shadow-lg shadow-blue-500/20 active:scale-95">
                <Search size={22} />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
