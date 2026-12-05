'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function FertilizerAnalysisPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [fertilizerData, setFertilizerData] = useState<any>(null);

  useEffect(() => {
    fetchFertilizerAnalysis();
  }, []);

  const fetchFertilizerAnalysis = async () => {
    try {
      // Simulate AI analysis of soil image
      setTimeout(() => {
        const mockAnalysis = {
          soil_analysis: {
            soil_type: "Clay Loam",
            soil_color: "Dark Brown",
            texture: "Fine to Medium",
            ph_level: 6.5,
            nitrogen_level: "Low",
            phosphorus_level: "Medium",
            potassium_level: "Low",
            organic_matter: 3.2,
            drainage: "Good",
            water_retention: "High"
          },
          recommendations: [
            {
              fertilizer_type: "NPK 20-20-20",
              amount_kg_per_hectare: 150,
              application_method: "Broadcast",
              timing: "Before planting",
              duration: "Single application",
              purpose: "Balanced nutrition for initial growth",
              cost_per_hectare: 2500
            },
            {
              fertilizer_type: "Urea 46-0-0",
              amount_kg_per_hectare: 80,
              application_method: "Top dressing",
              timing: "3 weeks after planting",
              duration: "Split into 2 applications",
              purpose: "Nitrogen boost for vegetative growth",
              cost_per_hectare: 1200
            },
            {
              fertilizer_type: "Muriate of Potash 0-0-60",
              amount_kg_per_hectare: 60,
              application_method: "Side dressing",
              timing: "6 weeks after planting",
              duration: "Single application",
              purpose: "Potassium for fruit development",
              cost_per_hectare: 1800
            }
          ],
          application_schedule: {
            total_duration: "8-10 weeks",
            frequency: "Every 2-3 weeks",
            best_time: "Early morning (6-8 AM)",
            weather_considerations: "Avoid application before heavy rain"
          },
          soil_health_score: 72,
          deficiencies: ["Nitrogen", "Potassium"],
          suitable_crops: ["Wheat", "Rice", "Maize", "Soybean"],
          total_cost_per_hectare: 5500,
          estimated_yield_increase: "25-30%"
        };
        setFertilizerData(mockAnalysis);
        setLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Low': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'High': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 text-green-800';
    if (score >= 60) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-100 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-12">
            <div className="text-2xl text-gray-600">Analyzing soil image...</div>
            <div className="mt-4">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
            </div>
            <div className="mt-4 text-gray-500">AI is identifying soil type and nutrient levels</div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Link href="/fertilizer" className="text-emerald-400 hover:text-emerald-300 mb-4 inline-block transition-colors">
            ← Back to Soil Upload
          </Link>
          <h1 className="text-4xl font-bold text-[#ededed] mt-4">Fertilizer Analysis Results</h1>
          <p className="text-gray-400 mt-2">AI-powered soil analysis and fertilizer recommendations</p>
        </div>

        {/* Soil Health Score */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-6">
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-4 text-[#ededed]">Soil Health Score</h2>
            <div className={`text-6xl font-bold mb-2 ${getScoreColor(fertilizerData.soil_health_score)} rounded-full w-32 h-32 mx-auto flex items-center justify-center`}>
              {fertilizerData.soil_health_score}
            </div>
            <p className="text-gray-400">Overall soil quality assessment</p>
          </div>
        </div>

        {/* Soil Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-[#ededed]">Soil Analysis</h2>
            
            <div className="space-y-4">
              <div className="p-3 bg-gray-800 rounded-lg">
                <span className="font-medium block mb-1 text-gray-300">Soil Type:</span>
                <span className="text-lg font-semibold text-emerald-400">{fertilizerData.soil_analysis.soil_type}</span>
              </div>
              
              <div className="p-3 bg-gray-800 rounded-lg">
                <span className="font-medium block mb-1 text-gray-300">Soil Color:</span>
                <span className="text-[#ededed]">{fertilizerData.soil_analysis.soil_color}</span>
              </div>
              
              <div className="p-3 bg-gray-800 rounded-lg">
                <span className="font-medium block mb-1 text-gray-300">Texture:</span>
                <span className="text-[#ededed]">{fertilizerData.soil_analysis.texture}</span>
              </div>
              
              <div className="p-3 bg-gray-800 rounded-lg">
                <span className="font-medium block mb-1 text-gray-300">pH Level:</span>
                <span className="text-lg font-semibold text-[#ededed]">{fertilizerData.soil_analysis.ph_level}</span>
              </div>
              
              <div className="p-3 bg-gray-800 rounded-lg">
                <span className="font-medium block mb-1 text-gray-300">Organic Matter:</span>
                <span className="text-[#ededed]">{fertilizerData.soil_analysis.organic_matter}%</span>
              </div>
              
              <div className="p-3 bg-gray-800 rounded-lg">
                <span className="font-medium block mb-1 text-gray-300">Drainage:</span>
                <span className="text-[#ededed]">{fertilizerData.soil_analysis.drainage}</span>
              </div>
              
              <div className="p-3 bg-gray-800 rounded-lg">
                <span className="font-medium block mb-1 text-gray-300">Water Retention:</span>
                <span className="text-[#ededed]">{fertilizerData.soil_analysis.water_retention}</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-[#ededed]">Nutrient Levels</h2>
            
            <div className="space-y-4">
              <div className="p-3 bg-gray-800 rounded-lg">
                <span className="font-medium block mb-1 text-gray-300">Nitrogen Level:</span>
                <span className={`px-3 py-1 rounded text-sm font-medium ${getLevelColor(fertilizerData.soil_analysis.nitrogen_level)}`}>
                  {fertilizerData.soil_analysis.nitrogen_level}
                </span>
              </div>
              
              <div className="p-3 bg-gray-800 rounded-lg">
                <span className="font-medium block mb-1 text-gray-300">Phosphorus Level:</span>
                <span className={`px-3 py-1 rounded text-sm font-medium ${getLevelColor(fertilizerData.soil_analysis.phosphorus_level)}`}>
                  {fertilizerData.soil_analysis.phosphorus_level}
                </span>
              </div>
              
              <div className="p-3 bg-gray-800 rounded-lg">
                <span className="font-medium block mb-1 text-gray-300">Potassium Level:</span>
                <span className={`px-3 py-1 rounded text-sm font-medium ${getLevelColor(fertilizerData.soil_analysis.potassium_level)}`}>
                  {fertilizerData.soil_analysis.potassium_level}
                </span>
              </div>
              
              {fertilizerData.deficiencies.length > 0 && (
                <div className="p-3 bg-red-900/30 border border-red-800 rounded-lg">
                  <span className="font-medium block mb-2 text-red-400">Nutrient Deficiencies:</span>
                  <div className="flex flex-wrap gap-2">
                    {fertilizerData.deficiencies.map((deficiency: string, index: number) => (
                      <span key={index} className="px-2 py-1 bg-red-900 text-red-300 rounded text-sm">
                        {deficiency}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Fertilizer Recommendations */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-[#ededed]">Fertilizer Recommendations</h2>
          
          <div className="space-y-4">
            {fertilizerData.recommendations.map((rec: any, index: number) => (
              <div key={index} className="border border-gray-700 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-emerald-400">{rec.fertilizer_type}</h3>
                    <p className="text-sm text-gray-400">{rec.purpose}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-emerald-400">₹{rec.cost_per_hectare}</div>
                    <div className="text-xs text-gray-500">per hectare</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Amount:</span>
                    <span className="font-medium text-[#ededed]">{rec.amount_kg_per_hectare} kg/ha</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Method:</span>
                    <span className="font-medium text-[#ededed]">{rec.application_method}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Timing:</span>
                    <span className="font-medium text-[#ededed]">{rec.timing}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Duration:</span>
                    <span className="font-medium text-[#ededed]">{rec.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application Schedule */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-[#ededed]">Application Schedule</h2>
            
            <div className="space-y-3">
              <div className="p-3 bg-gray-800 rounded-lg">
                <span className="font-medium block mb-1 text-gray-300">Total Duration:</span>
                <span className="text-[#ededed]">{fertilizerData.application_schedule.total_duration}</span>
              </div>
              
              <div className="p-3 bg-gray-800 rounded-lg">
                <span className="font-medium block mb-1 text-gray-300">Frequency:</span>
                <span className="text-[#ededed]">{fertilizerData.application_schedule.frequency}</span>
              </div>
              
              <div className="p-3 bg-gray-800 rounded-lg">
                <span className="font-medium block mb-1 text-gray-300">Best Time:</span>
                <span className="text-[#ededed]">{fertilizerData.application_schedule.best_time}</span>
              </div>
              
              <div className="p-3 bg-yellow-900/30 border border-yellow-800 rounded-lg">
                <span className="font-medium block mb-1 text-gray-300">Weather Considerations:</span>
                <span className="text-sm text-[#ededed]">{fertilizerData.application_schedule.weather_considerations}</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-[#ededed]">Expected Benefits</h2>
            
            <div className="space-y-4">
              <div className="p-4 bg-green-900/30 border border-green-800 rounded-lg">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400 mb-2">
                    {fertilizerData.estimated_yield_increase}
                  </div>
                  <p className="text-sm text-gray-300">Estimated Yield Increase</p>
                </div>
              </div>
              
              <div className="p-4 bg-blue-900/30 border border-blue-800 rounded-lg">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">
                    ₹{fertilizerData.total_cost_per_hectare}
                  </div>
                  <p className="text-sm text-gray-300">Total Cost per Hectare</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Suitable Crops */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-[#ededed]">Recommended Crops for This Soil</h2>
          
          <div className="flex flex-wrap gap-3">
            {fertilizerData.suitable_crops.map((crop: string, index: number) => (
              <div key={index} className="px-4 py-2 bg-emerald-900 text-emerald-300 rounded-full">
                {crop}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
