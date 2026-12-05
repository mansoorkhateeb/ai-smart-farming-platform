'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, Button, Skeleton } from '@/components/ui';
import { analyzeSoilImage, type SoilAnalysisResult } from '@/lib/gemini';
import { useLanguageStore } from '@/store/languageStore';

type FertilizerSuggestion = {
  name: string;
  amount: string;
  priority: 'high' | 'medium' | 'low';
  reason: string;
};

export default function FertilizerPage() {
  const { language } = useLanguageStore();
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SoilAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    
    try {
      const analysisResult = await analyzeSoilImage(image);
      setResult(analysisResult);
    } catch (err) {
      console.error('Analysis failed:', err);
      setError('Failed to analyze image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getStatusStyle = (status: string) => {
    if (status === 'good') return 'bg-emerald-900/50 text-emerald-300';
    if (status === 'moderate') return 'bg-yellow-900/50 text-yellow-300';
    return 'bg-red-900/50 text-red-300';
  };

  const getStatusBarColor = (status: string) => {
    if (status === 'good') return 'bg-emerald-500';
    if (status === 'moderate') return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const buildSoilBasedRecommendations = (analysis: SoilAnalysisResult): FertilizerSuggestion[] => {
    const suggestions: FertilizerSuggestion[] = [];
    const n = analysis.nutrients.nitrogen.level;
    const p = analysis.nutrients.phosphorus.level;
    const k = analysis.nutrients.potassium.level;

    if (n < 55) {
      const qty = Math.max(30, Math.round((65 - n) * 1.4));
      suggestions.push({
        name: 'Urea (46% N)',
        amount: `${qty} kg/ha`,
        priority: n < 40 ? 'high' : 'medium',
        reason: `Nitrogen level is ${n}% and needs correction for vegetative growth.`,
      });
    }

    if (p < 60) {
      const qty = Math.max(35, Math.round((70 - p) * 1.6));
      suggestions.push({
        name: 'Single Super Phosphate (SSP)',
        amount: `${qty} kg/ha`,
        priority: p < 45 ? 'high' : 'medium',
        reason: `Phosphorus level is ${p}%; root and flowering support is needed.`,
      });
    }

    if (k < 60) {
      const qty = Math.max(25, Math.round((70 - k) * 1.3));
      suggestions.push({
        name: 'Muriate of Potash (MOP)',
        amount: `${qty} kg/ha`,
        priority: k < 45 ? 'high' : 'medium',
        reason: `Potassium level is ${k}%; plant strength and stress tolerance can be improved.`,
      });
    }

    if (analysis.organic_matter === 'low') {
      const tonnage = analysis.soil_health_score < 70 ? '3-4 tonnes/ha' : '2-3 tonnes/ha';
      suggestions.push({
        name: 'Vermicompost / FYM',
        amount: tonnage,
        priority: 'high',
        reason: 'Organic matter is low, so carbon and microbial activity should be improved.',
      });
    }

    if (analysis.ph_level < 6.0) {
      suggestions.push({
        name: 'Agricultural Lime',
        amount: '200-300 kg/ha',
        priority: 'medium',
        reason: `Soil pH is ${analysis.ph_level}; lime helps bring pH closer to optimal range.`,
      });
    } else if (analysis.ph_level > 7.4) {
      suggestions.push({
        name: 'Gypsum',
        amount: '250-400 kg/ha',
        priority: 'medium',
        reason: `Soil pH is ${analysis.ph_level}; gypsum helps improve nutrient availability in alkaline soil.`,
      });
    }

    if (suggestions.length === 0) {
      suggestions.push({
        name: 'NPK 19:19:19 (Maintenance Dose)',
        amount: '20-25 kg/ha',
        priority: 'low',
        reason: `Soil health score is ${analysis.soil_health_score}/100 with balanced nutrients; maintenance feeding is sufficient.`,
      });
    }

    return suggestions;
  };

  const t = {
    en: {
      back: 'Back to Dashboard',
      title: 'Fertilizer Analysis',
      subtitle: 'AI-powered soil analysis and fertilizer recommendations using Gemini Vision',
      uploadTitle: 'Upload Soil Image',
      uploadHint: 'Click or drag to upload soil image',
      uploadFormat: 'PNG, JPG up to 10MB',
      analyze: 'Analyze Soil',
      analyzing: 'Analyzing with AI...',
      analyzingProgress: 'Gemini AI is analyzing your soil...',
      analyzeAnother: 'Analyze Another Sample',
      fertilizerType: 'Fertilizer Type',
      quantity: 'Quantity',
      application: 'Application',
    },
    kn: {
      back: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂದಿರುಗಿ',
      title: 'ರಸಗೊಬ್ಬರ ವಿಶ್ಲೇಷಣೆ',
      subtitle: 'Gemini Vision ಬಳಸಿ AI ಆಧಾರಿತ ಮಣ್ಣು ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ರಸಗೊಬ್ಬರ ಶಿಫಾರಸುಗಳು',
      uploadTitle: 'ಮಣ್ಣಿನ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      uploadHint: 'ಮಣ್ಣಿನ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಎಳೆಯಿರಿ',
      uploadFormat: 'PNG, JPG 10MB ತನಕ',
      analyze: 'ಮಣ್ಣು ವಿಶ್ಲೇಷಿಸಿ',
      analyzing: 'AI ಮೂಲಕ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
      analyzingProgress: 'Gemini AI ನಿಮ್ಮ ಮಣ್ಣನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ...',
      analyzeAnother: 'ಇನ್ನೊಂದು ಮಾದರಿ ವಿಶ್ಲೇಷಿಸಿ',
      fertilizerType: 'ರಸಗೊಬ್ಬರ ಪ್ರಕಾರ',
      quantity: 'ಪ್ರಮಾಣ',
      application: 'ಅನ್ವಯಿಕೆ',
    },
  } as const;

  const lang = t[language];
  const soilBasedRecommendations = result ? buildSoilBasedRecommendations(result) : [];

  return (
    <div>
      <div className="mb-6">
        <Link href="/dashboard" className="text-emerald-400 hover:text-emerald-300 mb-4 inline-flex items-center gap-2 transition-colors">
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
        <p className="text-gray-400 mt-2">{lang.subtitle}</p>
      </div>

      {/* Upload Section - Only show when no results */}
      {!result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card variant="glass" className="max-w-xl">
            <h2 className="text-xl font-semibold text-white mb-4">{lang.uploadTitle}</h2>
            
            <div className="space-y-4">
              <label className="block">
                <div className={"border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors " + (preview ? "border-emerald-500" : "border-gray-700 hover:border-emerald-500/50")}>
                  {preview ? (
                    <img src={preview} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
                  ) : (
                    <div>
                      <div className="w-16 h-16 mx-auto mb-4 bg-emerald-500/20 rounded-full flex items-center justify-center">
                        <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-gray-400">{lang.uploadHint}</p>
                      <p className="text-sm text-gray-500 mt-1">{lang.uploadFormat}</p>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              {error && (
                <div className="p-3 bg-red-900/30 border border-red-500/50 rounded-lg text-red-300 text-sm">
                  {error}
                </div>
              )}

              <Button
                onClick={handleAnalyze}
                isLoading={loading}
                disabled={!image}
                className="w-full"
              >
                {loading ? lang.analyzing : lang.analyze}
              </Button>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="mt-8 space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
            <span className="text-gray-400">{lang.analyzingProgress}</span>
          </div>
          <Skeleton className="h-8 w-64" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
        </div>
      )}

      {/* Results Section */}
      {result && !loading && (
        <>
          {/* New Analysis Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6"
          >
            <Button
              variant="secondary"
              onClick={() => {
                setResult(null);
                setImage(null);
                setPreview(null);
              }}
            >
              ← {lang.analyzeAnother}
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="lg:col-span-1"
            >
              <Card variant="glass" className="text-center">
                <h3 className="text-lg text-gray-400 mb-2">Soil Health Score</h3>
                <div className={getScoreColor(result.soil_health_score) + " text-6xl font-bold mb-2"}>
                  {result.soil_health_score}
                </div>
                <p className="text-gray-500">out of 100</p>
                <div className="mt-4 pt-4 border-t border-gray-700/50 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Soil Type</span>
                    <span className="text-white">{result.soil_type}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">pH Level</span>
                    <span className="text-white">{result.ph_level}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Organic Matter</span>
                    <span className="text-white capitalize">{result.organic_matter}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Moisture</span>
                    <span className="text-white capitalize">{result.moisture_level}</span>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              <Card variant="glass">
                <h3 className="text-lg font-semibold text-white mb-4">Nutrient Levels</h3>
                <div className="space-y-4">
                  {Object.entries(result.nutrients).map(([key, value]) => (
                    <div key={key} className="flex items-center gap-4">
                      <span className="text-gray-300 capitalize w-24">{key}</span>
                      <div className="flex-1 h-3 bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${getStatusBarColor(value.status)}`}
                          style={{ width: `${value.level}%` }}
                        />
                      </div>
                      <span className="text-gray-400 text-sm w-12">{value.level}%</span>
                      <span className={`text-sm px-2 py-1 rounded ${getStatusStyle(value.status)}`}>
                        {value.status}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card variant="glass">
                <h3 className="text-lg font-semibold text-white mb-4">Fertilizer Recommendations</h3>
                <p className="text-xs text-gray-500 mb-3">
                  Suggestions are calculated from Soil Health Score ({result.soil_health_score}/100), pH ({result.ph_level}), and NPK levels.
                </p>
                <div className="space-y-3">
                  {soilBasedRecommendations.map((rec, i) => (
                    <div key={i} className="p-4 bg-gray-800/50 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-white font-medium">{rec.name}</p>
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          rec.priority === 'high' ? 'bg-red-900/50 text-red-300' : 
                          rec.priority === 'medium' ? 'bg-yellow-900/50 text-yellow-300' : 
                          'bg-gray-700/50 text-gray-300'
                        }`}>
                          {rec.priority} priority
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
                        <div className="text-sm">
                          <span className="text-gray-400">{lang.fertilizerType}: </span>
                          <span className="text-white">{rec.name}</span>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-400">{lang.quantity}: </span>
                          <span className="text-emerald-400">{rec.amount}</span>
                        </div>
                      </div>
                      <p className="text-sm text-emerald-400 mb-1">{lang.application}: {rec.amount}</p>
                      <p className="text-sm text-gray-400">{rec.reason}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card variant="glass">
                <h3 className="text-lg font-semibold text-white mb-4">Observations</h3>
                <ul className="space-y-3">
                  {result.observations.map((obs, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-300">
                      <span className="text-emerald-400 mt-0.5">•</span>
                      {obs}
                    </li>
                  ))}
                </ul>
                
                <div className="mt-6 p-4 bg-emerald-900/20 border border-emerald-500/30 rounded-lg">
                  <h4 className="text-sm font-medium text-emerald-400 mb-2">💡 Pro Tip</h4>
                  <p className="text-gray-300 text-sm">
                    For best results, apply fertilizers during early morning or late evening. 
                    Water the soil lightly after application for better absorption.
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </>
      )}
    </div>
  );
}
