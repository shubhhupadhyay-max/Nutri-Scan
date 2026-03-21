import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useUserStore = create(
  persist(
    (set) => ({
      // Profile holds generic info + BMI & medical history
      profile: null,
      setProfile: (data) => {
         const bmi = data.weight / Math.pow(data.height / 100, 2);
         set({ 
           profile: { 
             ...data, 
             bmi: Math.round(bmi * 10) / 10 
           } 
         });
      },
      clearProfile: () => set({ profile: null, scanHistory: [] }),
      
      // Tracking
      scanHistory: [],
      addScan: (scan) => set((state) => ({ 
        scanHistory: [{ ...scan, timestamp: new Date().toISOString() }, ...state.scanHistory] 
      })),
      clearHistory: () => set({ scanHistory: [] }),

      // Universal AI Chatbot Context
      lastScannedProductInfo: null,
      setLastScannedProductInfo: (info) => set({ lastScannedProductInfo: info }),
    }),
    {
      name: 'smartfood-storage',
    }
  )
)
