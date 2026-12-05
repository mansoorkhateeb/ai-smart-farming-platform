'use client';

import { motion } from 'framer-motion';
import { Section, SectionHeader, Container, Card } from '@/components/ui';
import { useLanguageStore } from '@/store/languageStore';

const testimonials = [
  {
    quote: "AgriSmart AI has completely transformed how we manage our 500-acre farm. Water usage dropped 35% while yields increased by 20%.",
    author: "John Anderson",
    role: "Farm Owner, California",
    avatar: "👨‍🌾",
  },
  {
    quote: "The pest detection feature saved our entire tomato crop last season. It identified the problem before we even noticed anything wrong.",
    author: "Maria Santos",
    role: "Agricultural Manager, Florida",
    avatar: "👩‍🌾",
  },
  {
    quote: "Finally, a farm management tool that actually understands what farmers need. The 3D visualization makes planning so much easier.",
    author: "Robert Chen",
    role: "Precision Farming Consultant",
    avatar: "👨‍💼",
  },
];

export function Testimonials() {
  const { language } = useLanguageStore();

  const t = {
    en: {
      title: 'Trusted by Farmers Worldwide',
      subtitle: 'See what agricultural professionals are saying about AgriSmart AI',
      testimonials,
    },
    kn: {
      title: 'ವಿಶ್ವದ ರೈತರಿಂದ ವಿಶ್ವಾಸ ಪಡೆದಿದೆ',
      subtitle: 'AgriSmart AI ಬಗ್ಗೆ ಕೃಷಿ ವೃತ್ತಿಪರರು ಏನು ಹೇಳುತ್ತಾರೆ ನೋಡಿ',
      testimonials: [
        {
          ...testimonials[0],
          quote: 'AgriSmart AI ನಮ್ಮ 500 ಎಕರೆ ಕೃಷಿಭೂಮಿಯನ್ನು ನಿರ್ವಹಿಸುವ ವಿಧಾನವನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ಬದಲಿಸಿದೆ. ನೀರಿನ ಬಳಕೆ 35% ಕಡಿಮೆಯಾಗಿ, ಉತ್ಪಾದನೆ 20% ಹೆಚ್ಚಿತು.',
          role: 'ಕೃಷಿಭೂಮಿ ಮಾಲೀಕ, ಕ್ಯಾಲಿಫೋರ್ನಿಯಾ',
        },
        {
          ...testimonials[1],
          quote: 'ಕಳೆದ ಹಂಗಾಮಿನಲ್ಲಿ ಕೀಟ ಪತ್ತೆ ವೈಶಿಷ್ಟ್ಯ ನಮ್ಮ ಟೊಮ್ಯಾಟೋ ಬೆಳೆ ಉಳಿಸಿತು. ಸಮಸ್ಯೆಯನ್ನು ನಾವು ಗಮನಿಸುವುದಕ್ಕೂ ಮುಂಚೆ ಅದು ಗುರುತಿಸಿತು.',
          role: 'ಕೃಷಿ ವ್ಯವಸ್ಥಾಪಕಿ, ಫ್ಲೋರಿಡಾ',
        },
        {
          ...testimonials[2],
          quote: 'ರೈತರಿಗೆ ನಿಜವಾಗಿಯೂ ಬೇಕಾದುದನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವ ನಿರ್ವಹಣಾ ಸಾಧನ ಇದಾಗಿದೆ. 3D ದೃಶ್ಯೀಕರಣ ಯೋಜನೆ ಮಾಡುವುದು ತುಂಬಾ ಸುಲಭಗೊಳಿಸಿದೆ.',
          role: 'ನಿಖರ ಕೃಷಿ ಸಲಹೆಗಾರ',
        },
      ],
    },
  } as const;

  const lang = t[language];

  return (
    <Section id="testimonials" className="relative">
      <Container>
        <SectionHeader
          title={lang.title}
          subtitle={lang.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {lang.testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card variant="glass" className="h-full flex flex-col">
                <div className="flex-1 mb-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-300 italic">"{testimonial.quote}"</p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400/20 to-teal-400/20 flex items-center justify-center text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.author}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
