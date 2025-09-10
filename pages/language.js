import { useState } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { motion } from 'framer-motion';
import { Globe, ArrowRight } from 'lucide-react';

const languages = [
  { code: 'pt', name: 'Português', flag: '🇧🇷', nativeName: 'Português' },
  { code: 'en', name: 'English', flag: '🇺🇸', nativeName: 'English' },
  { code: 'es', name: 'Español', flag: '🇪🇸', nativeName: 'Español' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺', nativeName: 'Русский' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦', nativeName: 'العربية' },
  { code: 'fr', name: 'Français', flag: '🇫🇷', nativeName: 'Français' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪', nativeName: 'Deutsch' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹', nativeName: 'Italiano' },
  { code: 'ja', name: '日本語', flag: '🇯🇵', nativeName: '日本語' },
  { code: 'ko', name: '한국어', flag: '🇰🇷', nativeName: '한국어' },
  { code: 'zh', name: '中文', flag: '🇨🇳', nativeName: '中文' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳', nativeName: 'हिन्दी' },
];

export default function LanguageScreen() {
  const { t } = useTranslation('common');
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] = useState('pt');

  const handleLanguageSelect = (languageCode) => {
    setSelectedLanguage(languageCode);
  };

  const handleContinue = () => {
    router.push('/register', '/register', { locale: selectedLanguage });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center mb-6">
          <Globe className="w-12 h-12 text-gold-500 mr-4" />
          <h1 className="text-4xl font-bold gradient-text">BitWallet</h1>
        </div>
        <h2 className="text-2xl text-gold-500 font-semibold mb-2">{t('selectLanguage')}</h2>
        <p className="text-textMuted">{t('welcome')}</p>
      </motion.div>

      {/* Language Grid */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl mb-12"
      >
        {languages.map((language, index) => (
          <motion.button
            key={language.code}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={() => handleLanguageSelect(language.code)}
            className={`p-6 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
              selectedLanguage === language.code
                ? 'border-gold-500 bg-gold-500 bg-opacity-10'
                : 'border-surfaceLight bg-surface hover:border-gold-500'
            }`}
          >
            <div className="flex items-center space-x-4">
              <span className="text-3xl">{language.flag}</span>
              <div className="text-left">
                <h3 className="font-semibold text-text">{language.nativeName}</h3>
                <p className="text-sm text-textMuted">{language.name}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </motion.div>

      {/* Continue Button */}
      <motion.button
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        onClick={handleContinue}
        className="btn-primary flex items-center space-x-2 px-8 py-4 text-lg"
      >
        <span>{t('continue')}</span>
        <ArrowRight className="w-5 h-5" />
      </motion.button>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute bottom-8 text-center"
      >
        <p className="text-textMuted text-sm">
          {t('slogan')} • {t('welcome')}
        </p>
      </motion.div>
    </div>
  );
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
    },
  };
}
