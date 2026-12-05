// Fake Gemini responses for demo/hackathon purposes

// Helper to simulate API delay
const fakeDelay = () => new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));

// Hash function to get consistent result based on file properties
async function getFileHash(file: File): Promise<number> {
  // Use file size + name length + last modified as a simple hash
  const buffer = await file.slice(0, 1024).arrayBuffer(); // Read first 1KB
  const bytes = new Uint8Array(buffer);
  let hash = file.size + file.name.length + (file.lastModified % 1000);
  for (let i = 0; i < bytes.length; i++) {
    hash = ((hash << 5) - hash + bytes[i]) | 0;
  }
  return Math.abs(hash);
}

type GeminiTask = 'pest' | 'soil' | 'field';

function toBase64(buffer: ArrayBuffer): string {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

function stripCodeFence(text: string): string {
  const trimmed = text.trim();
  if (!trimmed.startsWith('```')) return trimmed;
  return trimmed.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
}

function safeJsonParse(text: string): any {
  const direct = stripCodeFence(text);
  try {
    return JSON.parse(direct);
  } catch {
    const start = direct.indexOf('{');
    const end = direct.lastIndexOf('}');
    if (start >= 0 && end > start) {
      return JSON.parse(direct.slice(start, end + 1));
    }
    throw new Error('No valid JSON found in Gemini response.');
  }
}

function buildPrompt(task: GeminiTask, cropType?: string): string {
  if (task === 'pest') {
    return [
      'You are an agricultural vision analyst.',
      'Analyze this plant image for pest or disease.',
      'Return ONLY JSON with this exact schema:',
      '{',
      '  "detected": boolean,',
      '  "pest_name": string|null,',
      '  "disease_name": string|null,',
      '  "confidence": number,',
      '  "severity": "low"|"moderate"|"high"|"none",',
      '  "affected_area": string,',
      '  "symptoms": string[],',
      '  "treatment": string[],',
      '  "prevention": string[]',
      '}',
      'If no issue is detected, set detected=false and severity="none".',
    ].join('\n');
  }

  if (task === 'soil') {
    return [
      'You are an agricultural soil expert.',
      'Analyze this soil image and infer likely soil condition.',
      'Return ONLY JSON with this exact schema:',
      '{',
      '  "soil_health_score": number,',
      '  "soil_type": string,',
      '  "ph_level": number,',
      '  "organic_matter": string,',
      '  "moisture_level": string,',
      '  "nutrients": {',
      '    "nitrogen": { "level": number, "status": "low"|"moderate"|"good" },',
      '    "phosphorus": { "level": number, "status": "low"|"moderate"|"good" },',
      '    "potassium": { "level": number, "status": "low"|"moderate"|"good" }',
      '  },',
      '  "recommendations": [',
      '    { "name": string, "amount": string, "priority": "high"|"medium"|"low", "reason": string }',
      '  ],',
      '  "observations": string[]',
      '}',
      'Use realistic agronomy ranges and include practical fertilizer quantities like kg/ha or tonnes/ha.',
    ].join('\n');
  }

  return [
    'You are an agricultural field quality analyst.',
    `Crop context: ${cropType || 'unknown'}`,
    'Analyze this field image.',
    'Return ONLY JSON with this exact schema:',
    '{',
    '  "overall_score": number,',
    '  "categories": {',
    '    "soil": number,',
    '    "drainage": number,',
    '    "vegetation": number,',
    '    "erosion": number',
    '  },',
    '  "field_condition": string,',
    '  "issues": [',
    '    { "severity": "warning"|"info"|"critical", "category": string, "message": string, "action": string }',
    '  ],',
    '  "recommendations": string[],',
    '  "seasonal_advice": string',
    '}',
  ].join('\n');
}

async function requestGemini<T>(task: GeminiTask, imageFile: File, cropType?: string): Promise<T | null> {
  try {
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    const model = process.env.NEXT_PUBLIC_GEMINI_MODEL || 'gemini-2.5-flash';

    if (!apiKey) {
      return null;
    }

    const prompt = buildPrompt(task, cropType);
    const imageBase64 = toBase64(await imageFile.arrayBuffer());
    const mimeType = imageFile.type || 'image/jpeg';

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                { text: prompt },
                {
                  inlineData: {
                    mimeType,
                    data: imageBase64,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        }),
      }
    );

    if (!response.ok) {
      const err = await response.text().catch(() => 'no-body');
      console.warn('Gemini frontend call failed:', response.status, err);
      return null;
    }

    const data = await response.json();
    const text =
      data?.candidates?.[0]?.content?.parts
        ?.map((p: any) => p?.text)
        .filter(Boolean)
        .join('\n') || '';

    if (!text) return null;

    return safeJsonParse(text) as T;
  } catch (error) {
    console.warn('Gemini frontend request failed. Falling back to mock:', error);
    return null;
  }
}

