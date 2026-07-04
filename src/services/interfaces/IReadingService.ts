import type { Reading } from '../../types';

export interface IReadingService {
  getReadings(userId: string, metric?: string, days?: number): Promise<Reading[]>;
  getLatestReading(userId: string, metric: string): Promise<Reading | null>;
}
