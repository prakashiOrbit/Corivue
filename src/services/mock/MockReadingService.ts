import { IReadingService } from '../interfaces/IReadingService';
import type { Reading } from '../../types';
import { mockTemperatureReadings, mockPhReadings } from '../../mocks/fixtures/readings';

const delay = (min = 300, max = 800) =>
  new Promise<void>((resolve) => setTimeout(resolve, Math.random() * (max - min) + min));

export class MockReadingService implements IReadingService {
  async getReadings(userId: string, metric?: string, days?: number): Promise<Reading[]> {
    await delay();
    console.log(`[MockReadingService] getReadings for ${userId}, metric=${metric}, days=${days}`);

    let readings: Reading[];
    if (metric === 'TEMP') {
      readings = [...mockTemperatureReadings];
    } else if (metric === 'PH') {
      readings = [...mockPhReadings];
    } else {
      readings = [...mockTemperatureReadings, ...mockPhReadings];
    }

    if (days != null && days > 0) {
      const cutoff = new Date(Date.now() - days * 86400000).toISOString();
      readings = readings.filter(r => r.timestamp >= cutoff);
    }

    return readings;
  }

  async getLatestReading(userId: string, metric: string): Promise<Reading | null> {
    await delay();
    console.log(`[MockReadingService] getLatestReading for ${userId}, metric=${metric}`);

    if (metric === 'TEMP') {
      return mockTemperatureReadings[mockTemperatureReadings.length - 1] ?? null;
    }
    if (metric === 'PH') {
      return mockPhReadings[mockPhReadings.length - 1] ?? null;
    }
    return null;
  }
}
