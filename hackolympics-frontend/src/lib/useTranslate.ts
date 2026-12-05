'use client';

import { useCallback } from 'react';
import { useLanguageStore } from '@/store/languageStore';

// Common agricultural and disease-related translations (EN -> KN)
const EN_TO_KN_MAP: Record<string, string> = {
  // Disease names
  'Healthy': 'ಆರೋಗ್ಯಕರ',
  'Early Blight': 'ಆರಂಭಿಕ ಬ್ಲೈಟ್',
  'Late Blight': 'ತಡವಾದ ಬ್ಲೈಟ್',
  'Leaf Blight': 'ಎಲೆ ಬ್ಲೈಟ್',
  'Bacterial Spot': 'ಬ್ಯಾಕ್ಟೀರಿಯಲ್ ಚುಕ್ಕೆ',
  'Leaf Rust': 'ಎಲೆ ತುಕ್ಕು',
  'Powdery Mildew': 'ಪೌಡರಿ ಶಿಲೀಂಧ್ರ',
  'Downy Mildew': 'ಡೌನಿ ಶಿಲೀಂಧ್ರ',
  'Root Rot': 'ಬೇರು ಕೊಳೆತ',
  'Rust Disease': 'ತುಕ್ಕು ರೋಗ',
  'Anthracnose': 'ಆಂಥ್ರಾಕ್ನೋಸ್',
  'Fusarium Wilt': 'ಫ್ಯುಸೇರಿಯಂ ವಿಲ್ಟ್',
  'Mosaic Virus': 'ಮೊಸಾಯಿಕ್ ವೈರಸ್',
  'Leaf Curl': 'ಎಲೆ ಸುರುಳಿ',
  'Yellow Leaf': 'ಹಳದಿ ಎಲೆ',
  'Stem Rot': 'ಕಾಂಡ ಕೊಳೆತ',
  'Fruit Rot': 'ಹಣ್ಣು ಕೊಳೆತ',
  'Wilt': 'ಸೊರಗುವಿಕೆ',
  'Blight': 'ಬ್ಲೈಟ್',
  'Spot': 'ಚುಕ್ಕೆ',
  'Rot': 'ಕೊಳೆತ',
  'Unknown': 'ಅಜ್ಞಾತ',

  // Common remedy terms
  'Apply': 'ಅನ್ವಯಿಸಿ',
  'Spray': 'ಸಿಂಪಡಿಸಿ',
  'Mix': 'ಮಿಶ್ರಣ ಮಾಡಿ',
  'water': 'ನೀರು',
  'per liter': 'ಪ್ರತಿ ಲೀಟರ್‌ಗೆ',
  'per litre': 'ಪ್ರತಿ ಲೀಟರ್‌ಗೆ',
  'grams': 'ಗ್ರಾಂ',
  'ml': 'ಮಿಲಿ',
  'kg': 'ಕೆಜಿ',
  'NPK': 'ಎನ್‌ಪಿಕೆ',
  'morning': 'ಬೆಳಿಗ್ಗೆ',
  'evening': 'ಸಂಜೆ',
  'days': 'ದಿನಗಳು',
  'weeks': 'ವಾರಗಳು',
  'once': 'ಒಮ್ಮೆ',
  'twice': 'ಎರಡು ಬಾರಿ',
  'daily': 'ದಿನನಿತ್ಯ',
  'weekly': 'ವಾರಕ್ಕೊಮ್ಮೆ',
  'organic': 'ಸಾವಯವ',
  'chemical': 'ರಾಸಾಯನಿಕ',
  'fungicide': 'ಶಿಲೀಂಧ್ರನಾಶಕ',
  'pesticide': 'ಕೀಟನಾಶಕ',
  'insecticide': 'ಕೀಟನಾಶಕ',
  'neem oil': 'ಬೇವಿನ ಎಣ್ಣೆ',
  'copper': 'ತಾಮ್ರ',
  'sulfur': 'ಗಂಧಕ',
  'Remove': 'ತೆಗೆದುಹಾಕಿ',
  'infected': 'ಸೋಂಕಿತ',
  'leaves': 'ಎಲೆಗಳು',
  'plants': 'ಸಸ್ಯಗಳು',
  'immediately': 'ತಕ್ಷಣ',
  'Prevention': 'ತಡೆಗಟ್ಟುವಿಕೆ',
  'Treatment': 'ಚಿಕಿತ್ಸೆ',
  'Dosage': 'ಡೋಸ್',
  'Application': 'ಅನ್ವಯ',
  'Consult': 'ಸಮಾಲೋಚಿಸಿ',
  'expert': 'ತಜ್ಞ',
  'officer': 'ಅಧಿಕಾರಿ',
  'agriculture': 'ಕೃಷಿ',
  'Irrigate': 'ನೀರಾವರಿ ಮಾಡಿ',
  'minutes': 'ನಿಮಿಷಗಳು',
  'hours': 'ಗಂಟೆಗಳು',
  'No pesticide needed': 'ಕೀಟನಾಶಕ ಬೇಕಾಗಿಲ್ಲ',
  'No action needed': 'ಕ್ರಮ ಬೇಕಾಗಿಲ್ಲ',
  'No remedial measures needed': 'ಪರಿಹಾರ ಕ್ರಮಗಳು ಅಗತ್ಯವಿಲ್ಲ',

  // Severity levels
  'Mild': 'ಸೌಮ್ಯ',
  'Moderate': 'ಮಧ್ಯಮ',
  'Severe': 'ತೀವ್ರ',
  'Critical': 'ನಿರ್ಣಾಯಕ',
  'Low': 'ಕಡಿಮೆ',
  'Medium': 'ಮಧ್ಯಮ',
  'High': 'ಹೆಚ್ಚು',

  // Common UI terms
  'Yes': 'ಹೌದು',
  'No': 'ಇಲ್ಲ',
  'Disease': 'ರೋಗ',
  'Detected': 'ಪತ್ತೆಯಾಗಿದೆ',
  'Confidence': 'ವಿಶ್ವಾಸ',
  'Remedy': 'ಪರಿಹಾರ',
  'Grid': 'ಗ್ರಿಡ್',
  'Speak': 'ಓದಿ',
  'Stop': 'ನಿಲ್ಲಿಸಿ',
};

