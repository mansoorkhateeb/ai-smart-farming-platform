'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function PestDetectionPage() {
  const [farmId] = useState('demo-farm-123');
  const [loading, setLoading] = useState(false);
  const [pestData, setPestData] = useState<any>(null);
  const [selectedCity, setSelectedCity] = useState('');
  const [currentLocation, setCurrentLocation] = useState<{lat: number, lng: number} | null>(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState('');
  const router = useRouter();

  // Major cities list
  const cities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 
    'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur',
    'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Pimpri-Chinchwad',
    'Patna', 'Vadodara', 'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik',
    'Faridabad', 'Meerut', 'Rajkot', 'Kalyan-Dombivali', 'Vasai-Virar',
    'Varanasi', 'Srinagar', 'Dhanbad', 'Jodhpur', 'Amritsar', 'Raipur'
  ];

  // Get current location
  const getCurrentLocation = () => {
    setLocationLoading(true);
    setLocationError('');

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser');
      setLocationLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCurrentLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setLocationLoading(false);
        
        // Get city name from coordinates (using reverse geocoding)
        getCityFromCoordinates(position.coords.latitude, position.coords.longitude);
      },
      (error) => {
        setLocationError('Unable to retrieve your location. Please enable location services.');
        setLocationLoading(false);
      }
    );
  };

  // Get city name from coordinates (mock implementation)
  const getCityFromCoordinates = async (lat: number, lng: number) => {
    // Mock city detection based on coordinates
    // In real app, you'd use Google Maps API or similar
    const mockCities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai'];
    const randomCity = mockCities[Math.floor(Math.random() * mockCities.length)];
    setSelectedCity(randomCity);
  };

  const fetchPestData = async () => {
    if (!selectedCity && !currentLocation) {
      alert('Please select a city or enable location services');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8000/api/farms/${farmId}/pest-detection`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          city: selectedCity,
          location: currentLocation
        }),
      });
      
      if (response.ok) {
        const data = await response.json();
        setPestData(data);
      } else {
        alert('Failed to fetch pest detection data');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error fetching pest detection data');
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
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
          <Link href="/" className="text-rose-400 hover:text-rose-300 mb-4 inline-block transition-colors">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-100 mt-4">Pest Detection</h1>
          <p className="text-gray-400 mt-2">AI-powered pest identification and treatment recommendations</p>
        </div>

        {/* Location Selection */}
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-rose-100">Select Location</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* City Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Choose City
              </label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-3 py-2 bg-gray-800/50 border border-gray-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 text-gray-100"
              >
                <option value="">Select a city...</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Current Location */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Current Location
              </label>
              <div className="flex gap-2">
                <button
                  onClick={getCurrentLocation}
                  disabled={locationLoading}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 disabled:bg-gray-700 disabled:text-gray-400 transition-all duration-300 shadow-lg shadow-blue-400/25 hover:shadow-blue-400/40 disabled:shadow-none"
                >
                  {locationLoading ? 'Getting Location...' : '📍 Use Current Location'}
                </button>
              </div>
              
              {currentLocation && (
                <div className="mt-2 p-2 bg-emerald-900/30 border border-emerald-400/30 rounded text-sm text-emerald-300">
                  📍 Location detected: {currentLocation.lat.toFixed(4)}, {currentLocation.lng.toFixed(4)}
                </div>
              )}
              
              {locationError && (
                <div className="mt-2 p-2 bg-rose-900/30 border border-rose-400/30 rounded text-sm text-rose-300">
                  ❌ {locationError}
                </div>
              )}
            </div>
          </div>

          {/* Selected City Display */}
          {selectedCity && (
            <div className="mt-4 p-3 bg-blue-900/30 border border-blue-400/30 rounded-lg">
              <span className="text-blue-300 font-medium">
                📍 Selected Location: {selectedCity}
              </span>
            </div>
          )}
        </div>

        {/* Auto-load Data */}
        {!pestData && !loading && (
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6 mb-6">
            <button
              onClick={fetchPestData}
              className="w-full px-6 py-3 bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-lg hover:from-rose-600 hover:to-rose-700 transition-all duration-300 shadow-lg shadow-rose-400/25 hover:shadow-rose-400/40"
            >
              Scan for Pests
            </button>
          </div>
        )}

        {loading && (
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6 mb-6">
            <div className="text-center text-gray-300">Scanning for pests...</div>
          </div>
        )}

        {/* Results */}
        {pestData && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Overall Risk Card */}
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6">
              <h2 className="text-xl font-semibold mb-4 text-rose-100">Overall Risk Assessment</h2>
              
              <div className="space-y-4">
                <div className="p-4 bg-gray-800/50 border border-gray-600/50 rounded-lg">
                  <span className="font-medium block mb-2 text-gray-300">Risk Level:</span>
                  <span className={`px-3 py-2 rounded text-lg font-medium ${getRiskColor(pestData.overall_risk)}`}>
                    {pestData.overall_risk}
                  </span>
                </div>
                
                <div className="p-3 bg-gray-800/50 border border-gray-600/50 rounded-lg">
                  <span className="font-medium block mb-1 text-gray-300">Last Scan:</span>
                  <span className="text-gray-300">{pestData.scan_date}</span>
                </div>
                
                <div className="p-3 bg-blue-900/30 border border-blue-400/30 rounded-lg">
                  <span className="font-medium block mb-2 text-blue-300">Pests Detected:</span>
                  <span className="text-2xl font-bold text-rose-400">
                    {pestData.pests_detected.length}
                  </span>
                </div>

                {selectedCity && (
                  <div className="p-3 bg-purple-900/30 border border-purple-400/30 rounded-lg">
                    <span className="font-medium block mb-1 text-purple-300">Location:</span>
                    <span className="text-gray-300">{selectedCity}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Detected Pests Card */}
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6">
              <h2 className="text-xl font-semibold mb-4 text-rose-100">Detected Pests</h2>
              
              {pestData.pests_detected.length > 0 ? (
                <div className="space-y-4">
                  {pestData.pests_detected.map((pest: any, index: number) => (
                    <div key={index} className="p-4 bg-gray-800/50 border border-gray-600/50 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-medium text-lg text-gray-100">{pest.pest_type}</span>
                        <span className={`px-2 py-1 rounded text-sm ${getSeverityColor(pest.severity)}`}>
                          {pest.severity}
                        </span>
                      </div>
                      
                      <div className="text-sm text-gray-300 space-y-1">
                        <div>Affected Area: <span className="font-medium">{pest.affected_area_percent}%</span></div>
                        <div>Location: <span className="font-medium">{pest.location}</span></div>
                        <div>Treatment: <span className="font-medium text-emerald-400">{pest.treatment}</span></div>
                        <div>Urgency: <span className="font-medium text-orange-400">{pest.urgency}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-emerald-400 text-lg font-medium mb-2">✅ No Pests Detected</div>
                  <p className="text-gray-300">Your farm is currently pest-free</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Prevention Measures */}
        {pestData && pestData.prevention_measures && (
          <div className="mt-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6">
            <h2 className="text-xl font-semibold mb-4 text-rose-100">Prevention Measures</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pestData.prevention_measures.map((measure: string, index: number) => (
                <div key={index} className="p-3 bg-emerald-900/20 border border-emerald-400/20 rounded-lg">
                  <p className="text-sm text-gray-300">{measure}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upload Section */}
        <div className="mt-8 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-100">Upload Crop Images</h2>
          <p className="text-gray-300 mb-4">Upload crop images for AI pest detection analysis</p>
          <div className="flex gap-4">
            <button
              onClick={() => router.push('/')}
              className="px-4 py-2 bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-lg hover:from-rose-600 hover:to-rose-700 transition-all duration-300 shadow-lg shadow-rose-400/25 hover:shadow-rose-400/40"
            >
              Go to Image Upload
            </button>
            <button
              onClick={() => router.push('/')}
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg shadow-blue-400/25 hover:shadow-blue-400/40"
            >
              Disease Detection
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
