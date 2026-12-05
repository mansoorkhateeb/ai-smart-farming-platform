'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

export default function IrrigationAnalysisPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [fieldSize] = useState(searchParams.get('fieldSize') || '1');
  const [loading, setLoading] = useState(true);
  const [irrigationData, setIrrigationData] = useState<any>(null);
  const [showHumidity, setShowHumidity] = useState(true);
  const [showWaterPerHectare, setShowWaterPerHectare] = useState(true);

  useEffect(() => {
    fetchIrrigationData();
  }, [fieldSize]);

  const fetchIrrigationData = async () => {
    try {
      setLoading(true);
      // Simulate API call with mock data based on field size
      setTimeout(() => {
        // Base values
        const baseWaterPerHectare = Math.round(1500 + Math.random() * 500); // L/ha
        const scaledWaterPerHectare = baseWaterPerHectare * 100; // multiply by 100 as requested
        const totalWaterRequired = Math.round(scaledWaterPerHectare * parseFloat(fieldSize));
        const scheduleBaseAmounts = [1200, 1100, 1300].map(v => v * 100); // multiply schedule amounts by 100

        const mockData = {
          field_size: parseFloat(fieldSize),
          recommendations: {
            irrigation_needed: true,
            duration_minutes: Math.round(30 + parseFloat(fieldSize) * 5),
            // multiply water amount by 100
            water_amount_liters: Math.round((800 + parseFloat(fieldSize) * 150) * 100),
            frequency: "Every 2-3 days",
            best_time: "Early morning (6-8 AM)",
            soil_moisture_level: Math.round(35 + Math.random() * 20),
            weather_adjustment: "Normal schedule"
          },
          zones: [
            { zone_id: 1, needs_water: true, priority: "High", area_hectares: (parseFloat(fieldSize) * 0.4).toFixed(1) },
            { zone_id: 2, needs_water: false, priority: "Low", area_hectares: (parseFloat(fieldSize) * 0.3).toFixed(1) },
            { zone_id: 3, needs_water: true, priority: "Medium", area_hectares: (parseFloat(fieldSize) * 0.3).toFixed(1) }
          ],
          environmental_data: {
            current_humidity: Math.round(45 + Math.random() * 25),
            temperature: Math.round(25 + Math.random() * 10),
            rainfall_forecast: Math.round(Math.random() * 20),
            wind_speed: Math.round(5 + Math.random() * 10)
          },
          water_analysis: {
            water_per_hectare: scaledWaterPerHectare,
            total_water_required: totalWaterRequired,
            efficiency_score: Math.round(75 + Math.random() * 20),
            cost_estimate: Math.round(parseFloat(fieldSize) * 500 + Math.random() * 1000)
          },
          schedule: [
            { day: "Today", time: "6:00 AM", duration: "45 min", amount: `${scheduleBaseAmounts[0]}L` },
            { day: "Tomorrow", time: "6:30 AM", duration: "40 min", amount: `${scheduleBaseAmounts[1]}L` },
            { day: "Day 3", time: "6:00 AM", duration: "50 min", amount: `${scheduleBaseAmounts[2]}L` }
          ]
        };
        console.log('Generated mockData:', mockData);
        setIrrigationData(mockData);
        setLoading(false);
      }, 1500);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  const getHumidityColor = (level: number) => {
    if (level >= 70) return 'bg-blue-100 text-blue-800';
    if (level >= 50) return 'bg-green-100 text-green-800';
    if (level >= 30) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const getWaterLevelColor = (level: number) => {
    if (level >= 2000) return 'bg-blue-100 text-blue-800';
    if (level >= 1500) return 'bg-green-100 text-green-800';
    if (level >= 1000) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-100 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-12">
            <div className="text-2xl text-gray-600">Analyzing your irrigation needs...</div>
            <div className="mt-4">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Link href="/irrigation" className="text-teal-400 hover:text-teal-300 mb-4 inline-block transition-colors">
            ← Back to Irrigation Setup
          </Link>
          <h1 className="text-4xl font-bold text-[#ededed] mt-4">Irrigation Analysis Dashboard</h1>
          <p className="text-gray-400 mt-2">Detailed recommendations for {fieldSize} hectares</p>
        </div>

        {/* Toggle Options */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 mb-6">
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={showHumidity}
                onChange={(e) => setShowHumidity(e.target.checked)}
                className="mr-2"
              />
              <span className="text-sm font-medium text-[#ededed]">Show Humidity Data</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={showWaterPerHectare}
                onChange={(e) => setShowWaterPerHectare(e.target.checked)}
                className="mr-2"
              />
              <span className="text-sm font-medium text-[#ededed]">Show Water Per Hectare</span>
            </label>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
            <div className="text-sm text-gray-400 mb-1">Field Size</div>
            <div className="text-2xl font-bold text-[#ededed]">{fieldSize} ha</div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
            <div className="text-sm text-gray-400 mb-1">Total Water Required</div>
            <div className="text-2xl font-bold text-blue-400">{irrigationData.water_analysis.total_water_required}L</div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
            <div className="text-sm text-gray-400 mb-1">Irrigation Duration</div>
            <div className="text-2xl font-bold text-green-400">{irrigationData.recommendations.duration_minutes} min</div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
            <div className="text-sm text-gray-400 mb-1">Estimated Cost</div>
            <div className="text-2xl font-bold text-purple-400">₹{irrigationData.water_analysis.cost_estimate}</div>
          </div>
        </div>

        {/* Environmental Conditions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Humidity & Weather */}
          {showHumidity && (
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4 text-[#ededed]">Environmental Conditions</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-800 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Current Humidity</div>
                  <div className={`text-2xl font-bold ${getHumidityColor(irrigationData.environmental_data.current_humidity)}`}>
                    {irrigationData.environmental_data.current_humidity}%
                  </div>
                </div>
                
                <div className="p-4 bg-gray-800 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Temperature</div>
                  <div className="text-2xl font-bold text-orange-400">
                    {irrigationData.environmental_data.temperature}°C
                  </div>
                </div>
                
                <div className="p-4 bg-gray-800 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Rainfall Forecast</div>
                  <div className="text-2xl font-bold text-green-400">
                    {irrigationData.environmental_data.rainfall_forecast}mm
                  </div>
                </div>
                
                <div className="p-4 bg-gray-800 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Wind Speed</div>
                  <div className="text-2xl font-bold text-gray-400">
                    {irrigationData.environmental_data.wind_speed} km/h
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Water Analysis */}
          {showWaterPerHectare && (
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4 text-[#ededed]">Water Analysis</h2>
              
              <div className="space-y-4">
                <div className="p-4 bg-gray-800 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Water Per Hectare</div>
                  <div className={`text-2xl font-bold ${getWaterLevelColor(irrigationData.water_analysis.water_per_hectare)}`}>
                    {irrigationData.water_analysis.water_per_hectare}L/ha
                  </div>
                </div>
                
                <div className="p-4 bg-gray-800 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Efficiency Score</div>
                  <div className="text-2xl font-bold text-green-400">
                    {irrigationData.water_analysis.efficiency_score}%
                  </div>
                </div>
                
                <div className="p-4 bg-gray-800 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Soil Moisture Level</div>
                  <div className="text-2xl font-bold text-purple-400">
                    {irrigationData.recommendations.soil_moisture_level}%
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Zone Analysis */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-[#ededed]">Zone Analysis</h2>
          
          <div className="space-y-3">
            {irrigationData.zones.map((zone: any) => (
              <div key={zone.zone_id} className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="text-lg font-medium text-[#ededed]">Zone {zone.zone_id}</div>
                  <div className="text-sm text-gray-400">{zone.area_hectares} ha</div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    zone.needs_water 
                      ? 'bg-blue-900 text-blue-300' 
                      : 'bg-gray-700 text-gray-300'
                  }`}>
                    {zone.needs_water ? 'Needs Water' : 'OK'}
                  </span>
                  
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    zone.priority === 'High' ? 'bg-red-900 text-red-300' :
                    zone.priority === 'Medium' ? 'bg-yellow-900 text-yellow-300' :
                    'bg-green-900 text-green-300'
                  }`}>
                    {zone.priority} Priority
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Irrigation Schedule */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-[#ededed]">Irrigation Schedule</h2>
          
          <div className="space-y-3">
            {irrigationData.schedule.map((item: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="font-medium text-[#ededed]">{item.day}</div>
                  <div className="text-sm text-gray-400">{item.time}</div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-gray-400">Duration: {item.duration}</div>
                  <div className="text-sm font-medium text-blue-400">Amount: {item.amount}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations Summary */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-[#ededed]">Recommendations Summary</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-green-900/30 border border-green-800 rounded-lg">
              <h3 className="font-medium text-green-400 mb-2">✅ Best Practices</h3>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Irrigate during early morning hours</li>
                <li>• Monitor soil moisture regularly</li>
                <li>• Adjust schedule based on rainfall</li>
              </ul>
            </div>
            
            <div className="p-4 bg-yellow-900/30 border border-yellow-800 rounded-lg">
              <h3 className="font-medium text-yellow-400 mb-2">⚠️ Important Notes</h3>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Zone 1 requires immediate attention</li>
                <li>• Weather may affect schedule</li>
                <li>• Consider drought-resistant crops</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
