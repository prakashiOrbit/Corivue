import { IDeviceService } from '../interfaces/IDeviceService';
import type { DeviceStatus, DiscoveredDevice, LiveSample } from '../../types';

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const DISCONNECTED: DeviceStatus = {
  connected: false,
  inPlace: false,
  batteryPct: 0,
  calibrationValid: false,
  lastSync: '',
  firmware: '',
};

/**
 * Simulated Corivue BLE peripheral. Holds the "hardware" state (connection, battery,
 * measurement stream) and emits Measurement-characteristic notifications on a timer
 * while measuring. Mirrors the GATT profile spec so the UI built against it is final;
 * only this class is replaced when real BLE lands.
 */
export class MockDeviceService implements IDeviceService {
  private status: DeviceStatus = { ...DISCONNECTED };
  private battery = 78;
  private measureTimer: ReturnType<typeof setInterval> | null = null;
  private listeners = new Set<(s: LiveSample) => void>();
  private sampleCount = 0;

  async getDeviceStatus(_userId: string): Promise<DeviceStatus> {
    await delay(300);
    return { ...this.status };
  }

  async scan(): Promise<DiscoveredDevice[]> {
    await delay(1800);
    return [
      { id: 'shecan-7A3F', name: 'Corivue-7A3F', rssi: -48, batteryPct: this.battery },
      { id: 'shecan-2B10', name: 'Corivue-2B10', rssi: -73, batteryPct: 55 },
    ];
  }

  async connect(_deviceId: string): Promise<DeviceStatus> {
    await delay(1500);
    this.status = {
      connected: true,
      inPlace: false,
      batteryPct: this.battery,
      calibrationValid: true,
      lastSync: new Date().toISOString(),
      firmware: 'v1.0.3',
    };
    return { ...this.status };
  }

  async disconnect(): Promise<void> {
    this.stopTimer();
    await delay(400);
    this.status = { ...DISCONNECTED };
  }

  async startMeasurement(): Promise<void> {
    await delay(600);
    this.status = { ...this.status, inPlace: true };
    this.sampleCount = 0;
    this.stopTimer();
    this.measureTimer = setInterval(() => this.emitSample(), 2000);
    // Emit one immediately so the UI isn't blank for 2s.
    this.emitSample();
  }

  async stopMeasurement(): Promise<void> {
    this.stopTimer();
    await delay(300);
    this.status = { ...this.status, inPlace: false };
  }

  subscribeReadings(cb: (sample: LiveSample) => void): () => void {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  async calibrate(onProgress?: (pct: number) => void): Promise<void> {
    // Simulate a 2-point calibration ramp (~3s).
    for (let pct = 0; pct <= 100; pct += 10) {
      onProgress?.(pct);
      await delay(300);
    }
    this.status = { ...this.status, calibrationValid: true };
  }

  // --- internals ---

  private stopTimer() {
    if (this.measureTimer) {
      clearInterval(this.measureTimer);
      this.measureTimer = null;
    }
  }

  private emitSample() {
    this.sampleCount += 1;
    // Drain battery slowly.
    if (this.sampleCount % 5 === 0 && this.battery > 0) {
      this.battery -= 1;
    }
    // First couple of samples read "unsettled" as the sensor equilibrates.
    const settling = this.sampleCount <= 2;
    const artifact = !settling && Math.random() < 0.12;
    const stable = !settling && !artifact;

    const temperature = round(36.5 + Math.sin(this.sampleCount / 6) * 0.35 + rand(-0.05, 0.05), 2);
    const ph = round(4.2 + Math.cos(this.sampleCount / 8) * 0.25 + rand(-0.03, 0.03), 2);

    const sample: LiveSample = {
      temperature,
      ph,
      batteryPct: this.battery,
      stable,
      artifact,
      timestamp: new Date().toISOString(),
    };

    this.status = {
      ...this.status,
      batteryPct: this.battery,
      lastSync: sample.timestamp,
    };

    this.listeners.forEach((cb) => cb(sample));
  }
}

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}
function round(v: number, dp: number) {
  const f = Math.pow(10, dp);
  return Math.round(v * f) / f;
}