// ========================== PEST DETECTION ==========================
export interface PestDetectionResult {
  detected: boolean;
  pest_name: string | null;
  disease_name: string | null;
  confidence: number;
  severity: 'low' | 'moderate' | 'high' | 'none';
  affected_area: string;
  symptoms: string[];
  treatment: string[];
  prevention: string[];
}

const pestResponses: PestDetectionResult[] = [
  {
    detected: true,
    pest_name: 'Aphids',
    disease_name: null,
    confidence: 94,
    severity: 'moderate',
    affected_area: '15-20%',
    symptoms: ['Curled or distorted leaves', 'Sticky honeydew residue on leaves', 'Yellowing of leaf margins', 'Presence of small green/black insects'],
    treatment: ['Apply neem oil spray (5ml per liter of water) early morning', 'Introduce ladybugs as natural predators', 'Spray with diluted soap solution (10ml liquid soap per liter)', 'Remove heavily infested leaves and destroy them'],
    prevention: ['Regular inspection of plant undersides', 'Maintain proper spacing between plants for air circulation', 'Avoid over-fertilizing with nitrogen'],
  },
  {
    detected: true,
    pest_name: null,
    disease_name: 'Powdery Mildew',
    confidence: 89,
    severity: 'moderate',
    affected_area: '25-30%',
    symptoms: ['White powdery spots on leaves', 'Yellowing and wilting of affected areas', 'Stunted growth of new shoots', 'Premature leaf drop'],
    treatment: ['Apply sulfur-based fungicide (2g per liter)', 'Spray milk solution (1:9 milk to water ratio)', 'Remove and destroy infected plant parts', 'Improve air circulation around plants'],
    prevention: ['Avoid overhead watering', 'Plant in areas with good sunlight', 'Space plants adequately for air flow'],
  },
  {
    detected: true,
    pest_name: null,
    disease_name: 'Leaf Blight',
    confidence: 91,
    severity: 'high',
    affected_area: '35-40%',
    symptoms: ['Brown or black spots on leaves', 'Lesions with yellow halos', 'Rapid leaf wilting', 'Stem discoloration'],
    treatment: ['Apply copper-based fungicide (Bordeaux mixture 1%)', 'Remove all infected leaves immediately', 'Spray Mancozeb (2.5g per liter) at 10-day intervals', 'Ensure proper drainage to avoid waterlogging'],
    prevention: ['Use disease-resistant varieties', 'Practice crop rotation', 'Avoid working with wet plants'],
  },
  {
    detected: true,
    pest_name: 'Whiteflies',
    disease_name: null,
    confidence: 87,
    severity: 'moderate',
    affected_area: '20-25%',
    symptoms: ['Tiny white insects flying when plant disturbed', 'Yellow stippling on leaves', 'Sooty mold on leaf surfaces', 'Leaf curling and wilting'],
    treatment: ['Install yellow sticky traps around plants', 'Apply insecticidal soap spray every 3 days', 'Use reflective mulch to deter insects', 'Spray neem oil solution in evening hours'],
    prevention: ['Remove weeds that harbor whiteflies', 'Avoid excessive nitrogen fertilization', 'Introduce natural predators like Encarsia wasps'],
  },
  {
    detected: true,
    pest_name: null,
    disease_name: 'Bacterial Leaf Spot',
    confidence: 85,
    severity: 'moderate',
    affected_area: '18-22%',
    symptoms: ['Water-soaked spots on leaves', 'Dark brown lesions with yellow margins', 'Spots may merge causing large dead areas', 'Leaf drop in severe cases'],
    treatment: ['Remove and destroy infected leaves', 'Apply copper hydroxide spray (2g per liter)', 'Avoid overhead irrigation', 'Improve air circulation by pruning'],
    prevention: ['Use certified disease-free seeds', 'Rotate crops every 2-3 years', 'Sanitize tools between plants'],
  },
  {
    detected: true,
    pest_name: null,
    disease_name: 'Rust Disease',
    confidence: 92,
    severity: 'high',
    affected_area: '30-35%',
    symptoms: ['Orange or reddish-brown pustules on leaf undersides', 'Yellow spots on upper leaf surface', 'Premature defoliation', 'Reduced plant vigor'],
    treatment: ['Apply Propiconazole fungicide (1ml per liter)', 'Remove severely infected leaves', 'Spray Mancozeb as preventive measure', 'Ensure good drainage and air flow'],
    prevention: ['Plant rust-resistant varieties', 'Avoid wetting foliage during irrigation', 'Remove crop debris after harvest'],
  },
];

