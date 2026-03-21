import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';
import { Search, Bell, ScanLine, MessageSquare, Target, ChevronRight, Activity, Zap, RefreshCw, Send, Sparkles, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const profile = useUserStore((state) => state.profile);
  const scanHistory = useUserStore((state) => state.scanHistory || []);
  const navigate = useNavigate();

  // Mock circular progress size
  const radius = 30;
  const stroke = 6;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (76 / 100) * circumference;

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#1E293B] font-sans pb-24 md:pb-0">
      
      {/* Header Search Bar Area */}
      <header className="px-8 py-5 flex items-center justify-between sticky top-0 bg-[#F9FAFB]/90 backdrop-blur-md z-10">
        <div className="flex-1 max-w-2xl relative hidden md:block">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search food, brand or nutrition info..."
            className="w-full bg-white border-none rounded-full py-3 pl-12 pr-12 text-sm shadow-[0_2px_10px_rgba(0,0,0,0.03)] focus:outline-none focus:ring-2 focus:ring-[#0F9D58]/20"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">⌘K</div>
        </div>
        
        <div className="flex items-center gap-6 ml-auto">
          <button className="relative text-slate-500 hover:text-slate-800 transition-colors">
            <Bell size={22} />
            <span className="absolute 1 top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-[#F9FAFB] rounded-full"></span>
          </button>
          <div className="flex items-center gap-3">
             <div className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex&backgroundColor=b6e3f4" alt="Avatar"/>
             </div>
             <span className="font-semibold text-sm hidden md:block">Hi, {profile?.name || 'Alex'} 👋</span>
          </div>
        </div>
      </header>

      <main className="px-8 max-w-6xl mx-auto space-y-6 pb-12">
        {/* Banner Card */}
        <div className="bg-white rounded-[1.5rem] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] relative overflow-hidden flex flex-col md:flex-row justify-between items-center border border-slate-100">
           <div className="z-10 w-full md:w-auto">
              <h2 className="text-3xl font-extrabold text-[#1E293B] mb-1">Welcome back, {profile?.name || 'Alex'}</h2>
              <p className="text-[#64748B] font-medium mb-6">Let's make smarter food choices today <span className="text-[#0F9D58]">♡</span></p>
              
              <div className="flex items-center bg-white border border-slate-200 rounded-full p-1.5 shadow-sm max-w-md">
                <Search size={18} className="text-slate-400 ml-3" />
                <input 
                  type="text" 
                  placeholder="Search food item, brand..." 
                  className="flex-1 bg-transparent border-none focus:outline-none text-sm px-3"
                />
                <button onClick={() => navigate('/scan')} className="bg-[#0F9D58] hover:bg-[#0B854A] text-white px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 transition-colors">
                  <ScanLine size={16} /> Scan Barcode
                </button>
              </div>
           </div>

           {/* Illustration Placeholder */}
           <div className="hidden md:flex absolute right-12 top-0 bottom-0 items-center">
              <div className="w-56 h-40 bg-gradient-to-tr from-orange-100 to-blue-50 rounded-2xl relative flex items-center justify-center">
                 <div className="absolute -left-6 top-8 w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-3xl shadow-sm">🍎</div>
                 <div className="absolute -left-2 bottom-4 w-12 h-16 bg-yellow-100 rounded-lg flex items-center justify-center text-2xl shadow-sm border-b-4 border-yellow-200">🧀</div>
                 <div className="w-24 h-36 bg-[#1E293B] rounded-xl shadow-2xl border-4 border-slate-800 flex flex-col p-2 relative z-10">
                    <div className="bg-white flex-1 rounded-sm flex items-center justify-center flex-col">
                       <div className="w-10 h-10 border-2 border-dashed border-[#0F9D58] flex items-center justify-center"><ScanLine className="text-[#0F9D58]" size={16}/></div>
                    </div>
                 </div>
                 <div className="absolute -right-6 top-6 w-16 h-20 bg-blue-100 rounded-lg flex items-center justify-center text-3xl shadow-sm">🥛</div>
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

              {/* Recent Scans */}
              <div className="bg-white rounded-[1.5rem] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-base font-bold text-[#1E293B]">Recent Scans</h3>
                  <button className="text-sm font-semibold text-[#64748B] hover:text-[#0F9D58]">See All</button>
                </div>
                
                <div className="space-y-0 divide-y divide-slate-50">
                  {[
                    { name: 'Greek Yogurt', cat: 'Dairy', cal: 120, trait: 'High Protein', tag: 'Good', tagColor: 'bg-[#0F9D58]', icon: '🥣' },
                    { name: 'Baked Chips', cat: 'Snacks', cal: 180, trait: 'High Sodium', tag: 'Moderate', tagColor: 'bg-amber-400', icon: '🥠' },
                    { name: 'Protein Bar', cat: 'Health', cal: 210, trait: 'Good for Muscle', tag: 'Good', tagColor: 'bg-[#0F9D58]', icon: '🍫' }
                  ].map((scan, i) => (
                    <div key={i} className="flex items-center justify-between py-4 hover:bg-slate-50 transition-colors -mx-2 px-2 rounded-xl cursor-pointer">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-2xl border border-slate-200">
                            {scan.icon}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                               <h4 className="font-bold text-[#1E293B] text-sm">{scan.name}</h4>
                               <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded uppercase tracking-wide">{scan.cat}</span>
                            </div>
                            <p className="text-[11px] text-[#64748B] mt-0.5">{scan.cal} kcal • {scan.trait}</p>
                          </div>
                       </div>
                       <div className="flex items-center gap-3">
                         <div className="flex items-center gap-1.5 border border-slate-200 px-2.5 py-1 rounded-full bg-white">
                           <div className={`w-2 h-2 rounded-full ${scan.tagColor}`}></div>
                           <span className="text-xs font-semibold text-[#1E293B]">{scan.tag}</span>
                         </div>
                         <ChevronRight size={16} className="text-slate-300" />
                       </div>
                    </div>
                  ))}
                </div>
              </div>
           </div>

           <div className="space-y-6">
              {/* Health Summary */}
              <div className="bg-white rounded-[1.5rem] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-base font-bold text-[#1E293B]">Your Health Summary</h3>
                  <button className="text-xs font-semibold text-[#64748B] hover:text-[#0F9D58]">View All</button>
                </div>
                
                <div className="flex items-center gap-6">
                  {/* Custom SVG Circular Progress */}
                  <div className="relative flex items-center justify-center">
                    <svg height={radius * 2} width={radius * 2} className="-rotate-90">
                      <circle stroke="#F1F5F9" fill="transparent" strokeWidth={stroke} r={normalizedRadius} cx={radius} cy={radius} />
                      <circle stroke="#0F9D58" fill="transparent" strokeWidth={stroke} strokeDasharray={circumference + ' ' + circumference} style={{ strokeDashoffset }} strokeLinecap="round" r={normalizedRadius} cx={radius} cy={radius} />
                    </svg>
                    <div className="absolute flex flex-col items-center justify-center">
                      <span className="text-2xl font-extrabold text-[#1E293B]">76</span>
                      <span className="text-[9px] font-bold text-[#64748B] uppercase tracking-wide">Health Score</span>
                    </div>
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-2">
                         <div className="bg-blue-50 text-blue-500 w-7 h-7 rounded-lg flex items-center justify-center"><Activity size={14}/></div>
                         <div>
                           <p className="text-[10px] text-[#64748B] font-semibold uppercase">BMI</p>
                           <p className="text-sm font-bold text-[#1E293B]">22.4</p>
                         </div>
                       </div>
                       <span className="text-[10px] font-bold text-[#0F9D58]">Normal</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="bg-orange-50 text-orange-500 w-7 h-7 rounded-lg flex items-center justify-center"><Target size={14}/></div>
                       <div>
                         <p className="text-[10px] text-[#64748B] font-semibold uppercase">Goal</p>
                         <p className="text-sm font-bold text-[#1E293B]">Weight Loss</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="bg-red-50 text-red-500 w-7 h-7 rounded-lg flex items-center justify-center"><Flame size={14}/></div>
                       <div>
                         <p className="text-[10px] text-[#64748B] font-semibold uppercase">Streak</p>
                         <p className="text-sm font-bold text-[#1E293B]">5 days</p>
                       </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chatbot Interface */}
              <div className="bg-white rounded-[1.5rem] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col h-[320px]">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-base font-bold text-[#1E293B]">Health Tips for You</h3>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F9D58] bg-[#0F9D58]/10 px-2 py-1 rounded-md">
                     <Sparkles size={12} /> AI Health - Online
                  </div>
                </div>
                
                <div className="flex-1 space-y-3 overflow-y-auto pr-2">
                  <div className="bg-orange-50 border border-orange-100 rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:bg-orange-100 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 shrink-0">💡</div>
                     <div className="flex-1 min-w-0">
                       <p className="text-xs font-bold text-[#1E293B]">Hi Alex! 👋</p>
                       <p className="text-xs text-[#64748B] truncate">How can I help with high-sugar snacks?</p>
                     </div>
                     <ChevronRight size={14} className="text-slate-300" />
                  </div>
                  <div className="bg-rose-50 border border-rose-100 rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:bg-rose-100 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-500 shrink-0">🥩</div>
                     <div className="flex-1 min-w-0">
                       <p className="text-xs font-semibold text-[#1E293B]">Increase protein for your goal</p>
                     </div>
                     <ChevronRight size={14} className="text-slate-300" />
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:bg-blue-100 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 shrink-0">💧</div>
                     <div className="flex-1 min-w-0">
                       <p className="text-xs font-semibold text-[#1E293B]">Drink 2L water daily</p>
                     </div>
                     <ChevronRight size={14} className="text-slate-300" />
                  </div>
                </div>

                <div className="mt-4 relative">
                  <input type="text" placeholder="Ask me anything..." className="w-full bg-slate-50 border border-slate-200 rounded-full py-3 px-4 pr-12 text-sm focus:outline-none focus:border-[#0F9D58] focus:ring-1 focus:ring-[#0F9D58]" />
                  <button className="absolute right-1 top-1 bottom-1 w-10 bg-[#0F9D58] text-white rounded-full flex items-center justify-center hover:bg-[#0B854A] transition-colors">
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
