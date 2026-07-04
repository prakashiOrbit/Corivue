import type { DeviceStatus, DiscoveredDevice, LiveSample } from '../../types';

/**
 * Device / BLE control surface. The mock implements this with a simulated state
 * machine + timers; the real implementation (Sprint 8) maps these onto
 * react-native-ble-plx (scan/connect/notify per the GATT profile spec) plus the
 * platform's devicecontrol-plugin (connect/measure/disconnect commands).
 */
export interface IDeviceService {
  getDeviceStatus(userId: string): Promise<DeviceStatus>;

  // BLE lifecycle
  scan(): Promise<DiscoveredDevice[]>;
  connect(deviceId: string): Promise<DeviceStatus>;
  disconnect(): Promise<void>;

  // Measurement control (Control Point START/STOP in the GATT spec)
  startMeasurement(): Promise<void>;
  stopMeasurement(): Promise<void>;

  // Live Measurement-characteristic notifications. Returns an unsubscribe fn.
  subscribeReadings(cb: (sample: LiveSample) => void): () => void;

  // pH 2-point calibration (Calibration characteristic in the GATT spec).
  calibrate(onProgress?: (pct: number) => void): Promise<void>;
}
