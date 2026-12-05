import type { Farm, GridInsight, GridInsightsResponse, UploadResponse, UploadResult } from '@/types/farm';
import type { FarmData } from '@/types/onboarding';
import {
  CROP_TYPES,
  FARM_NAME_PREFIXES,
  FARM_NAME_SUFFIXES,
  DISEASE_TYPES,
  FERTILIZER_HEALTHY,
  FERTILIZER_DISEASED,
  IRRIGATION_HEALTHY,
  IRRIGATION_DISEASED,
  PESTICIDE_HEALTHY,
  PESTICIDE_DISEASED,
  GRID_SIZE_M,
} from './constants';

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomElement<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function generateFarmName(): string {
  return `${randomElement(FARM_NAME_PREFIXES)} ${randomElement(FARM_NAME_SUFFIXES)}`;
}

export function generateFarm(onboardingData?: Partial<FarmData>): Farm {
  // Use onboarding data if available, otherwise generate random
  const length_m = onboardingData?.length_m 
    ? Math.floor(onboardingData.length_m / GRID_SIZE_M) * GRID_SIZE_M 
    : randomInt(8, 15) * 10;
  const width_m = onboardingData?.width_m 
    ? Math.floor(onboardingData.width_m / GRID_SIZE_M) * GRID_SIZE_M 
    : randomInt(6, 12) * 10;
  const name = onboardingData?.name || generateFarmName();
  const crop_type = onboardingData?.crop_type || randomElement(CROP_TYPES);
  // Use farm_id from onboarding if available, otherwise generate one
  const id = onboardingData?.farm_id || generateUUID();
  const size_acres = onboardingData?.size_acres || randomFloat(5, 50);
  
  return {
    id,
    name,
    crop_type,
    size_acres,
    length_m,
    width_m,
    grid_size_m: GRID_SIZE_M,
    cols: Math.floor(length_m / GRID_SIZE_M),
    rows: Math.floor(width_m / GRID_SIZE_M),
    created_at: new Date().toISOString(),
  };
}

export function generateGridInsight(grid_x: number, grid_y: number): GridInsight {
  // Initially, grids have no image and no health data (matching backend schema)
  return {
    grid_x,
    grid_y,
    disease_detected: false,
    disease_type: null,
    severity: 0,
    fertilizer_req: '',
    irrigation_req: '',
    pesticide_req: '',
    hasImage: false,
  };
}

export function generateAnalyzedGridInsight(grid_x: number, grid_y: number, imageUrl?: string): GridInsight {
  const diseaseChance = randomFloat(0.2, 0.4);
  const disease_detected = Math.random() < diseaseChance;
  
  let disease_type: string | null = null;
  let severity: number;
  let fertilizer_req: string;
  let irrigation_req: string;
  let pesticide_req: string;
  let remedial_measures: string;

  if (disease_detected) {
    disease_type = randomElement(DISEASE_TYPES);
    // Severity is 0-1 scale (confidence/100 from backend)
    severity = randomFloat(0.5, 1.0);
    fertilizer_req = randomElement(FERTILIZER_DISEASED);
    irrigation_req = randomElement(IRRIGATION_DISEASED);
    const pesticides = PESTICIDE_DISEASED[disease_type] || ['Apply General Fungicide 2g/L'];
    pesticide_req = randomElement(pesticides);
    // Generate detailed remedy for diseased plants
    remedial_measures = generateRemedyForDisease(disease_type, severity);
  } else {
    severity = 0;
    fertilizer_req = randomElement(FERTILIZER_HEALTHY);
    irrigation_req = randomElement(IRRIGATION_HEALTHY);
    pesticide_req = randomElement(PESTICIDE_HEALTHY);
    remedial_measures = 'No action needed';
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
    remedial_measures,
    hasImage: true,
    imageUrl,
  };
}

