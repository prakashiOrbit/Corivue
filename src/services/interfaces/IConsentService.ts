import type { ConsentState } from '../../types';

export interface IConsentService {
  getConsent(userId: string): Promise<ConsentState>;
  updateConsent(userId: string, updates: Partial<ConsentState>): Promise<ConsentState>;
}
