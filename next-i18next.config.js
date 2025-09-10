module.exports = {
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en', 'es', 'ru', 'ar', 'fr', 'de', 'it', 'ja', 'ko', 'zh', 'hi'],
    localeDetection: true,
  },
  reloadOnPrerender: process.env.NODE_ENV === 'development',
};
