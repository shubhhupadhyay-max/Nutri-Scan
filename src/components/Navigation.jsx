import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, ScanLine, Heart, BarChart2, RefreshCcw, PieChart, MessageSquare, Settings, Flame } from 'lucide-react';
import { useUserStore } from '../store/userStore';

const NavItems = [
  { path: '/', icon: <Home size={20} />, label: 'Home' },
  { path: '/scan', icon: <ScanLine size={20} />, label: 'Scan Product' },
  { path: '/health', icon: <Heart size={20} />, label: 'My Health' },
  { path: '/tracker', icon: <BarChart2 size={20} />, label: 'Daily Tracker' },
  { path: '/alternatives', icon: <RefreshCcw size={20} />, label: 'Alternatives' },
  { path: '/insights', icon: <PieChart size={20} />, label: 'Insights' },
  { path: '/chat', icon: <MessageSquare size={20} />, label: 'Chat with AI' },
];

export default function Navigation() {
  const profile = useUserStore((state) => state.profile);
  const navigate = useNavigate();

  if (!profile) return null;

  return (
    <>
      <div className="hidden md:flex flex-col w-64 bg-white border-r border-[#F3F4F6] fixed top-0 bottom-0 left-0 z-50 py-6">
        <div className="flex items-center gap-3 px-6 mb-10">
           <div className="bg-[#0F9D58] text-white p-2 rounded-[0.7rem]">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>
           </div>
           <div>
             <h1 className="text-xl font-extrabold tracking-tight text-[#1E293B]">SmartFood</h1>
             <p className="text-[10px] text-slate-400 font-medium tracking-wide">Know What You Eat</p>
           </div>
        </div>
        
        <nav className="flex-1 space-y-1">
          {NavItems.map((item) => (
            <NavLink 
              key={item.path} 
              to={item.path}
              className={({isActive}) => `flex items-center gap-4 py-3 px-6 relative font-semibold text-[15px] transition-colors ${isActive ? 'text-[#0F9D58]' : 'text-[#64748B] hover:text-[#0F9D58] hover:bg-slate-50'}`}
            >
              {({isActive}) => (
                <>
                  {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#0F9D58] rounded-r-full" />}
                  {isActive && <div className="absolute inset-0 bg-[#0F9D58]/10 rounded-r-full mr-6" />}
                  <span className="relative z-10">{item.icon}</span>
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-6 px-6">
           <div onClick={() => navigate('/setup')} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 cursor-pointer hover:bg-slate-100 transition-colors">
              <Settings size={20} />
              <span>Settings</span>
           </div>
        </div>
      </div>
      
      {/* Mobile nav fallback */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center p-2 z-[99] pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        {NavItems.slice(0,4).map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path}
            className={({isActive}) => `flex flex-col items-center gap-1 p-2 transition-colors ${isActive ? 'text-[#0F9D58]' : 'text-slate-400'}`}
          >
            {item.icon}
            <span className="text-[10px] font-bold tracking-wide">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </>
  );
}
