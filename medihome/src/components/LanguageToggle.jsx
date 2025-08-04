import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../translations';

function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  return (
    <button
      aria-label="Switch language"
      onClick={() => setLanguage(language === 'en' ? 'np' : 'en')}
      style={{
        background: 'none',
        border: '1px solid #0074d9',
        color: '#0074d9',
        borderRadius: '4px',
        padding: '4px 10px',
        marginLeft: '1rem',
        cursor: 'pointer'
      }}
    >
      {language === 'en' ? translations.en.nepali : translations.np.english}
    </button>
  );
}

export default LanguageToggle;