import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';
import { Search, Bell, ScanLine, MessageSquare, Target, ChevronRight, Activity, Zap, RefreshCw, Send, Sparkles, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const profile = useUserStore((state) => state.profile);
  const scanHistory = useUserStore((state) => state.scanHistory || []);
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState('');

  // Search logic for passing EANs directly to product scanner
  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchInput.trim()) {
      navigate(`/product/${searchInput.trim()}`);
    }
  };

  // Dynamic Health Score logic based on scan history
  const calculatedScore = useMemo(() => {
    let score = 76; // base default
    if (scanHistory.length > 0) {
      score = scanHistory.reduce((acc, scan) => {
        if (!scan.nutriscore) return acc;
        if (['a', 'A'].includes(scan.nutriscore)) return acc + 6;
        if (['b', 'B'].includes(scan.nutriscore)) return acc + 3;
        if (['c', 'C'].includes(scan.nutriscore)) return acc - 2;
        if (['d', 'D', 'e', 'E'].includes(scan.nutriscore)) return acc - 8;
        return acc;
      }, 70); // start slightly lower if they are logging stuff
    }
    return Math.max(0, Math.min(100, Math.round(score)));
  }, [scanHistory]);

  // Derived properties for Dynamic Rendering
  const visibleScans = scanHistory.length > 0 ? scanHistory.slice(0, 3) : [
    { name: 'Greek Yogurt (Sample)', cat: 'Dairy', cal: 120, trait: 'High Protein', tag: 'Good', tagColor: 'bg-[#0F9D58]', icon: '🥣', ean: 'sample1' },
    { name: 'Baked Chips (Sample)', cat: 'Snacks', cal: 180, trait: 'High Sodium', tag: 'Moderate', tagColor: 'bg-amber-400', icon: '🥠', ean: 'sample2' },
  ]; // fallback samples if fresh profile

  // Progress circle SVG calculations
  const radius = 55;
  const stroke = 8;
  const normalizedRadius = radius - (stroke / 2);
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (calculatedScore / 100) * circumference;

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#1E293B] font-sans pb-24 md:pb-0">
      
      {/* Header Search Bar Area */}
      <header className="px-8 py-5 flex items-center justify-between sticky top-0 bg-[#F9FAFB]/90 backdrop-blur-md z-10">
        <div className="flex-1 max-w-2xl relative hidden md:block">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={handleSearch}
            placeholder="Search API by barcode EAN..."
            className="w-full bg-white border border-slate-100 rounded-full py-3 pl-12 pr-12 text-sm shadow-[0_2px_10px_rgba(0,0,0,0.03)] focus:outline-none focus:ring-2 focus:ring-[#0F9D58]/20"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">↵</div>
        </div>
        
        <div className="flex items-center gap-6 ml-auto">
          <button className="relative text-slate-500 hover:text-slate-800 transition-colors">
            <Bell size={22} />
            <span className="absolute 1 top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-[#F9FAFB] rounded-full"></span>
          </button>
          <div 
            onClick={() => navigate('/setup')}
            className="flex items-center gap-3 cursor-pointer hover:bg-slate-100 rounded-[1.5rem] p-1.5 transition-colors"
          >
             <div className="w-9 h-9 rounded-full bg-[#Edfaf1] text-[#0F9D58] overflow-hidden border-2 border-white shadow-sm flex items-center justify-center font-bold">
                {profile?.name?.charAt(0) || 'A'}
             </div>
             <span className="font-semibold text-sm hidden md:block mr-2 text-[#1E293B]">Hi, {profile?.name || 'Alex'} 👋</span>
          </div>
        </div>
      </header>

      <main className="px-8 max-w-6xl mx-auto space-y-6 pb-12">
        {/* Banner Card */}
        <div className="bg-white rounded-[1.5rem] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] relative overflow-hidden flex flex-col md:flex-row justify-between items-center border border-slate-100">
           <div className="z-10 w-full md:w-auto">
              <h2 className="text-3xl font-extrabold text-[#1E293B] mb-1">Welcome back, {profile?.name || 'Alex'}</h2>
              <p className="text-[#64748B] font-medium mb-6">Let's make smarter food choices today <span className="text-[#0F9D58]">♡</span></p>
              
              <div className="flex items-center bg-white border border-slate-200 rounded-full p-1.5 shadow-sm max-w-md focus-within:ring-2 focus-within:ring-[#0F9D58]/20">
                <Search size={18} className="text-slate-400 ml-3 shrink-0" />
                <input 
                  type="text" 
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyDown={handleSearch}
                  placeholder="Paste Barcode EAN here..." 
                  className="flex-1 min-w-0 bg-transparent border-none focus:outline-none text-sm px-3"
                />
                <button onClick={() => navigate('/scan')} className="bg-[#0F9D58] hover:bg-[#0B854A] text-white px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 transition-colors shrink-0">
                  <ScanLine size={16} /> Scan Barcode
                </button>
              </div>
           </div>

           {/* Illustration Dashboard Graphics */}
           <div className="hidden md:flex absolute right-12 top-0 bottom-0 items-center">
              <div className="w-56 h-40 bg-gradient-to-tr from-orange-100 to-blue-50 rounded-2xl relative flex items-center justify-center">
                 <div className="absolute -left-6 top-8 w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-3xl shadow-sm hover:scale-110 transition-transform">🍎</div>
                 <div className="absolute -left-2 bottom-4 w-12 h-16 bg-amber-100 rounded-lg flex items-center justify-center text-2xl shadow-sm border-b-4 border-amber-200 hover:scale-110 transition-transform">🧀</div>
                 <div className="w-24 h-36 bg-[#1E293B] rounded-xl shadow-2xl border-4 border-slate-800 flex flex-col p-2 relative z-10 group cursor-pointer" onClick={() => navigate('/scan')}>
                    <div className="bg-white flex-1 rounded-sm flex items-center justify-center flex-col group-hover:bg-[#Edfaf1] transition-colors">
                       <div className="w-10 h-10 border-2 border-dashed border-[#0F9D58] flex items-center justify-center rounded-lg"><ScanLine className="text-[#0F9D58]" size={16}/></div>
                    </div>
                 </div>
                 <div className="absolute -right-6 top-6 w-16 h-20 bg-blue-100 rounded-lg flex items-center justify-center text-3xl shadow-sm hover:scale-110 transition-transform">🥛</div>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           <div className="lg:col-span-2 space-y-6">
              
              {/* Quick Actions */}
              <div>
                <h3 className="text-base font-bold text-[#1E293B] mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { title: 'Scan Product', sub: 'Scan barcode / label', icon: <ScanLine size={20}/>, bg: 'bg-[#Edfaf1]', color: 'text-[#0F9D58]', link: '/scan' },
                    { title: 'Ask AI Assistant', sub: 'Get health advice', icon: <MessageSquare size={20}/>, bg: 'bg-blue-50', color: 'text-blue-600', link: '/chat' },
                    { title: 'Set Health Goals', sub: 'Weight, fitness, BMI', icon: <Target size={20}/>, bg: 'bg-orange-50', color: 'text-orange-500', link: '/setup' }
                  ].map((act, i) => (
                    <div key={i} onClick={() => navigate(act.link)} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md transition-all cursor-pointer group flex flex-col h-full">
                       <div className={`${act.bg} ${act.color} w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                         {act.icon}
                       </div>
                       <h4 className="font-bold text-sm text-[#1E293B] mb-1">{act.title}</h4>
                       <p className="text-[11px] text-[#64748B] mb-4 flex-1">{act.sub}</p>
                       <div className="flex justify-end text-slate-300 group-hover:text-[#1E293B] transition-colors mt-auto">
                         <ChevronRight size={16} />
                       </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Recent Scans */}
              <div className="bg-white rounded-[1.5rem] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-base font-bold text-[#1E293B]">Recent Scans</h3>
                  <button className="text-sm font-semibold text-[#64748B] hover:text-[#0F9D58]">See All ({scanHistory.length})</button>
                </div>
                
                <div className="space-y-0 divide-y divide-slate-50">
                  {visibleScans.map((scan, i) => {
                     // Determine dynamic tag
                     const isSample = scan.ean?.startsWith('sample');
                     const isGood = scan.nutriscore && ['a','b'].includes(scan.nutriscore?.toLowerCase());
                     const isBad = scan.nutriscore && ['d','e'].includes(scan.nutriscore?.toLowerCase());
                     
                     const tagLabel = isSample ? scan.tag : (isGood ? 'Good Choice' : isBad ? 'Avert' : 'Moderate');
                     const colorCls = isSample ? scan.tagColor : (isGood ? 'bg-[#0F9D58]' : isBad ? 'bg-rose-500' : 'bg-amber-400');
                     const displayEmoji = isSample ? scan.icon : (isGood ? '✅' : isBad ? '🟥' : '🟨');
                     
                     return (
                      <div key={i} onClick={() => { if(!isSample) navigate(`/product/${scan.ean}`); }} className={`flex items-center justify-between py-4 transition-colors -mx-2 px-2 rounded-xl ${!isSample ? 'cursor-pointer hover:bg-slate-50' : ''}`}>
                         <div className="flex items-center gap-4 flex-1 min-w-0 pr-4">
                            <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-2xl border border-slate-100 shrink-0 overflow-hidden relative">
                              {scan.image ? <img src={scan.image} className="w-full h-full object-cover"/> : displayEmoji}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                 <h4 className="font-bold text-[#1E293B] text-sm truncate">{scan.name || 'Unknown Item'}</h4>
                                 {isSample && <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded uppercase tracking-wide shrink-0">{scan.cat}</span>}
                              </div>
                              <p className="text-[11px] text-[#64748B] mt-0.5 truncate">
                                {scan.calories ? `${scan.calories} kcal` : 'Caloric data pending'} 
                                {scan.protein ? ` • Prot: ${scan.protein}g` : ''} 
                                {scan.nutriscore ? ` • Grade: ${scan.nutriscore.toUpperCase()}` : ''}
                                {scan.trait ? ` • ${scan.trait}` : ''}
                              </p>
                            </div>
                         </div>
                         <div className="flex items-center gap-3 shrink-0">
                           <div className="hidden sm:flex items-center gap-1.5 border border-slate-200 px-2.5 py-1 rounded-full bg-white">
                             <div className={`w-2 h-2 rounded-full ${colorCls}`}></div>
                             <span className="text-[10px] font-bold text-[#1E293B] uppercase tracking-wider">{tagLabel}</span>
                           </div>
                           {!isSample && <ChevronRight size={16} className="text-slate-300" />}
                         </div>
                      </div>
                    );
                  })}
                </div>
              </div>
           </div>

           <div className="space-y-6">
              {/* Health Summary */}
              <div className="bg-white rounded-[1.5rem] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-base font-bold text-[#1E293B]">Your Health Summary</h3>
                  <button onClick={() => navigate('/setup')} className="text-xs font-semibold text-[#64748B] hover:text-[#0F9D58]">View All</button>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="relative flex items-center justify-center shrink-0 ml-2">
                    <svg height={radius * 2} width={radius * 2} className="-rotate-90 drop-shadow-sm">
                      <circle stroke="#F1F5F9" fill="transparent" strokeWidth={stroke} r={normalizedRadius} cx={radius} cy={radius} />
                      <circle stroke={calculatedScore >= 60 ? "#0F9D58" : calculatedScore >= 40 ? "#F59E0B" : "#EF4444"} fill="transparent" strokeWidth={stroke} strokeDasharray={circumference + ' ' + circumference} style={{ strokeDashoffset: strokeDashoffset, transition: 'stroke-dashoffset 1s ease-in-out' }} strokeLinecap="round" r={normalizedRadius} cx={radius} cy={radius} />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center mt-1">
                      <span className="text-[36px] font-black tracking-tighter text-[#1E293B] leading-none mb-0.5">{calculatedScore}</span>
                      <span className="text-[9px] font-extrabold text-[#64748B] uppercase tracking-wide text-center leading-tight">Health<br/>Score</span>
                    </div>
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-2">
                         <div className="bg-blue-50 text-blue-500 w-7 h-7 rounded-lg flex items-center justify-center"><Activity size={14}/></div>
                         <div>
                           <p className="text-[10px] text-[#64748B] font-semibold uppercase tracking-wider">BMI</p>
                           <p className="text-sm font-bold text-[#1E293B]">{profile?.bmi || 'N/A'}</p>
                         </div>
                       </div>
                       {profile?.bmi && <span className={`text-[10px] font-bold ${profile.bmi > 25 ? 'text-rose-500' : 'text-[#0F9D58]'}`}>{profile.bmi > 25 ? 'Over' : 'Normal'}</span>}
                    </div>
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-2">
                         <div className="bg-orange-50 text-orange-500 w-7 h-7 rounded-lg flex items-center justify-center"><Target size={14}/></div>
                         <div>
                           <p className="text-[10px] text-[#64748B] font-semibold uppercase tracking-wider">Goal</p>
                           <p className="text-sm font-bold text-[#1E293B] capitalize truncate max-w-[80px]">{profile?.goal || 'N/A'}</p>
                         </div>
                       </div>
                       {profile?.medicalCondition !== 'none' && <span className="text-[10px] font-extrabold text-rose-500 uppercase flex items-center gap-1">Protocol: {profile?.medicalCondition === 'diabetes' ? 'Diab' : 'HTN'}</span>}
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="bg-red-50 text-red-500 w-7 h-7 rounded-lg flex items-center justify-center"><Flame size={14}/></div>
                       <div>
                         <p className="text-[10px] text-[#64748B] font-semibold uppercase tracking-wider">Streak</p>
                         <p className="text-sm font-bold text-[#1E293B]">{scanHistory.length} items logged</p>
                       </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chatbot Interface built into Dash */}
              <div className="bg-white rounded-[1.5rem] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col h-[320px]">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-base font-bold text-[#1E293B]">Health Tips for You</h3>
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#0F9D58] bg-[#Edfaf1] px-2.5 py-1 rounded-md">
                     <Sparkles size={12} /> AI Health - Online
                  </div>
                </div>
                
                <div className="flex-1 space-y-3 overflow-y-auto pr-2">
                  <div onClick={() => navigate('/chat', { state: { initialPrompt: "How can I cut sugar?" }})} className="bg-orange-50 border border-orange-100 rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:bg-orange-100 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 shrink-0">💡</div>
                     <div className="flex-1 min-w-0">
                       <p className="text-xs font-bold text-[#1E293B]">Hi {profile?.name || 'Alex'}! 👋</p>
                       <p className="text-xs text-[#64748B] truncate font-medium">How can I help with {profile?.medicalCondition === 'diabetes' ? 'sugar levels' : 'healthy eating'}?</p>
                     </div>
                     <ChevronRight size={14} className="text-slate-300" />
                  </div>
                  <div onClick={() => navigate('/chat', { state: { initialPrompt: "How can I increase protein?" }})} className="bg-rose-50 border border-rose-100 rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:bg-rose-100 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-500 shrink-0">🥩</div>
                     <div className="flex-1 min-w-0">
                       <p className="text-xs font-semibold text-[#1E293B]">Increase protein for your goal</p>
                     </div>
                     <ChevronRight size={14} className="text-slate-300" />
                  </div>
                  <div onClick={() => navigate('/chat', { state: { initialPrompt: "Hydration importance?" }})} className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:bg-blue-100 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 shrink-0">💧</div>
                     <div className="flex-1 min-w-0">
                       <p className="text-xs font-semibold text-[#1E293B]">Drink 2L water daily</p>
                     </div>
                     <ChevronRight size={14} className="text-slate-300" />
                  </div>
                </div>

                <div className="mt-4 relative">
                  <input 
                    type="text" 
                    placeholder="Ask me anything..." 
                    onKeyDown={(e) => { if(e.key === 'Enter' && e.target.value.trim()) navigate('/chat', { state: { initialPrompt: e.target.value }}) }}
                    className="w-full bg-[#F9FAFB] border border-slate-200 rounded-full py-3 px-4 pr-12 text-sm focus:outline-none focus:border-[#0F9D58] focus:ring-1 focus:ring-[#0F9D58] font-medium placeholder:text-slate-400" 
                  />
                  <button 
                    className="absolute right-1 top-1 bottom-1 w-10 bg-[#0F9D58] text-white rounded-full flex items-center justify-center hover:bg-[#0B854A] transition-colors"
                  >
                    <Send size={16} className="-ml-0.5"/>
                  </button>
                </div>
              </div>

           </div>
        </div>
      </main>
    </div>
  );
}
