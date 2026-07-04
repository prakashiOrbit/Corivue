import { IConsentService } from '../interfaces/IConsentService';
import type { ConsentState } from '../../types';
import { mockStore } from './mockStore';

const delay = (min = 300, max = 800) =>
  new Promise<void>((resolve) => setTimeout(resolve, Math.random() * (max - min) + min));

export class MockConsentService implements IConsentService {
  async getConsent(userId: string): Promise<ConsentState> {
    await delay();
    console.log(`[MockConsentService] getConsent for ${userId}`);
    return mockStore.getConsent(userId);
  }

  async updateConsent(userId: string, updates: Partial<ConsentState>): Promise<ConsentState> {
    await delay();
    console.log(`[MockConsentService] updateConsent for ${userId}`, updates);
    const current = await mockStore.getConsent(userId);
    return mockStore.saveConsent(userId, { ...current, ...updates });
  }
}
