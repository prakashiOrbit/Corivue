import type { CycleState } from '../../types';

export interface ICycleService {
  getCurrentCycleState(userId: string): Promise<CycleState>;
}
