import { create } from 'zustand';
import { I18nManager } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Lang } from '../i18n/translations';

const LANG_KEY = '@shecan/lang';

// Arabic is right-to-left. forceRTL only fully re-lays-out native views after an app
// reload, so a language switch to/from Arabic takes full visual effect on next launch.
function applyDirection(lang: Lang) {
  const shouldRTL = lang === 'ar';
  if (I18nManager.isRTL !== shouldRTL) {
    I18nManager.allowRTL(shouldRTL);
    I18nManager.forceRTL(shouldRTL);
  }
}

interface LocaleState {
  lang: Lang;
  setLanguage: (lang: Lang) => Promise<void>;
  init: () => Promise<void>;
}

export const useLocaleStore = create<LocaleState>((set) => ({
  lang: 'en',

  setLanguage: async (lang) => {
    set({ lang });
    applyDirection(lang);
    await AsyncStorage.setItem(LANG_KEY, lang).catch(() => {});
  },

  init: async () => {
    try {
      const saved = (await AsyncStorage.getItem(LANG_KEY)) as Lang | null;
      if (saved) {
        set({ lang: saved });
        applyDirection(saved);
      }
    } catch {}
  },
}));
