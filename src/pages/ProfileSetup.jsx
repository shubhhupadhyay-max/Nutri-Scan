import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';
import { User, Scale, Ruler, Target, HeartPulse, ShieldCheck, ArrowLeft, Trash2 } from 'lucide-react';

export default function ProfileSetup() {
  const profile = useUserStore((state) => state.profile);
  const setProfile = useUserStore((state) => state.setProfile);
  const clearProfile = useUserStore((state) => state.clearProfile);
  const clearHistory = useUserStore((state) => state.clearHistory);
  const navigate = useNavigate();

  // If a profile already exists, this component acts as the "Edit Profile" / Settings page.
  const isEditing = !!profile;

  const { register, handleSubmit, control, formState: { errors } } = useForm({
    defaultValues: profile || {
      name: 'Alex',
      age: 25,
      gender: 'male',
      weight: 70,
      height: 175,
      goal: 'maintain',
      medicalCondition: 'none'
    }
  });

  const watchWeight = useWatch({ control, name: "weight" });
  const watchHeight = useWatch({ control, name: "height" });

  let bmiDisplay = null;
  if (watchWeight && watchHeight && watchHeight > 50) {
    const bmiVal = Number(watchWeight) / Math.pow(Number(watchHeight) / 100, 2);
    if (!isNaN(bmiVal) && isFinite(bmiVal) && bmiVal > 0) {
      const bmiRounded = (Math.round(bmiVal * 10) / 10).toFixed(1);
      let category = "Normal Range";
      let colorClass = "text-[#0F9D58] bg-[#Edfaf1] border-[#0F9D58]/30";
      
      if (bmiRounded < 18.5) {
        category = "Underweight";
        colorClass = "text-amber-600 bg-amber-50 border-amber-200";
      } else if (bmiRounded >= 25 && bmiRounded < 30) {
        category = "Overweight";
        colorClass = "text-orange-600 bg-orange-50 border-orange-200";
      } else if (bmiRounded >= 30) {
        category = "Obesity Range";
        colorClass = "text-rose-600 bg-rose-50 border-rose-200";
      }

      bmiDisplay = (
        <div className={`mt-2 mb-2 p-4 rounded-xl border flex items-center justify-between shadow-sm transition-all animate-in fade-in ${colorClass}`}>
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-widest opacity-80">Real-time BMI</p>
            <p className="text-2xl font-black tracking-tight">{bmiRounded}</p>
          </div>
          <div className="font-bold text-sm bg-white/60 px-3 py-1 text-inherit rounded-full shadow-sm">{category}</div>
        </div>
      );
    }
  }

  const onSubmit = (data) => {
    setProfile({
      ...data,
      age: Number(data.age),
      weight: Number(data.weight),
      height: Number(data.height),
    });
    navigate('/');
  };

  const handleClearData = () => {
    if (window.confirm("Are you sure you want to permanently delete your profile and all saved scan history?")) {
       clearProfile();
       clearHistory();
       // Reload to wipe active memory caches
       window.location.href = "/setup";
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#F9FAFB] font-sans">
      
      {isEditing && (
         <div className="max-w-xl w-full mb-4 flex items-center justify-between">
           <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-[#64748B] hover:text-[#1E293B] font-bold text-sm transition-colors bg-white px-4 py-2 border border-slate-200 rounded-full shadow-sm">
             <ArrowLeft size={16} /> Cancel Edits
           </button>
           <button onClick={handleClearData} className="flex items-center gap-2 text-rose-500 hover:text-rose-700 font-bold text-sm transition-colors bg-white px-4 py-2 border border-rose-100 rounded-full shadow-sm hover:bg-rose-50">
             <Trash2 size={16} /> Reset Account
           </button>
         </div>
      )}

      <div className="max-w-xl w-full bg-white rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden">
        <div className="p-8 md:p-10">
          <div className="flex justify-center mb-6">
            <div className="bg-[#0F9D58]/10 p-4 rounded-2xl text-[#0F9D58]">
              <ShieldCheck size={40} />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold text-center text-[#1E293B] mb-2 tracking-tight">
            {isEditing ? 'Edit Profile & Settings' : 'Health Profile'}
          </h2>
          <p className="text-center text-[#64748B] mb-10 font-medium text-sm">
            {isEditing ? 'Update your living biometrics to refine your AI predictions.' : 'Tell us your biometrics to initialize your SmartFood AI setup.'}
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-[#64748B] flex items-center gap-2">
                  <User size={14}/> First Name
                </label>
                <input
                  type="text"
                  {...register("name", { required: true })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0F9D58] focus:border-transparent transition-all bg-[#F9FAFB] text-[#1E293B] font-semibold"
                  placeholder="Alex"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-[#64748B] flex items-center gap-2">
                  <User size={14}/> Age
                </label>
                <input
                  type="number"
                  {...register("age", { required: true, min: 10, max: 120 })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0F9D58] transition-all bg-[#F9FAFB] text-[#1E293B] font-semibold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-[#64748B] flex items-center gap-2">
                  <User size={14}/> Gender
                </label>
                <select
                  {...register("gender", { required: true })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0F9D58] transition-all bg-[#F9FAFB] text-[#1E293B] font-semibold"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-[#64748B] flex items-center gap-2">
                  <Scale size={14}/> Weight (kg)
                </label>
                <input
                  type="number" step="0.1"
                  {...register("weight", { required: true, min: 20 })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0F9D58] transition-all bg-[#F9FAFB] text-[#1E293B] font-semibold"
                />
              </div>

              <div className="space-y-1.5 col-span-2 md:col-span-1">
                <label className="text-xs font-bold uppercase tracking-widest text-[#64748B] flex items-center gap-2">
                  <Ruler size={14}/> Height (cm)
                </label>
                <input
                  type="number"
                  {...register("height", { required: true, min: 100 })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0F9D58] transition-all bg-[#F9FAFB] text-[#1E293B] font-semibold"
                />
              </div>
            </div>

            {bmiDisplay}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-slate-100">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#64748B] flex items-center gap-2">
                    <Target size={14}/> Fitness Goal
                  </label>
                  <select
                    {...register("goal", { required: true })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0F9D58] transition-all bg-[#F9FAFB] text-[#1E293B] font-semibold"
                  >
                    <option value="lose">Weight Loss</option>
                    <option value="maintain">Maintenance</option>
                    <option value="gain">Hypertrophy (Gain)</option>
                  </select>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-rose-400 flex items-center gap-2">
                    <HeartPulse size={14}/> Medical Protocol
                  </label>
                  <select
                    {...register("medicalCondition")}
                    className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all bg-[#F9FAFB] text-rose-600 font-semibold"
                  >
                    <option value="none">No Restrictions</option>
                    <option value="diabetes">Diabetes (Sugar Limit)</option>
                    <option value="hypertension">Hypertension (Sodium Limit)</option>
                  </select>
                </div>
            </div>
            
            {Object.keys(errors).length > 0 && (
              <p className="text-rose-500 text-sm font-bold text-center bg-rose-50 py-3 rounded-xl border border-rose-100">
                Validation Error: Invalid biometrics entered.
              </p>
            )}

            <button
              type="submit"
              className="w-full py-4 px-6 bg-[#0F9D58] text-white font-extrabold rounded-xl hover:bg-[#0B854A] shadow-[0_4px_10px_rgba(15,157,88,0.3)] transition-all text-sm uppercase tracking-widest mt-6"
            >
              {isEditing ? 'Save Profile Changes' : 'Initialize Profile'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
