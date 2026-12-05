'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useOnboardingStore } from '@/store/onboardingStore';
import { useLanguageStore } from '@/store/languageStore';
import { onboardingApi } from '@/lib/api';
import { Button } from '@/components/ui';
import type { FarmData } from '@/types/onboarding';

interface StepProps {
  isSubmitting: boolean;
  setIsSubmitting: (value: boolean) => void;
  onComplete: () => void;
}

const ONBOARDING_TEXT = {
  en: {
    farmSetup: 'Farm Setup',
    tellUsAboutFarm: 'Tell us about your farm',
    farmName: 'Farm Name',
    cropType: 'Crop Type',
    sizeAcres: 'Size (Acres)',
    lengthMeters: 'Length (meters)',
    widthMeters: 'Width (meters)',
    farmNamePlaceholder: 'Enter your farm name',
    cropTypePlaceholder: 'e.g., Wheat, Corn, Rice',
    sizePlaceholder: 'Enter farm size in acres',
    lengthPlaceholder: 'Length',
    widthPlaceholder: 'Width',
    farmNameRequired: 'Farm name is required',
    cropTypeRequired: 'Crop type is required',
    sizeRequired: 'Size must be greater than 0',
    lengthRequired: 'Length must be greater than 0',
    widthRequired: 'Width must be greater than 0',
    failedToSave: 'Failed to save. Please try again.',
    completeSetup: 'Complete Setup',
    continue: 'Continue',
    step: 'Step',
    of: 'of',
  },
  kn: {
    farmSetup: 'ಕೃಷಿಭೂಮಿ ಸಿದ್ಧತೆ',
    tellUsAboutFarm: 'ನಿಮ್ಮ ಕೃಷಿಭೂಮಿ ಬಗ್ಗೆ ನಮಗೆ ತಿಳಿಸಿ',
    farmName: 'ಕೃಷಿಭೂಮಿ ಹೆಸರು',
    cropType: 'ಬೆಳೆ ಪ್ರಕಾರ',
    sizeAcres: 'ಗಾತ್ರ (ಎಕರೆ)',
    lengthMeters: 'ಉದ್ದ (ಮೀಟರ್)',
    widthMeters: 'ಅಗಲ (ಮೀಟರ್)',
    farmNamePlaceholder: 'ನಿಮ್ಮ ಕೃಷಿಭೂಮಿ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
    cropTypePlaceholder: 'ಉದಾ., ಗೋಧಿ, ಜೋಳ, ಅಕ್ಕಿ',
    sizePlaceholder: 'ಕೃಷಿಭೂಮಿ ಗಾತ್ರವನ್ನು ಎಕರೆಯಲ್ಲಿ ನಮೂದಿಸಿ',
    lengthPlaceholder: 'ಉದ್ದ',
    widthPlaceholder: 'ಅಗಲ',
    farmNameRequired: 'ಕೃಷಿಭೂಮಿ ಹೆಸರು ಅಗತ್ಯ',
    cropTypeRequired: 'ಬೆಳೆ ಪ್ರಕಾರ ಅಗತ್ಯ',
    sizeRequired: 'ಗಾತ್ರ 0 ಕ್ಕಿಂತ ಹೆಚ್ಚಿರಬೇಕು',
    lengthRequired: 'ಉದ್ದ 0 ಕ್ಕಿಂತ ಹೆಚ್ಚಿರಬೇಕು',
    widthRequired: 'ಅಗಲ 0 ಕ್ಕಿಂತ ಹೆಚ್ಚಿರಬೇಕು',
    failedToSave: 'ಉಳಿಸಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    completeSetup: 'ಸಿದ್ಧತೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ',
    continue: 'ಮುಂದುವರಿಸಿ',
    step: 'ಹಂತ',
    of: 'ರಲ್ಲಿ',
  },
} as const;

