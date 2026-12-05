import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { FarmData } from '@/types/onboarding';
import { generateFarmId } from '@/types/onboarding';

interface OnboardingState {
  isOpen: boolean;
  currentStep: number;
  totalSteps: number;
  isCompleted: boolean;
  farmData: Partial<FarmData>;
  
  // Actions
  openOnboarding: () => void;
  closeOnboarding: () => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  setFarmData: (data: Partial<FarmData>) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  getFarmId: () => string;
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set, get) => ({
      isOpen: false,
      currentStep: 0,
      totalSteps: 1, // Will be updated as more pages are added
      isCompleted: false,
      farmData: {},

      openOnboarding: () => set({ isOpen: true }),
      closeOnboarding: () => set({ isOpen: false }),
      
      nextStep: () => {
        const { currentStep, totalSteps } = get();
        if (currentStep < totalSteps - 1) {
          set({ currentStep: currentStep + 1 });
        }
      },
      
      prevStep: () => {
        const { currentStep } = get();
        if (currentStep > 0) {
          set({ currentStep: currentStep - 1 });
        }
      },
      
      goToStep: (step: number) => {
        const { totalSteps } = get();
        if (step >= 0 && step < totalSteps) {
          set({ currentStep: step });
        }
      },
      
      setFarmData: (data: Partial<FarmData>) => 
        set((state) => ({ farmData: { ...state.farmData, ...data } })),
      
      completeOnboarding: () => set({ isCompleted: true, isOpen: false }),
      
      resetOnboarding: () => {
        // Generate a new farm_id when resetting
        const newFarmId = generateFarmId();
        set({ 
          isOpen: false, 
          currentStep: 0, 
          isCompleted: false, 
          farmData: { farm_id: newFarmId } 
        });
      },
      
      getFarmId: () => {
        const { farmData } = get();
        if (!farmData.farm_id) {
          const newFarmId = generateFarmId();
          set((state) => ({ farmData: { ...state.farmData, farm_id: newFarmId } }));
          return newFarmId;
        }
        return farmData.farm_id;
      },
    }),
    {
      name: 'onboarding-storage',
    }
  )
);
