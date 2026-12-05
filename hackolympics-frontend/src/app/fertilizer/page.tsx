'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function FertilizerPage() {
  const [farmId] = useState('demo-farm-123');
  const [soilImage, setSoilImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
      }
      
      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert('Image size should be less than 10MB');
        return;
      }

      setSoilImage(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!soilImage) {
      alert('Please upload a soil image first');
      return;
    }

    setLoading(true);
    
    // Simulate image upload and analysis
    setTimeout(() => {
      router.push('/fertilizer/analysis');
      setLoading(false);
    }, 2000);
  };

  const removeImage = () => {
    setSoilImage(null);
    setImagePreview('');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Link href="/" className="text-emerald-400 hover:text-emerald-300 mb-4 inline-block transition-colors">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-100 mt-4">Fertilizer Management</h1>
          <p className="text-gray-400 mt-2">Upload soil image for AI-powered fertilizer recommendations</p>
        </div>

        {/* Soil Image Upload */}
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-emerald-100">Soil Image Analysis</h2>
          
          {!imagePreview ? (
            <div className="border-2 border-dashed border-gray-600/50 rounded-lg p-8 text-center hover:border-emerald-400/50 transition-colors">
              <div className="mb-4">
                <svg className="w-16 h-16 mx-auto text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              
              <label className="cursor-pointer">
                <span className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">Click to upload soil image</span>
                <span className="text-gray-400"> or drag and drop</span>
                <p className="text-sm text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </label>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Soil sample"
                  className="w-full h-64 object-cover rounded-lg"
                />
                <button
                  onClick={removeImage}
                  className="absolute top-2 right-2 bg-rose-500/80 backdrop-blur-sm text-white p-2 rounded-full hover:bg-rose-600 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-emerald-900/30 border border-emerald-400/30 rounded-lg">
                <div>
                  <p className="text-sm text-emerald-300 font-medium">Soil image uploaded successfully</p>
                  <p className="text-xs text-emerald-400">Ready for AI analysis</p>
                </div>
                <div className="text-emerald-400">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Analysis Button */}
        {soilImage && (
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6 mb-6">
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg hover:from-emerald-600 hover:to-emerald-700 disabled:bg-gray-700 disabled:text-gray-400 transition-all duration-300 shadow-lg shadow-emerald-400/25 hover:shadow-emerald-400/40 disabled:shadow-none"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Analyzing soil image...
                </div>
              ) : (
                'Analyze Soil & Get Fertilizer Recommendations'
              )}
            </button>
          </div>
        )}

        {/* Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-emerald-900/30 to-emerald-800/30 backdrop-blur-sm border border-emerald-400/30 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-emerald-400/25">
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-400/50 mr-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-emerald-100">AI Soil Analysis</h3>
            </div>
            <p className="text-gray-300">
              Advanced computer vision analyzes soil texture, color, and composition to determine soil type.
            </p>
          </div>

          <div className="bg-gradient-to-br from-teal-900/30 to-teal-800/30 backdrop-blur-sm border border-teal-400/30 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-teal-400/25">
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center shadow-lg shadow-teal-400/50 mr-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-teal-100">Detailed Analysis</h3>
            </div>
            <p className="text-gray-300">
              Get comprehensive soil analysis including type, pH level, nutrient deficiencies, and fertilizer recommendations.
            </p>
          </div>

          <div className="bg-gradient-to-br from-cyan-900/30 to-cyan-800/30 backdrop-blur-sm border border-cyan-400/30 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-cyan-400/25">
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full flex items-center justify-center shadow-lg shadow-cyan-400/50 mr-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-cyan-100">Actionable Insights</h3>
            </div>
            <p className="text-gray-300">
              Receive specific fertilizer recommendations with quantities, timing, and application methods for optimal crop growth.
            </p>
          </div>
        </div>

        {/* Guidelines */}
        <div className="mt-8 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-100">Soil Image Guidelines</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-emerald-100 mb-2">✅ Best Practices</h3>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Take photos in natural daylight</li>
                <li>• Include soil texture and color</li>
                <li>• Capture from multiple angles if possible</li>
                <li>• Ensure clear, focused images</li>
                <li>• Include a size reference (coin or ruler)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-rose-100 mb-2">❌ Avoid</h3>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Dark or blurry images</li>
                <li>• Images with shadows covering soil</li>
                <li>• Mixed soil types in one photo</li>
                <li>• Wet or waterlogged soil</li>
                <li>• Images with debris or vegetation</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
