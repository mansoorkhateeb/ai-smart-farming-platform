// Matches backend FarmCreate schema
export interface Farm {
  id: string;              // farm_id from backend
  name: string;
  crop_type: string;
  size_acres?: number;     // Added to match backend
  length_m: number;
  width_m: number;
  grid_size_m: number;
  cols: number;            // Computed frontend field
  rows: number;            // Computed frontend field
  created_at?: string;     // Frontend timestamp
}

// Matches backend GridInsight schema + frontend-only fields
export interface GridInsight {
  grid_x: number;
  grid_y: number;
  disease_detected: boolean;
  disease_type: string | null;
  severity: number;          // 0-1 scale matching backend
  fertilizer_req: string;
  irrigation_req: string;
  pesticide_req: string;
  remedial_measures?: string;
  // Frontend-only fields for local state
  hasImage?: boolean;
  imageUrl?: string;
}

// Matches backend GridInsightsResponse schema
export interface GridInsightsResponse {
  farm_id: string;
  total_grids: number;
  grid_size_m: number;
  grids: GridInsight[];
}

// Matches backend upload-leaf-grid response result item
export interface UploadResult {
  filename: string;
  grid_x: number;
  grid_y: number;
  disease: string | null;
  confidence: number;
  remedy?: string;
  remedial_measures?: string;
  is_healthy?: boolean;
  disease_detected?: boolean;
}

// Matches backend upload-leaf-grid response
export interface UploadResponse {
  message: string;
  processed: number;
  results?: UploadResult[];
  successful?: UploadResult[];
  errors?: string[] | null;
}

// Backend DiseaseResponse schema
export interface DiseaseResponse {
  detected: boolean;
  disease_type: string | null;
  confidence: number;
  message: string;
}

// Backend UploadImagesResponse schema
export interface UploadImagesResponse {
  message: string;
  image_count: number;
  processed: boolean;
}

export type ViewMode = 'normal' | 'heatmap' | 'disease';

export interface FarmStore {
  farm: Farm | null;
  gridInsights: GridInsightsResponse | null;
  selectedGrid: GridInsight | null;
  viewMode: ViewMode;
  isLoading: boolean;
  setFarm: (farm: Farm) => void;
  setGridInsights: (insights: GridInsightsResponse) => void;
  setSelectedGrid: (grid: GridInsight | null) => void;
  setViewMode: (mode: ViewMode) => void;
  setLoading: (loading: boolean) => void;
  updateGridInsight: (grid_x: number, grid_y: number, insight: Partial<GridInsight>) => void;
  generateNewFarm: () => void;
}