// Generate detailed remedy text based on disease type
function generateRemedyForDisease(diseaseType: string, severity: number): string {
  const remedies: Record<string, string> = {
    'Early Blight': `Immediate Action: Remove infected leaves immediately.
Treatment: Spray Mancozeb 2.5g per liter of water.
Apply in the morning when leaves are dry.
Repeat every 7-10 days until symptoms subside.
Prevention: Use drip irrigation to avoid wetting leaves. Rotate crops every season.`,
    
    'Late Blight': `Immediate Action: Remove and destroy all infected plant parts.
Treatment: Apply Copper Oxychloride 3g per liter of water.
Spray thoroughly on both sides of leaves.
Apply every 5-7 days during humid weather.
Prevention: Ensure good air circulation. Avoid overhead irrigation.`,
    
    'Bacterial Spot': `Immediate Action: Remove infected leaves and fruits.
Treatment: Spray Copper Hydroxide 2g per liter of water.
Apply Streptomycin sulfate 0.5g per liter as foliar spray.
Apply in early morning or late evening.
Prevention: Use certified disease-free seeds. Avoid working with wet plants.`,
    
    'Powdery Mildew': `Immediate Action: Remove heavily infected leaves.
Treatment: Apply Sulfur dust or spray Karathane 1ml per liter.
Neem oil 5ml per liter is an organic alternative.
Spray every 7 days until control is achieved.
Prevention: Ensure proper plant spacing for air circulation.`,
    
    'Leaf Rust': `Immediate Action: Remove infected leaves carefully.
Treatment: Spray Propiconazole 1ml per liter of water.
Apply Mancozeb 2.5g per liter as preventive spray.
Repeat every 10-14 days.
Prevention: Remove crop debris after harvest. Use resistant varieties.`,
    
    'Root Rot': `Immediate Action: Improve drainage immediately.
Treatment: Drench soil with Metalaxyl 2g per liter of water.
Apply Trichoderma viride 10g per plant near roots.
Reduce watering frequency.
Prevention: Use raised beds. Ensure proper soil drainage before planting.`,
    
    'Mosaic Virus': `Immediate Action: Remove and destroy infected plants.
Treatment: No chemical cure available for viral diseases.
Control aphids using Imidacloprid 0.3ml per liter.
Use yellow sticky traps for monitoring.
Prevention: Use virus-free seeds. Control insect vectors early.`,
    
    'Anthracnose': `Immediate Action: Remove infected plant parts.
Treatment: Spray Carbendazim 1g per liter of water.
Apply Copper fungicide 2.5g per liter alternatively.
Spray every 7-10 days.
Prevention: Use clean seeds. Avoid overhead irrigation.`,
  };

  const defaultRemedy = `Immediate Action: Inspect and remove heavily infected plant parts.
Treatment: Apply appropriate fungicide based on disease severity.
Consult your local agriculture officer for specific recommendations.
General dose: 2-3g fungicide per liter of water.
Prevention: Maintain good field hygiene. Use resistant varieties when available.`;

  const remedy = remedies[diseaseType] || defaultRemedy;
  
  // Add severity-specific note
  if (severity > 0.85) {
    return remedy + '\n\n⚠️ SEVERE INFECTION: Consider removing entire affected plants to prevent spread.';
  } else if (severity > 0.7) {
    return remedy + '\n\n⚠️ MODERATE INFECTION: Monitor closely and repeat treatment as needed.';
  }
  
  return remedy;
}

export function generateGridInsights(farm: Farm): GridInsightsResponse {
  const grids: GridInsight[] = [];
  
  for (let y = 0; y < farm.rows; y++) {
    for (let x = 0; x < farm.cols; x++) {
      grids.push(generateGridInsight(x, y));
    }
  }

  return {
    farm_id: farm.id,
    total_grids: farm.rows * farm.cols,
    grid_size_m: GRID_SIZE_M,
    grids,
  };
}

export interface MockUploadFile {
  name: string;
  grid_x: number;
  grid_y: number;
}

export function simulateLeafUpload(
  farmId: string,
  files: MockUploadFile[]
): UploadResponse {
  const results: UploadResult[] = files.map((file) => {
    const diseaseChance = randomFloat(0.2, 0.4);
    const hasDisease = Math.random() < diseaseChance;
    const diseaseType = hasDisease ? randomElement(DISEASE_TYPES) : null;
    const confidence = hasDisease ? randomInt(50, 100) : randomInt(80, 100);
    
    return {
      filename: file.name,
      grid_x: file.grid_x,
      grid_y: file.grid_y,
      disease: diseaseType,
      confidence,
      is_healthy: !hasDisease,
      disease_detected: hasDisease,
      remedy: hasDisease && diseaseType ? generateRemedyForDisease(diseaseType, confidence / 100) : 'No action needed',
      remedial_measures: hasDisease && diseaseType ? generateRemedyForDisease(diseaseType, confidence / 100) : 'No action needed',
    };
  });

  return {
    message: 'Grid-wise disease prediction completed',
    processed: files.length,
    results,
  };
}

export function generateClusteredGridInsights(farm: Farm): GridInsightsResponse {
  const grids: GridInsight[] = [];
  
  // Generate empty grids - health data will be populated when images are uploaded
  // Matches backend GridInsight schema
  for (let y = 0; y < farm.rows; y++) {
    for (let x = 0; x < farm.cols; x++) {
      grids.push({
        grid_x: x,
        grid_y: y,
        disease_detected: false,
        disease_type: null,
        severity: 0,
        fertilizer_req: '',
        irrigation_req: '',
        pesticide_req: '',
        hasImage: false,
      });
    }
  }

  return {
    farm_id: farm.id,
    total_grids: farm.rows * farm.cols,
    grid_size_m: GRID_SIZE_M,
    grids,
  };
}
