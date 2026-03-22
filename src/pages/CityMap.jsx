import React from 'react';
import { MapPin, TrendingDown, TrendingUp, AlertTriangle } from 'lucide-react';

export default function CityMap() {
  return (
    <div className="p-6 md:p-10 pb-32 max-w-6xl mx-auto font-sans">
       <header className="mb-10 text-center md:text-left">
         <h1 className="text-3xl font-extrabold text-[#1E293B] tracking-tight">Smart City Trends</h1>
         <p className="text-[#64748B] font-medium text-sm mt-2 max-w-xl">Real-time macronutrient consumption analytics aggregated dynamically across your local district.</p>
       </header>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { tag: 'Sugar Intakes', val: '+14%', comp: 'vs last week Downtown', icon: <TrendingUp/>, bg: 'bg-rose-50', color: 'text-rose-500', isBad: true },
            { tag: 'Ultra-Processed', val: '-5.2%', comp: 'District-wide improvement', icon: <TrendingDown/>, bg: 'bg-[#Edfaf1]', color: 'text-[#0F9D58]', isBad: false },
            { tag: 'Sodium Alerts', val: '2,401', comp: 'Warnings triggered today', icon: <AlertTriangle/>, bg: 'bg-amber-50', color: 'text-amber-500', isBad: true },
          ].map((stat, i) => (
             <div key={i} className="bg-white p-6 rounded-[1.5rem] border border-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex items-start gap-4 hover:shadow-md transition-shadow">
               <div className={`p-4 ${stat.bg} ${stat.color} rounded-[1rem]`}>
                 {stat.icon}
               </div>
               <div>
                 <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#64748B]">{stat.tag}</p>
                 <h3 className="text-3xl font-black text-[#1E293B] mt-1">{stat.val}</h3>
                 <p className={`text-[11px] font-bold mt-2 ${stat.isBad ? 'text-rose-400' : 'text-[#0F9D58]'}`}>{stat.comp}</p>
               </div>
            </div>
          ))}
       </div>

       <div className="bg-[#1E293B] rounded-[2rem] overflow-hidden relative shadow-xl min-h-[450px] flex items-center justify-center border-4 border-slate-800">
          {/* Mock Map Grid Background */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          
          <div className="relative z-10 text-center p-8 bg-[#1e293b]/80 backdrop-blur-md rounded-[1.5rem] border border-slate-700 max-w-sm">
              <div className="w-16 h-16 bg-[#0F9D58]/20 rounded-full flex items-center justify-center mx-auto mb-4 relative">
                <div className="absolute inset-0 bg-[#0F9D58]/40 blur-xl rounded-full"></div>
                <MapPin size={32} className="text-[#0F9D58] animate-bounce relative z-10" />
              </div>
              <h2 className="text-white font-extrabold text-lg uppercase tracking-widest mb-2">Live Topography Offline</h2>
              <p className="text-slate-400 text-[13px] leading-relaxed font-medium">Connect a valid map API key (Google Cloud / Mapbox) to visually plot local health vendors against real geo-coordinates in your browser.</p>
          </div>
       </div>
    </div>
  );
}