// Create reverse map (KN -> EN)
const KN_TO_EN_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(EN_TO_KN_MAP).map(([en, kn]) => [kn, en])
);

// Escape special regex characters
function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Translate text from English to Kannada
export function translateToKannada(text: string): string {
  if (!text) return text;

  let translated = text;

  // Sort by length (longest first) to prevent partial matches
  const sortedEntries = Object.entries(EN_TO_KN_MAP).sort(
    (a, b) => b[0].length - a[0].length
  );

  for (const [en, kn] of sortedEntries) {
    const regex = new RegExp(escapeRegExp(en), 'gi');
    translated = translated.replace(regex, kn);
  }

  return translated;
}

// Translate text from Kannada to English
export function translateToEnglish(text: string): string {
  if (!text) return text;

  let translated = text;

  // Sort by length (longest first) to prevent partial matches
  const sortedEntries = Object.entries(KN_TO_EN_MAP).sort(
    (a, b) => b[0].length - a[0].length
  );

  for (const [kn, en] of sortedEntries) {
    const regex = new RegExp(escapeRegExp(kn), 'g');
    translated = translated.replace(regex, en);
  }

  return translated;
}

// Hook for translation
export function useTranslate() {
  const { language } = useLanguageStore();

  // Translate to current language (handles both directions)
  const translate = useCallback(
    (text: string): string => {
      if (!text) return text;
      
      // If in English mode, convert any Kannada text to English
      if (language === 'en') {
        return translateToEnglish(text);
      }
      
      // If in Kannada mode, convert English to Kannada
      return translateToKannada(text);
    },
    [language]
  );

  // Simple translation helper with explicit KN override
  const t = useCallback(
    (enText: string, knText?: string): string => {
      if (language === 'kn' && knText) return knText;
      if (language === 'kn') return translateToKannada(enText);
      return enText;
    },
    [language]
  );

  return { translate, t, language, isKannada: language === 'kn' };
}

// Export the translation maps for extending
export { EN_TO_KN_MAP, KN_TO_EN_MAP };
