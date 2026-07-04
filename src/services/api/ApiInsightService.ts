import { IInsightService } from '../interfaces/IInsightService';
import type { Insight } from '../../types';
import { apiFetch, shecanPath } from './httpClient';

export class ApiInsightService implements IInsightService {
  async getCurrentInsight(_userId: string): Promise<Insight | null> {
    // Returns 204 (→ null) when there's no active insight.
    return apiFetch<Insight | null>(shecanPath('/insight'));
  }

  async dismissInsight(insightId: string): Promise<void> {
    await apiFetch<void>(shecanPath(`/insight/${encodeURIComponent(insightId)}/dismiss`), { method: 'POST' });
  }
}
