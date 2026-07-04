import type { Insight } from '../../types';

export interface IInsightService {
  getCurrentInsight(userId: string): Promise<Insight | null>;
  dismissInsight(insightId: string): Promise<void>;
}
