'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { useFarmStore } from '@/store/farmStore';
import { useOnboardingStore } from '@/store/onboardingStore';
import { useLanguageStore } from '@/store/languageStore';
import { SEVERITY_COLORS } from '@/lib/mock/constants';
import { generateAnalyzedGridInsight } from '@/lib/mock/generators';
import { SpeakButton } from '@/components/ui';
import { useTranslate } from '@/lib/useTranslate';

function StatCard({ label, value, subValue }: { label: string; value: string | number; subValue?: string }) {
  return (
    <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
      <div className="text-xs text-slate-400 uppercase tracking-wider">{label}</div>
      <div className="text-lg font-semibold text-white mt-1">{value}</div>
      {subValue && <div className="text-xs text-slate-500">{subValue}</div>}
    </div>
  );
}

function Legend() {
  const items = [
    { color: '#6b7280', label: 'Not Analyzed' },
    { color: SEVERITY_COLORS.healthy, label: 'Healthy' },
    { color: SEVERITY_COLORS.mild, label: 'Mild (50-70%)' },
    { color: SEVERITY_COLORS.moderate, label: 'Moderate (70-85%)' },
    { color: SEVERITY_COLORS.severe, label: 'Severe (85-100%)' },
  ];

  return (
    <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
      <h3 className="text-sm font-medium text-slate-300 mb-3">Health Legend</h3>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div 
              className="w-4 h-4 rounded"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-slate-400">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function GridImageUpload() {
  const { selectedGrid, updateGridInsight, farm } = useFarmStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  if (!selectedGrid) return null;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Create preview
    const reader = new FileReader();
    reader.onload = (event) => {
      setPreviewUrl(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!previewUrl || !selectedGrid) return;
    
    setIsUploading(true);
    
    // Simulate backend processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Generate dummy health analysis data
    const analyzedData = generateAnalyzedGridInsight(
      selectedGrid.grid_x, 
      selectedGrid.grid_y,
      previewUrl
    );
    
    // Update the grid with analyzed data
    updateGridInsight(selectedGrid.grid_x, selectedGrid.grid_y, analyzedData);
    
    setIsUploading(false);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleCancel = () => {
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
      <h3 className="text-sm font-medium text-slate-300 mb-3">📷 Upload Grid Image</h3>
      
      {selectedGrid.hasImage ? (
        <div className="space-y-3">
          {selectedGrid.imageUrl && (
            <img 
              src={selectedGrid.imageUrl} 
              alt="Grid capture" 
              className="w-full h-32 object-cover rounded-lg"
            />
          )}
          <p className="text-xs text-green-400">✓ Image analyzed</p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors text-sm"
          >
            Upload New Image
          </button>
        </div>
      ) : previewUrl ? (
        <div className="space-y-3">
          <img 
            src={previewUrl} 
            alt="Preview" 
            className="w-full h-32 object-cover rounded-lg"
          />
          <div className="flex gap-2">
            <button
              onClick={handleUpload}
              disabled={isUploading}
              className="flex-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-800 text-white rounded-lg font-medium transition-colors text-sm"
            >
              {isUploading ? 'Analyzing...' : 'Analyze Image'}
            </button>
            <button
              onClick={handleCancel}
              disabled={isUploading}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-slate-500">
            Upload a drone/camera image of this grid section to analyze crop health
          </p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors text-sm flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Select Image
          </button>
        </div>
      )}
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
}

function GridDetails() {
  const { language } = useLanguageStore();
  const { selectedGrid, setSelectedGrid } = useFarmStore();
  const { translate } = useTranslate();

  // Labels are always in English - DOM walker will translate them
  const labels = {
    recommendations: 'Recommendations',
    irrigation: 'Irrigation',
    fertilizer: 'Fertilizer',
    pesticide: 'Pesticide',
    remedial: 'Remedial Measures',
    remedy: 'AI Remedy',
    noRemedy: 'No remedial measures needed',
    diseaseDetected: 'Disease Detected',
    diseaseType: 'Disease Type',
    severity: 'Severity',
    speakAll: 'Speak All',
    yes: 'Yes',
    no: 'No',
    grid: 'Grid',
    noImage: 'No image uploaded',
    uploadHint: 'Upload a drone image to analyze health status',
    selectHint: 'Click on a grid tile to view details',
  };

  if (!selectedGrid) {
    return (
      <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50 flex items-center justify-center min-h-[200px]">
        <p className="text-slate-500 text-sm text-center">
          {labels.selectHint}
        </p>
      </div>
    );
  }

  // If grid hasn't been analyzed yet
  if (!selectedGrid.hasImage) {
    return (
      <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-slate-300">
            {labels.grid} ({selectedGrid.grid_x}, {selectedGrid.grid_y})
          </h3>
          <button
            onClick={() => setSelectedGrid(null)}
            className="text-slate-500 hover:text-slate-300 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="w-full h-2 rounded-full mb-4 bg-gray-600" />
        
        <div className="text-center py-6">
          <div className="text-4xl mb-3">📷</div>
          <p className="text-slate-400 text-sm mb-2">
            {labels.noImage}
          </p>
          <p className="text-slate-500 text-xs">
            {labels.uploadHint}
          </p>
        </div>
      </div>
    );
  }

  const severityColor = !selectedGrid.disease_detected
    ? SEVERITY_COLORS.healthy
    : selectedGrid.severity < 0.7
    ? SEVERITY_COLORS.mild
    : selectedGrid.severity < 0.85
    ? SEVERITY_COLORS.moderate
    : SEVERITY_COLORS.severe;

  // Get the remedy text (prioritize remedial_measures from Gemini)
  const remedyText = selectedGrid.remedial_measures || selectedGrid.pesticide_req || labels.noRemedy;
  
  // Pre-translate dynamic content for TTS only (labels will be translated by DOM walker)
  const translatedIrrigation = translate(selectedGrid.irrigation_req);
  const translatedFertilizer = translate(selectedGrid.fertilizer_req);
  const translatedPesticide = translate(selectedGrid.pesticide_req);
  const translatedRemedy = translate(selectedGrid.remedial_measures || '');
  const translatedRemedyText = translate(remedyText);
  const translatedDiseaseType = translate(selectedGrid.disease_type || '');
  
  // Build a summary text for TTS (translate labels for speech)
  const diseaseDetectedLabel = language === 'kn' ? 'ರೋಗ ಪತ್ತೆಯಾಗಿದೆ' : 'Disease Detected';
  const diseaseTypeLabel = language === 'kn' ? 'ರೋಗದ ಪ್ರಕಾರ' : 'Disease Type';
  const severityLabel = language === 'kn' ? 'ತೀವ್ರತೆ' : 'Severity';
  const irrigationLabel = language === 'kn' ? 'ನೀರಾವರಿ' : 'Irrigation';
  const fertilizerLabel = language === 'kn' ? 'ರಸಗೊಬ್ಬರ' : 'Fertilizer';
  const remedialLabel = language === 'kn' ? 'ಪರಿಹಾರ ಕ್ರಮಗಳು' : 'Remedial Measures';
  const yesNo = selectedGrid.disease_detected ? (language === 'kn' ? 'ಹೌದು' : 'Yes') : (language === 'kn' ? 'ಇಲ್ಲ' : 'No');
  
  const summaryForSpeech = `
    ${diseaseDetectedLabel}: ${yesNo}.
    ${selectedGrid.disease_detected ? `${diseaseTypeLabel}: ${translatedDiseaseType}.` : ''}
    ${severityLabel}: ${Math.round(selectedGrid.severity * 100)}%.
    ${irrigationLabel}: ${translatedIrrigation}.
    ${fertilizerLabel}: ${translatedFertilizer}.
    ${remedialLabel}: ${translatedRemedyText}.
  `;

  return (
    <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-slate-300">
          {labels.grid} ({selectedGrid.grid_x}, {selectedGrid.grid_y})
        </h3>
        <div className="flex items-center gap-2">
          <SpeakButton text={summaryForSpeech} size="sm" label={labels.speakAll} />
          <button
            onClick={() => setSelectedGrid(null)}
            className="text-slate-500 hover:text-slate-300 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
      
      <div 
        className="w-full h-2 rounded-full mb-4"
        style={{ backgroundColor: severityColor }}
      />
      
      <div className="space-y-3">
        <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
          <span className="text-slate-400 text-sm">{labels.diseaseDetected}</span>
          <span className={selectedGrid.disease_detected ? 'text-red-400 font-medium' : 'text-green-400 font-medium'}>
            {selectedGrid.disease_detected ? labels.yes : labels.no}
          </span>
        </div>
        
        {selectedGrid.disease_detected && (
          <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
            <span className="text-slate-400 text-sm">{labels.diseaseType}</span>
            <span className="text-white font-medium">{selectedGrid.disease_type}</span>
          </div>
        )}
        
        <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
          <span className="text-slate-400 text-sm">{labels.severity}</span>
          <span className="text-white font-medium">{Math.round(selectedGrid.severity * 100)}%</span>
        </div>
        
        <div className="pt-3">
          <h4 className="text-xs text-slate-500 uppercase tracking-wider mb-2">{labels.recommendations}</h4>
          
          <div className="space-y-2">
            <div className="bg-slate-900/50 rounded p-2">
              <div className="flex items-center justify-between">
                <div className="text-xs text-blue-400 mb-1">💧 {labels.irrigation}</div>
                <SpeakButton text={translatedIrrigation} size="sm" />
              </div>
              <div className="text-sm text-slate-300">{selectedGrid.irrigation_req}</div>
            </div>
            
            <div className="bg-slate-900/50 rounded p-2">
              <div className="flex items-center justify-between">
                <div className="text-xs text-green-400 mb-1">🌱 {labels.fertilizer}</div>
                <SpeakButton text={translatedFertilizer} size="sm" />
              </div>
              <div className="text-sm text-slate-300">{selectedGrid.fertilizer_req}</div>
            </div>
            
            {selectedGrid.disease_detected && selectedGrid.pesticide_req && selectedGrid.pesticide_req !== 'No pesticide needed' && (
              <div className="bg-slate-900/50 rounded p-2">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-amber-400 mb-1">🛡️ {labels.pesticide}</div>
                  <SpeakButton text={translatedPesticide} size="sm" />
                </div>
                <div className="text-sm text-slate-300">{selectedGrid.pesticide_req}</div>
              </div>
            )}

            {/* AI Remedy Section - Prominent display for Gemini responses */}
            {selectedGrid.remedial_measures && selectedGrid.remedial_measures !== 'No action needed' && (
              <div className="bg-gradient-to-br from-emerald-900/30 to-cyan-900/30 rounded-lg p-3 border border-emerald-500/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🤖</span>
                    <span className="text-sm font-medium text-emerald-400">{labels.remedy}</span>
                  </div>
                  <SpeakButton text={translatedRemedy} size="md" variant="text" />
                </div>
                <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">
                  {selectedGrid.remedial_measures}
                </div>
              </div>
            )}

            {/* Show simple remedial if no detailed remedy */}
            {(!selectedGrid.remedial_measures || selectedGrid.remedial_measures === 'No action needed') && (
              <div className="bg-slate-900/50 rounded p-2">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-cyan-400 mb-1">🩺 {labels.remedial}</div>
                  <SpeakButton text={translatedRemedyText} size="sm" />
                </div>
                <div className="text-sm text-slate-300">
                  {remedyText}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FarmStats() {
  const { farm, gridInsights } = useFarmStore();
  const { farmData } = useOnboardingStore();

  if (!farm || !gridInsights) return null;

  const analyzedGrids = gridInsights.grids.filter(g => g.hasImage);
  const healthyCount = analyzedGrids.filter(g => !g.disease_detected).length;
  const diseasedCount = analyzedGrids.filter(g => g.disease_detected).length;
  const analyzedPercentage = Math.round((analyzedGrids.length / gridInsights.total_grids) * 100);

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Total Grids" value={gridInsights.total_grids} subValue={`${farm.cols} x ${farm.rows}`} />
        <StatCard label="Grid Size" value={`${farm.grid_size_m}m`} subValue="per tile" />
        <StatCard label="Analyzed" value={analyzedGrids.length} subValue={`${analyzedPercentage}% coverage`} />
        <StatCard label="Size" value={`${farmData.size_acres || '-'}`} subValue="acres" />
      </div>
      
      {/* Show bulk upload prompt if no grids are analyzed */}
      {analyzedGrids.length === 0 && (
        <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-4">
          <p className="text-purple-300 text-sm mb-3">
            🚁 No drone imagery uploaded yet. Upload images to analyze crop health.
          </p>
          <Link 
            href="/dashboard/drone"
            className="block w-full px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors text-sm text-center"
          >
            Upload Drone Images
          </Link>
        </div>
      )}
      
      {/* Show health summary if grids are analyzed */}
      {analyzedGrids.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          <StatCard 
            label="Healthy" 
            value={healthyCount} 
            subValue={`${Math.round((healthyCount / analyzedGrids.length) * 100)}%`} 
          />
          <StatCard 
            label="Issues" 
            value={diseasedCount} 
            subValue={diseasedCount > 0 ? 'Needs attention' : 'All clear'} 
          />
        </div>
      )}
    </>
  );
}

export function InfoPanel() {
  const { farm, isLoading, toggleHeatmapMode, isHeatmapMode, selectedGrid } = useFarmStore();
  const { farmData } = useOnboardingStore();

  return (
    <div className="h-full bg-slate-900 border-l border-slate-800 overflow-y-auto">
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-white">Farm Overview</h1>
        </div>

        {farm && (
          <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
            <h2 className="text-lg font-semibold text-white">{farmData.name || farm.name}</h2>
            <p className="text-slate-400 text-sm mt-1">🌾 {farmData.crop_type || farm.crop_type}</p>
            <p className="text-slate-500 text-xs mt-2">
              📐 {farmData.length_m || farm.length_m}m × {farmData.width_m || farm.width_m}m
            </p>
            {farmData.farm_id && (
              <div className="mt-3 pt-3 border-t border-slate-700/50">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Farm ID</p>
                <p className="text-emerald-400 font-mono text-xs">{farmData.farm_id}</p>
              </div>
            )}
          </div>
        )}

        <FarmStats />
        
        {/* Grid selection prompt or details */}
        <GridDetails />
        
        {/* Image upload section - only show when grid is selected */}
        {selectedGrid && <GridImageUpload />}
        
        <Legend />
        
        {/* Heatmap toggle */}
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
          <h3 className="text-sm font-medium text-slate-300 mb-3">View Options</h3>
          <button
            onClick={toggleHeatmapMode}
            className={`w-full px-4 py-2 rounded-lg font-medium transition-colors text-sm flex items-center justify-center gap-2 ${
              isHeatmapMode 
                ? 'bg-amber-600 text-white' 
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            🔥 {isHeatmapMode ? 'Heatmap On' : 'Toggle Heatmap'}
          </button>
        </div>
        
        {/* Camera Controls Help */}
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
          <h3 className="text-sm font-medium text-slate-300 mb-3">🎮 Camera Controls</h3>
          <div className="space-y-2 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="bg-slate-700 px-2 py-0.5 rounded">Left Click + Drag</span>
              <span>Rotate view</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-slate-700 px-2 py-0.5 rounded">Right Click + Drag</span>
              <span>Pan camera</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-slate-700 px-2 py-0.5 rounded">Scroll</span>
              <span>Zoom in/out</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-slate-700 px-2 py-0.5 rounded">Click Tile</span>
              <span>Select & focus</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
