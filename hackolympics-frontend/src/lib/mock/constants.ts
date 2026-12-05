export const CROP_TYPES = [
  'Wheat',
  'Rice',
  'Corn',
  'Soybean',
  'Cotton',
  'Sugarcane',
  'Barley',
  'Sorghum',
  'Potato',
  'Tomato',
] as const;

export const FARM_NAME_PREFIXES = [
  'Green',
  'Golden',
  'Sunrise',
  'Valley',
  'Highland',
  'Prairie',
  'Meadow',
  'Harvest',
  'Fertile',
  'Abundant',
] as const;

export const FARM_NAME_SUFFIXES = [
  'Fields',
  'Acres',
  'Farm',
  'Ranch',
  'Estate',
  'Grove',
  'Plantation',
  'Gardens',
  'Homestead',
  'Lands',
] as const;

export const DISEASE_TYPES = [
  'Leaf Blight',
  'Powdery Mildew',
  'Root Rot',
  'Bacterial Spot',
  'Rust Disease',
  'Downy Mildew',
  'Anthracnose',
  'Fusarium Wilt',
] as const;

export const FERTILIZER_HEALTHY = [
  'Apply 12kg NPK',
  'Apply 10kg NPK + 2kg Urea',
  'Apply 8kg Organic Compost',
  'Apply 12kg Balanced 10-10-10',
] as const;

export const FERTILIZER_DISEASED = [
  'Apply 18kg NPK',
  'Apply 15kg NPK + 5kg Potassium',
  'Apply 20kg High-Phosphorus Mix',
  'Apply 18kg Stress Recovery Formula',
] as const;

export const IRRIGATION_HEALTHY = [
  'Irrigate 60 minutes',
  'Irrigate 45-60 minutes',
  'Irrigate 50 minutes daily',
  'Irrigate 55 minutes morning',
] as const;

export const IRRIGATION_DISEASED = [
  'Irrigate 100-120 minutes',
  'Irrigate 90 minutes + foliar spray',
  'Irrigate 110 minutes (split sessions)',
  'Irrigate 120 minutes with drainage check',
] as const;

export const PESTICIDE_HEALTHY = [
  'No pesticide needed',
  'Preventive neem oil spray optional',
  'No treatment required',
  'Standard monitoring only',
] as const;

export const PESTICIDE_DISEASED: Record<string, string[]> = {
  'Leaf Blight': ['Apply Mancozeb 2g/L', 'Apply Chlorothalonil 2.5g/L'],
  'Powdery Mildew': ['Apply Sulfur Dust 3g/L', 'Apply Myclobutanil 1g/L'],
  'Root Rot': ['Apply Metalaxyl Drench', 'Apply Trichoderma Bio-agent'],
  'Bacterial Spot': ['Apply Copper Hydroxide 3g/L', 'Apply Streptomycin 0.5g/L'],
  'Rust Disease': ['Apply Propiconazole 1ml/L', 'Apply Tebuconazole 1g/L'],
  'Downy Mildew': ['Apply Metalaxyl-M 2g/L', 'Apply Cymoxanil 1.5g/L'],
  'Anthracnose': ['Apply Carbendazim 2g/L', 'Apply Azoxystrobin 1ml/L'],
  'Fusarium Wilt': ['Apply Benomyl 2g/L', 'Soil Solarization + Trichoderma'],
};

export const GRID_SIZE_M = 50;

export const SEVERITY_COLORS = {
  healthy: '#22c55e',
  mild: '#eab308',
  moderate: '#f97316',
  severe: '#ef4444',
} as const;
