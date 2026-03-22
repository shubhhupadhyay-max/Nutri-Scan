import React, { useMemo } from 'react';
import { useUserStore } from '../store/userStore';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { format, subDays, isSameDay, parseISO } from 'date-fns';
import { Activity, Flame, Droplet, Zap, Target } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DailyTracker() {
  const scanHistory = useUserStore((state) => state.scanHistory || []);
  const profile = useUserStore((state) => state.profile);

  // Generate data for the last 7 days including today
  const last7DaysData = useMemo(() => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const targetDate = subDays(new Date(), i);
      
      // Filter scans for this specific date
      const scansForDay = scanHistory.filter(scan => 
        scan.timestamp && isSameDay(parseISO(scan.timestamp), targetDate)
      );

      // Aggregate macros
      let dailyCalories = 0;
      let dailyProtein = 0;
      let dailyCarbs = 0; // sugars or general carbs

      scansForDay.forEach(scan => {
        // Handle various ways calories might be stored based on mock data and api
        const cal = scan.calories || scan.cal || 0;
        const prot = scan.protein || 0;
        const carbs = scan.carbs || 0;
        
        dailyCalories += Number(cal);
        dailyProtein += Number(prot);
        dailyCarbs += Number(carbs);
      });

      data.push({
        date: format(targetDate, 'EEE'),
        fullDate: format(targetDate, 'MMM dd'),
        calories: Math.round(dailyCalories),
        protein: Math.round(dailyProtein),
        carbs: Math.round(dailyCarbs),
        items: scansForDay.length
      });
    }
    return data;
  }, [scanHistory]);

  const todayData = last7DaysData[last7DaysData.length - 1];

  const StatCard = ({ title, value, unit, icon, color, progress }) => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-[1.5rem] border border-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
      <div className="flex justify-between items-start mb-4">
        <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center shrink-0`}>
          {icon}
        </div>
        <div className="text-right">
          <p className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-black text-[#1E293B]">
            {value} <span className="text-sm font-semibold text-slate-400">{unit}</span>
          </p>
        </div>
      </div>
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mt-4">
        <div className={`h-full ${color.replace('bg-', 'bg-').replace('50', '500').replace('text-', '')}`} style={{ width: `${Math.min(100, progress)}%` }}></div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#1E293B] font-sans pb-24 md:pb-8 pt-6">
      <main className="px-8 max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#1E293B]">Daily Tracker</h1>
            <p className="text-[#64748B] font-medium mt-1">Review your nutritional intake for {format(new Date(), 'EEEE, MMMM do')}</p>
          </div>
          <div className="bg-white border border-slate-200 py-2 px-4 rounded-xl flex items-center gap-3 shadow-sm">
             <Target size={18} className="text-[#0F9D58]" />
             <div>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Goal</p>
               <p className="text-sm font-bold capitalize text-[#1E293B]">{profile?.goal || 'Maintain Weight'}</p>
             </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Energy" 
            value={todayData.calories} 
            unit="kcal" 
            icon={<Flame size={20} />} 
            color="bg-orange-50 text-orange-500" 
            progress={(todayData.calories / 2000) * 100} 
          />
          <StatCard 
            title="Protein" 
            value={todayData.protein} 
            unit="g" 
            icon={<Activity size={20} />} 
            color="bg-blue-50 text-blue-500" 
            progress={(todayData.protein / 150) * 100} 
          />
          <StatCard 
            title="Carbs/Sugar" 
            value={todayData.carbs} 
            unit="g" 
            icon={<Zap size={20} />} 
            color="bg-purple-50 text-purple-500" 
            progress={(todayData.carbs / 250) * 100} 
          />
          <StatCard 
            title="Hydration" 
            value={0} 
            unit="L" 
            icon={<Droplet size={20} />} 
            color="bg-cyan-50 text-cyan-500" 
            progress={10} 
          />
        </div>

        {/* Charts Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bar Chart - Calories */}
          <div className="bg-white rounded-[1.5rem] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100">
            <h3 className="text-base font-bold text-[#1E293B] mb-6">Caloric Intake (Last 7 Days)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={last7DaysData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600 }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94A3B8', fontSize: 12 }} 
                  />
                  <Tooltip 
                    cursor={{ fill: '#F1F5F9' }} 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
                  />
                  <Bar dataKey="calories" fill="#F97316" radius={[6, 6, 0, 0]} maxBarSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Line Chart - Protein & Carbs */}
          <div className="bg-white rounded-[1.5rem] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100">
            <h3 className="text-base font-bold text-[#1E293B] mb-6">Macros Trend (Last 7 Days)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={last7DaysData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600 }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94A3B8', fontSize: 12 }} 
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
                  />
                  <Line type="monotone" dataKey="protein" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="carbs" stroke="#A855F7" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
