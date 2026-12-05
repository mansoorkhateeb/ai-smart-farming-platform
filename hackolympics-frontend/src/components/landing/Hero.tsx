'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button, Container } from '@/components/ui';
import { useOnboardingStore } from '@/store/onboardingStore';
import { useLanguageStore } from '@/store/languageStore';

export function Hero() {
  const { openOnboarding, resetOnboarding } = useOnboardingStore();
  const { language } = useLanguageStore();

  const t = {
    en: {
      badge: 'AI-Powered Smart Farming',
      titlePrefix: 'Transform Your Farm with',
      titleHighlight: 'Intelligent Agriculture',
      subtitle:
        'Harness the power of AI for precision irrigation, pest detection, soil analysis, and real-time farm monitoring. Maximize yields while minimizing resources.',
      startTrial: 'Start Free Trial',
      watchDemo: 'Watch Demo',
      stats: ['Water Savings', 'Yield Increase', 'Labor Reduction', 'Farms Managed'],
    },
    kn: {
      badge: 'AI ಆಧಾರಿತ ಸ್ಮಾರ್ಟ್ ಕೃಷಿ',
      titlePrefix: 'ನಿಮ್ಮ ಕೃಷಿಭೂಮಿಯನ್ನು',
      titleHighlight: 'ಬುದ್ಧಿವಂತ ಕೃಷಿಯಿಂದ ಪರಿವರ್ತಿಸಿ',
      subtitle:
        'ನಿಖರ ನೀರಾವರಿ, ಕೀಟ ಪತ್ತೆ, ಮಣ್ಣು ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ತಕ್ಷಣದ ಕೃಷಿಭೂಮಿ ಮಾನಿಟರಿಂಗ್‌ಗಾಗಿ AI ಶಕ್ತಿಯನ್ನು ಬಳಸಿ. ಸಂಪನ್ಮೂಲವನ್ನು ಉಳಿಸಿಕೊಂಡು ಉತ್ಪಾದನೆಯನ್ನು ಹೆಚ್ಚಿಸಿ.',
      startTrial: 'ಉಚಿತ ಟ್ರಯಲ್ ಪ್ರಾರಂಭಿಸಿ',
      watchDemo: 'ಡೆಮೋ ನೋಡಿ',
      stats: ['ನೀರಿನ ಉಳಿತಾಯ', 'ಉತ್ಪಾದನೆ ಹೆಚ್ಚಳ', 'ಕಾರ್ಮಿಕ ಕಡಿತ', 'ನಿರ್ವಹಿತ ಕೃಷಿಭೂಮಿಗಳು'],
    },
  } as const;

  const lang = t[language];

  const handleGetStarted = () => {
    resetOnboarding();
    openOnboarding();
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2310b981' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

      <Container className="relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
              {lang.badge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            {lang.titlePrefix}{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              {lang.titleHighlight}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
          >
            {lang.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="w-full sm:w-auto" onClick={handleGetStarted}>
              {lang.startTrial}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Button>
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              {lang.watchDemo}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: '30%', label: lang.stats[0] },
              { value: '25%', label: lang.stats[1] },
              { value: '50%', label: lang.stats[2] },
              { value: '10K+', label: lang.stats[3] },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
