import { create } from 'zustand';
import { Farm, GridInsight, GridInsightsResponse, ViewMode, FarmStore } from '@/types/farm';
import { generateMockFarm, generateMockGridInsights } from '@/lib/mock/farmGenerator';

export const useFarmStore = create<FarmStore>((set, get) => ({
  farm: null,
  gridInsights: null,
  selectedGrid: null,
  viewMode: 'normal',
  isLoading: false,

  setFarm: (farm) => set({ farm }),
  
  setGridInsights: (insights) => set({ gridInsights: insights }),
  
  setSelectedGrid: (grid) => set({ selectedGrid: grid }),
  
  setViewMode: (mode) => set({ viewMode: mode }),
  
  setLoading: (loading) => set({ isLoading: loading }),

  updateGridInsight: (grid_x, grid_y, insight) => {
    const current = get().gridInsights;
    if (!current) return;

    const updatedGrids = current.grids.map((g) => {
      if (g.grid_x === grid_x && g.grid_y === grid_y) {
        return { ...g, ...insight };
      }
      return g;
    });

    set({
      gridInsights: {
        ...current,
        grids: updatedGrids,
      },
    });
  },

  generateNewFarm: () => {
    set({ isLoading: true });
    
    // Simulate async generation
    setTimeout(() => {
      const farm = generateMockFarm();
      const insights = generateMockGridInsights(farm);
      
      set({
        farm,
        gridInsights: insights,
        selectedGrid: null,
        isLoading: false,
      });
    }, 800);
  },
}));
