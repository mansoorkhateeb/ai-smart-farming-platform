'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useLanguageStore } from '@/store/languageStore';

const navItems = [
  { href: '/dashboard', icon: '🏠', label: 'Dashboard', color: 'from-gray-400 to-gray-500' },
  { href: '/dashboard/irrigation', icon: '💧', label: 'Irrigation', color: 'from-teal-400 to-teal-500' },
  { href: '/dashboard/fertilizer', icon: '🌱', label: 'Fertilizer', color: 'from-emerald-400 to-emerald-500' },
  { href: '/dashboard/field-quality', icon: '📊', label: 'Field Quality', color: 'from-cyan-400 to-cyan-500' },
  { href: '/dashboard/pest-detection', icon: '🐛', label: 'Pest Detection', color: 'from-rose-400 to-rose-500' },
  { href: '/dashboard/drone', icon: '🚁', label: 'Drone Upload', color: 'from-purple-400 to-purple-500' },
  { href: '/dashboard/farm-viz', icon: '🗺️', label: '3D Farm View', color: 'from-amber-400 to-amber-500' },
];

export function Sidebar() {
  const pathname = usePathname();
  const { language } = useLanguageStore();

  const labels = {
    en: {
      Dashboard: 'Dashboard',
      Irrigation: 'Irrigation',
      Fertilizer: 'Fertilizer',
      'Field Quality': 'Field Quality',
      'Pest Detection': 'Pest Detection',
      'Drone Upload': 'Drone Upload',
      '3D Farm View': '3D Farm View',
      language: 'Language',
      english: 'English',
      kannada: 'Kannada',
      needHelp: 'Need help?',
      supportText: 'Contact our support team for assistance.',
    },
    kn: {
      Dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      Irrigation: 'ನೀರಾವರಿ',
      Fertilizer: 'ರಸಗೊಬ್ಬರ',
      'Field Quality': 'ಕ್ಷೇತ್ರ ಗುಣಮಟ್ಟ',
      'Pest Detection': 'ಕೀಟ ಪತ್ತೆ',
      'Drone Upload': 'ಡ್ರೋನ್ ಅಪ್‌ಲೋಡ್',
      '3D Farm View': '3D ಕೃಷಿಭೂಮಿ ವೀಕ್ಷಣೆ',
      language: 'ಭಾಷೆ',
      english: 'ಇಂಗ್ಲಿಷ್',
      kannada: 'ಕನ್ನಡ',
      needHelp: 'ಸಹಾಯ ಬೇಕೇ?',
      supportText: 'ಸಹಾಯಕ್ಕಾಗಿ ನಮ್ಮ ಬೆಂಬಲ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    },
  } as const;

  const t = labels[language];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-gray-900/50 backdrop-blur-xl border-r border-white/10 min-h-screen">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
            <span className="text-white font-bold text-xl">🌱</span>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            AgriSmart AI
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || 
            (item.href !== '/dashboard' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative block"
            >
              {isActive && (
                <motion.div
                  layoutId="sidebarIndicator"
                  className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl border border-emerald-500/30"
                />
              )}
              <div
                className={cn(
                  'relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200',
                  isActive ? 'text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
                )}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{t[item.label as keyof typeof t] || item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl p-4 border border-emerald-500/30">
          <p className="text-sm text-gray-300 mb-2">{t.needHelp}</p>
          <p className="text-xs text-gray-500">{t.supportText}</p>
        </div>
      </div>
    </aside>
  );
}
