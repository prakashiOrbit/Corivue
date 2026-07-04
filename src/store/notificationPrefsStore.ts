import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { NotificationKind } from '../types';

const PREFS_KEY = '@shecan/notification-prefs';

type PrefMap = Record<NotificationKind, boolean>;

const defaults: PrefMap = {
  fertile: true,
  'ph-nudge': true,
  battery: true,
  sync: false,
};

interface NotificationPrefsState {
  prefs: PrefMap;
  init: () => Promise<void>;
  setPref: (kind: NotificationKind, value: boolean) => void;
  enabledFor: (kind: NotificationKind) => boolean;
}

export const useNotificationPrefsStore = create<NotificationPrefsState>((set, get) => ({
  prefs: { ...defaults },

  init: async () => {
    try {
      const raw = await AsyncStorage.getItem(PREFS_KEY);
      if (raw) set({ prefs: { ...defaults, ...JSON.parse(raw) } });
    } catch {}
  },

  setPref: (kind, value) => {
    const prefs = { ...get().prefs, [kind]: value };
    set({ prefs });
    AsyncStorage.setItem(PREFS_KEY, JSON.stringify(prefs)).catch(() => {});
  },

  enabledFor: (kind) => get().prefs[kind],
}));
