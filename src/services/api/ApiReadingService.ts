import { IReadingService } from '../interfaces/IReadingService';
import type { Reading } from '../../types';
import { apiFetch, shecanPath } from './httpClient';

export class ApiReadingService implements IReadingService {
  async getReadings(_userId: string, metric?: string, days?: number): Promise<Reading[]> {
    const params = new URLSearchParams();
    if (metric) params.set('metric', metric);
    if (days != null) params.set('days', String(days));
    const qs = params.toString();
    return apiFetch<Reading[]>(shecanPath(`/readings${qs ? `?${qs}` : ''}`));
  }

  async getLatestReading(_userId: string, metric: string): Promise<Reading | null> {
    return apiFetch<Reading | null>(shecanPath(`/readings/latest?metric=${encodeURIComponent(metric)}`));
  }
}
