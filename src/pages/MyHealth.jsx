import React from 'react';
import { useUserStore } from '../store/userStore';
import { useNavigate } from 'react-router-dom';
import { Heart, Activity, Target, ShieldAlert, Edit2, TrendingUp, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MyHealth() {
  const profile = useUserStore((state) => state.profile);
  const navigate = useNavigate();

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center justify-center p-8 text-center pt-24 md:pt-8">
        <Heart size={48} className="text-slate-300 mb-4" />
        <h2 className="text-2xl font-bold text-[#1E293B] mb-2">Health Profile Missing</h2>
        <p className="text-[#64748B] mb-6 max-w-sm">Please complete your health profile to view detailed metrics and personalized insights.</p>
        <button onClick={() => navigate('/setup')} className="bg-[#0F9D58] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#0B854A] transition-colors">
          Setup Profile
        </button>
      </div>
    );
  }

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-amber-500', bg: 'bg-amber-50' };
    if (bmi < 25) return { category: 'Normal', color: 'text-[#0F9D58]', bg: 'bg-[#Edfaf1]' };
    if (bmi < 30) return { category: 'Overweight', color: 'text-orange-500', bg: 'bg-orange-50' };
    return { category: 'Obese', color: 'text-rose-500', bg: 'bg-rose-50' };
  };

  const bmiStatus = getBMICategory(profile.bmi);

  const InfoCard = ({ icon, label, value, subValue, theme = "blue" }) => (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-[1.5rem] border border-slate-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] flex items-start gap-5">
       <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-${theme}-50 text-${theme}-500`}>
         {icon}
       </div>
       <div>
         <p className="text-xs font-bold text-[#64748B] uppercase tracking-widest mb-1">{label}</p>
         <h4 className="text-2xl font-black text-[#1E293B] mb-1">{value}</h4>
         {subValue && <p className={`text-xs font-bold ${typeof subValue === 'string' && subValue.includes('Risk') ? 'text-rose-500' : 'text-slate-400'}`}>{subValue}</p>}
       </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#1E293B] font-sans pb-24 md:pb-8 pt-6">
      <main className="px-8 max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#1E293B]">My Health</h1>
            <p className="text-[#64748B] font-medium mt-1">Review your core biological metrics and objectives</p>
          </div>
          <button onClick={() => navigate('/setup')} className="bg-white border border-slate-200 py-2.5 px-5 rounded-xl flex items-center gap-2 hover:bg-slate-50 transition-colors shadow-sm font-semibold text-sm">
             <Edit2 size={16} className="text-slate-400" />
             Edit Profile
          </button>
        </div>

        {/* Profile Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <InfoCard 
             icon={<Activity size={24} />} 
             label="Current BMI" 
             value={profile.bmi} 
             subValue={<span className={`flex items-center gap-1 ${bmiStatus.color}`}><TrendingUp size={12}/> {bmiStatus.category} Range</span>}
             theme="indigo"
           />
           <InfoCard 
             icon={<Target size={24} />} 
             label="Primary Goal" 
             value={profile.goal.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} 
             subValue={profile.goal === 'lose' ? 'Target: Caloric Deficit' : profile.goal === 'gain' ? 'Target: Caloric Surplus' : 'Target: Maintenance'}
             theme="orange"
           />
           <InfoCard 
             icon={<ShieldAlert size={24} />} 
             label="Clinical Condition" 
             value={profile.medicalCondition === 'none' ? 'None Active' : profile.medicalCondition.charAt(0).toUpperCase() + profile.medicalCondition.slice(1)} 
             subValue={profile.medicalCondition !== 'none' ? 'Dietary restrictions apply' : 'No active clinical restrictions'}
             theme={profile.medicalCondition !== 'none' ? "rose" : "emerald"}
           />
        </div>

        {/* Dynamic Health Analysis */}
        <div className="bg-white rounded-[2rem] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 relative overflow-hidden">
           <div className="absolute right-0 top-0 w-64 h-64 bg-gradient-to-br from-[#0F9D58]/5 to-transparent rounded-full blur-3xl -mr-20 -mt-20"></div>
           
           <h3 className="text-xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
             <Heart className="text-[#0F9D58]" size={24} fill="#0F9D58" fillOpacity={0.2} />
             Biological Overview
           </h3>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <div className="space-y-4">
                 <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                    <span className="font-semibold text-slate-500">Gender</span>
                    <span className="font-bold text-[#1E293B] capitalize">{profile.gender}</span>
                 </div>
                 <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                    <span className="font-semibold text-slate-500">Age</span>
                    <span className="font-bold text-[#1E293B]">{profile.age} years</span>
                 </div>
                 <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                    <span className="font-semibold text-slate-500">Height</span>
                    <span className="font-bold text-[#1E293B]">{profile.height} cm</span>
                 </div>
                 <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                    <span className="font-semibold text-slate-500">Weight</span>
                    <span className="font-bold text-[#1E293B]">{profile.weight} kg</span>
                 </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
                 <h4 className="font-bold text-[#1E293B] flex items-center gap-2">
                   <AlertCircle size={18} className="text-amber-500" />
                   AI Health Trajectory
                 </h4>
                 <p className="text-sm text-[#64748B] leading-relaxed">
                   Based on your {profile.age} years of age and your goal to {profile.goal}, your current BMI of {profile.bmi} indicates you are in the <strong>{bmiStatus.category.toLowerCase()}</strong> range.
                   {profile.medicalCondition === 'diabetes' && " Since you have indicated a diabetic condition, it's crucial to strictly monitor your glycemic index and carbohydrate intake."}
                   {profile.medicalCondition === 'hypertension' && " Due to your hypertension focus on maintaining a strict limit on sodium intake, ideally scanning for foods with low salt content."}
                 </p>
                 <button onClick={() => navigate('/chat')} className="text-[#0F9D58] font-bold text-sm bg-[#Edfaf1] px-4 py-2 rounded-lg hover:bg-[#0B854A] hover:text-white transition-colors block text-center w-full mt-2">
                   Discuss plan with AI
                 </button>
              </div>
           </div>
        </div>

      </main>
    </div>
  );
}
