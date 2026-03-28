import { useState, useEffect } from 'react';

export function useLanguage() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') || 'ar'; } catch { return 'ar'; }
  });

  useEffect(() => {
    const handler = () => {
      try { setLang(localStorage.getItem('lang') || 'ar'); } catch {}
    };
    window.addEventListener('langchange', handler);
    return () => window.removeEventListener('langchange', handler);
  }, []);

  const toggleLang = () => {
    const newLang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('lang', newLang); } catch {}
    window.dispatchEvent(new Event('langchange'));
  };

  return { lang, toggleLang, isRTL: lang === 'ar' };
}