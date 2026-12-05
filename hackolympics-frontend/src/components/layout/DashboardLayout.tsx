'use client';

import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { useLanguageStore } from '@/store/languageStore';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { language, setLanguage } = useLanguageStore();

  const t = {
    en: { language: 'Language', english: 'English', kannada: 'Kannada' },
    kn: { language: 'ಭಾಷೆ', english: 'ಇಂಗ್ಲಿಷ್', kannada: 'ಕನ್ನಡ' },
  } as const;

  const lang = t[language];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Sidebar />
      <main className="flex-1 pb-20 md:pb-0">
        <div className="p-4 md:p-8">
          <div className="mb-4 flex justify-end">
            <div className="inline-flex items-center gap-2 rounded-lg border border-gray-700 bg-gray-900/50 px-3 py-2">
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
          </div>
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
