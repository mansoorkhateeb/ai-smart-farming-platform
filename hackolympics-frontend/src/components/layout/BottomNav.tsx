'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useLanguageStore } from '@/store/languageStore';

const navItems = [
  { href: '/dashboard', icon: '🏠', label: 'Home' },
  { href: '/dashboard/irrigation', icon: '💧', label: 'Irrigation' },
  { href: '/dashboard/fertilizer', icon: '🌱', label: 'Fertilizer' },
  { href: '/dashboard/pest-detection', icon: '🐛', label: 'Pest' },
  { href: '/dashboard/farm-viz', icon: '🗺️', label: '3D View' },
];

export function BottomNav() {
  const pathname = usePathname();
  const { language } = useLanguageStore();

  const labels = {
    en: {
      Home: 'Home',
      Irrigation: 'Irrigation',
      Fertilizer: 'Fertilizer',
      Pest: 'Pest',
      '3D View': '3D View',
    },
    kn: {
      Home: 'ಮುಖಪುಟ',
      Irrigation: 'ನೀರಾವರಿ',
      Fertilizer: 'ರಸಗೊಬ್ಬರ',
      Pest: 'ಕೀಟ',
      '3D View': '3D ವೀಕ್ಷಣೆ',
    },
  } as const;

  const t = labels[language];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="bg-gray-900/95 backdrop-blur-xl border-t border-white/10 px-2 pb-safe">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const isActive = pathname === item.href || 
              (item.href !== '/dashboard' && pathname.startsWith(item.href));
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative flex flex-col items-center justify-center w-16 h-full"
              >
                {isActive && (
                  <motion.div
                    layoutId="bottomNavIndicator"
                    className="absolute -top-0.5 w-8 h-1 bg-emerald-500 rounded-full"
                  />
                )}
                <span className={cn('text-xl mb-0.5', isActive ? 'scale-110' : '')}>
                  {item.icon}
                </span>
                <span
                  className={cn(
                    'text-[10px] font-medium',
                    isActive ? 'text-emerald-400' : 'text-gray-500'
                  )}
                >
                  {t[item.label as keyof typeof t] || item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
