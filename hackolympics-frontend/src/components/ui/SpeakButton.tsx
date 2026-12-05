'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { useLanguageStore } from '@/store/languageStore';

interface SpeakButtonProps {
  text: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'icon' | 'text' | 'full';
  label?: string;
}

export function SpeakButton({
  text,
  className = '',
  size = 'sm',
  variant = 'icon',
  label,
}: SpeakButtonProps) {
  const { language } = useLanguageStore();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  // Load voices on mount and when they change
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsSupported(false);
      return;
    }

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        voicesRef.current = voices;
        setVoicesLoaded(true);
      }
    };

    // Load immediately if already available
    loadVoices();

    // Also listen for voiceschanged event (Chrome loads voices async)
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, []);

  const speak = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    // Stop any ongoing speech
    window.speechSynthesis.cancel();

    if (!text) return;

    // Use the text as-is - it should already be in the correct language
    // from the component that passed it
    const textToSpeak = text;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    
    // Set language based on current selection
    const targetLang = language === 'kn' ? 'kn-IN' : 'en-IN';
    utterance.lang = targetLang;
    utterance.rate = 0.85;
    utterance.pitch = 1;

    // Find appropriate voice - be more flexible with matching
    const voices = voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
    
    let matchingVoice: SpeechSynthesisVoice | undefined;
    
    if (language === 'kn') {
      // Try to find Kannada voice
      matchingVoice = voices.find((v) => v.lang === 'kn-IN') ||
                      voices.find((v) => v.lang.startsWith('kn')) ||
                      voices.find((v) => v.lang.includes('kn'));
      
      // If no Kannada voice, use Hindi as fallback (similar script)
      if (!matchingVoice) {
        matchingVoice = voices.find((v) => v.lang === 'hi-IN') ||
                        voices.find((v) => v.lang.startsWith('hi'));
      }
    } else {
      // English voice
      matchingVoice = voices.find((v) => v.lang === 'en-IN') ||
                      voices.find((v) => v.lang === 'en-US') ||
                      voices.find((v) => v.lang.startsWith('en'));
    }

    if (matchingVoice) {
      utterance.voice = matchingVoice;
      utterance.lang = matchingVoice.lang; // Use the voice's actual language
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = (e) => {
      console.warn('TTS error:', e);
      setIsSpeaking(false);
    };

    window.speechSynthesis.speak(utterance);
  }, [text, language]);

  const stop = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  const handleClick = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak();
    }
  };

  if (!isSupported) return null;

  const sizeClasses = {
    sm: 'p-1.5 text-xs',
    md: 'p-2 text-sm',
    lg: 'p-2.5 text-base',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const baseClasses = `
    inline-flex items-center justify-center gap-1.5
    rounded-lg transition-all duration-200
    ${isSpeaking
      ? 'bg-red-500/20 text-red-400 border border-red-500/40 hover:bg-red-500/30'
      : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/30'
    }
    ${sizeClasses[size]}
    ${className}
  `.trim();

  const speakLabel = language === 'kn' ? 'ಓದಿ' : 'Speak';
  const stopLabel = language === 'kn' ? 'ನಿಲ್ಲಿಸಿ' : 'Stop';

  return (
    <button
      type="button"
      onClick={handleClick}
      className={baseClasses}
      aria-label={isSpeaking ? stopLabel : (label || speakLabel)}
      title={isSpeaking ? stopLabel : (label || speakLabel)}
    >
      {isSpeaking ? (
        <svg className={iconSizes[size]} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
        </svg>
      ) : (
        <svg className={iconSizes[size]} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
        </svg>
      )}
      {(variant === 'text' || variant === 'full') && (
        <span>{isSpeaking ? stopLabel : (label || speakLabel)}</span>
      )}
    </button>
  );
}

export default SpeakButton;
