'use client';

import { useEffect, useRef, useState } from 'react';
import { FarmScene } from '@/components/farm/FarmScene';
import { InfoPanel } from '@/components/farm/InfoPanel';
import { useFarmStore } from '@/store/farmStore';
import { useOnboardingStore } from '@/store/onboardingStore';
import { GRID_SIZE_M } from '@/lib/mock/constants';

function CompareResponsesModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { apiResponses } = useFarmStore();
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-xl w-[95vw] max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white">🔍 Compare API Responses</h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Timestamp */}
        {apiResponses.timestamp && (
          <div className="px-4 py-2 bg-slate-800/50 text-xs text-slate-400">
            Captured at: {new Date(apiResponses.timestamp).toLocaleString()}
          </div>
        )}
        
        {/* Content - Two columns */}
        <div className="flex-1 overflow-hidden grid grid-cols-2 divide-x divide-slate-700">
          {/* Left: Upload Response */}
          <div className="flex flex-col overflow-hidden">
            <div className="px-4 py-3 bg-purple-900/30 border-b border-slate-700">
              <h3 className="font-semibold text-purple-300">POST /upload-leaf-grid Response</h3>
              <p className="text-xs text-slate-400 mt-1">Response from bulk image upload</p>
            </div>
            <div className="flex-1 overflow-auto p-4">
              {apiResponses.uploadResponse ? (
                <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono bg-slate-800/50 p-3 rounded-lg">
                  {JSON.stringify(apiResponses.uploadResponse, null, 2)}
                </pre>
              ) : (
                <p className="text-slate-500 text-center py-8">No upload response stored</p>
              )}
            </div>
          </div>
          
          {/* Right: Get Grids Response */}
          <div className="flex flex-col overflow-hidden">
            <div className="px-4 py-3 bg-emerald-900/30 border-b border-slate-700">
              <h3 className="font-semibold text-emerald-300">GET /grids Response</h3>
              <p className="text-xs text-slate-400 mt-1">Response from grid insights endpoint</p>
            </div>
            <div className="flex-1 overflow-auto p-4">
              {apiResponses.getGridsResponse ? (
                <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono bg-slate-800/50 p-3 rounded-lg">
                  {JSON.stringify(apiResponses.getGridsResponse, null, 2)}
                </pre>
              ) : (
                <p className="text-slate-500 text-center py-8">No grids response stored</p>
              )}
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-slate-700 bg-slate-800/50">
          <p className="text-xs text-slate-500 text-center">
            Compare the upload results with the stored grid insights to verify data consistency
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FarmVisualizationPage() {
  const { generateNewFarm, farm, gridInsights, apiResponses } = useFarmStore();
  const { farmData, isCompleted } = useOnboardingStore();
  const hasGeneratedRef = useRef(false);
  const [showCompareModal, setShowCompareModal] = useState(false);

  useEffect(() => {
    // Regenerate if:
    // 1. No farm exists
    // 2. Farm ID changed (new onboarding)
    // 3. Grid size changed (constant was updated)
    // 4. Farm dimensions don't match onboarding data
    const needsRegeneration = !farm || 
      (farmData.farm_id && farm.id !== farmData.farm_id) ||
      farm.grid_size_m !== GRID_SIZE_M ||
      (farmData.length_m && farmData.width_m && 
        (farm.cols !== Math.floor(farmData.length_m / GRID_SIZE_M) ||
         farm.rows !== Math.floor(farmData.width_m / GRID_SIZE_M)));
    
    if (needsRegeneration && !hasGeneratedRef.current) {
      hasGeneratedRef.current = true;
      generateNewFarm(farmData);
    }
  }, [farm, generateNewFarm, farmData, isCompleted, gridInsights]);

  const hasResponses = apiResponses.uploadResponse || apiResponses.getGridsResponse;

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-slate-950">
      <div className="flex-1 relative">
        <FarmScene />
        
        {/* Keyboard Controls */}
        <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-sm rounded-lg px-4 py-3 border border-slate-700/50 max-w-xs">
          <p className="text-xs text-slate-300 font-medium mb-1">⌨️ Keyboard Controls</p>
          <p className="text-xs text-slate-400">
            WASD/Arrows: Move • Q/E: Up/Down • J/L: Rotate • I/K: Tilt
          </p>
        </div>
        
        {/* Compare Responses Button */}
        {hasResponses && (
          <button
            onClick={() => setShowCompareModal(true)}
            className="absolute bottom-4 left-4 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors flex items-center gap-2 shadow-lg"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Compare Responses
          </button>
        )}
      </div>
      <div className="w-96 flex-shrink-0">
        <InfoPanel />
      </div>
      
      {/* Compare Modal */}
      <CompareResponsesModal 
        isOpen={showCompareModal} 
        onClose={() => setShowCompareModal(false)} 
      />
    </div>
  );
}
