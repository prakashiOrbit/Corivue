import dayjs from 'dayjs';
import type { Reading } from '../../types';

function generateTempReadings(): Reading[] {
  const readings: Reading[] = [];
  const today = dayjs();
  // Ovulation happened ~8 days ago in a 28-day cycle starting 21 days ago
  // BBT: ~36.3-36.5 before ovulation, ~36.6-36.8 after ovulation
  for (let i = 60; i >= 0; i--) {
    const day = 60 - i; // 0 = 60 days ago
    const cycleDay = (21 - 60 + day + 28 * 3) % 28 + 1; // approximate cycle day
    const isLuteal = cycleDay > 14;
    const base = isLuteal ? 36.6 : 36.3;
    const noise = Math.random() * 0.2 - 0.1;
    readings.push({
      metric: 'TEMP',
      value: parseFloat((base + noise).toFixed(1)),
      unit: '°C',
      timestamp: today.subtract(60 - day, 'day').hour(7).minute(0).second(0).toISOString(),
      stable: Math.random() > 0.1,
      artifact: Math.random() > 0.95,
    });
  }
  return readings;
}

function generatePhReadings(): Reading[] {
  const readings: Reading[] = [];
  const today = dayjs();
  // Vaginal pH: ~3.8-4.2 follicular, ~4.0-4.5 luteal
  for (let i = 30; i >= 0; i--) {
    const day = 30 - i;
    const cycleDay = (21 - 30 + day + 28 * 2) % 28 + 1;
    const isLuteal = cycleDay > 14;
    const base = isLuteal ? 4.3 : 3.9;
    const noise = Math.random() * 0.4 - 0.2;
    readings.push({
      metric: 'PH',
      value: parseFloat((base + noise).toFixed(2)),
      unit: 'pH',
      timestamp: today.subtract(30 - day, 'day').hour(12).minute(0).second(0).toISOString(),
      stable: Math.random() > 0.15,
      artifact: Math.random() > 0.9,
    });
  }
  return readings;
}

export const mockTemperatureReadings: Reading[] = generateTempReadings();
export const mockPhReadings: Reading[] = generatePhReadings();
export const mockLatestTemp: Reading = mockTemperatureReadings[mockTemperatureReadings.length - 1];
export const mockLatestPh: Reading = mockPhReadings[mockPhReadings.length - 1];