export async function analyzePestOrDisease(imageFile: File): Promise<PestDetectionResult> {
  const geminiResult = await requestGemini<PestDetectionResult>('pest', imageFile);
  if (geminiResult) return geminiResult;

  await fakeDelay();
  const hash = await getFileHash(imageFile);
  return pestResponses[hash % pestResponses.length];
}

// ========================== SOIL/FERTILIZER ANALYSIS ==========================
export interface SoilAnalysisResult {
  soil_health_score: number;
  soil_type: string;
  ph_level: number;
  organic_matter: string;
  moisture_level: string;
  nutrients: {
    nitrogen: { level: number; status: 'low' | 'moderate' | 'good' };
    phosphorus: { level: number; status: 'low' | 'moderate' | 'good' };
    potassium: { level: number; status: 'low' | 'moderate' | 'good' };
  };
  recommendations: Array<{
    name: string;
    amount: string;
    priority: 'high' | 'medium' | 'low';
    reason: string;
  }>;
  observations: string[];
}

const soilResponses: SoilAnalysisResult[] = [
  {
    soil_health_score: 68,
    soil_type: 'Red Laterite Soil',
    ph_level: 5.8,
    organic_matter: 'low',
    moisture_level: 'adequate',
    nutrients: {
      nitrogen: { level: 35, status: 'low' },
      phosphorus: { level: 58, status: 'moderate' },
      potassium: { level: 72, status: 'good' },
    },
    recommendations: [
      { name: 'Urea (Nitrogen Fertilizer)', amount: '45-50 kg/ha', priority: 'high', reason: 'Critical nitrogen deficiency affecting plant growth' },
      { name: 'Vermicompost', amount: '2-3 tonnes/ha', priority: 'high', reason: 'Improve organic matter and soil structure' },
      { name: 'Agricultural Lime', amount: '200 kg/ha', priority: 'medium', reason: 'Raise pH to optimal 6.0-6.5 range' },
      { name: 'DAP (Di-ammonium Phosphate)', amount: '25 kg/ha', priority: 'low', reason: 'Maintain phosphorus levels' },
    ],
    observations: ['Soil shows signs of acidity - lime application recommended', 'Low organic carbon content affecting water retention', 'Good potassium reserves from parent material', 'Consider green manuring to improve nitrogen naturally'],
  },
  {
    soil_health_score: 82,
    soil_type: 'Black Cotton Soil',
    ph_level: 7.2,
    organic_matter: 'moderate',
    moisture_level: 'adequate',
    nutrients: {
      nitrogen: { level: 62, status: 'moderate' },
      phosphorus: { level: 45, status: 'low' },
      potassium: { level: 78, status: 'good' },
    },
    recommendations: [
      { name: 'Single Super Phosphate', amount: '60-75 kg/ha', priority: 'high', reason: 'Address phosphorus deficiency for root development' },
      { name: 'Farm Yard Manure', amount: '5 tonnes/ha', priority: 'medium', reason: 'Maintain organic matter and improve soil texture' },
      { name: 'Zinc Sulphate', amount: '25 kg/ha', priority: 'medium', reason: 'Black soil often deficient in zinc' },
    ],
    observations: ['Excellent water holding capacity typical of black soil', 'Good natural fertility with high potassium', 'Phosphorus fixation common - apply in furrows', 'Avoid waterlogging during monsoon'],
  },
  {
    soil_health_score: 74,
    soil_type: 'Sandy Loam',
    ph_level: 6.4,
    organic_matter: 'low',
    moisture_level: 'dry',
    nutrients: {
      nitrogen: { level: 42, status: 'low' },
      phosphorus: { level: 65, status: 'moderate' },
      potassium: { level: 48, status: 'low' },
    },
    recommendations: [
      { name: 'NPK 10:26:26', amount: '100 kg/ha', priority: 'high', reason: 'Balanced nutrition with emphasis on P and K' },
      { name: 'Neem Cake', amount: '250 kg/ha', priority: 'high', reason: 'Slow-release nitrogen and pest deterrent' },
      { name: 'Muriate of Potash', amount: '40 kg/ha', priority: 'medium', reason: 'Address potassium deficiency' },
      { name: 'Coco Peat', amount: '1 tonne/ha', priority: 'medium', reason: 'Improve water retention in sandy soil' },
    ],
    observations: ['Sandy texture causing rapid nutrient leaching', 'Frequent light irrigation recommended over heavy watering', 'Split fertilizer application for better uptake', 'Mulching will help retain moisture'],
  },
  {
    soil_health_score: 79,
    soil_type: 'Alluvial Soil',
    ph_level: 6.8,
    organic_matter: 'moderate',
    moisture_level: 'adequate',
    nutrients: {
      nitrogen: { level: 55, status: 'moderate' },
      phosphorus: { level: 70, status: 'good' },
      potassium: { level: 60, status: 'moderate' },
    },
    recommendations: [
      { name: 'Ammonium Sulphate', amount: '50 kg/ha', priority: 'medium', reason: 'Boost nitrogen for leafy growth' },
      { name: 'Potassium Sulphate', amount: '30 kg/ha', priority: 'medium', reason: 'Improve fruit quality and disease resistance' },
      { name: 'Bone Meal', amount: '100 kg/ha', priority: 'low', reason: 'Long-term phosphorus source' },
    ],
    observations: ['Fertile alluvial deposit with good structure', 'Well-balanced nutrient profile', 'Ideal for most crops including vegetables', 'Monitor for compaction in heavy traffic areas'],
  },
  {
    soil_health_score: 61,
    soil_type: 'Clay Soil',
    ph_level: 7.5,
    organic_matter: 'low',
    moisture_level: 'wet',
    nutrients: {
      nitrogen: { level: 38, status: 'low' },
      phosphorus: { level: 52, status: 'moderate' },
      potassium: { level: 85, status: 'good' },
    },
    recommendations: [
      { name: 'Gypsum', amount: '500 kg/ha', priority: 'high', reason: 'Break up clay and improve drainage' },
      { name: 'Compost', amount: '4 tonnes/ha', priority: 'high', reason: 'Improve soil structure and aeration' },
      { name: 'Urea', amount: '40 kg/ha', priority: 'medium', reason: 'Address nitrogen deficiency' },
      { name: 'Green Manure Crop', amount: 'Dhaincha/Sesbania', priority: 'medium', reason: 'Natural nitrogen fixation and structure improvement' },
    ],
    observations: ['Heavy clay causing poor drainage and root development', 'High potassium but locked due to compaction', 'Raised bed cultivation recommended', 'Avoid tilling when wet to prevent compaction'],
  },
];