function FarmSetupStep({ isSubmitting, setIsSubmitting, onComplete }: StepProps) {
  const router = useRouter();
  const { language } = useLanguageStore();
  const t = ONBOARDING_TEXT[language];
  const { 
    farmData, 
    setFarmData, 
    nextStep, 
    completeOnboarding,
    totalSteps,
    currentStep,
    getFarmId,
  } = useOnboardingStore();

  const [errors, setErrors] = useState<Partial<Record<keyof FarmData, string>>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof FarmData, string>> = {};

    if (!farmData.name?.trim()) {
      newErrors.name = t.farmNameRequired;
    }
    if (!farmData.crop_type?.trim()) {
      newErrors.crop_type = t.cropTypeRequired;
    }
    if (!farmData.size_acres || farmData.size_acres <= 0) {
      newErrors.size_acres = t.sizeRequired;
    }
    if (!farmData.length_m || farmData.length_m <= 0) {
      newErrors.length_m = t.lengthRequired;
    }
    if (!farmData.width_m || farmData.width_m <= 0) {
      newErrors.width_m = t.widthRequired;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      // Ensure we have a farm_id
      const farm_id = getFarmId();
      const completeData: FarmData = {
        farm_id,
        name: farmData.name!,
        crop_type: farmData.crop_type!,
        size_acres: farmData.size_acres!,
        length_m: farmData.length_m!,
        width_m: farmData.width_m!,
      };
      
      // Try to send to backend, but don't block on failure
      // Data is already saved locally in the store
      try {
        await onboardingApi.createFarm(completeData);
      } catch (apiError) {
        console.warn('Backend API call failed, but data is saved locally:', apiError);
      }
      
      // If this is the last step, complete onboarding and redirect
      if (currentStep === totalSteps - 1) {
        completeOnboarding();
        onComplete();
        router.push('/dashboard');
      } else {
        nextStep();
      }
    } catch (error) {
      console.error('Failed to complete onboarding:', error);
      setErrors({ name: t.failedToSave });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof FarmData, value: string | number) => {
    setFarmData({ [field]: value });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
            <span className="text-xl">🌾</span>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{t.farmSetup}</h2>
            <p className="text-sm text-gray-400">{t.tellUsAboutFarm}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* Farm Name */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            {t.farmName}
          </label>
          <input
            type="text"
            value={farmData.name || ''}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder={t.farmNamePlaceholder}
            className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
              errors.name ? 'border-red-500' : 'border-white/10'
            }`}
          />
          {errors.name && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-sm mt-1"
            >
              {errors.name}
            </motion.p>
          )}
        </div>

        {/* Crop Type */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            {t.cropType}
          </label>
          <input
            type="text"
            value={farmData.crop_type || ''}
            onChange={(e) => handleInputChange('crop_type', e.target.value)}
            placeholder={t.cropTypePlaceholder}
            className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
              errors.crop_type ? 'border-red-500' : 'border-white/10'
            }`}
          />
          {errors.crop_type && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-sm mt-1"
            >
              {errors.crop_type}
            </motion.p>
          )}
        </div>

        {/* Size in Acres */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            {t.sizeAcres}
          </label>
          <input
            type="number"
            value={farmData.size_acres || ''}
            onChange={(e) => handleInputChange('size_acres', parseFloat(e.target.value) || 0)}
            placeholder={t.sizePlaceholder}
            min="0"
            step="0.1"
            className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
              errors.size_acres ? 'border-red-500' : 'border-white/10'
            }`}
          />
          {errors.size_acres && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-sm mt-1"
            >
              {errors.size_acres}
            </motion.p>
          )}
        </div>

        {/* Dimensions */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              {t.lengthMeters}
            </label>
            <input
              type="number"
              value={farmData.length_m || ''}
              onChange={(e) => handleInputChange('length_m', parseFloat(e.target.value) || 0)}
              placeholder={t.lengthPlaceholder}
              min="0"
              step="0.1"
              className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
                errors.length_m ? 'border-red-500' : 'border-white/10'
              }`}
            />
            {errors.length_m && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-sm mt-1"
              >
                {errors.length_m}
              </motion.p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              {t.widthMeters}
            </label>
            <input
              type="number"
              value={farmData.width_m || ''}
              onChange={(e) => handleInputChange('width_m', parseFloat(e.target.value) || 0)}
              placeholder={t.widthPlaceholder}
              min="0"
              step="0.1"
              className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
                errors.width_m ? 'border-red-500' : 'border-white/10'
              }`}
            />
            {errors.width_m && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-sm mt-1"
              >
                {errors.width_m}
              </motion.p>
            )}
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-6">
        <Button
          type="submit"
          className="w-full"
          size="lg"
          isLoading={isSubmitting}
          disabled={isSubmitting}
        >
          {currentStep === totalSteps - 1 ? t.completeSetup : t.continue}
          {!isSubmitting && (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          )}
        </Button>
      </div>
    </form>
  );
}

// Map step index to component - add more step components here as needed
const STEP_COMPONENTS = [
  FarmSetupStep,
  // Add more step components here as needed
];

export function OnboardingModal() {
  const { language } = useLanguageStore();
  const t = ONBOARDING_TEXT[language];
  const { 
    isOpen, 
    currentStep, 
    totalSteps,
    closeOnboarding,
  } = useOnboardingStore();

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const CurrentStepComponent = STEP_COMPONENTS[currentStep];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={closeOnboarding}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-lg mx-4"
          >
            <div className="bg-gray-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
              {/* Progress indicator */}
              <div className="px-6 pt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">
                    {t.step} {currentStep + 1} {t.of} {totalSteps}
                  </span>
                  <button
                    onClick={closeOnboarding}
                    className="p-1 text-gray-400 hover:text-white transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                {/* Progress bar */}
                <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500"
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              {/* Step content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {CurrentStepComponent && (
                    <CurrentStepComponent 
                      isSubmitting={isSubmitting} 
                      setIsSubmitting={setIsSubmitting}
                      onComplete={closeOnboarding}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
