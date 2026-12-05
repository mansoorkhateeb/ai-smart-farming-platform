'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card, Button } from '@/components/ui';
import { useLanguageStore } from '@/store/languageStore';

const features = [
  { 
    icon: '💧', 
    label: 'Irrigation', 
    desc: 'Smart water management',
    href: '/dashboard/irrigation',
    color: 'teal'
  },
  { 
    icon: '🌱', 
    label: 'Fertilizer', 
    desc: 'Soil analysis & recommendations',
    href: '/dashboard/fertilizer',
    color: 'emerald'
  },
  { 
    icon: '📊', 
    label: 'Field Quality', 
    desc: 'Comprehensive field assessment',
    href: '/dashboard/field-quality',
    color: 'cyan'
  },
  { 
    icon: '🐛', 
    label: 'Pest Detection', 
    desc: 'AI pest identification',
    href: '/dashboard/pest-detection',
    color: 'rose'
  },
  { 
    icon: '🚁', 
    label: 'Drone Upload', 
    desc: 'Bulk grid imagery analysis',
    href: '/dashboard/drone',
    color: 'purple'
  },
  { 
    icon: '🗺️', 
    label: '3D Farm View', 
    desc: 'Interactive visualization',
    href: '/dashboard/farm-viz',
    color: 'amber'
  },
];

const getColorClasses = (color: string) => {
  const colors: Record<string, { bg: string; border: string; icon: string; text: string }> = {
    teal: { bg: 'from-teal-900/30 to-teal-800/30', border: 'border-teal-400/30', icon: 'from-teal-400 to-teal-600', text: 'text-teal-100' },
    emerald: { bg: 'from-emerald-900/30 to-emerald-800/30', border: 'border-emerald-400/30', icon: 'from-emerald-400 to-emerald-600', text: 'text-emerald-100' },
    cyan: { bg: 'from-cyan-900/30 to-cyan-800/30', border: 'border-cyan-400/30', icon: 'from-cyan-400 to-cyan-600', text: 'text-cyan-100' },
    rose: { bg: 'from-rose-900/30 to-rose-800/30', border: 'border-rose-400/30', icon: 'from-rose-400 to-rose-600', text: 'text-rose-100' },
    purple: { bg: 'from-purple-900/30 to-purple-800/30', border: 'border-purple-400/30', icon: 'from-purple-400 to-purple-600', text: 'text-purple-100' },
    amber: { bg: 'from-amber-900/30 to-amber-800/30', border: 'border-amber-400/30', icon: 'from-amber-400 to-amber-600', text: 'text-amber-100' },
  };
  return colors[color] || colors.teal;
};

export default function DashboardPage() {
  const { language } = useLanguageStore();

  const t = {
    en: {
      welcome: 'Welcome to AgriSmart AI',
      subtitle: 'Manage your farm with AI-powered insights and recommendations',
      quickStart: 'Quick Start Guide',
      quickStartDesc: 'New to AgriSmart AI? Learn how to get the most out of our features.',
      tutorial: 'View Tutorial',
      featureDesc: {
        irrigation: 'Smart water management',
        fertilizer: 'Soil analysis & recommendations',
        fieldQuality: 'Comprehensive field assessment',
        pest: 'AI pest identification',
        drone: 'Bulk grid imagery analysis',
        farmView: 'Interactive visualization',
      },
      featureLabel: {
        irrigation: 'Irrigation',
        fertilizer: 'Fertilizer',
        fieldQuality: 'Field Quality',
        pest: 'Pest Detection',
        drone: 'Drone Upload',
        farmView: '3D Farm View',
      },
    },
    kn: {
      welcome: 'AgriSmart AI ಗೆ ಸ್ವಾಗತ',
      subtitle: 'AI ಆಧಾರಿತ ಒಳನೋಟಗಳು ಮತ್ತು ಶಿಫಾರಸುಗಳ ಮೂಲಕ ನಿಮ್ಮ ಕೃಷಿಭೂಮಿಯನ್ನು ನಿರ್ವಹಿಸಿ',
      quickStart: 'ಕ್ವಿಕ್ ಸ್ಟಾರ್ಟ್ ಗೈಡ್',
      quickStartDesc: 'AgriSmart AI ಹೊಸದಾ? ನಮ್ಮ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಉತ್ತಮವಾಗಿ ಬಳಸುವ ವಿಧಾನ ತಿಳಿಯಿರಿ.',
      tutorial: 'ಟ್ಯುಟೋರಿಯಲ್ ನೋಡಿ',
      featureDesc: {
        irrigation: 'ಸ್ಮಾರ್ಟ್ ನೀರಿನ ನಿರ್ವಹಣೆ',
        fertilizer: 'ಮಣ್ಣು ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಶಿಫಾರಸುಗಳು',
        fieldQuality: 'ಸಮಗ್ರ ಕ್ಷೇತ್ರ ಮೌಲ್ಯಮಾಪನ',
        pest: 'AI ಕೀಟ ಗುರುತುಹಿಡಿತ',
        drone: 'ಗ್ರಿಡ್ ಚಿತ್ರಗಳ ವಿಶ್ಲೇಷಣೆ',
        farmView: 'ಸಂವಾದಾತ್ಮಕ ದೃಶ್ಯೀಕರಣ',
      },
      featureLabel: {
        irrigation: 'ನೀರಾವರಿ',
        fertilizer: 'ರಸಗೊಬ್ಬರ',
        fieldQuality: 'ಕ್ಷೇತ್ರ ಗುಣಮಟ್ಟ',
        pest: 'ಕೀಟ ಪತ್ತೆ',
        drone: 'ಡ್ರೋನ್ ಅಪ್‌ಲೋಡ್',
        farmView: '3D ಕೃಷಿಭೂಮಿ ವೀಕ್ಷಣೆ',
      },
    },
  } as const;

  const lang = t[language];

  const localizedFeatures = features.map((feature) => {
    const key =
      feature.href === '/dashboard/irrigation'
        ? 'irrigation'
        : feature.href === '/dashboard/fertilizer'
        ? 'fertilizer'
        : feature.href === '/dashboard/field-quality'
        ? 'fieldQuality'
        : feature.href === '/dashboard/pest-detection'
        ? 'pest'
        : feature.href === '/dashboard/drone'
        ? 'drone'
        : 'farmView';

    return {
      ...feature,
      label: lang.featureLabel[key],
      desc: lang.featureDesc[key],
    };
  });

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">
          {lang.welcome}
        </h1>
        <p className="text-gray-400">
          {lang.subtitle}
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {localizedFeatures.map((feature, i) => {
          const colors = getColorClasses(feature.color);
          return (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={feature.href}>
                <Card
                  hover
                  className={"bg-gradient-to-br " + colors.bg + " " + colors.border}
                >
                  <div className="text-center">
                    <div className={"w-14 h-14 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-gradient-to-br " + colors.icon + " rounded-full flex items-center justify-center shadow-lg"}>
                      <span className="text-2xl md:text-3xl">{feature.icon}</span>
                    </div>
                    <h3 className={"text-lg md:text-xl font-semibold mb-1 " + colors.text}>{feature.label}</h3>
                    <p className="text-xs md:text-sm text-gray-400 hidden sm:block">{feature.desc}</p>
                  </div>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8"
      >
        <Card variant="glass">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {lang.quickStart}
              </h3>
              <p className="text-gray-400 text-sm">
                {lang.quickStartDesc}
              </p>
            </div>
            <Button variant="secondary">
              {lang.tutorial}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