export async function analyzeSoilImage(imageFile: File): Promise<SoilAnalysisResult> {
  const geminiResult = await requestGemini<SoilAnalysisResult>('soil', imageFile);
  if (geminiResult) return geminiResult;

  await fakeDelay();
  const hash = await getFileHash(imageFile);
  return soilResponses[hash % soilResponses.length];
}

// ========================== FIELD QUALITY ASSESSMENT ==========================
export interface FieldQualityResult {
  overall_score: number;
  categories: {
    soil: number;
    drainage: number;
    vegetation: number;
    erosion: number;
  };
  field_condition: string;
  issues: Array<{
    severity: 'warning' | 'info' | 'critical';
    category: string;
    message: string;
    action: string;
  }>;
  recommendations: string[];
  seasonal_advice: string;
}

const fieldResponses: FieldQualityResult[] = [
  {
    overall_score: 78,
    categories: { soil: 82, drainage: 72, vegetation: 85, erosion: 73 },
    field_condition: 'good',
    issues: [
      { severity: 'warning', category: 'erosion', message: 'Mild soil erosion detected along the field edges', action: 'Install grass strips or bunds along contours' },
      { severity: 'info', category: 'drainage', message: 'Minor waterlogging risk in low-lying areas', action: 'Create shallow drainage channels before monsoon' },
      { severity: 'warning', category: 'soil', message: 'Some compaction observed in tractor paths', action: 'Deep tillage and add organic matter to affected areas' },
    ],
    recommendations: [
      'Implement contour farming to reduce erosion',
      'Add organic mulch to improve soil structure',
      'Consider cover crops during fallow period',
      'Install drip irrigation for water efficiency',
      'Conduct soil testing every 6 months',
    ],
    seasonal_advice: 'Pre-monsoon preparation recommended. Clear drainage channels and strengthen field bunds before heavy rains arrive.',
  },
  {
    overall_score: 65,
    categories: { soil: 70, drainage: 55, vegetation: 72, erosion: 63 },
    field_condition: 'fair',
    issues: [
      { severity: 'critical', category: 'drainage', message: 'Poor drainage causing waterlogging in 30% of field', action: 'Immediate installation of subsurface drainage system required' },
      { severity: 'warning', category: 'erosion', message: 'Significant topsoil loss observed on slopes', action: 'Construct check dams and plant vetiver grass' },
      { severity: 'warning', category: 'vegetation', message: 'Uneven crop stand indicating nutrient deficiency', action: 'Soil testing and targeted fertilization needed' },
      { severity: 'info', category: 'soil', message: 'Organic matter content below optimal levels', action: 'Incorporate crop residues and apply compost' },
    ],
    recommendations: [
      'Priority: Fix drainage issues before next planting',
      'Apply gypsum to improve soil structure',
      'Use raised bed cultivation in waterlogged areas',
      'Plant windbreaks on exposed field boundaries',
      'Consider laser land leveling for uniform irrigation',
    ],
    seasonal_advice: 'Current conditions require immediate attention to drainage. Delay planting until drainage improvements are made to avoid crop losses.',
  },
  {
    overall_score: 88,
    categories: { soil: 90, drainage: 85, vegetation: 92, erosion: 85 },
    field_condition: 'excellent',
    issues: [
      { severity: 'info', category: 'vegetation', message: 'Minor pest pressure detected in northeast corner', action: 'Spot treatment with neem-based pesticide recommended' },
      { severity: 'info', category: 'soil', message: 'Slight pH variation across field', action: 'Zone-specific lime application for uniformity' },
    ],
    recommendations: [
      'Maintain current management practices',
      'Continue integrated pest management approach',
      'Consider precision agriculture for optimization',
      'Document practices for replication in other fields',
    ],
    seasonal_advice: 'Field is in excellent condition for current season. Focus on maintaining soil health and monitoring for pest outbreaks during humid periods.',
  },
  {
    overall_score: 71,
    categories: { soil: 75, drainage: 68, vegetation: 78, erosion: 63 },
    field_condition: 'good',
    issues: [
      { severity: 'warning', category: 'erosion', message: 'Sheet erosion visible after recent rains', action: 'Establish contour bunds at 30m intervals' },
      { severity: 'warning', category: 'drainage', message: 'Standing water observed near field inlet', action: 'Re-grade inlet area and install catch drain' },
      { severity: 'info', category: 'vegetation', message: 'Crop canopy not fully closed - late planting evident', action: 'Increase plant population in next season' },
    ],
    recommendations: [
      'Install permanent contour structures',
      'Practice minimum tillage to preserve soil structure',
      'Apply straw mulch to reduce erosion impact',
      'Plan early planting for next season',
      'Consider intercropping to improve ground cover',
    ],
    seasonal_advice: 'Mid-season adjustments needed. Apply foliar fertilizer to boost crop recovery and prepare erosion control measures before next rainfall.',
  },
  {
    overall_score: 58,
    categories: { soil: 55, drainage: 50, vegetation: 65, erosion: 62 },
    field_condition: 'fair',
    issues: [
      { severity: 'critical', category: 'soil', message: 'Severe soil degradation with visible hardpan layer', action: 'Deep chisel plowing and heavy organic matter application needed' },
      { severity: 'critical', category: 'drainage', message: 'Waterlogging affecting 40% of cultivable area', action: 'Emergency drainage system installation required' },
      { severity: 'warning', category: 'vegetation', message: 'Crop showing severe stress symptoms', action: 'Rescue irrigation and foliar nutrient spray' },
      { severity: 'warning', category: 'erosion', message: 'Gully formation beginning in lower field', action: 'Immediate gully plugging with stone checks' },
    ],
    recommendations: [
      'Urgent: Address drainage before further damage',
      'Consider land reclamation program',
      'Heavy application of organic amendments (10+ tonnes/ha)',
      'Install permanent erosion control structures',
      'May need to fallow and rehabilitate for one season',
    ],
    seasonal_advice: 'Field requires significant rehabilitation. Consider consulting agricultural extension officer for detailed recovery plan. Current crop may have limited yield potential.',
  },
];

export async function analyzeFieldQuality(imageFile: File, cropType?: string): Promise<FieldQualityResult> {
  const geminiResult = await requestGemini<FieldQualityResult>('field', imageFile, cropType);
  if (geminiResult) return geminiResult;

  await fakeDelay();
  const hash = await getFileHash(imageFile);
  return fieldResponses[hash % fieldResponses.length];
}

// ========================== CROP HEALTH CHAT ==========================
export async function getCropAdvice(question: string, context?: string): Promise<string> {
  await fakeDelay();
  return `Based on your query about "${question.slice(0, 50)}...", here are my recommendations:

1. Regular monitoring is essential - check your crops every 2-3 days
2. Maintain proper irrigation schedule based on soil moisture levels
3. Consider organic solutions first before chemical interventions
4. Consult your local agricultural extension office for region-specific advice

For best results, upload images of affected plants for detailed analysis.`;
}
