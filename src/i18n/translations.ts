import { common } from './modules/common';
import { auth } from './modules/auth';
import { onboarding } from './modules/onboarding';
import { home } from './modules/home';
import { log } from './modules/log';
import { device } from './modules/device';
import { settings } from './modules/settings';

export type Lang = 'en' | 'fr' | 'ar' | 'nl' | 'de';

export const LANGUAGES: { code: Lang; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'fr', label: 'French', native: 'Français' },
  { code: 'ar', label: 'Arabic', native: 'العربية' },
  { code: 'nl', label: 'Dutch', native: 'Nederlands' },
  { code: 'de', label: 'German', native: 'Deutsch' },
];

const modules = [common, auth, onboarding, home, log, device, settings];

function compose(lang: Lang): Record<string, string> {
  return modules.reduce((acc, m) => ({ ...acc, ...(m as any)[lang] }), {} as Record<string, string>);
}

export const translations: Record<Lang, Record<string, string>> = {
  en: compose('en'),
  fr: compose('fr'),
  ar: compose('ar'),
  nl: compose('nl'),
  de: compose('de'),
};
