import { IInsightService } from '../interfaces/IInsightService';
import type { Insight } from '../../types';
import { mockTemperatureReadings, mockPhReadings } from '../../mocks/fixtures/readings';

const delay = (min = 300, max = 700) =>
  new Promise<void>((resolve) => setTimeout(resolve, Math.random() * (max - min) + min));

const avg = (nums: number[]) => (nums.length ? nums.reduce((s, n) => s + n, 0) / nums.length : 0);

/**
 * Rule-based insight engine (mock stand-in for the future shecan-plugin inference
 * engine). Derives the most relevant insight from recent readings:
 *  - sustained elevated pH  → infection-screening nudge (warning)
 *  - post-ovulation temp rise → ovulation-likely (positive)
 *  - otherwise → a neutral "on track" pattern insight.
 */
function computeInsight(): Insight {
  const now = new Date().toISOString();
  const phValues = mockPhReadings.map((r) => r.value);
  const tempValues = mockTemperatureReadings.map((r) => r.value);

  const recentPh = avg(phValues.slice(-3));
  if (recentPh >= 4.5) {
    return {
      id: 'insight-ph',
      title: 'pH slightly elevated',
      body: 'Your recent vaginal pH has been above the typical range. If you notice unusual symptoms, consider testing for infection.',
      type: 'health',
      severity: 'warning',
      date: now,
      dismissed: false,
    };
  }

  const recentTemp = avg(tempValues.slice(-3));
  const priorTemp = avg(tempValues.slice(-9, -3));
  if (recentTemp && priorTemp && recentTemp - priorTemp >= 0.2) {
    return {
      id: 'insight-temp',
      title: 'Temperature rise detected',
      body: 'Your basal temperature has been elevated for several days, which suggests ovulation has likely occurred.',
      type: 'fertility',
      severity: 'positive',
      date: now,
      dismissed: false,
    };
  }

  return {
    id: 'insight-ontrack',
    title: 'Cycle on track',
    body: 'Your recent readings look consistent with your typical cycle.',
    type: 'pattern',
    severity: 'info',
    date: now,
    dismissed: false,
  };
}

export class MockInsightService implements IInsightService {
  private dismissedId: string | null = null;

  async getCurrentInsight(_userId: string): Promise<Insight | null> {
    await delay();
    const insight = computeInsight();
    if (insight.id === this.dismissedId) return null;
    return insight;
  }

  async dismissInsight(insightId: string): Promise<void> {
    await delay();
    this.dismissedId = insightId;
  }
}
