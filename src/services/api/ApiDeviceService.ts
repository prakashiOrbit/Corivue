import { IDeviceService } from '../interfaces/IDeviceService';
import type { DeviceStatus, DiscoveredDevice, LiveSample } from '../../types';
import { apiFetch, shecanPath } from './httpClient';

const BLE_MSG =
  'BLE requires react-native-ble-plx (native module — install + rebuild, Sprint 8). ' +
  'Wire scan/connect/notify to the GATT profile in src/services/ble/shecanGatt.ts, ' +
  'passing each Measurement notification through parseMeasurementFrame().';

/**
 * Real device service. The device *status* (last-known, persisted server-side) comes
 * over HTTP; the live BLE lifecycle needs react-native-ble-plx, which is not yet
 * installed. Those methods throw with guidance until the native BLE client is added.
 * The mock (MockDeviceService) covers the full lifecycle for development.
 */
export class ApiDeviceService implements IDeviceService {
  async getDeviceStatus(_userId: string): Promise<DeviceStatus> {
    return apiFetch<DeviceStatus>(shecanPath('/device/status'));
  }

  async scan(): Promise<DiscoveredDevice[]> {
    throw new Error(BLE_MSG);
  }
  async connect(_deviceId: string): Promise<DeviceStatus> {
    throw new Error(BLE_MSG);
  }
  async disconnect(): Promise<void> {
    throw new Error(BLE_MSG);
  }
  async startMeasurement(): Promise<void> {
    throw new Error(BLE_MSG);
  }
  async stopMeasurement(): Promise<void> {
    throw new Error(BLE_MSG);
  }
  subscribeReadings(_cb: (sample: LiveSample) => void): () => void {
    throw new Error(BLE_MSG);
  }
  async calibrate(_onProgress?: (pct: number) => void): Promise<void> {
    throw new Error(BLE_MSG);
  }
}
