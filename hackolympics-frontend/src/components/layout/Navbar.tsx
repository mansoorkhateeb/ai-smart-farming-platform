'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui';
import { cn } from '@/lib/utils';
import { useOnboardingStore } from '@/store/onboardingStore';
import { useLanguageStore } from '@/store/languageStore';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openOnboarding, resetOnboarding } = useOnboardingStore();
  const { language, setLanguage } = useLanguageStore();

  const t = {
    en: {
      language: 'Language',
      english: 'English',
      kannada: 'Kannada',
      links: {
        features: 'Features',
        howItWorks: 'How it Works',
        testimonials: 'Testimonials',
      },
      dashboard: 'Dashboard',
      getStarted: 'Get Started',
    },
    kn: {
      language: 'ಭಾಷೆ',
      english: 'ಇಂಗ್ಲಿಷ್',
      kannada: 'ಕನ್ನಡ',
      links: {
        features: 'ವೈಶಿಷ್ಟ್ಯಗಳು',
        howItWorks: 'ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
        testimonials: 'ಅಭಿಪ್ರಾಯಗಳು',
      },
      dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      getStarted: 'ಪ್ರಾರಂಭಿಸಿ',
    },
  } as const;

  const lang = t[language];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleGetStarted = () => {
    // Reset and open onboarding fresh every time
    resetOnboarding();
    openOnboarding();
  };

  const navLinks = [
    { href: '#features', label: lang.links.features },
    { href: '#how-it-works', label: lang.links.howItWorks },
    { href: '#testimonials', label: lang.links.testimonials },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-gray-900/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
              <span className="text-white font-bold text-xl">🌱</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              AgriSmart AI
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-gray-900/40 px-2 py-1.5">
              <span className="text-xs text-gray-400">{lang.language}</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'en' | 'kn')}
                className="bg-transparent text-sm text-gray-200 outline-none"
              >
                <option value="en" className="bg-gray-900">{lang.english}</option>
                <option value="kn" className="bg-gray-900">{lang.kannada}</option>
              </select>
            </div>
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                {lang.dashboard}
              </Button>
            </Link>
            <Button size="sm" onClick={handleGetStarted}>
              {lang.getStarted}
            </Button>
          </div>

          <button
            className="md:hidden p-2 text-gray-400 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-gray-900/95 backdrop-blur-xl border-b border-white/10"
          >
            <div className="px-4 py-4 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-gray-300 hover:text-white transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2">
                <label className="text-xs text-gray-400 block mb-1">{lang.language}</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as 'en' | 'kn')}
                  className="w-full rounded-lg border border-white/10 bg-gray-800/80 px-3 py-2 text-sm text-gray-200 outline-none"
                >
                  <option value="en">{lang.english}</option>
                  <option value="kn">{lang.kannada}</option>
                </select>
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <Link href="/dashboard" className="w-full">
                  <Button variant="ghost" className="w-full justify-center">
                    {lang.dashboard}
                  </Button>
                </Link>
                <Button className="w-full justify-center" onClick={() => { setIsMobileMenuOpen(false); handleGetStarted(); }}>
                  {lang.getStarted}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
