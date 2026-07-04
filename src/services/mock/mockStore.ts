import AsyncStorage from '@react-native-async-storage/async-storage';
import type { UserProfile, ConsentState, LogEntry } from '../../types';
import { mockProfile } from '../../mocks/fixtures/profile';
import { mockLogs } from '../../mocks/fixtures/logs';

/**
 * Shared persistence layer for the mock services — this is the stand-in for the
 * backend database. Profile / consent written during onboarding are persisted here
 * (AsyncStorage), so the read path (getProfile, getCurrentCycleState, getConsent)
 * reflects what the user actually entered, and survives app restarts.
 *
 * When USE_MOCKS is flipped off, the Api* services talk to the real backend instead
 * and this file is simply unused — no UI or hook changes required.
 */

const profileKey = (userId: string) => `@shecan/profile/${userId}`;
const consentKey = (userId: string) => `@shecan/consent/${userId}`;
const logsKey = (userId: string) => `@shecan/logs/${userId}`;

const defaultConsent: ConsentState = {
  dataSharing: true,
  reproductiveHealth: true,
  clinicianShare: false,
  analytics: false,
};

export const mockStore = {
  async getProfile(userId: string): Promise<UserProfile> {
    try {
      const raw = await AsyncStorage.getItem(profileKey(userId));
      if (raw) return JSON.parse(raw) as UserProfile;
    } catch {}
    // Fallback: demo fixture (e.g. a returning demo user with no saved profile).
    return { ...mockProfile, id: userId };
  },

  async saveProfile(userId: string, profile: UserProfile): Promise<UserProfile> {
    const toSave: UserProfile = { ...profile, id: userId };
    await AsyncStorage.setItem(profileKey(userId), JSON.stringify(toSave));
    return toSave;
  },

  async getConsent(userId: string): Promise<ConsentState> {
    try {
      const raw = await AsyncStorage.getItem(consentKey(userId));
      if (raw) return JSON.parse(raw) as ConsentState;
    } catch {}
    return { ...defaultConsent };
  },

  async saveConsent(userId: string, consent: ConsentState): Promise<ConsentState> {
    await AsyncStorage.setItem(consentKey(userId), JSON.stringify(consent));
    return consent;
  },

  async getLogs(userId: string): Promise<LogEntry[]> {
    try {
      const raw = await AsyncStorage.getItem(logsKey(userId));
      if (raw) return JSON.parse(raw) as LogEntry[];
    } catch {}
    // Seed with demo logs on first access so the calendar/history isn't empty.
    const seed = [...mockLogs];
    await this.saveLogs(userId, seed);
    return seed;
  },

  async saveLogs(userId: string, logs: LogEntry[]): Promise<LogEntry[]> {
    await AsyncStorage.setItem(logsKey(userId), JSON.stringify(logs));
    return logs;
  },

  // GDPR-style erasure: wipe all locally-persisted data for a user.
  async clearUser(userId: string): Promise<void> {
    await AsyncStorage.multiRemove([profileKey(userId), consentKey(userId), logsKey(userId)]);
  },
};
