'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function IrrigationPage() {
  const [farmId] = useState('demo-farm-123');
  const [fieldSize, setFieldSize] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleGetRecommendations = async () => {
    if (!fieldSize || parseFloat(fieldSize) <= 0) {
      alert('Please enter a valid field size');
      return;
    }

    setLoading(true);
    
    // Store field size and navigate to analysis page
    setTimeout(() => {
      router.push(`/irrigation/analysis?fieldSize=${encodeURIComponent(fieldSize)}`);
      setLoading(false);
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Link href="/" className="text-teal-400 hover:text-teal-300 mb-4 inline-block transition-colors">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-100 mt-4">Irrigation Management</h1>
          <p className="text-gray-400 mt-2">Smart water management recommendations for your farm</p>
        </div>

        {/* Field Information */}
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-teal-100">Field Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Field Size (in hectares)
              </label>
              <input
                type="number"
                value={fieldSize}
                onChange={(e) => setFieldSize(e.target.value)}
                className="w-full px-3 py-2 bg-gray-800/50 border border-gray-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400 text-gray-100 placeholder-gray-400"
                placeholder="Enter field size in hectares"
                min="0.1"
                step="0.1"
              />
              <p className="text-sm text-gray-400 mt-1">
                Example: 5.5 for 5.5 hectares
              </p>
            </div>

            <div className="flex items-end">
              <button
                onClick={handleGetRecommendations}
                disabled={loading || !fieldSize}
                className="w-full px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-lg hover:from-teal-600 hover:to-teal-700 disabled:bg-gray-700 disabled:text-gray-400 transition-all duration-300 shadow-lg shadow-teal-400/25 hover:shadow-teal-400/40 disabled:shadow-none"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Analyzing...
                  </div>
                ) : (
                  'Get Irrigation Recommendations'
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-teal-900/30 to-teal-800/30 backdrop-blur-sm border border-teal-400/30 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-teal-400/25">
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center shadow-lg shadow-teal-400/50 mr-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-teal-100">Smart Analysis</h3>
            </div>
            <p className="text-gray-300">
              Get personalized irrigation recommendations based on your field size, soil type, and weather conditions.
            </p>
          </div>

          <div className="bg-gradient-to-br from-emerald-900/30 to-emerald-800/30 backdrop-blur-sm border border-emerald-400/30 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-emerald-400/25">
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-400/50 mr-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-emerald-100">Real-time Data</h3>
            </div>
            <p className="text-gray-300">
              Monitor humidity levels and water requirements per hectare with live weather integration.
            </p>
          </div>

          <div className="bg-gradient-to-br from-cyan-900/30 to-cyan-800/30 backdrop-blur-sm border border-cyan-400/30 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-cyan-400/25">
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full flex items-center justify-center shadow-lg shadow-cyan-400/50 mr-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-cyan-100">Detailed Dashboard</h3>
            </div>
            <p className="text-gray-300">
              View comprehensive analytics with charts and actionable insights for optimal water management.
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-8 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-100">Why Smart Irrigation?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-teal-900/20 rounded-lg border border-teal-400/20">
              <div className="text-3xl font-bold text-teal-400 mb-2">30%</div>
              <p className="text-sm text-gray-300">Water Savings</p>
            </div>
            <div className="text-center p-4 bg-emerald-900/20 rounded-lg border border-emerald-400/20">
              <div className="text-3xl font-bold text-emerald-400 mb-2">25%</div>
              <p className="text-sm text-gray-300">Yield Increase</p>
            </div>
            <div className="text-center p-4 bg-cyan-900/20 rounded-lg border border-cyan-400/20">
              <div className="text-3xl font-bold text-cyan-400 mb-2">50%</div>
              <p className="text-sm text-gray-300">Reduced Labor</p>
            </div>
            <div className="text-center p-4 bg-purple-900/20 rounded-lg border border-purple-400/20">
              <div className="text-3xl font-bold text-purple-400 mb-2">24/7</div>
              <p className="text-sm text-gray-300">Monitoring</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
