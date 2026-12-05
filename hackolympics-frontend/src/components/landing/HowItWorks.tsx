'use client';

import { motion } from 'framer-motion';
import { Section, SectionHeader, Container } from '@/components/ui';
import { useLanguageStore } from '@/store/languageStore';

const steps = [
  {
    step: '01',
    title: 'Connect Your Farm',
    description: 'Set up your farm profile with field dimensions, crop types, and location data.',
    icon: '🏗️',
  },
  {
    step: '02',
    title: 'Upload Data',
    description: 'Upload drone imagery, soil samples, or connect IoT sensors for real-time monitoring.',
    icon: '📤',
  },
  {
    step: '03',
    title: 'Get AI Insights',
    description: 'Receive personalized recommendations for irrigation, fertilization, and pest control.',
    icon: '🤖',
  },
];

export function HowItWorks() {
  const { language } = useLanguageStore();

  const t = {
    en: {
      title: 'How It Works',
      subtitle: 'Get started in three simple steps and transform your farming operations',
      stepLabel: 'STEP',
      steps,
    },
    kn: {
      title: 'ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
      subtitle: 'ಮೂರು ಸರಳ ಹಂತಗಳಲ್ಲಿ ಪ್ರಾರಂಭಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಕೃಷಿ ಕಾರ್ಯಾಚರಣೆಯನ್ನು ಪರಿವರ್ತಿಸಿ',
      stepLabel: 'ಹಂತ',
      steps: [
        {
          ...steps[0],
          title: 'ನಿಮ್ಮ ಕೃಷಿಭೂಮಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ',
          description: 'ಕ್ಷೇತ್ರದ ಗಾತ್ರ, ಬೆಳೆ ಪ್ರಕಾರ ಮತ್ತು ಸ್ಥಳ ಮಾಹಿತಿಯೊಂದಿಗೆ ನಿಮ್ಮ ಕೃಷಿಭೂಮಿ ಪ್ರೊಫೈಲ್ ಅನ್ನು ಸಿದ್ಧಗೊಳಿಸಿ.',
        },
        {
          ...steps[1],
          title: 'ಡೇಟಾ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
          description: 'ತಕ್ಷಣದ ಮಾನಿಟರಿಂಗ್‌ಗಾಗಿ ಡ್ರೋನ್ ಚಿತ್ರಗಳು, ಮಣ್ಣು ಮಾದರಿಗಳು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ IoT ಸೆನ್ಸರ್‌ಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        },
        {
          ...steps[2],
          title: 'AI ಒಳನೋಟಗಳನ್ನು ಪಡೆಯಿರಿ',
          description: 'ನೀರಾವರಿ, ರಸಗೊಬ್ಬರ ಮತ್ತು ಕೀಟ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ ವೈಯಕ್ತಿಕ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ.',
        },
      ],
    },
  } as const;

  const lang = t[language];

  return (
    <Section id="how-it-works" className="relative bg-gray-900/50">
      <Container>
        <SectionHeader
          title={lang.title}
          subtitle={lang.subtitle}
        />

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent transform -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {lang.steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="relative text-center"
              >
                <div className="relative z-10 bg-gray-900 p-6 rounded-2xl border border-gray-800 hover:border-emerald-500/30 transition-all duration-300">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center">
                    <span className="text-4xl">{step.icon}</span>
                  </div>
                  <div className="text-emerald-400 font-bold text-sm mb-2">{lang.stepLabel} {step.step}</div>
                  <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
