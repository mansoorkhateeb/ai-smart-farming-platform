import { Farm, GridInsight, GridInsightsResponse, UploadResponse, UploadResult } from '@/types/farm';
import type { FarmData } from '@/types/onboarding';

const FARM_NAMES = [
  'Green Valley Farm',
  'Sunrise Acres',
  'Golden Harvest',
  'Blue Ridge Farm',
  'Meadow Creek',
  'Oak Hill Farm',
  'River Bend Ranch',
  'Sunny Fields',
  'Cedar Grove',
  'Willow Brook Farm',
];

const CROP_TYPES = ['Wheat', 'Rice', 'Corn', 'Soybean', 'Cotton', 'Sugarcane', 'Potato', 'Tomato'];

const DISEASE_TYPES = [
  'Leaf Blight',
  'Powdery Mildew',
  'Root Rot',
  'Bacterial Spot',
  'Rust Disease',
  'Anthracnose',
  'Downy Mildew',
  'Fusarium Wilt',
];

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function randomInRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateMockFarm(onboardingData?: Partial<FarmData>): Farm {
  const grid_size_m = 10;
  
  // Use onboarding data if available, otherwise generate random
  let length_m = onboardingData?.length_m || randomInRange(80, 150);
  let width_m = onboardingData?.width_m || randomInRange(60, 120);
  const name = onboardingData?.name || randomChoice(FARM_NAMES);
  const crop_type = onboardingData?.crop_type || randomChoice(CROP_TYPES);
  const size_acres = onboardingData?.size_acres || randomInRange(5, 50);

  // Round to nearest grid size for clean grid
  const adjustedLength = Math.floor(length_m / grid_size_m) * grid_size_m;
  const adjustedWidth = Math.floor(width_m / grid_size_m) * grid_size_m;

  return {
    id: onboardingData?.farm_id || generateUUID(),
    name,
    crop_type,
    size_acres,
    length_m: adjustedLength,
    width_m: adjustedWidth,
    grid_size_m,
    cols: adjustedLength / grid_size_m,
    rows: adjustedWidth / grid_size_m,
    created_at: new Date().toISOString(),
  };
}

export function generateGridInsight(grid_x: number, grid_y: number, seedOffset: number = 0): GridInsight {
  // Use position-based seeding for consistent but varied results
  const seed = (grid_x * 17 + grid_y * 31 + seedOffset) % 100;
  const diseaseChance = 0.2 + (seed % 20) / 100; // 20-40% chance
  const disease_detected = Math.random() < diseaseChance;

  let disease_type: string | null = null;
  let severity: number;
  let fertilizer_req: string;
  let irrigation_req: string;
  let pesticide_req: string;

  if (disease_detected) {
    disease_type = randomChoice(DISEASE_TYPES);
    // Severity is 0-1 scale matching backend
    severity = (randomInRange(50, 100)) / 100;

    // Vary requirements based on severity
    const npkAmount = Math.round(15 + severity * 5);
    const irrigationTime = Math.round(80 + severity * 40);
    
    fertilizer_req = `Apply ${npkAmount}kg NPK per hectare`;
    irrigation_req = `Irrigate ${irrigationTime}-${irrigationTime + 20} minutes daily`;
    pesticide_req = severity > 0.7 
      ? 'Apply Mancozeb 2.5g/L + Copper Oxychloride'
      : 'Apply Mancozeb 2g/L';
  } else {
    severity = 0;
    fertilizer_req = 'Apply 12kg NPK per hectare';
    irrigation_req = 'Irrigate 60 minutes daily';
    pesticide_req = 'No pesticide needed';
  }

  return {
    grid_x,
    grid_y,
    disease_detected,
    disease_type,
    severity,
    fertilizer_req,
    irrigation_req,
    pesticide_req,
    hasImage: true, // When this generator is used, we assume image was processed
  };
}

export function generateMockGridInsights(farm: Farm): GridInsightsResponse {
  const grids: GridInsight[] = [];
  const seedOffset = Date.now() % 1000;

  for (let y = 0; y < farm.rows; y++) {
    for (let x = 0; x < farm.cols; x++) {
      grids.push(generateGridInsight(x, y, seedOffset));
    }
  }

  return {
    farm_id: farm.id,
    total_grids: grids.length,
    grid_size_m: farm.grid_size_m,
    grids,
  };
}

export async function simulateImageUpload(
  farmId: string,
  files: { filename: string; grid_x: number; grid_y: number }[]
): Promise<UploadResponse> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1500 + Math.random() * 1000));

  const results: UploadResult[] = files.map((file) => {
    const diseaseChance = 0.3;
    const hasdisease = Math.random() < diseaseChance;
    
    return {
      filename: file.filename,
      grid_x: file.grid_x,
      grid_y: file.grid_y,
      disease: hasdisease ? randomChoice(DISEASE_TYPES) : null,
      confidence: hasdisease ? randomInRange(55, 98) : randomInRange(85, 99),
    };
  });

  return {
    message: 'Grid-wise disease prediction completed',
    processed: results.length,
    results,
  };
}

export function getGridColor(grid: GridInsight): string {
  if (!grid.disease_detected) {
    return '#22c55e'; // Green - healthy
  }

  const severity = grid.severity;
  
  if (severity < 0.7) {
    return '#eab308'; // Yellow - mild
  } else if (severity < 0.85) {
    return '#f97316'; // Orange - moderate
  } else {
    return '#ef4444'; // Red - severe
  }
}

export function getGridColorHex(grid: GridInsight): number {
  if (!grid.disease_detected) {
    return 0x22c55e; // Green
  }

  const severity = grid.severity;
  
  if (severity < 0.7) {
    return 0xeab308; // Yellow
  } else if (severity < 0.85) {
    return 0xf97316; // Orange
  } else {
    return 0xef4444; // Red
  }
}

export function getSeverityLabel(severity: number, diseaseDetected: boolean): string {
  if (!diseaseDetected) return 'Healthy';
  if (severity < 0.7) return 'Mild';
  if (severity < 0.85) return 'Moderate';
  return 'Severe';
}
