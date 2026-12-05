'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button, Container } from '@/components/ui';
import { useLanguageStore } from '@/store/languageStore';

export function CTA() {
  const { language } = useLanguageStore();

  const t = {
    en: {
      title: 'Ready to Transform Your Farm?',
      subtitle:
        'Join thousands of farmers already using AgriSmart AI to optimize their operations, reduce costs, and increase yields.',
      trial: 'Start Your Free Trial',
      demo: 'Schedule a Demo',
      note: 'No credit card required • 14-day free trial • Cancel anytime',
    },
    kn: {
      title: 'ನಿಮ್ಮ ಕೃಷಿಭೂಮಿಯನ್ನು ಪರಿವರ್ತಿಸಲು ಸಿದ್ಧವೇ?',
      subtitle:
        'ಕಾರ್ಯಾಚರಣೆಯನ್ನು ಸುಧಾರಿಸಲು, ವೆಚ್ಚ ಕಡಿಸಲು ಮತ್ತು ಉತ್ಪಾದನೆ ಹೆಚ್ಚಿಸಲು ಈಗಾಗಲೇ AgriSmart AI ಬಳಸುತ್ತಿರುವ ಸಾವಿರಾರು ರೈತರೊಂದಿಗೆ ಸೇರಿ.',
      trial: 'ನಿಮ್ಮ ಉಚಿತ ಟ್ರಯಲ್ ಪ್ರಾರಂಭಿಸಿ',
      demo: 'ಡೆಮೋ ವೇಳಾಪಟ್ಟಿ ಮಾಡಿ',
      note: 'ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಅಗತ್ಯವಿಲ್ಲ • 14 ದಿನಗಳ ಉಚಿತ ಟ್ರಯಲ್ • ಯಾವಾಗ ಬೇಕಾದರೂ ರದ್ದುಪಡಿಸಿ',
    },
  } as const;

  const lang = t[language];

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 via-teal-600/20 to-cyan-600/20" />
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/30 rounded-full blur-3xl" />
      </div>
      
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            {lang.title}
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-10">
            {lang.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg" className="w-full sm:w-auto">
                {lang.trial}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              {lang.demo}
            </Button>
          </div>
          <p className="mt-6 text-sm text-gray-500">
            {lang.note}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
