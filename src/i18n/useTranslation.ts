import { useLocaleStore } from '../store/localeStore';
import { translations, type Lang } from './translations';

type Params = Record<string, string | number>;

function interpolate(str: string, params?: Params): string {
  if (!params) return str;
  return str.replace(/\{(\w+)\}/g, (_, k) => (k in params ? String(params[k]) : `{${k}}`));
}

/**
 * Minimal i18n hook. Subscribes to the locale store so components re-render on a
 * language change. Falls back to English, then to the raw key. Supports `{name}`
 * style interpolation via the params argument.
 */
export function useTranslation() {
  const lang = useLocaleStore((s) => s.lang);
  const t = (key: string, params?: Params): string => {
    const raw = translations[lang]?.[key] ?? translations.en[key] ?? key;
    return interpolate(raw, params);
  };
  return { t, lang: lang as Lang };
}
