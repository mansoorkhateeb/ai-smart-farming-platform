'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, Button } from '@/components/ui';
import { useLanguageStore } from '@/store/languageStore';

export default function FertilizerAnalysisPage() {
  const router = useRouter();
  const { language } = useLanguageStore();

  const t = {
    en: {
      updated: 'Page Updated!',
      description: 'Soil analysis is now done directly on the Fertilizer Analysis page with real-time AI results.',
      redirecting: 'Redirecting you automatically...',
      cta: 'Go to Fertilizer Analysis',
    },
    kn: {
      updated: 'ಪುಟ ನವೀಕರಿಸಲಾಗಿದೆ!',
      description: 'ಈಗ ಮಣ್ಣು ವಿಶ್ಲೇಷಣೆ ರಿಯಲ್-ಟೈಮ್ AI ಫಲಿತಾಂಶಗಳೊಂದಿಗೆ ರಸಗೊಬ್ಬರ ವಿಶ್ಲೇಷಣೆ ಪುಟದಲ್ಲೇ ನೇರವಾಗಿ ನಡೆಯುತ್ತದೆ.',
      redirecting: 'ನಿಮ್ಮನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಮರುನಿರ್ದೇಶಿಸಲಾಗುತ್ತಿದೆ...',
      cta: 'ರಸಗೊಬ್ಬರ ವಿಶ್ಲೇಷಣೆಗೆ ಹೋಗಿ',
    },
  } as const;

  const lang = t[language];

  // This page is now deprecated - the analysis is done inline on the main fertilizer page
  // Redirect users to the main page
  useEffect(() => {
    // Show message briefly then redirect
    const timer = setTimeout(() => {
      router.push('/dashboard/fertilizer');
    }, 3000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card variant="glass" className="max-w-md text-center p-8">
          <span className="text-6xl mb-4 block">🌱</span>
          <h2 className="text-xl font-semibold text-white mb-2">{lang.updated}</h2>
          <p className="text-gray-400 mb-4">
            {lang.description}
          </p>
          <p className="text-sm text-gray-500 mb-4">
            {lang.redirecting}
          </p>
          <Link href="/dashboard/fertilizer">
            <Button>{lang.cta}</Button>
          </Link>
        </Card>
      </motion.div>
    </div>
  );
}
