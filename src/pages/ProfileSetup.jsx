import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';
import { Activity, User, Scale, Ruler, Target } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProfileSetup() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      age: 25,
      gender: 'male',
      weight: 70,
      height: 175,
      goal: 'maintain'
    }
  });
  const setProfile = useUserStore((state) => state.setProfile);
  const navigate = useNavigate();

  const onSubmit = (data) => {
    // Force numbers mapping just in case
    setProfile({
      ...data,
      age: Number(data.age),
      weight: Number(data.weight),
      height: Number(data.height),
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-50 to-blue-100">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl overflow-hidden border border-white/50"
      >
        <div className="p-8">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-500 p-3 rounded-full text-white shadow-lg shadow-blue-500/30">
              <Activity size={32} />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center text-slate-800 mb-2">Build Your Profile</h2>
          <p className="text-center text-slate-500 mb-8">Tell us about yourself to get personalized food analysis</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <User size={16} className="text-blue-500"/> Age
                </label>
                <input
                  type="number"
                  {...register("age", { required: true, min: 10, max: 120 })}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white/50"
                  placeholder="years"
                />
              </div>
              
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <User size={16} className="text-blue-500"/> Gender
                </label>
                <select
                  {...register("gender", { required: true })}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 transition-all bg-white/50"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Scale size={16} className="text-blue-500"/> Weight (kg)
                </label>
                <input
                  type="number" step="0.1"
                  {...register("weight", { required: true, min: 20 })}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 transition-all bg-white/50"
                  placeholder="kg"
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Ruler size={16} className="text-blue-500"/> Height (cm)
                </label>
                <input
                  type="number"
                  {...register("height", { required: true, min: 100 })}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 transition-all bg-white/50"
                  placeholder="cm"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <Target size={16} className="text-blue-500"/> Primary Goal
              </label>
              <select
                {...register("goal", { required: true })}
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 transition-all bg-white/50"
              >
                <option value="lose">Lose Weight</option>
                <option value="maintain">Maintain Weight</option>
                <option value="gain">Gain Muscle</option>
              </select>
            </div>
            
            {Object.keys(errors).length > 0 && (
              <p className="text-red-500 text-sm font-medium text-center bg-red-50 py-2 rounded-lg">
                Please make sure all fields are valid!
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/30 active:scale-95 transition-all text-lg mt-4 flex items-center justify-center gap-2"
            >
              Start Scanning
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
