import { ICycleService } from '../interfaces/ICycleService';
import type { CycleState } from '../../types';
import { apiFetch, shecanPath } from './httpClient';

export class ApiCycleService implements ICycleService {
  // Cycle state is computed by the shecan-plugin inference engine.
  async getCurrentCycleState(_userId: string): Promise<CycleState> {
    return apiFetch<CycleState>(shecanPath('/cycle'));
  }
}
