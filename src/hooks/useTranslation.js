import { useApp } from '@/pages/_app';
import en from '@/locales/en.json';
import ar from '@/locales/ar.json';
import zh from '@/locales/zh.json';

const dictionaries = { en, ar, zh };

export function useTranslation() {
  const { lang } = useApp();
  const dict = dictionaries[lang] || dictionaries.en;

  const t = (key, fallback = '') => {
    const keys = key.split('.');
    let value = dict;
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return fallback || key;
      }
    }
    return value;
  };

  return { t, lang };
}
