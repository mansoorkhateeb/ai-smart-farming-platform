'use client';

import { motion } from 'framer-motion';
import { Section, SectionHeader, Container, Card } from '@/components/ui';
import { useLanguageStore } from '@/store/languageStore';

const features = [
  {
    icon: '💧',
    title: 'Smart Irrigation',
    description: 'AI-driven water management that optimizes irrigation schedules based on weather, soil moisture, and crop needs.',
    bgColor: 'from-teal-500/20 to-teal-600/20',
    borderColor: 'border-teal-500/30',
    iconBg: 'from-teal-400 to-teal-600',
  },
  {
    icon: '🌱',
    title: 'Fertilizer Analysis',
    description: 'Upload soil images for instant AI analysis and personalized fertilizer recommendations.',
    bgColor: 'from-emerald-500/20 to-emerald-600/20',
    borderColor: 'border-emerald-500/30',
    iconBg: 'from-emerald-400 to-emerald-600',
  },
  {
    icon: '🐛',
    title: 'Pest Detection',
    description: 'Real-time pest and disease identification using computer vision with treatment recommendations.',
    bgColor: 'from-rose-500/20 to-rose-600/20',
    borderColor: 'border-rose-500/30',
    iconBg: 'from-rose-400 to-rose-600',
  },
  {
    icon: '🚁',
    title: 'Drone Analysis',
    description: 'Bulk upload drone imagery for comprehensive field analysis and issue detection.',
    bgColor: 'from-purple-500/20 to-purple-600/20',
    borderColor: 'border-purple-500/30',
    iconBg: 'from-purple-400 to-purple-600',
  },
  {
    icon: '📊',
    title: 'Field Quality',
    description: 'Comprehensive field health assessments with actionable insights and recommendations.',
    bgColor: 'from-cyan-500/20 to-cyan-600/20',
    borderColor: 'border-cyan-500/30',
    iconBg: 'from-cyan-400 to-cyan-600',
  },
  {
    icon: '🗺️',
    title: '3D Farm Visualization',
    description: 'Interactive 3D view of your farm with real-time data overlay and heatmaps.',
    bgColor: 'from-amber-500/20 to-amber-600/20',
    borderColor: 'border-amber-500/30',
    iconBg: 'from-amber-400 to-amber-600',
  },
];

export function Features() {
  const { language } = useLanguageStore();

  const t = {
    en: {
      title: 'Powerful Features for Modern Farming',
      subtitle: 'Everything you need to optimize your agricultural operations with cutting-edge AI technology',
      features,
    },
    kn: {
      title: 'ಆಧುನಿಕ ಕೃಷಿಗೆ ಶಕ್ತಿಶಾಲಿ ವೈಶಿಷ್ಟ್ಯಗಳು',
      subtitle: 'ಅತ್ಯಾಧುನಿಕ AI ತಂತ್ರಜ್ಞಾನದಿಂದ ನಿಮ್ಮ ಕೃಷಿ ಕಾರ್ಯಾಚರಣೆಯನ್ನು ಉತ್ತಮಗೊಳಿಸಲು ಬೇಕಾದ ಎಲ್ಲವೂ',
      features: [
        {
          ...features[0],
          title: 'ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ',
          description: 'ಹವಾಮಾನ, ಮಣ್ಣಿನ ತೇವಾಂಶ ಮತ್ತು ಬೆಳೆ ಅವಶ್ಯಕತೆಗಳ ಆಧಾರದ ಮೇಲೆ ನೀರಾವರಿ ವೇಳಾಪಟ್ಟಿಯನ್ನು AI ಮೂಲಕ ಸುಧಾರಿಸಿ.',
        },
        {
          ...features[1],
          title: 'ರಸಗೊಬ್ಬರ ವಿಶ್ಲೇಷಣೆ',
          description: 'ಮಣ್ಣಿನ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ತಕ್ಷಣದ AI ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ವೈಯಕ್ತಿಕ ರಸಗೊಬ್ಬರ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ.',
        },
        {
          ...features[2],
          title: 'ಕೀಟ ಪತ್ತೆ',
          description: 'ಕಂಪ್ಯೂಟರ್ ವಿಸನ್ ಬಳಸಿ ಕೀಟ ಮತ್ತು ರೋಗಗಳನ್ನು ತಕ್ಷಣ ಗುರುತಿಸಿ, ಚಿಕಿತ್ಸೆ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ.',
        },
        {
          ...features[3],
          title: 'ಡ್ರೋನ್ ವಿಶ್ಲೇಷಣೆ',
          description: 'ಸಮಗ್ರ ಕ್ಷೇತ್ರ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಸಮಸ್ಯೆ ಪತ್ತೆಗೆ ಡ್ರೋನ್ ಚಿತ್ರಗಳನ್ನು ಬಲ್ಕ್ ಆಗಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
        },
        {
          ...features[4],
          title: 'ಕ್ಷೇತ್ರ ಗುಣಮಟ್ಟ',
          description: 'ಕಾರ್ಯಗತ ಒಳನೋಟಗಳು ಮತ್ತು ಶಿಫಾರಸುಗಳೊಂದಿಗೆ ಸಮಗ್ರ ಕ್ಷೇತ್ರ ಆರೋಗ್ಯ ಮೌಲ್ಯಮಾಪನ.',
        },
        {
          ...features[5],
          title: '3D ಕೃಷಿಭೂಮಿ ದೃಶ್ಯೀಕರಣ',
          description: 'ರಿಯಲ್-ಟೈಮ್ ಡೇಟಾ ಓವರ್‌ಲೇ ಮತ್ತು ಹೀಟ್‌ಮ್ಯಾಪ್‌ಗಳೊಂದಿಗೆ ನಿಮ್ಮ ಕೃಷಿಭೂಮಿಯ ಸಂವಾದಾತ್ಮಕ 3D ವೀಕ್ಷಣೆ.',
        },
      ],
    },
  } as const;

  const lang = t[language];

  return (
    <Section id="features" className="relative">
      <Container>
        <SectionHeader
          title={lang.title}
          subtitle={lang.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {lang.features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card
                hover
                className={"bg-gradient-to-br " + feature.bgColor + " " + feature.borderColor + " h-full"}
              >
                <div className={"w-14 h-14 rounded-2xl bg-gradient-to-br " + feature.iconBg + " flex items-center justify-center mb-4 shadow-lg"}>
                  <span className="text-2xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
