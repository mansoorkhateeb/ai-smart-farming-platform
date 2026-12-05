'use client';

import { useEffect, Suspense, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, Skeleton } from '@/components/ui';
import { useFarmStore } from '@/store/farmStore';
import { useLanguageStore } from '@/store/languageStore';

const FarmScene = dynamic(
  () => import('@/components/farm/FarmScene').then((mod) => mod.FarmScene),
  { ssr: false }
);

const InfoPanel = dynamic(
  () => import('@/components/farm/InfoPanel').then((mod) => mod.InfoPanel),
  { ssr: false }
);

export default function FarmVizPage() {
  const { farm, isLoading, generateNewFarm } = useFarmStore();
  const { language } = useLanguageStore();
  const [mounted, setMounted] = useState(false);

  const t = {
    en: {
      back: 'Back to Dashboard',
      title: '3D Farm Visualization',
      subtitle: 'Interactive crop health monitoring • Click tiles to inspect • Drag to explore',
    },
    kn: {
      back: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂದಿರುಗಿ',
      title: '3D ಕೃಷಿಭೂಮಿ ದೃಶ್ಯೀಕರಣ',
      subtitle: 'ಸಂವಾದಾತ್ಮಕ ಬೆಳೆ ಆರೋಗ್ಯ ಮಾನಿಟರಿಂಗ್ • ಪರಿಶೀಲಿಸಲು ಟೈಲ್ ಕ್ಲಿಕ್ ಮಾಡಿ • ಅನ್ವೇಷಿಸಲು ಎಳೆದು ನೋಡಿ',
    },
  } as const;

  const lang = t[language];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !farm && !isLoading) {
      generateNewFarm();
    }
  }, [mounted, farm, isLoading, generateNewFarm]);

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-4 flex-shrink-0">
        <Link href="/dashboard" className="text-emerald-400 hover:text-emerald-300 mb-2 inline-flex items-center gap-2 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {lang.back}
        </Link>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3"
        >
          <span className="text-3xl">🌾</span>
          {lang.title}
        </motion.h1>
        <p className="text-gray-400 text-sm mt-1">
          {lang.subtitle}
        </p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col lg:flex-row gap-4 min-h-0"
      >
        {/* 3D Canvas */}
        <div className="flex-1 min-h-[400px] lg:min-h-0 rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-sky-200 relative" style={{ touchAction: 'none' }}>
          {mounted ? (
            <div className="absolute inset-0">
              <FarmScene />
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>

        {/* Info Panel */}
        <div className="w-full lg:w-80 xl:w-96 flex-shrink-0 rounded-2xl overflow-hidden">
          {mounted ? (
            <InfoPanel />
          ) : (
            <Card variant="glass" className="h-full">
              <Skeleton className="h-8 w-48 mb-4" />
              <Skeleton className="h-32 w-full" />
            </Card>
          )}
        </div>
      </motion.div>
    </div>
  );
}
