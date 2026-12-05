'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, Button } from '@/components/ui';
import { useOnboardingStore } from '@/store/onboardingStore';
import { useLanguageStore } from '@/store/languageStore';

interface IrrigationPrediction {
  predicted_irrigation_mm_day: number;
  message: string;
  soil_moisture_percent: number;
  temperature: number | null;
  timestamp: string;
}

interface SensorData {
  soil_moisture_raw: number;
  soil_moisture_percent: number;
  timestamp?: string;
}

interface ApiRequestConfig extends RequestInit {
  timeoutMs?: number;
}

export default function IrrigationPage() {
  const { farmData } = useOnboardingStore();
  const { language } = useLanguageStore();
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<IrrigationPrediction | null>(null);
  const [sensorData, setSensorData] = useState<SensorData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const text = {
    en: {
      language: 'Language',
      english: 'English',
      kannada: 'Kannada',
      farmSetupRequired: 'Farm Setup Required',
      farmSetupDescription: 'Please complete the onboarding process to set up your farm dimensions first.',
      goToHome: 'Go to Home',
      backToDashboard: 'Back to Dashboard',
      irrigationManagement: 'Irrigation Management',
      smartWaterManagement: 'Smart water management for',
      yourFarm: 'your farm',
      farmId: 'Farm ID',
      farmSize: 'Farm Size',
      cropType: 'Crop Type',
      backendStatus: 'Backend Status',
      connected: 'Connected',
      disconnected: 'Disconnected',
      liveSensorData: 'Live Sensor Data',
      live: 'Live',
      soilMoistureRaw: 'Soil Moisture (Raw)',
      soilMoisturePercent: 'Soil Moisture (%)',
      updated: 'Updated',
      dailyIrrigation: 'Daily Irrigation',
      irrigationDuration: 'Irrigation Duration',
      soilMoisture: 'Soil Moisture',
      temperature: 'Temperature',
      soilMoistureStatus: 'Soil Moisture Status',
      currentLevel: 'Current Level',
      noIrrigationNeeded: 'Soil moisture is at optimal levels. No irrigation needed.',
      irrigationRecommended: (mm: number) => `Irrigation recommended: ${mm}mm today`,
      lastUpdated: 'Last updated',
      refreshing: 'Refreshing...',
      refresh: 'Refresh',
      fetchingPrediction: 'Fetching irrigation prediction...',
      clickToGetRecommendation: 'Click below to get irrigation recommendations',
      getPrediction: 'Get Prediction',
    },
    kn: {
      language: 'ಭಾಷೆ',
      english: 'ಇಂಗ್ಲಿಷ್',
      kannada: 'ಕನ್ನಡ',
      farmSetupRequired: 'ಕೃಷಿಭೂಮಿ ಸಿದ್ಧತೆ ಅಗತ್ಯ',
      farmSetupDescription: 'ಮೊದಲು ನಿಮ್ಮ ಕೃಷಿಭೂಮಿ ಗಾತ್ರವನ್ನು ಹೊಂದಿಸಲು ಆನ್‌ಬೋರ್ಡಿಂಗ್ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
      goToHome: 'ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ',
      backToDashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂದಿರುಗಿ',
      irrigationManagement: 'ನೀರಾವರಿ ನಿರ್ವಹಣೆ',
      smartWaterManagement: 'ಸ್ಮಾರ್ಟ್ ನೀರಿನ ನಿರ್ವಹಣೆ -',
      yourFarm: 'ನಿಮ್ಮ ಕೃಷಿಭೂಮಿ',
      farmId: 'ಕೃಷಿಭೂಮಿ ಐಡಿ',
      farmSize: 'ಕೃಷಿಭೂಮಿ ಗಾತ್ರ',
      cropType: 'ಬೆಳೆ ಪ್ರಕಾರ',
      backendStatus: 'ಬ್ಯಾಕೆಂಡ್ ಸ್ಥಿತಿ',
      connected: 'ಸಂಪರ್ಕಿತ',
      disconnected: 'ಸಂಪರ್ಕ ಕಡಿತ',
      liveSensorData: 'ಲೈವ್ ಸೆನ್ಸರ್ ಡೇಟಾ',
      live: 'ಲೈವ್',
      soilMoistureRaw: 'ಮಣ್ಣಿನ ತೇವಾಂಶ (ರಾ)',
      soilMoisturePercent: 'ಮಣ್ಣಿನ ತೇವಾಂಶ (%)',
      updated: 'ನವೀಕರಿಸಲಾಗಿದೆ',
      dailyIrrigation: 'ದಿನಸಿ ನೀರಾವರಿ',
      irrigationDuration: 'ನೀರಾವರಿ ಅವಧಿ',
      soilMoisture: 'ಮಣ್ಣಿನ ತೇವಾಂಶ',
      temperature: 'ತಾಪಮಾನ',
      soilMoistureStatus: 'ಮಣ್ಣಿನ ತೇವಾಂಶ ಸ್ಥಿತಿ',
      currentLevel: 'ಪ್ರಸ್ತುತ ಮಟ್ಟ',
      noIrrigationNeeded: 'ಮಣ್ಣಿನ ತೇವಾಂಶ ಸೂಕ್ತ ಮಟ್ಟದಲ್ಲಿದೆ. ಇಂದು ನೀರಾವರಿ ಅಗತ್ಯವಿಲ್ಲ.',
      irrigationRecommended: (mm: number) => `ಇಂದು ಶಿಫಾರಸು ಮಾಡಿದ ನೀರಾವರಿ: ${mm}mm`,
      lastUpdated: 'ಕೊನೆಯ ನವೀಕರಣ',
      refreshing: 'ರಿಫ್ರೆಶ್ ಆಗುತ್ತಿದೆ...',
      refresh: 'ರಿಫ್ರೆಶ್',
      fetchingPrediction: 'ನೀರಾವರಿ ಪೂರ್ವಾನುಮಾನವನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...',
      clickToGetRecommendation: 'ನೀರಾವರಿ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಲು ಕೆಳಗೆ ಕ್ಲಿಕ್ ಮಾಡಿ',
      getPrediction: 'ಪೂರ್ವಾನುಮಾನ ಪಡೆಯಿರಿ',
    },
  } as const;

  const t = text[language];

  const getApiBaseUrls = () => {
    const envBase = (process.env.NEXT_PUBLIC_API_BASE_URL || '').trim();
    const envFastApi = (process.env.NEXT_PUBLIC_FASTAPI_URL || '').trim();

    // Keep ordering intentional: user-provided env first, local defaults after.
    return [envBase, envFastApi, 'http://127.0.0.1:8000', 'http://localhost:8000']
      .filter(Boolean)
      .map((url) => url.replace(/\/$/, ''))
      .filter((url, index, arr) => arr.indexOf(url) === index);
  };

  const fetchWithFallbackBases = async (paths: string[], config: ApiRequestConfig = {}) => {
    const { timeoutMs = 8000, ...requestInit } = config;
    const baseUrls = getApiBaseUrls();
    let lastError: unknown = null;

    for (const baseURL of baseUrls) {
      for (const path of paths) {
        const url = `${baseURL}${path}`;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

        try {
          console.log('Attempting request:', url);
          const response = await fetch(url, {
            ...requestInit,
            headers: {
              'Content-Type': 'application/json',
              'ngrok-skip-browser-warning': 'true',
              ...(requestInit.headers || {}),
            },
            mode: 'cors',
            credentials: 'omit',
            signal: controller.signal,
          });

          clearTimeout(timeoutId);

          if (response.ok) {
            return { response, usedUrl: url };
          }

          const body = await response.text().catch(() => null);
          console.warn('Request returned non-OK:', url, response.status, body);
          lastError = new Error(`HTTP ${response.status} from ${url}`);
        } catch (err) {
          clearTimeout(timeoutId);
          console.warn('Request failed:', url, err);
          lastError = err;
        }
      }
    }

    throw lastError instanceof Error ? lastError : new Error('All API endpoints failed');
  };

  const fetchSensorData = async () => {
    try {
      const { response, usedUrl } = await fetchWithFallbackBases(['/sensor', '/sensor/'], {
        method: 'GET',
        timeoutMs: 5000,
      });

      console.log('Sensor request succeeded via:', usedUrl);
      console.log('Sensor response status:', response.status);

      const rawData = await response.json();
      console.log('Raw sensor response:', rawData);

      // Extract sensor data from latest_sensor property
      const data = rawData.latest_sensor || rawData;
      console.log('Extracted sensor data:', data);

      setSensorData(data);
      return data;
    } catch (err) {
      console.warn('Sensor data fetch error:', err);
    }
    setSensorData(null);
    return null;
  };

  // Post sensor (sender) data to backend so /predict can use latest readings
  const postSensorData = async (sensor: SensorData) => {
    try {
      const { response, usedUrl } = await fetchWithFallbackBases(['/sensor', '/sensor/'], {
        method: 'POST',
        body: JSON.stringify(sensor),
        timeoutMs: 5000,
      });

      console.log('Sensor POST succeeded via:', usedUrl);
      console.log('Sensor POST status:', response.status);

      const body = await response.json().catch(() => null);
      console.log('Sensor POST response body:', body);
      return body;
    } catch (err) {
      console.warn('Sensor POST error:', err);
      return null;
    }
  };

  // Calculate irrigation based on complete sensor data and farm parameters
  const calculateIrrigationFromSensor = (sensor: SensorData | null, temp: number | null): number => {
    if (!sensor) {
      // Fallback to basic calculation if no sensor data
      return 10; // Default irrigation
    }

    // Simple linear formula based on moisture percentage
    // When moisture = 100% → irrigation = 0mm
    // When moisture = 0% → irrigation = 77mm
    // Formula: irrigation = 77 × (100 - moisture%) / 100
    
    const maxIrrigation = 77; // Maximum irrigation at 0% moisture
    const moisturePercent = sensor.soil_moisture_percent;
    
    // Linear interpolation
    let irrigationMm = maxIrrigation * (100 - moisturePercent) / 100;
    
    // Ensure non-negative
    irrigationMm = Math.max(0, irrigationMm);
    
    return irrigationMm;
  };

  // Legacy function for backward compatibility
  const calculateIrrigation = (sensorMoisture: number, temp: number | null): number => {
    return calculateIrrigationFromSensor(
      { soil_moisture_raw: 500, soil_moisture_percent: sensorMoisture },
      temp
    );
  };

  const fetchPrediction = async () => {
    if (!farmData.farm_id) {
      setError('No farm ID found. Please complete onboarding first.');
      return;
    }

    setLoading(true);
    setError(null);

    // First, try to get sensor data
    const sensor = await fetchSensorData();

    try {
      // If we have a sensor reading, POST it to the backend so /predict uses latest sender data
      if (sensor) {
        const postResult = await postSensorData(sensor);
        if (!postResult) {
          console.warn('Posting sensor data failed or returned empty result; continuing to call /predict anyway');
        }
      }

      const { response, usedUrl } = await fetchWithFallbackBases(['/predict', '/predict/'], {
        method: 'GET',
        timeoutMs: 10000,
      });

      console.log('Prediction request succeeded via:', usedUrl);
      console.log('Prediction response status:', response.status);

      const data = await response.json();
      console.log('Prediction data received:', data);
      
      // If we have sensor data, use it to recalculate irrigation with full sensor information
      if (sensor) {
        const calculatedIrrigation = calculateIrrigationFromSensor(
          sensor,
          data.temperature
        );
        setPrediction({
          ...data,
          predicted_irrigation_mm_day: calculatedIrrigation,
          soil_moisture_percent: sensor.soil_moisture_percent,
        });
      } else {
        setPrediction(data);
      }
    } catch (err: any) {
      console.error('Failed to fetch irrigation prediction:', err);
      console.error('Error name:', err.name);
      console.error('Error message:', err.message);
      
      // ONLY use real sensor data if available, otherwise show error
      if (sensor && sensor.soil_moisture_percent !== undefined && sensor.soil_moisture_raw !== undefined) {
        // Use REAL sensor values only
        const temperature = null; // No backend data available for temperature
        
        const sensorBasedPrediction = {
          predicted_irrigation_mm_day: calculateIrrigationFromSensor(sensor, temperature),
          message: '✅ Calculated from LIVE sensor data (Backend unavailable)',
          soil_moisture_percent: sensor.soil_moisture_percent,
          temperature: temperature,
          timestamp: new Date().toISOString(),
        };
        
        setPrediction(sensorBasedPrediction);
        setError('⚠️ Using LIVE sensor data only - Backend unavailable');
      } else {
        // No sensor data available - show error, don't show dummy values
        setPrediction(null);
        setError('❌ Cannot fetch data - Both backend and sensor unavailable. Please check connections.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Fetch on mount if farm_id exists
  useEffect(() => {
    if (farmData.farm_id) {
      fetchPrediction();
      
      // Refresh sensor data every 5 seconds
      const sensorInterval = setInterval(() => {
        fetchSensorData();
      }, 5000);
      
      return () => clearInterval(sensorInterval);
    }
  }, [farmData.farm_id]);

  // Calculate derived values from prediction and farm data
  const farmArea = (farmData.length_m || 0) * (farmData.width_m || 0); // m²
  const farmAreaHectares = farmArea / 10000;
  const dailyWaterLiters = prediction ? (prediction.predicted_irrigation_mm_day * farmArea*100) / 1000 : 0;
  // Pump-based duration using 1 HP pump assumption
  // Assume 1 HP pump ~ 200 L/min (adjustable). Time (min) = volume (L) / flow (L/min)
  const pumpFlowLpm = 200; // 1 HP pump approximate flow rate in liters per minute
  const estimatedDuration = prediction ? Math.ceil((dailyWaterLiters*100 / pumpFlowLpm) / 10) : 0;
  const estimatedDurationHours = estimatedDuration / 60;
  
  // Determine irrigation status based on soil moisture
  const getMoistureStatus = (moisture: number) => {
    if (moisture >= 70) return { status: 'Optimal', color: 'emerald', needsWater: false };
    if (moisture >= 50) return { status: 'Adequate', color: 'teal', needsWater: false };
    if (moisture >= 30) return { status: 'Low', color: 'yellow', needsWater: true };
    return { status: 'Critical', color: 'red', needsWater: true };
  };

  const moistureStatus = prediction ? getMoistureStatus(prediction.soil_moisture_percent) : null;
  const moistureTextColorClass =
    moistureStatus?.color === 'emerald'
      ? 'text-emerald-400'
      : moistureStatus?.color === 'teal'
        ? 'text-teal-400'
        : moistureStatus?.color === 'yellow'
          ? 'text-yellow-400'
          : 'text-red-400';
  const moistureBarColorClass =
    moistureStatus?.color === 'emerald'
      ? 'bg-emerald-500'
      : moistureStatus?.color === 'teal'
        ? 'bg-teal-500'
        : moistureStatus?.color === 'yellow'
          ? 'bg-yellow-500'
          : 'bg-red-500';

  // Check if farm setup is complete
  if (!farmData.farm_id || !farmData.length_m || !farmData.width_m) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card variant="glass" className="max-w-md text-center p-8">
          <span className="text-6xl mb-4 block">🚜</span>
          <h2 className="text-xl font-semibold text-white mb-2">{t.farmSetupRequired}</h2>
          <p className="text-gray-400 mb-4">
            {t.farmSetupDescription}
          </p>
          <Link href="/">
            <Button>{t.goToHome}</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <Link href="/dashboard" className="text-teal-400 hover:text-teal-300 mb-4 inline-flex items-center gap-2 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {t.backToDashboard}
        </Link>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl md:text-4xl font-bold text-white mt-4"
        >
          {t.irrigationManagement}
        </motion.h1>
        <p className="text-gray-400 mt-2">
          {t.smartWaterManagement} {farmData.name || t.yourFarm}
          <span className="text-teal-400 ml-2">• {farmAreaHectares.toFixed(2)} ha</span>
        </p>
      </div>

      {/* Farm Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <Card variant="glass">
          <div className="flex flex-wrap gap-6">
            <div>
              <span className="text-xs text-gray-500 uppercase">{t.farmId}</span>
              <p className="text-teal-400 font-mono text-sm">{farmData.farm_id}</p>
            </div>
            <div>
              <span className="text-xs text-gray-500 uppercase">{t.farmSize}</span>
              <p className="text-white font-medium">{farmData.length_m}m × {farmData.width_m}m</p>
            </div>
            <div>
              <span className="text-xs text-gray-500 uppercase">{t.cropType}</span>
              <p className="text-white font-medium">{farmData.crop_type || '-'}</p>
            </div>
            <div className="ml-auto">
              <span className="text-xs text-gray-500 uppercase block mb-1">{t.backendStatus}</span>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${prediction ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
                <span className="text-xs text-gray-400">
                  {prediction ? t.connected : t.disconnected}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Sensor Data Display */}
      {sensorData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-6"
        >
          <Card variant="glass">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-gray-400 uppercase flex items-center gap-2">
                <span className="text-lg">📡</span>
                {t.liveSensorData}
              </h3>
              <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                ● {t.live}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-gray-500 uppercase">{t.soilMoistureRaw}</span>
                <p className="text-white font-medium">{sensorData.soil_moisture_raw}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500 uppercase">{t.soilMoisturePercent}</span>
                <p className="text-white font-medium">{sensorData.soil_moisture_percent}%</p>
              </div>
            </div>
            {sensorData.timestamp && (
              <p className="text-xs text-gray-500 mt-2">
                {t.updated}: {new Date(sensorData.timestamp).toLocaleString()}
              </p>
            )}
          </Card>
        </motion.div>
      )}

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-xl text-red-300"
        >
          {error}
        </motion.div>
      )}

      {/* Prediction Results */}
      {prediction ? (
        <>
          {/* Main Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
          >
            <Card variant="glass">
              <div className="text-center">
                <span className="text-3xl mb-2 block">💧</span>
                <p className="text-sm text-gray-400 mb-1">{t.dailyIrrigation}</p>
                <p className="text-2xl font-bold text-cyan-400">
                  {prediction.predicted_irrigation_mm_day} <span className="text-sm font-normal text-gray-400">mm</span>
                </p>
              </div>
            </Card>
            
            <Card variant="glass">
              <div className="text-center">
                <span className="text-3xl mb-2 block">⏱️</span>
                <p className="text-sm text-gray-400 mb-1">{t.irrigationDuration}</p>
                <p className="text-2xl font-bold text-green-400">
                  {estimatedDurationHours.toFixed(1)} <span className="text-sm font-normal text-gray-400">hrs</span>
                </p>
              </div>
            </Card>
            
            <Card variant="glass">
              <div className="text-center">
                <span className="text-3xl mb-2 block">🌡️</span>
                <p className="text-sm text-gray-400 mb-1">{t.soilMoisture}</p>
                <p className={`text-2xl font-bold ${moistureTextColorClass}`}>
                  {prediction.soil_moisture_percent}%
                </p>
              </div>
            </Card>
            
            <Card variant="glass">
              <div className="text-center">
                <span className="text-3xl mb-2 block">🌡</span>
                <p className="text-sm text-gray-400 mb-1">{t.temperature}</p>
                <p className="text-2xl font-bold text-orange-400">
                  {prediction.temperature !== null ? `${prediction.temperature}°C` : 'N/A'}
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Detailed Recommendation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 gap-6 mb-6"
          >
            {/* Moisture Status Card */}
            <Card variant="glass">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span>🌱</span> {t.soilMoistureStatus}
              </h3>
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">{t.currentLevel}</span>
                  <span className={`${moistureTextColorClass} font-semibold`}>
                    {moistureStatus?.status}
                  </span>
                </div>
                <div className="h-4 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${moistureBarColorClass} rounded-full transition-all duration-500`}
                    style={{ width: `${prediction.soil_moisture_percent}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1 text-xs text-gray-500">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>
              <div className={`p-3 rounded-lg ${moistureStatus?.needsWater ? 'bg-blue-900/30 border border-blue-500/30' : 'bg-emerald-900/30 border border-emerald-500/30'}`}>
                <p className={`text-sm ${moistureStatus?.needsWater ? 'text-blue-300' : 'text-emerald-300'}`}>
                  {moistureStatus?.needsWater 
                    ? `💧 ${t.irrigationRecommended(prediction.predicted_irrigation_mm_day)}`
                    : `✓ ${t.noIrrigationNeeded}`}
                </p>
              </div>
            </Card>

          </motion.div>

          {/* Status Footer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card variant="glass">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-sm text-gray-400">
                    {prediction!.message}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-gray-500">
                    {t.lastUpdated}: {new Date(prediction!.timestamp).toLocaleString()}
                  </span>
                  <Button
                    variant="secondary"
                    onClick={fetchPrediction}
                    disabled={loading}
                    className="text-sm"
                  >
                    {loading ? t.refreshing : t.refresh}
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card variant="glass" className="text-center py-12">
            {loading ? (
              <div>
                <div className="w-12 h-12 border-4 border-teal-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-gray-400">{t.fetchingPrediction}</p>
              </div>
            ) : (
              <div>
                <span className="text-6xl mb-4 block">💧</span>
                <p className="text-gray-400 mb-4">{t.clickToGetRecommendation}</p>
                <Button onClick={fetchPrediction} disabled={loading}>
                  {t.getPrediction}
                </Button>
              </div>
            )}
          </Card>
        </motion.div>
      )}
    </div>
  );
}
