import React, { useMemo } from 'react';
import { useUserStore } from '../store/userStore';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { PieChart as PieChartIcon, Target, Sparkles, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Insights() {
  const scanHistory = useUserStore((state) => state.scanHistory || []);

  const { nutriScoreData, categoryData } = useMemo(() => {
    // Aggregates NutriScores
    const scores = { A: 0, B: 0, C: 0, D: 0, E: 0, Unknown: 0 };
    // Aggregates Categories
    const categories = {};

    scanHistory.forEach(scan => {
      // Handle NutriScore
      if (scan.nutriscore) {
        const grade = scan.nutriscore.toUpperCase();
        if (scores[grade] !== undefined) {
          scores[grade]++;
        } else {
          scores.Unknown++;
        }
      } else {
        scores.Unknown++;
      }

      // Handle Category
      const cat = scan.cat || 'Uncategorized';
      categories[cat] = (categories[cat] || 0) + 1;
    });

    const nsData = Object.entries(scores)
      .filter(([_, value]) => value > 0)
      .map(([name, value]) => ({ name, value }));

    const catData = Object.entries(categories)
      .sort((a, b) => b[1] - a[1]) // highest first
      .slice(0, 5) // top 5
      .map(([name, value]) => ({ name, value }));

    return { nutriScoreData: nsData, categoryData: catData };
  }, [scanHistory]);

  const NS_COLORS = {
    'A': '#0F9D58', // Deep green
    'B': '#84CC16', // Light green
    'C': '#FACC15', // Yellow
    'D': '#F97316', // Orange
    'E': '#EF4444', // Red
    'Unknown': '#CBD5E1' // Gray
  };
  
  const CAT_COLORS = ['#3B82F6', '#8B5CF6', '#EC4899', '#14B8A6', '#F59E0B'];

  if (scanHistory.length === 0) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center justify-center p-8 text-center pt-24 md:pt-8">
        <PieChartIcon size={48} className="text-slate-300 mb-4" />
        <h2 className="text-2xl font-bold text-[#1E293B] mb-2">Not Enough Data</h2>
        <p className="text-[#64748B] mb-6 max-w-sm">Scan more products to generate beautiful insights and track your dietary behavior.</p>
      </div>
    );
  }

  // Calculate most common score
  const topScore = nutriScoreData.length > 0 ? nutriScoreData.reduce((prev, current) => (prev.value > current.value) ? prev : current) : null;
  const topCategory = categoryData.length > 0 ? categoryData[0] : null;

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#1E293B] font-sans pb-24 md:pb-8 pt-6">
      <main className="px-8 max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#1E293B]">Dietary Insights</h1>
            <p className="text-[#64748B] font-medium mt-1">Deep visual analysis of your scanning habits and food choices</p>
          </div>
          <div className="bg-[#Edfaf1] border border-[#0F9D58]/20 py-2 px-4 rounded-xl flex items-center gap-3 text-[#0F9D58]">
             <Sparkles size={20} />
             <span className="font-bold text-sm">{scanHistory.length} Scans Analyzed</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* NutriScore Distribution */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-[2rem] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-[#1E293B] flex items-center gap-2">
                  <Target className="text-blue-500" size={20} /> NutriScore Breakdown
                </h3>
             </div>
             
             <div className="h-64 w-full relative">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={nutriScoreData}
                     cx="50%"
                     cy="50%"
                     innerRadius={70}
                     outerRadius={100}
                     paddingAngle={5}
                     dataKey="value"
                     stroke="none"
                   >
                     {nutriScoreData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={NS_COLORS[entry.name] || NS_COLORS.Unknown} />
                     ))}
                   </Pie>
                   <RechartsTooltip 
                     contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                     itemStyle={{ fontWeight: 'bold' }}
                   />
                 </PieChart>
               </ResponsiveContainer>
               {/* Center Text */}
               <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Majority</span>
                  <span className="text-4xl font-black text-[#1E293B] leading-none">{topScore ? topScore.name : '?'}</span>
               </div>
             </div>
             
             {/* Custom Legend */}
             <div className="flex flex-wrap justify-center gap-3 mt-6">
                {nutriScoreData.map((entry) => (
                  <div key={entry.name} className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-slate-50 px-2.5 py-1 rounded-lg">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: NS_COLORS[entry.name] || NS_COLORS.Unknown }}></div>
                    Grade {entry.name}: {entry.value}
                  </div>
                ))}
             </div>
          </motion.div>

          {/* Category Distribution */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="bg-white rounded-[2rem] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-[#1E293B] flex items-center gap-2">
                  <TrendingUp className="text-purple-500" size={20} /> Top Categories
                </h3>
             </div>
             
             <div className="h-64 w-full relative">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={categoryData}
                     cx="50%"
                     cy="50%"
                     innerRadius={0}
                     outerRadius={100}
                     paddingAngle={2}
                     dataKey="value"
                     stroke="none"
                   >
                     {categoryData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={CAT_COLORS[index % CAT_COLORS.length]} />
                     ))}
                   </Pie>
                   <RechartsTooltip 
                     contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                     itemStyle={{ fontWeight: 'bold' }}
                   />
                 </PieChart>
               </ResponsiveContainer>
             </div>
             
             {/* Category Legend List */}
             <div className="space-y-2 mt-2">
                {categoryData.map((entry, index) => (
                  <div key={entry.name} className="flex justify-between items-center text-sm p-2 hover:bg-slate-50 rounded-xl transition-colors">
                     <div className="flex items-center gap-3">
                       <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CAT_COLORS[index % CAT_COLORS.length] }}></div>
                       <span className="font-semibold text-[#1E293B]">{entry.name}</span>
                     </div>
                     <span className="font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">{entry.value} scans</span>
                  </div>
                ))}
             </div>
          </motion.div>

        </div>
        
        {/* Generative AI Insight Bar */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-[1.5rem] p-6 text-white flex flex-col md:flex-row items-center gap-6 shadow-lg shadow-blue-500/20">
           <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center shrink-0 backdrop-blur-md border border-white/30">
             <Sparkles size={28} className="text-white" />
           </div>
           <div className="flex-1 text-center md:text-left text-white/90">
             <h4 className="text-lg font-bold text-white mb-1">AI Behavior Analysis</h4>
             <p className="text-sm">
                {topScore?.name === 'A' || topScore?.name === 'B' 
                  ? "Outstanding! The majority of your scanned items are graded highly. You are maintaining an excellent dietary standard." 
                  : topScore?.name === 'E' || topScore?.name === 'D' 
                    ? "Warning: A high volume of your recent scans are graded poorly. Consider utilizing the Alternatives feature to find better swaps."
                    : "You have a balanced scanning habit. Keep trying to push more of your scans into the A and B ranges for optimal health."}
                {topCategory && ` Your most scanned category is ${topCategory.name}.`}
             </p>
           </div>
        </div>

      </main>
    </div>
  );
}
