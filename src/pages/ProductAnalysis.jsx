import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductByEAN, getAIRecommendation } from '../services/api';
import { useUserStore } from '../store/userStore';
import { ArrowLeft, Baseline, FileText, CheckCircle, Database } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductAnalysis() {
  const { ean } = useParams();
  const navigate = useNavigate();
  const profile = useUserStore(state => state.profile);
  const addScan = useUserStore(state => state.addScan);

  const [productData, setProductData] = useState(null);
  const [aiData, setAiData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function analyzeProduct() {
      try {
        setLoading(true);
        const prod = await fetchProductByEAN(ean);
        setProductData(prod);
        
        const aiResponse = await getAIRecommendation(profile, prod);
        setAiData(aiResponse);
      } catch (err) {
        setError("Database query failed. Barcode not recognized.");
      } finally {
        setLoading(false);
      }
    }
    analyzeProduct();
  }, [ean, profile]);

  const handleSave = () => {
    if (productData && !saved) {
      addScan({
        ean,
        name: productData.product_name,
        image: productData.image_front_url,
        calories: Math.round(productData.nutriments?.['energy-kcal_100g'] || 0),
        protein: Math.round(productData.nutriments?.proteins_100g || 0),
        carbs: Math.round(productData.nutriments?.carbohydrates_100g || 0),
        fat: Math.round(productData.nutriments?.fat_100g || 0),
        nutriscore: productData.nutriscore_grade
      });
      setSaved(true);
      setTimeout(() => navigate('/'), 800);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-64">
           <div className="h-1 w-full bg-slate-200 overflow-hidden">
             <motion.div 
               className="h-full bg-indigo-600"
               initial={{ width: "0%" }}
               animate={{ width: "100%" }}
               transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
             />
           </div>
           <p className="text-slate-600 mt-4 text-sm font-semibold tracking-wide uppercase">Executing Dietary Analysis</p>
           <p className="text-slate-400 mt-1 text-xs font-mono">Querying OpenFoodFacts & Correlating User Biometrics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center font-sans">
        <Database size={48} className="text-slate-400 mb-4" />
        <h2 className="text-lg font-bold text-slate-800 mb-2 uppercase tracking-wide">Record Not Found</h2>
        <p className="text-slate-500 mb-6 text-sm">{error}</p>
        <button onClick={() => navigate('/scan')} className="bg-slate-800 text-white px-6 py-2 rounded text-sm font-medium hover:bg-slate-700 transition-colors">Return to Scanner</button>
      </div>
    );
  }

  const kcal = Math.round(productData.nutriments?.['energy-kcal_100g'] || 0);
  const burnMins = Math.round(kcal / 11);

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-28 text-slate-900">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 py-3 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 text-slate-600 hover:bg-slate-100 rounded transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <h1 className="text-sm font-bold tracking-widest uppercase text-slate-800">Clinical Data Report</h1>
          <p className="text-xs text-slate-500 font-mono">EAN: {ean}</p>
        </div>
      </header>

      <div className="max-w-3xl mx-auto p-4 lg:p-8 space-y-6 mt-4">
        {/* Product Identity Header */}
        <div className="flex flex-col md:flex-row gap-6 items-start bg-white p-6 border border-slate-200 rounded shadow-sm">
          <div className="w-32 h-32 bg-slate-50 border border-slate-200 p-2 flex shrink-0 items-center justify-center relative">
            {productData.image_front_url ? (
               <img src={productData.image_front_url} alt="Product" className="max-h-full max-w-full object-contain" />
            ) : (
               <span className="text-slate-400 text-xs font-medium uppercase tracking-widest">N/A</span>
            )}
            <div className="absolute -bottom-3 -right-3 bg-white border border-slate-200 text-slate-700 text-[10px] font-bold px-2 py-1 uppercase shadow-sm">
              {productData.brands || 'GENERIC'}
            </div>
          </div>
          <div className="flex-1 mt-2 md:mt-0">
             <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-4">{productData.product_name || 'UNVERIFIED ENTITY'}</h2>
             
             <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
               <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Energy Ratio</p>
                  <p className="text-lg font-semibold text-slate-800">{kcal} <span className="text-xs text-slate-500 font-normal">kcal/100g</span></p>
               </div>
               <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Nutri-Score</p>
                  <div className="inline-block border border-slate-300 px-2 py-0.5 rounded-sm bg-slate-50 text-slate-800 font-bold uppercase text-sm">
                    {productData.nutriscore_grade || 'UNKNOWN'}
                  </div>
               </div>
               <div className="col-span-2">
                  <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Metabolic Baseline Impact</p>
                  <p className="text-sm font-medium text-slate-700">Equates to ~{burnMins} mins structural output (running).</p>
               </div>
             </div>
          </div>
        </div>

        {/* AI Clinical Evaluation */}
        <div className="bg-slate-900 border border-slate-800 shadow-md rounded p-6">
           <div className="flex items-center justify-between mb-4 border-b border-slate-700 pb-3">
              <div className="flex items-center gap-2 text-indigo-400">
                 <FileText size={18} />
                 <h3 className="uppercase tracking-widest text-xs font-bold text-indigo-300">Automated Profile Viability Assessment</h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest block">Viability Index</span>
                <span className={`text-lg font-bold ${aiData?.score >= 60 ? 'text-emerald-400' : aiData?.score >= 40 ? 'text-amber-400' : 'text-rose-400'}`}>
                  {aiData?.score} / 100
                </span>
              </div>
           </div>

           <div className="bg-black/30 p-4 border-l-2 border-indigo-500 rounded-r">
             <p className="text-slate-300 text-sm leading-relaxed font-serif">
               {aiData?.summary}
             </p>
           </div>
        </div>

        {/* Dense Macro Grid */}
        <div className="bg-white p-6 border border-slate-200 rounded shadow-sm">
           <div className="flex items-center gap-2 mb-6 border-b border-slate-200 pb-3">
              <Baseline size={18} className="text-slate-500"/>
              <h3 className="uppercase tracking-widest text-xs font-bold text-slate-700">Macronutrient Distribution (per 100g)</h3>
           </div>

           <div className="grid grid-cols-2 sm:grid-cols-5 gap-0 border-t border-l border-slate-200">
             {[
               { label: 'Prot.', val: `${Math.round(productData.nutriments?.proteins_100g || 0)}g` },
               { label: 'Carbs', val: `${Math.round(productData.nutriments?.carbohydrates_100g || 0)}g` },
               { label: 'Fat', val: `${Math.round(productData.nutriments?.fat_100g || 0)}g` },
               { label: 'Sugar', val: `${Math.round(productData.nutriments?.sugars_100g || 0)}g` },
               { label: 'Sodium', val: `${Math.round((productData.nutriments?.sodium_100g || 0) * 1000)}mg` }
             ].map((m, i) => (
                <div key={i} className="border-r border-b border-slate-200 p-4 bg-slate-50 hover:bg-white transition-colors">
                   <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">{m.label}</span>
                   <span className="text-xl font-semibold text-slate-900">{m.val}</span>
                </div>
             ))}
           </div>
           
           {/* Ingredients section if exists */}
           {productData.ingredients_text && (
             <div className="mt-8">
               <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Detailed Ingredient Architecture</h4>
               <div className="bg-slate-50 border border-slate-200 p-4 rounded text-xs text-slate-700 leading-relaxed font-mono">
                 {productData.ingredients_text}
               </div>
             </div>
           )}
        </div>
      </div>

      {/* Strict Footer Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 md:px-8 flex justify-end z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button 
          onClick={handleSave}
          disabled={saved}
          className={`px-8 py-3 rounded text-sm font-bold uppercase tracking-widest transition-colors flex items-center gap-2 ${saved ? 'bg-emerald-600 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
        >
          {saved ? <CheckCircle size={18} /> : <Database size={18} />}
          {saved ? 'Recorded to Ledger' : 'Commit to Log'}
        </button>
      </div>
    </div>
  );
}
