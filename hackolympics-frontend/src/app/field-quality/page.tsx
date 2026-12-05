'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function FieldQualityPage() {
  const farmId = 'demo-farm-123';
  const [loading, setLoading] = useState(false);
  const [fieldData, setFieldData] = useState<any>(null);
  const router = useRouter();

  const fetchFieldQualityData = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8000/api/farms/${farmId}/field-quality`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setFieldData(data);
      } else {
        alert('Failed to fetch field quality data');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error fetching field quality data');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 text-green-800';
    if (score >= 60) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Link href="/" className="text-cyan-400 hover:text-cyan-300 mb-4 inline-block transition-colors">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-100 mt-4">Field Quality Assessment</h1>
          <p className="text-gray-400 mt-2">Comprehensive field health analysis and quality metrics</p>
        </div>

        {/* Auto-load Data */}
        {!fieldData && !loading && (
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6 mb-6">
            <button
              onClick={fetchFieldQualityData}
              className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-lg hover:from-cyan-600 hover:to-cyan-700 transition-all duration-300 shadow-lg shadow-cyan-400/25 hover:shadow-cyan-400/40"
            >
              Assess Field Quality
            </button>
          </div>
        )}

        {loading && (
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6 mb-6">
            <div className="text-center text-gray-300">Assessing field quality...</div>
          </div>
        )}

        {/* Results */}
        {fieldData && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Overall Score Card */}
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6">
              <h2 className="text-xl font-semibold mb-4 text-cyan-100">Overall Score</h2>
              <div className="text-center">
                <div className={`text-6xl font-bold mb-2 ${getScoreColor(fieldData.overall_score)} rounded-full w-32 h-32 mx-auto flex items-center justify-center shadow-lg shadow-cyan-400/50`}>
                  {fieldData.overall_score}
                </div>
                <p className="text-gray-300">Field Health Score</p>
                <p className="text-sm text-gray-400 mt-2">Assessed: {fieldData.assessment_date}</p>
              </div>
            </div>

            {/* Metrics Card */}
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6">
              <h2 className="text-xl font-semibold mb-4 text-cyan-100">Quality Metrics</h2>
              
              <div className="space-y-3">
                {Object.entries(fieldData.metrics).map(([key, value]: [string, any]) => (
                  <div key={key} className="flex justify-between items-center">
                    <span className="text-sm font-medium capitalize text-gray-300">
                      {key.replace('_', ' ')}:
                    </span>
                    <span className={`px-2 py-1 rounded text-sm ${getScoreColor(value)}`}>
                      {value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Issues Card */}
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6">
              <h2 className="text-xl font-semibold mb-4 text-cyan-100">Identified Issues</h2>
              
              {fieldData.issues && fieldData.issues.length > 0 ? (
                <div className="space-y-3">
                  {fieldData.issues.map((issue: any, index: number) => (
                    <div key={index} className="p-3 bg-gray-800/50 border border-gray-600/50 rounded-lg">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium text-gray-100">{issue.type}</span>
                        <span className={`px-2 py-1 rounded text-xs ${getSeverityColor(issue.severity)}`}>
                          {issue.severity}
                        </span>
                      </div>
                      <div className="text-xs text-gray-400">
                        Area: {issue.area}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-cyan-400 text-sm">No critical issues detected</p>
              )}
            </div>
          </div>
        )}

        {/* Recommendations */}
        {fieldData && fieldData.recommendations && (
          <div className="mt-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6">
            <h2 className="text-xl font-semibold mb-4 text-cyan-100">Recommendations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {fieldData.recommendations.map((rec: string, index: number) => (
                <div key={index} className="p-3 bg-cyan-900/20 border border-cyan-400/20 rounded-lg">
                  <p className="text-sm text-gray-300">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upload Section */}
        <div className="mt-8 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-100">Upload Field Images</h2>
          <p className="text-gray-300 mb-4">Upload field images for detailed quality analysis</p>
          <button
            onClick={() => router.push('/')}
            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-lg hover:from-cyan-600 hover:to-cyan-700 transition-all duration-300 shadow-lg shadow-cyan-400/25 hover:shadow-cyan-400/40"
          >
            Go to Image Upload
          </button>
        </div>
      </div>
    </main>
  );
}
