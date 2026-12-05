import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Farm, GridInsight, GridInsightsResponse, UploadResponse } from '@/types/farm';
import type { FarmData } from '@/types/onboarding';
import { generateFarm, generateClusteredGridInsights } from '@/lib/mock/generators';

// For storing raw API responses for comparison
interface ApiResponses {
  uploadResponse: UploadResponse | null;
  getGridsResponse: any | null;
  timestamp: string | null;
}

interface FarmState {
  farm: Farm | null;
  gridInsights: GridInsightsResponse | null;
  selectedGrid: GridInsight | null;
  hoveredGrid: { x: number; y: number } | null;
  isHeatmapMode: boolean;
  isLoading: boolean;
  cameraTarget: { x: number; y: number; z: number } | null;
  // For response comparison
  apiResponses: ApiResponses;
  
  setFarm: (farm: Farm) => void;
  setGridInsights: (insights: GridInsightsResponse) => void;
  setSelectedGrid: (grid: GridInsight | null) => void;
  setHoveredGrid: (pos: { x: number; y: number } | null) => void;
  toggleHeatmapMode: () => void;
  setLoading: (loading: boolean) => void;
  setCameraTarget: (target: { x: number; y: number; z: number } | null) => void;
  updateGridInsight: (grid_x: number, grid_y: number, updates: Partial<GridInsight>) => void;
  generateNewFarm: (onboardingData?: Partial<FarmData>) => void;
  getGridByPosition: (x: number, y: number) => GridInsight | undefined;
  // For response comparison
  setUploadResponse: (response: UploadResponse) => void;
  setGetGridsResponse: (response: any) => void;
  clearApiResponses: () => void;
}

export const useFarmStore = create<FarmState>()(
  persist(
    (set, get) => ({
      farm: null,
      gridInsights: null,
      selectedGrid: null,
      hoveredGrid: null,
      isHeatmapMode: false,
      isLoading: false,
      cameraTarget: null,
      apiResponses: {
        uploadResponse: null,
        getGridsResponse: null,
        timestamp: null,
      },

      setFarm: (farm) => set({ farm }),
      
      setGridInsights: (insights) => set({ gridInsights: insights }),
      
      setSelectedGrid: (grid) => {
        if (grid) {
          const farm = get().farm;
          if (farm) {
            const centerX = (grid.grid_x - farm.cols / 2 + 0.5);
            const centerZ = (grid.grid_y - farm.rows / 2 + 0.5);
            set({ 
              selectedGrid: grid,
              cameraTarget: { x: centerX, y: 2, z: centerZ + 3 }
            });
          } else {
            set({ selectedGrid: grid });
          }
        } else {
          set({ selectedGrid: grid, cameraTarget: null });
        }
      },
      
      setHoveredGrid: (pos) => set({ hoveredGrid: pos }),
      
      toggleHeatmapMode: () => set((state) => ({ isHeatmapMode: !state.isHeatmapMode })),
      
      setLoading: (loading) => set({ isLoading: loading }),
      
      setCameraTarget: (target) => set({ cameraTarget: target }),
      
      updateGridInsight: (grid_x, grid_y, updates) => {
        set((state) => {
          if (!state.gridInsights) return state;
          
          const newGrids = state.gridInsights.grids.map((grid) => {
            if (grid.grid_x === grid_x && grid.grid_y === grid_y) {
              return { ...grid, ...updates };
            }
            return grid;
          });
          
          // Also update selectedGrid if it's the one being updated
          let newSelectedGrid = state.selectedGrid;
          if (state.selectedGrid && 
              state.selectedGrid.grid_x === grid_x && 
              state.selectedGrid.grid_y === grid_y) {
            newSelectedGrid = { ...state.selectedGrid, ...updates };
          }
          
          return {
            gridInsights: {
              ...state.gridInsights,
              grids: newGrids,
            },
            selectedGrid: newSelectedGrid,
          };
        });
      },
      
      generateNewFarm: (onboardingData?: Partial<FarmData>) => {
        set({ isLoading: true });
        
        setTimeout(() => {
          const farm = generateFarm(onboardingData);
          const insights = generateClusteredGridInsights(farm);
          
          set({
            farm,
            gridInsights: insights,
            selectedGrid: null,
            hoveredGrid: null,
            isLoading: false,
            cameraTarget: null,
          });
        }, 500);
      },
      
      getGridByPosition: (x, y) => {
        const state = get();
        if (!state.gridInsights) return undefined;
        return state.gridInsights.grids.find(
          (grid) => grid.grid_x === x && grid.grid_y === y
        );
      },
      
      setUploadResponse: (response) => {
        set((state) => ({
          apiResponses: {
            ...state.apiResponses,
            uploadResponse: response,
            timestamp: new Date().toISOString(),
          },
        }));
      },
      
      setGetGridsResponse: (response) => {
        set((state) => ({
          apiResponses: {
            ...state.apiResponses,
            getGridsResponse: response,
          },
        }));
      },
      
      clearApiResponses: () => {
        set({
          apiResponses: {
            uploadResponse: null,
            getGridsResponse: null,
            timestamp: null,
          },
        });
      },
    }),
    {
      name: 'farm-storage',
      // Only persist farm and gridInsights (not UI state like hoveredGrid, selectedGrid)
      partialize: (state) => ({
        farm: state.farm,
        gridInsights: state.gridInsights,
        isHeatmapMode: state.isHeatmapMode,
        apiResponses: state.apiResponses,
      }),
    }
  )
);
