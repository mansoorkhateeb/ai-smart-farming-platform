'use client';

import { useState, useRef, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Card, Button } from '@/components/ui';
import { useOnboardingStore } from '@/store/onboardingStore';
import { useFarmStore } from '@/store/farmStore';
import { useLanguageStore } from '@/store/languageStore';
import { GRID_SIZE_M } from '@/lib/mock/constants';

interface UploadResult {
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

interface IrrigationPrediction {
  predicted_irrigation_mm_day: number;
  message: string;
  soil_moisture_percent: number;
  temperature: number | null;
  timestamp: string;
}

export default function DronePage() {
  const router = useRouter();
  const { farmData } = useOnboardingStore();
  const { language } = useLanguageStore();
  const { farm, gridInsights, updateGridInsight, setGridInsights, generateNewFarm, setUploadResponse } = useFarmStore();
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<UploadResult[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [usedFallback, setUsedFallback] = useState(false);
  const [irrigationPrediction, setIrrigationPrediction] = useState<IrrigationPrediction | null>(null);
  const [loadingIrrigation, setLoadingIrrigation] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const t = {
    en: {
      farmSetupRequired: 'Farm Setup Required',
      farmSetupDescription: 'Please complete the onboarding process to set up your farm dimensions first.',
      goToHome: 'Go to Home',
      back: 'Back to Dashboard',
      title: 'Bulk Grid Image Upload',
      subtitlePrefix: 'Upload drone imagery for all',
      grids: 'grids',
      uploadAll: 'Upload All Grid Images',
      instructions: 'Instructions: Select exactly',
      filesOrder: 'images (one for each grid). Files will be automatically assigned to grids in row-by-row order.',
      ready: 'Ready to upload!',
      changeSelection: 'Click to change selection',
      selectDroneImages: 'Select drone images',
      onePerGrid: 'One image per grid cell',
      gridPreview: 'Grid Preview',
      analyzingImages: 'Analyzing images...',
      analyzeAll: 'Analyze All Grids',
      clear: 'Clear',
      uploadComplete: 'Upload Complete!',
      fetchingIrrigation: 'Fetching irrigation prediction...',
      irrigationRec: 'Irrigation Recommendation',
      dailyIrrigation: 'Daily Irrigation',
      soilMoisture: 'Soil Moisture',
      temperature: 'Temperature',
      waterVolume: 'Est. Water Volume',
      status: 'Status',
      view3d: 'View 3D Farm Visualization',
      view3dHint: 'Check the 3D visualization to see health analysis results',
      selectToAnalyze: 'Select images to analyze',
      resultsHint: 'Results will update your 3D farm model',
    },
    kn: {
      farmSetupRequired: 'ಕೃಷಿಭೂಮಿ ಸಿದ್ಧತೆ ಅಗತ್ಯ',
      farmSetupDescription: 'ಮೊದಲು ನಿಮ್ಮ ಕೃಷಿಭೂಮಿ ಗಾತ್ರವನ್ನು ಹೊಂದಿಸಲು ಆನ್‌ಬೋರ್ಡಿಂಗ್ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
      goToHome: 'ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ',
      back: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂದಿರುಗಿ',
      title: 'ಬಲ್ಕ್ ಗ್ರಿಡ್ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್',
      subtitlePrefix: 'ಎಲ್ಲಾ',
      grids: 'ಗ್ರಿಡ್‌ಗಳಿಗೆ ಡ್ರೋನ್ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      uploadAll: 'ಎಲ್ಲಾ ಗ್ರಿಡ್ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      instructions: 'ಸೂಚನೆಗಳು: ನಿಖರವಾಗಿ',
      filesOrder: 'ಚಿತ್ರಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ (ಪ್ರತಿ ಗ್ರಿಡ್‌ಗೆ ಒಂದು). ಫೈಲ್‌ಗಳು ಸಾಲು-ಸಾಲಾಗಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಹಂಚಿಕೆ ಆಗುತ್ತವೆ.',
      ready: 'ಅಪ್‌ಲೋಡ್‌ಗೆ ಸಿದ್ಧ!',
      changeSelection: 'ಆಯ್ಕೆಯನ್ನು ಬದಲಾಯಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ',
      selectDroneImages: 'ಡ್ರೋನ್ ಚಿತ್ರಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      onePerGrid: 'ಪ್ರತಿ ಗ್ರಿಡ್ ಸೆಲ್‌ಗೆ ಒಂದು ಚಿತ್ರ',
      gridPreview: 'ಗ್ರಿಡ್ ಪೂರ್ವವೀಕ್ಷಣೆ',
      analyzingImages: 'ಚಿತ್ರಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
      analyzeAll: 'ಎಲ್ಲಾ ಗ್ರಿಡ್‌ಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ',
      clear: 'ಅಳಿಸಿ',
      uploadComplete: 'ಅಪ್‌ಲೋಡ್ ಪೂರ್ಣಗೊಂಡಿದೆ!',
      fetchingIrrigation: 'ನೀರಾವರಿ ಪೂರ್ವಾನುಮಾನವನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...',
      irrigationRec: 'ನೀರಾವರಿ ಶಿಫಾರಸು',
      dailyIrrigation: 'ದಿನಸಿ ನೀರಾವರಿ',
      soilMoisture: 'ಮಣ್ಣಿನ ತೇವಾಂಶ',
      temperature: 'ತಾಪಮಾನ',
      waterVolume: 'ಅಂದಾಜು ನೀರಿನ ಪ್ರಮಾಣ',
      status: 'ಸ್ಥಿತಿ',
      view3d: '3D ಕೃಷಿಭೂಮಿ ದೃಶ್ಯೀಕರಣ ನೋಡಿ',
      view3dHint: 'ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಣೆಯ ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಲು 3D ದೃಶ್ಯೀಕರಣವನ್ನು ಪರಿಶೀಲಿಸಿ',
      selectToAnalyze: 'ವಿಶ್ಲೇಷಿಸಲು ಚಿತ್ರಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      resultsHint: 'ಫಲಿತಾಂಶಗಳು ನಿಮ್ಮ 3D ಕೃಷಿಭೂಮಿ ಮಾದರಿಯನ್ನು ನವೀಕರಿಸುತ್ತವೆ',
    },
  } as const;

  const lang = t[language];

  // Calculate expected grid count from onboarding data
  const expectedGridCount = useMemo(() => {
    if (!farmData.length_m || !farmData.width_m) return 0;
    const cols = Math.floor(farmData.length_m / GRID_SIZE_M);
    const rows = Math.floor(farmData.width_m / GRID_SIZE_M);
    return cols * rows;
  }, [farmData.length_m, farmData.width_m]);

  const farmCols = useMemo(() => {
    if (!farmData.length_m) return 0;
    return Math.floor(farmData.length_m / GRID_SIZE_M);
  }, [farmData.length_m]);

  const farmRows = useMemo(() => {
    if (!farmData.width_m) return 0;
    return Math.floor(farmData.width_m / GRID_SIZE_M);
  }, [farmData.width_m]);

  // Initialize or regenerate farm if needed
  useEffect(() => {
    const needsRegeneration = !farm || 
      (farmData.farm_id && farm.id !== farmData.farm_id) ||
      farm.grid_size_m !== GRID_SIZE_M ||
      (farmData.length_m && farmData.width_m && 
        (farm.cols !== Math.floor(farmData.length_m / GRID_SIZE_M) ||
         farm.rows !== Math.floor(farmData.width_m / GRID_SIZE_M)));
         
    if (needsRegeneration && farmData.farm_id) {
      generateNewFarm(farmData);
    }
  }, [farm, farmData, generateNewFarm]);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    setResults(null);
    setError(null);
    
    // Validate file count matches expected grid count
    if (selectedFiles.length !== expectedGridCount) {
      setError(`Please select exactly ${expectedGridCount} images (one per grid). You selected ${selectedFiles.length}.`);
      return;
    }
    
    // Revoke old preview URLs
    previews.forEach(url => URL.revokeObjectURL(url));
    
    // Create new previews
    const newPreviews = selectedFiles.map(file => URL.createObjectURL(file));
    
    setFiles(selectedFiles);
    setPreviews(newPreviews);
  };

  const clearFiles = () => {
    previews.forEach(url => URL.revokeObjectURL(url));
    setFiles([]);
    setPreviews([]);
    setResults(null);
    setError(null);
    setUsedFallback(false);
    setIrrigationPrediction(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUpload = async () => {
    if (files.length === 0 || files.length !== expectedGridCount) return;
    if (!farmData.farm_id) {
      setError('No farm ID found. Please complete onboarding first.');
      return;
    }

    setUploading(true);
    setProgress(0);
    setError(null);

    try {
      // Prepare form data
      const formData = new FormData();
      
      // Add all files and create grid mapping (row by row assignment)
      const gridData: { filename: string; grid_x: number; grid_y: number }[] = [];
      
      files.forEach((file, index) => {
        formData.append('files', file);
        const grid_x = index % farmCols;
        const grid_y = Math.floor(index / farmCols);
        gridData.push({
          filename: file.name,
          grid_x,
          grid_y,
        });
      });
      
      formData.append('grid_data', JSON.stringify(gridData));

      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress(p => Math.min(p + 5, 90));
      }, 200);

      let uploadResults: UploadResult[];
      let rawUploadResponse: any = null;

      try {
        const baseURL = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000').replace(/\/$/, '');
        console.log('Uploading to API with farm_id:', farmData.farm_id, 'and files:', files);
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout for upload
        
        const response = await fetch(
          `${baseURL}/api/farms/${farmData.farm_id}/upload-leaf-grid`,
          {
            method: 'POST',
            headers: {
              'ngrok-skip-browser-warning': 'true',
            },
            mode: 'cors',
            credentials: 'omit',
            body: formData,
            signal: controller.signal,
            // Don't set Content-Type header - browser will set it with boundary for multipart
          }
        );
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          const errorBody = await response.text().catch(() => null);
          throw new Error(`HTTP error! status: ${response.status} body: ${errorBody}`);
        }
        
        const data = await response.json();
        
        clearInterval(progressInterval);
        setProgress(95);
        // Backend returns 'successful' array, not 'results'
        uploadResults = data.successful || data.results;
        if (!Array.isArray(uploadResults) || uploadResults.length === 0) {
          throw new Error('Backend response did not contain valid upload results array.');
        }
        rawUploadResponse = data;
        
        // Store the upload response - this will be used for 3D visualization
        setUploadResponse(data);
        
        setProgress(100);
        setUsedFallback(false);
      } catch (apiError: any) {
        clearInterval(progressInterval);
        console.warn('Backend API call failed, using mock data:', apiError);
        
        // Fallback to mock results
        setProgress(100);
        setUsedFallback(true);
        const diseases = ['Leaf Blight', 'Powdery Mildew', 'Root Rot', 'Bacterial Spot', 'Rust Disease'];
        uploadResults = gridData.map(g => {
          const hasDisease = Math.random() < 0.3;
          return {
            filename: g.filename,
            grid_x: g.grid_x,
            grid_y: g.grid_y,
            disease: hasDisease ? diseases[Math.floor(Math.random() * diseases.length)] : null,
            confidence: hasDisease ? Math.floor(Math.random() * 40) + 60 : Math.floor(Math.random() * 15) + 85,
          };
        });
        
        // Store mock response
        const mockUploadResponse = {
          message: 'Grid-wise disease prediction completed (MOCK)',
          processed: uploadResults.length,
          results: uploadResults,
          successful: uploadResults,
        };
        setUploadResponse(mockUploadResponse);
      }
      
      // Update grid insights with results and save to local state
      uploadResults.forEach((result) => {
        // Support both legacy and updated backend response shapes.
        const isHealthyByFlag = typeof result.is_healthy === 'boolean' ? result.is_healthy : null;
        const isHealthyByDiseaseFlag = typeof result.disease_detected === 'boolean' ? !result.disease_detected : null;
        const isHealthyByDiseaseName = !result.disease || result.disease.toLowerCase() === 'healthy';
        const isHealthy = isHealthyByFlag ?? isHealthyByDiseaseFlag ?? isHealthyByDiseaseName;
        const remedyText = result.remedial_measures || result.remedy || 'No pesticide needed';

        updateGridInsight(result.grid_x, result.grid_y, {
          hasImage: true,
          disease_detected: !isHealthy,
          disease_type: isHealthy ? null : result.disease,
          severity: isHealthy ? 0 : result.confidence / 100,
          fertilizer_req: isHealthy ? 'Apply 12kg NPK' : 'Apply 18kg NPK',
          irrigation_req: isHealthy ? 'Irrigate 60 minutes' : 'Irrigate 100-120 minutes',
          pesticide_req: isHealthy ? 'No pesticide needed' : remedyText,
          remedial_measures: remedyText,
        });
      });
      
      setResults(uploadResults);
      
      // Fetch irrigation prediction
      setLoadingIrrigation(true);
      try {
        const baseURL = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000').replace(/\/$/, '');
        const predictResponse = await fetch(`${baseURL}/api/farms/${farmData.farm_id}/predict`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'ngrok-skip-browser-warning': 'true',
          },
          mode: 'cors',
          credentials: 'omit',
        });
        if (predictResponse.ok) {
          const predictionData = await predictResponse.json();
          setIrrigationPrediction(predictionData);
        } else {
          const predictErrorBody = await predictResponse.text().catch(() => null);
          console.warn('Failed to fetch irrigation prediction:', predictResponse.status, predictErrorBody);
        }
      } catch (predictError) {
        console.warn('Failed to fetch irrigation prediction:', predictError);
      } finally {
        setLoadingIrrigation(false);
      }
      
    } catch (err) {
      setError('Failed to upload images. Please try again.');
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  // Check if onboarding is complete
  if (!farmData.farm_id || !farmData.length_m || !farmData.width_m) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card variant="glass" className="max-w-md text-center p-8">
          <span className="text-6xl mb-4 block">🚜</span>
          <h2 className="text-xl font-semibold text-white mb-2">{lang.farmSetupRequired}</h2>
          <p className="text-gray-400 mb-4">
            {lang.farmSetupDescription}
          </p>
          <Link href="/">
            <Button>{lang.goToHome}</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <Link href="/dashboard" className="text-purple-400 hover:text-purple-300 mb-4 inline-flex items-center gap-2 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {lang.back}
        </Link>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl md:text-4xl font-bold text-white mt-4"
        >
          {lang.title}
        </motion.h1>
        <p className="text-gray-400 mt-2">
          {lang.subtitlePrefix} {expectedGridCount} {lang.grids}
          {farmData.name && <span className="text-purple-400"> • {farmData.name}</span>}
        </p>
      </div>

      {/* Farm Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <Card variant="glass">
          <div className="flex flex-wrap gap-6">
            <div>
              <span className="text-xs text-gray-500 uppercase">Farm ID</span>
              <p className="text-emerald-400 font-mono text-sm">{farmData.farm_id}</p>
            </div>
            <div>
              <span className="text-xs text-gray-500 uppercase">Farm Size</span>
              <p className="text-white font-medium">{farmData.length_m}m × {farmData.width_m}m</p>
            </div>
            <div>
              <span className="text-xs text-gray-500 uppercase">Grid Size</span>
              <p className="text-white font-medium">{GRID_SIZE_M}m × {GRID_SIZE_M}m</p>
            </div>
            <div>
              <span className="text-xs text-gray-500 uppercase">Grid Layout</span>
              <p className="text-white font-medium">{farmCols} cols × {farmRows} rows</p>
            </div>
            <div>
              <span className="text-xs text-gray-500 uppercase">Total Grids</span>
              <p className="text-purple-400 font-bold text-lg">{expectedGridCount}</p>
            </div>
            <div>
              <span className="text-xs text-gray-500 uppercase">Crop Type</span>
              <p className="text-white font-medium">{farmData.crop_type || '-'}</p>
            </div>
          </div>
        </Card>
      </motion.div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-xl text-red-300"
        >
          {error}
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card variant="glass">
            <h2 className="text-xl font-semibold text-white mb-4">
              {lang.uploadAll}
            </h2>
            
            <div className="mb-4 p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg">
              <p className="text-sm text-blue-300">
                <strong>📋 {lang.instructions}</strong> <strong>{expectedGridCount} images</strong> {lang.filesOrder}
              </p>
            </div>
            
            <label className="block mb-4">
              <div className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                files.length === expectedGridCount 
                  ? 'border-emerald-500 bg-emerald-500/10' 
                  : 'border-gray-700 hover:border-purple-500/50'
              }`}>
                {files.length > 0 ? (
                  <div>
                    <span className={`text-4xl block mb-2 ${files.length === expectedGridCount ? '' : 'opacity-50'}`}>
                      {files.length === expectedGridCount ? '✅' : '📁'}
                    </span>
                    <p className={`font-medium ${files.length === expectedGridCount ? 'text-emerald-400' : 'text-white'}`}>
                      {files.length} / {expectedGridCount} images selected
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      {files.length === expectedGridCount ? lang.ready : lang.changeSelection}
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="w-16 h-16 mx-auto mb-4 bg-purple-500/20 rounded-full flex items-center justify-center">
                      <span className="text-3xl">🚁</span>
                    </div>
                    <p className="text-gray-400">{lang.selectDroneImages} ({expectedGridCount})</p>
                    <p className="text-sm text-gray-500 mt-1">{lang.onePerGrid}</p>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFilesChange}
                className="hidden"
              />
            </label>

            {/* Preview Grid */}
            {files.length > 0 && files.length === expectedGridCount && (
              <div className="mb-4">
                <h3 className="text-sm font-medium text-gray-300 mb-2">{lang.gridPreview} ({farmCols} × {farmRows})</h3>
                <div 
                  className="grid gap-1 max-h-64 overflow-y-auto p-2 bg-gray-800/50 rounded-lg"
                  style={{ 
                    gridTemplateColumns: `repeat(${farmCols}, minmax(0, 1fr))` 
                  }}
                >
                  {previews.map((preview, index) => {
                    const x = index % farmCols;
                    const y = Math.floor(index / farmCols);
                    return (
                      <div 
                        key={index} 
                        className="relative aspect-square group"
                        title={`Grid (${x}, ${y}) - ${files[index].name}`}
                      >
                        <img 
                          src={preview} 
                          alt={`Grid ${x},${y}`}
                          className="w-full h-full object-cover rounded"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-xs text-white">({x},{y})</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {uploading && (
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                  <span>{lang.analyzingImages.replace('images', String(files.length) + ' images')}</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-purple-500 rounded-full transition-all duration-300"
                    style={{ width: progress + '%' }}
                  />
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <Button
                onClick={handleUpload}
                isLoading={uploading}
                disabled={files.length !== expectedGridCount}
                className="flex-1"
              >
                {lang.analyzeAll}
              </Button>
              {files.length > 0 && (
                <Button
                  variant="secondary"
                  onClick={clearFiles}
                  disabled={uploading}
                >
                  {lang.clear}
                </Button>
              )}
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {results ? (
            <Card variant="glass" className="min-h-[300px]">
              <div className="text-center mb-6">
                <span className="text-5xl mb-3 block">✅</span>
                <h2 className="text-xl font-semibold text-white mb-2">{lang.uploadComplete}</h2>
                
                {/* Fallback warning */}
                {usedFallback && (
                  <div className="mb-4 p-3 bg-yellow-900/30 border border-yellow-500/50 rounded-lg max-w-sm mx-auto">
                    <div className="flex items-center gap-2 mb-1 justify-center">
                      <svg className="w-4 h-4 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                      </svg>
                      <span className="text-yellow-400 text-sm font-medium">Mock Data Used</span>
                    </div>
                    <p className="text-yellow-200 text-xs">
                      Backend unavailable. Results are randomized for demo purposes.
                    </p>
                  </div>
                )}
                
                <p className="text-gray-400 text-sm">
                  {results.length} grid images analyzed{usedFallback ? ' (mock data)' : ''}.
                </p>
              </div>
              
              {/* Irrigation Prediction Section */}
              {loadingIrrigation ? (
                <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-xl mb-4">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                    <span className="text-blue-300 text-sm">{lang.fetchingIrrigation}</span>
                  </div>
                </div>
              ) : irrigationPrediction ? (
                <div className="p-4 bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-xl mb-4">
                  <h3 className="text-cyan-400 font-semibold mb-3 flex items-center gap-2">
                    <span className="text-xl">💧</span> {lang.irrigationRec}
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <span className="text-xs text-gray-500 uppercase">{lang.dailyIrrigation}</span>
                      <p className="text-2xl font-bold text-cyan-400">
                        {irrigationPrediction.predicted_irrigation_mm_day} <span className="text-sm font-normal text-gray-400">mm/day</span>
                      </p>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <span className="text-xs text-gray-500 uppercase">{lang.soilMoisture}</span>
                      <p className="text-2xl font-bold text-emerald-400">
                        {irrigationPrediction.soil_moisture_percent}%
                      </p>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <span className="text-xs text-gray-500 uppercase">{lang.temperature}</span>
                      <p className="text-2xl font-bold text-orange-400">
                        {irrigationPrediction.temperature !== null ? `${irrigationPrediction.temperature}°C` : 'N/A'}
                      </p>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <span className="text-xs text-gray-500 uppercase">{lang.waterVolume}</span>
                      <p className="text-2xl font-bold text-blue-400">
                        {((irrigationPrediction.predicted_irrigation_mm_day * (farmData.length_m || 0) * (farmData.width_m || 0)) / 1000).toFixed(1)} <span className="text-sm font-normal text-gray-400">L</span>
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-700/50">
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>{lang.status}: <span className="text-emerald-400">{irrigationPrediction.message}</span></span>
                      <span>{new Date(irrigationPrediction.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ) : null}
              
              <div className="text-center">
                <Link href="/farm-viz">
                  <Button className="px-8">
                    {lang.view3d}
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Button>
                </Link>
                <p className="text-xs text-gray-500 mt-3">
                  {lang.view3dHint}
                </p>
              </div>
            </Card>
          ) : (
            <Card variant="glass" className="flex items-center justify-center h-full min-h-[300px]">
              <div className="text-center">
                <span className="text-6xl mb-4 block">🛸</span>
                <p className="text-gray-400">{lang.selectToAnalyze} ({expectedGridCount})</p>
                <p className="text-sm text-gray-500 mt-2">
                  {lang.resultsHint}
                </p>
              </div>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}
