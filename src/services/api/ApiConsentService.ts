import { IConsentService } from '../interfaces/IConsentService';
import type { ConsentState } from '../../types';
import { apiFetch, shecanPath, jsonBody } from './httpClient';

export class ApiConsentService implements IConsentService {
  async getConsent(_userId: string): Promise<ConsentState> {
    return apiFetch<ConsentState>(shecanPath('/consent'));
  }

  async updateConsent(_userId: string, updates: Partial<ConsentState>): Promise<ConsentState> {
    return apiFetch<ConsentState>(shecanPath('/consent'), { method: 'PATCH', ...jsonBody(updates) });
  }
}
