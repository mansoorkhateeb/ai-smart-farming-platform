'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, Button, Skeleton } from '@/components/ui';
import { analyzePestOrDisease, type PestDetectionResult } from '@/lib/gemini';
import { useLanguageStore } from '@/store/languageStore';

export default function PestDetectionPage() {
  const { language } = useLanguageStore();
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PestDetectionResult | null>(null);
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
      const analysisResult = await analyzePestOrDisease(image);
      setResult(analysisResult);
    } catch (err) {
      console.error('Analysis failed:', err);
      setError('Failed to analyze image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (severity: string) => {
    if (severity === 'high') return 'text-red-400 bg-red-900/30 border-red-500/30';
    if (severity === 'moderate') return 'text-yellow-400 bg-yellow-900/30 border-yellow-500/30';
    if (severity === 'low') return 'text-orange-400 bg-orange-900/30 border-orange-500/30';
    return 'text-green-400 bg-green-900/30 border-green-500/30';
  };

  const t = {
    en: {
      back: 'Back to Dashboard',
      title: 'Pest & Disease Detection',
      subtitle: 'AI-powered pest and disease identification using Gemini Vision',
      uploadTitle: 'Upload Plant Image',
      uploadHint: 'Upload a photo of your plant',
      uploadFormat: 'PNG, JPG up to 10MB',
      detect: 'Detect Pests & Diseases',
      analyzing: 'Analyzing with AI...',
      analyzingProgress: 'Gemini AI is analyzing your image...',
      emptyHint: 'Upload an image to detect pests & diseases',
    },
    kn: {
      back: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂದಿರುಗಿ',
      title: 'ಕೀಟ ಮತ್ತು ರೋಗ ಪತ್ತೆ',
      subtitle: 'Gemini Vision ಬಳಸಿ AI ಆಧಾರಿತ ಕೀಟ ಮತ್ತು ರೋಗ ಗುರುತುಹಿಡಿತ',
      uploadTitle: 'ಸಸ್ಯದ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      uploadHint: 'ನಿಮ್ಮ ಸಸ್ಯದ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      uploadFormat: 'PNG, JPG 10MB ತನಕ',
      detect: 'ಕೀಟ ಮತ್ತು ರೋಗ ಪತ್ತೆ ಮಾಡಿ',
      analyzing: 'AI ಮೂಲಕ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
      analyzingProgress: 'Gemini AI ನಿಮ್ಮ ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ...',
      emptyHint: 'ಕೀಟ ಮತ್ತು ರೋಗ ಪತ್ತೆಗೆ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    },
  } as const;

  const lang = t[language];

  return (
    <div>
      <div className="mb-6">
        <Link href="/dashboard" className="text-rose-400 hover:text-rose-300 mb-4 inline-flex items-center gap-2 transition-colors">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card variant="glass">
            <h2 className="text-xl font-semibold text-white mb-4">{lang.uploadTitle}</h2>
            
            <label className="block mb-4">
              <div className={"border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors " + (preview ? "border-rose-500" : "border-gray-700 hover:border-rose-500/50")}>
                {preview ? (
                  <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded-lg" />
                ) : (
                  <div>
                    <div className="w-16 h-16 mx-auto mb-4 bg-rose-500/20 rounded-full flex items-center justify-center">
                      <span className="text-3xl">🐛</span>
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
              {loading ? lang.analyzing : lang.detect}
            </Button>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {loading ? (
            <Card variant="glass">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-5 h-5 border-2 border-rose-400 border-t-transparent rounded-full animate-spin" />
                <span className="text-gray-400">{lang.analyzingProgress}</span>
              </div>
              <Skeleton className="h-8 w-48 mb-4" />
              <Skeleton className="h-24 w-full mb-4" />
              <Skeleton className="h-32 w-full" />
            </Card>
          ) : result ? (
            <Card variant="glass">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Detection Results</h2>
                <span className={"px-3 py-1 rounded-full text-sm font-medium border " + getRiskColor(result.severity)}>
                  {result.severity === 'none' ? 'Healthy' : `${result.severity} severity`}
                </span>
              </div>

              {result.detected ? (
                <>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-4 bg-gray-800/50 rounded-xl">
                      <p className="text-sm text-gray-400 mb-1">
                        {result.pest_name ? 'Detected Pest' : 'Detected Disease'}
                      </p>
                      <p className="text-lg font-semibold text-white">
                        {result.pest_name || result.disease_name || 'Unknown'}
                      </p>
                    </div>
                    <div className="p-4 bg-gray-800/50 rounded-xl">
                      <p className="text-sm text-gray-400 mb-1">Confidence</p>
                      <p className="text-lg font-semibold text-rose-400">{result.confidence}%</p>
                    </div>
                    <div className="p-4 bg-gray-800/50 rounded-xl col-span-2">
                      <p className="text-sm text-gray-400 mb-1">Affected Area</p>
                      <p className="text-lg font-semibold text-orange-400">{result.affected_area}</p>
                    </div>
                  </div>

                  {result.symptoms && result.symptoms.length > 0 && (
                    <div className="mb-4">
                      <h3 className="text-sm font-medium text-gray-300 mb-2">Symptoms Observed</h3>
                      <ul className="space-y-1">
                        {result.symptoms.map((symptom, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                            <span className="text-yellow-400 mt-0.5">•</span>
                            {symptom}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mb-4">
                    <h3 className="text-sm font-medium text-gray-300 mb-3">Recommended Treatment</h3>
                    <ul className="space-y-2">
                      {result.treatment.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                          <span className="text-rose-400 mt-0.5">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {result.prevention && result.prevention.length > 0 && (
                    <div className="p-3 bg-emerald-900/20 border border-emerald-500/30 rounded-lg">
                      <h3 className="text-sm font-medium text-emerald-400 mb-2">Prevention Tips</h3>
                      <ul className="space-y-1">
                        {result.prevention.map((tip, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-emerald-200">
                            <span className="text-emerald-400 mt-0.5">✓</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-6">
                  <span className="text-5xl mb-4 block">✅</span>
                  <h3 className="text-lg font-semibold text-emerald-400 mb-2">Plant Appears Healthy!</h3>
                  <p className="text-gray-400 text-sm mb-4">No pests or diseases detected.</p>
                  {result.treatment && result.treatment.length > 0 && (
                    <div className="text-left p-3 bg-gray-800/50 rounded-lg">
                      <h4 className="text-sm font-medium text-gray-300 mb-2">General Care Tips</h4>
                      <ul className="space-y-1">
                        {result.treatment.map((tip, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                            <span className="text-emerald-400 mt-0.5">•</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </Card>
          ) : (
            <Card variant="glass" className="flex items-center justify-center h-full min-h-[300px]">
              <div className="text-center">
                <span className="text-6xl mb-4 block">🔍</span>
                <p className="text-gray-400">{lang.emptyHint}</p>
                <p className="text-sm text-gray-500 mt-2">Powered by Google Gemini AI</p>
              </div>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}
