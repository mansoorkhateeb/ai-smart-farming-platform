export interface FarmData {
  farm_id: string;
  name: string;
  crop_type: string;
  size_acres: number;
  length_m: number;
  width_m: number;
}

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  endpoint: string;
}

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 'farm-setup',
    title: 'Farm Setup',
    description: 'Tell us about your farm to get personalized recommendations',
    endpoint: '/api/farms',
  },
  // Add more steps here as needed
];

export function generateFarmId(): string {
  return 'farm_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}
