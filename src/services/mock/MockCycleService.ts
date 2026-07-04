import { ICycleService } from '../interfaces/ICycleService';
import type { CycleState } from '../../types';
import { mockStore } from './mockStore';
import { computeCycleState } from '../../utils/cycleMath';

const delay = (min = 300, max = 800) =>
  new Promise<void>((resolve) => setTimeout(resolve, Math.random() * (max - min) + min));

export class MockCycleService implements ICycleService {
  async getCurrentCycleState(userId: string): Promise<CycleState> {
    await delay();
    console.log(`[MockCycleService] getCurrentCycleState for ${userId}`);
    // Derive the cycle from the user's actual profile (last period date + cycle
    // length) rather than a static fixture, so the dashboard reflects onboarding
    // input and advances with the calendar.
    const profile = await mockStore.getProfile(userId);
    return computeCycleState(profile.lastPeriodDate, profile.avgCycleLength);
  }
}
