import React from 'react';
import { useUserStore } from '../store/userStore';
import { RefreshCcw, ArrowRight, ShieldCheck, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Alternatives() {
  const scanHistory = useUserStore((state) => state.scanHistory || []);
  
  // Find products with lower scores to suggest alternatives for
  const poorChoices = scanHistory.filter(scan => {
    return scan.nutriscore && ['c', 'd', 'e'].includes(scan.nutriscore.toLowerCase());
  }).slice(0, 5); // Limit to top 5

  // Mock alternatives generator based on categories/types
  const getAlternative = (scan) => {
    const category = (scan.cat || '').toLowerCase();
    if (category.includes('snack') || category.includes('chips')) {
      return { name: 'Air-popped Popcorn', image: '🍿', why: 'Lower sodium, higher fiber' };
    }
    if (category.includes('drink') || category.includes('soda')) {
      return { name: 'Sparkling Mineral Water', image: '💧', why: 'Zero sugar, no empty calories' };
    }
    if (category.includes('dairy') || category.includes('yogurt')) {
      return { name: 'Plain Greek Yogurt', image: '🥣', why: 'Less added sugars, higher protein' };
    }
    if (category.includes('chocolate') || category.includes('sweet')) {
      return { name: 'Dark Chocolate (85%)', image: '🍫', why: 'Less sugar, rich in antioxidants' };
    }
    // Default fallback
    return { name: 'Whole Food Equivalent', image: '🥗', why: 'Fewer additives and refined ingredients' };
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#1E293B] font-sans pb-24 md:pb-8 pt-6">
      <main className="px-8 max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#1E293B]">Healthier Alternatives</h1>
            <p className="text-[#64748B] font-medium mt-1">Smart swaps for your recent challenging food choices</p>
          </div>
          <div className="bg-[#Edfaf1] border border-[#0F9D58]/20 py-2 px-4 rounded-xl flex items-center gap-3 text-[#0F9D58]">
             <RefreshCcw size={20} />
             <span className="font-bold text-sm">Swap & Improve</span>
          </div>
        </div>

        {poorChoices.length === 0 ? (
          <div className="bg-white rounded-[1.5rem] p-12 text-center border border-slate-100 shadow-sm flex flex-col items-center">
            <div className="bg-[#Edfaf1] w-20 h-20 rounded-full flex items-center justify-center text-[#0F9D58] mb-6">
              <ShieldCheck size={40} />
            </div>
            <h3 className="text-xl font-bold text-[#1E293B] mb-2">Great job so far!</h3>
            <p className="text-slate-500 max-w-md mx-auto">None of your recent scans show up as poor choices. Keep logging your food to get smart alternative suggestions when you scan less optimal items.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {poorChoices.map((scan, idx) => {
              const alt = getAlternative(scan);
              
              return (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx} 
                  className="bg-white rounded-[1.5rem] p-6 shadow-[0_2px_15px_rgba(0,0,0,0.03)] border border-slate-100 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden"
                >
                  {/* Left Side: Scanned Item */}
                  <div className="flex-1 w-full bg-slate-50 rounded-2xl p-4 flex items-center gap-4 border border-slate-100">
                    <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-2xl shrink-0 overflow-hidden relative">
                      {scan.image ? <img src={scan.image} alt={scan.name} className="w-full h-full object-cover" /> : (scan.icon || '❌')}
                      <div className="absolute top-0 right-0 bg-red-500 w-4 h-4 rounded-bl-lg"></div>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">You Scanned</p>
                      <h4 className="font-bold text-slate-800 line-clamp-1">{scan.name}</h4>
                      <p className="text-xs text-rose-500 font-semibold mt-1 flex items-center gap-1">
                        <AlertTriangle size={12} /> {scan.nutriscore ? `NutriScore ${scan.nutriscore.toUpperCase()}` : 'Suboptimal Choice'}
                      </p>
                    </div>
                  </div>

                  {/* Middle Arrow */}
                  <div className="hidden md:flex flex-col items-center shrink-0 w-12">
                    <div className="bg-slate-100 rounded-full p-2 text-slate-400">
                      <ArrowRight size={20} />
                    </div>
                  </div>
                  
                  {/* Mobile Swap Icon */}
                  <div className="md:hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-1.5 shadow-sm border border-slate-100 z-10 text-slate-400 rotate-90">
                     <ArrowRight size={16} />
                  </div>

                  {/* Right Side: Alternative Item */}
                  <div className="flex-1 w-full bg-[#Edfaf1]/50 rounded-2xl p-4 flex items-center gap-4 border border-[#0F9D58]/20">
                    <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-[#0F9D58]/30 flex items-center justify-center text-3xl shrink-0">
                      {alt.image}
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-[#0F9D58] tracking-wider mb-0.5">Try This Instead</p>
                      <h4 className="font-bold text-slate-800 line-clamp-1">{alt.name}</h4>
                      <p className="text-xs text-[#0F9D58] font-semibold mt-1">
                        {alt.why}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </main>
    </div>
  );
}
