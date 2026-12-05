'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, Button, Skeleton } from '@/components/ui';
import { analyzeFieldQuality, type FieldQualityResult } from '@/lib/gemini';
import { useOnboardingStore } from '@/store/onboardingStore';
import { useLanguageStore } from '@/store/languageStore';

export default function FieldQualityPage() {
  const { farmData } = useOnboardingStore();
  const { language } = useLanguageStore();
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<FieldQualityResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setData(null);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    
    try {
      const result = await analyzeFieldQuality(image, farmData.crop_type);
      setData(result);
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

  const getSeverityStyle = (severity: string) => {
    if (severity === 'critical') return 'bg-red-900/20 border border-red-500/30';
    if (severity === 'warning') return 'bg-yellow-900/20 border border-yellow-500/30';
    return 'bg-cyan-900/20 border border-cyan-500/30';
  };

  const getSeverityIcon = (severity: string) => {
    if (severity === 'critical') return '🚨';
    if (severity === 'warning') return '⚠️';
    return 'ℹ️';
  };

  const t = {
    en: {
      back: 'Back to Dashboard',
      title: 'Field Quality Assessment',
      subtitle: 'AI-powered analysis of your field conditions using Gemini Vision',
      uploadTitle: 'Upload Field Image',
      uploadHint: 'Upload a photo of your field',
      uploadHint2: 'Drone or ground-level image recommended',
      analyze: 'Analyze Field Quality',
      analyzing: 'Analyzing with AI...',
      analyzingProgress: 'Gemini AI is analyzing your field...',
      analyzeAnother: 'Analyze Another Field',
    },
    kn: {
      back: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂದಿರುಗಿ',
      title: 'ಕ್ಷೇತ್ರ ಗುಣಮಟ್ಟ ಮೌಲ್ಯಮಾಪನ',
      subtitle: 'Gemini Vision ಬಳಸಿ ನಿಮ್ಮ ಕ್ಷೇತ್ರ ಪರಿಸ್ಥಿತಿಯ AI ಆಧಾರಿತ ವಿಶ್ಲೇಷಣೆ',
      uploadTitle: 'ಕ್ಷೇತ್ರದ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      uploadHint: 'ನಿಮ್ಮ ಕ್ಷೇತ್ರದ ಫೋಟೋವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      uploadHint2: 'ಡ್ರೋನ್ ಅಥವಾ ನೆಲಮಟ್ಟದ ಚಿತ್ರ ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ',
      analyze: 'ಕ್ಷೇತ್ರ ಗುಣಮಟ್ಟ ವಿಶ್ಲೇಷಿಸಿ',
      analyzing: 'AI ಮೂಲಕ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
      analyzingProgress: 'Gemini AI ನಿಮ್ಮ ಕ್ಷೇತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ...',
      analyzeAnother: 'ಇನ್ನೊಂದು ಕ್ಷೇತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸಿ',
    },
  } as const;

  const lang = t[language];

  return (
    <div>
      <div className="mb-6">
        <Link href="/dashboard" className="text-cyan-400 hover:text-cyan-300 mb-4 inline-flex items-center gap-2 transition-colors">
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

      {/* Upload Section */}
      {!data && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card variant="glass" className="max-w-xl">
            <h2 className="text-xl font-semibold text-white mb-4">{lang.uploadTitle}</h2>
            
            <label className="block mb-4">
              <div className={"border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors " + (preview ? "border-cyan-500" : "border-gray-700 hover:border-cyan-500/50")}>
                {preview ? (
                  <img src={preview} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
                ) : (
                  <div>
                    <div className="w-16 h-16 mx-auto mb-4 bg-cyan-500/20 rounded-full flex items-center justify-center">
                      <span className="text-3xl">📊</span>
                    </div>
                    <p className="text-gray-400">{lang.uploadHint}</p>
                    <p className="text-sm text-gray-500 mt-1">{lang.uploadHint2}</p>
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
              <div className="mb-4 p-3 bg-red-900/30 border border-red-500/50 rounded-lg text-red-300 text-sm">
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
          </Card>
        </motion.div>
      )}

      {loading && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-5 h-5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
            <span className="text-gray-400">{lang.analyzingProgress}</span>
          </div>
          <Skeleton className="h-8 w-64" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
        </div>
      )}

      {data && !loading && (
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
                setData(null);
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
            >
              <Card variant="glass" className="text-center h-full flex flex-col justify-center">
                <h3 className="text-lg text-gray-400 mb-2">Overall Quality</h3>
                <div className={getScoreColor(data.overall_score) + " text-6xl font-bold mb-2"}>
                  {data.overall_score}
                </div>
                <p className="text-gray-500">out of 100</p>
                <p className={`text-sm mt-2 capitalize ${
                  data.field_condition === 'excellent' ? 'text-emerald-400' :
                  data.field_condition === 'good' ? 'text-green-400' :
                  data.field_condition === 'fair' ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {data.field_condition} condition
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              <Card variant="glass">
                <h3 className="text-lg font-semibold text-white mb-4">Category Scores</h3>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(data.categories).map(([key, value]) => (
                    <div key={key} className="p-4 bg-gray-800/50 rounded-xl">
                      <p className="text-sm text-gray-400 capitalize mb-1">{key}</p>
                      <div className="flex items-center gap-3">
                        <p className={getScoreColor(value) + " text-2xl font-bold"}>{value}%</p>
                        <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${value >= 80 ? 'bg-green-500' : value >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                            style={{ width: `${value}%` }}
                          />
                        </div>
                      </div>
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
                <h3 className="text-lg font-semibold text-white mb-4">Issues & Observations</h3>
                <div className="space-y-3">
                  {data.issues.map((issue, i) => (
                    <div key={i} className={`flex items-start gap-3 p-4 rounded-xl ${getSeverityStyle(issue.severity)}`}>
                      <span className="text-lg">{getSeverityIcon(issue.severity)}</span>
                      <div>
                        <p className={`font-medium ${
                          issue.severity === 'critical' ? 'text-red-200' :
                          issue.severity === 'warning' ? 'text-yellow-200' : 'text-cyan-200'
                        }`}>
                          {issue.message}
                        </p>
                        <p className="text-sm text-gray-400 mt-1">
                          <span className="text-gray-500">Action:</span> {issue.action}
                        </p>
                      </div>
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
                <h3 className="text-lg font-semibold text-white mb-4">Recommendations</h3>
                <ul className="space-y-3 mb-6">
                  {data.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-300">
                      <span className="text-cyan-400 mt-0.5">✓</span>
                      {rec}
                    </li>
                  ))}
                </ul>
                
                <div className="p-4 bg-gradient-to-r from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-xl">
                  <h4 className="text-sm font-medium text-cyan-400 mb-2">🌤️ Seasonal Advice</h4>
                  <p className="text-gray-300 text-sm">{data.seasonal_advice}</p>
                </div>
              </Card>
            </motion.div>
          </div>
        </>
      )}
    </div>
  );
}
