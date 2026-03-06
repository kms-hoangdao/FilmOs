import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import en from './locales/en.json';
import vi from './locales/vi.json';
import { getLanguagePreference } from './language.storage';

const DEFAULT_LANGUAGE = 'en';
const COMPATIBILITY_JSON_VERSION = 'v3';
const TRANSLATION_NAMESPACE = 'translation';

export const AVAILABLE_LANGUAGES = {
  en: 'English',
  vi: 'Tiếng Việt'
} as const;

export type Language = keyof typeof AVAILABLE_LANGUAGES;

const getDeviceLocale = (): Language => {
  const locale = Localization.getLocales()[0];
  const languageCode = locale?.languageCode || DEFAULT_LANGUAGE;
  
  if (languageCode in AVAILABLE_LANGUAGES) {
    return languageCode as Language;
  }
  
  return DEFAULT_LANGUAGE;
};

const initializeI18n = async () => {
  const savedLanguage = await getLanguagePreference();
  const deviceLocale = getDeviceLocale();
  const initialLanguage = savedLanguage || deviceLocale;

  await i18n
    .use(initReactI18next)
    .init({
      compatibilityJSON: COMPATIBILITY_JSON_VERSION,
      resources: {
        en: {
          [TRANSLATION_NAMESPACE]: en
        },
        vi: {
          [TRANSLATION_NAMESPACE]: vi
        }
      },
      lng: initialLanguage,
      fallbackLng: DEFAULT_LANGUAGE,
      interpolation: {
        escapeValue: false
      },
      react: {
        useSuspense: false
      }
    });
};

initializeI18n();

export { i18n };
export default i18n;
