'use client';

import Link from 'next/link';
import { Container } from '@/components/ui';
import { useLanguageStore } from '@/store/languageStore';

const footerLinks = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#' },
    { label: 'Integrations', href: '#' },
    { label: 'API', href: '#' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Contact', href: '#' },
  ],
  Resources: [
    { label: 'Documentation', href: '#' },
    { label: 'Help Center', href: '#' },
    { label: 'Community', href: '#' },
    { label: 'Status', href: '#' },
  ],
  Legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
};

export function Footer() {
  const { language } = useLanguageStore();

  const t = {
    en: {
      description: 'AI-powered farm management for the modern agriculturalist.',
      headings: {
        Product: 'Product',
        Company: 'Company',
        Resources: 'Resources',
        Legal: 'Legal',
      },
      links: {
        Features: 'Features',
        Pricing: 'Pricing',
        Integrations: 'Integrations',
        API: 'API',
        About: 'About',
        Blog: 'Blog',
        Careers: 'Careers',
        Contact: 'Contact',
        Documentation: 'Documentation',
        'Help Center': 'Help Center',
        Community: 'Community',
        Status: 'Status',
        Privacy: 'Privacy',
        Terms: 'Terms',
        'Cookie Policy': 'Cookie Policy',
      },
      rights: '© 2024 AgriSmart AI. All rights reserved.',
      madeWith: 'Made with ❤️ for farmers worldwide',
    },
    kn: {
      description: 'ಆಧುನಿಕ ಕೃಷಿಕರಿಗಾಗಿ AI ಆಧಾರಿತ ಕೃಷಿಭೂಮಿ ನಿರ್ವಹಣೆ.',
      headings: {
        Product: 'ಉತ್ಪನ್ನ',
        Company: 'ಕಂಪನಿ',
        Resources: 'ಸಂಪನ್ಮೂಲಗಳು',
        Legal: 'ಕಾನೂನು',
      },
      links: {
        Features: 'ವೈಶಿಷ್ಟ್ಯಗಳು',
        Pricing: 'ದರಗಳು',
        Integrations: 'ಸಂಯೋಜನೆಗಳು',
        API: 'API',
        About: 'ನಮ್ಮ ಬಗ್ಗೆ',
        Blog: 'ಬ್ಲಾಗ್',
        Careers: 'ಉದ್ಯೋಗಾವಕಾಶಗಳು',
        Contact: 'ಸಂಪರ್ಕ',
        Documentation: 'ದಾಖಲೆಗಳು',
        'Help Center': 'ಸಹಾಯ ಕೇಂದ್ರ',
        Community: 'ಸಮುದಾಯ',
        Status: 'ಸ್ಥಿತಿ',
        Privacy: 'ಗೌಪ್ಯತೆ',
        Terms: 'ನಿಯಮಗಳು',
        'Cookie Policy': 'ಕುಕಿ ನೀತಿ',
      },
      rights: '© 2024 AgriSmart AI. ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
      madeWith: 'ವಿಶ್ವದ ರೈತರಿಗೆ ❤️ ಜೊತೆ ನಿರ್ಮಿಸಲಾಗಿದೆ',
    },
  } as const;

  const lang = t[language];

  return (
    <footer className="bg-gray-900 border-t border-white/10 py-16">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                <span className="text-white font-bold text-xl">🌱</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                AgriSmart AI
              </span>
            </Link>
            <p className="text-sm text-gray-500 mb-4">
              {lang.description}
            </p>
            <div className="flex gap-4">
              {['twitter', 'linkedin', 'github'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                >
                  <span className="sr-only">{social}</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.341-3.369-1.341-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4">{lang.headings[title as keyof typeof lang.headings] || title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {lang.links[link.label as keyof typeof lang.links] || link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            {lang.rights}
          </p>
          <p className="text-sm text-gray-500">
            {lang.madeWith}
          </p>
        </div>
      </Container>
    </footer>
  );
}
