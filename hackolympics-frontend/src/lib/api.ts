import axios from 'axios';
import type { FarmData } from '@/types/onboarding';

const api = axios.create({
  baseURL: (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\/$/, ''),
  headers: {
    'Content-Type': 'application/json',
  },
});

export const onboardingApi = {
  createFarm: async (data: FarmData) => {
    const response = await api.post('/api/farms', data);
    return response.data;
  },
  
  // Add more API methods for future onboarding steps here
};

export default api;
