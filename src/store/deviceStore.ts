import { create } from 'zustand';
import type { BleConnectionState, DeviceStatus, DiscoveredDevice, LiveSample } from '../types';
import { DeviceService } from '../services';
import { useAuthStore } from './authStore';

const DISCONNECTED: DeviceStatus = {
  connected: false,
  inPlace: false,
  batteryPct: 0,
  calibrationValid: false,
  lastSync: '',
  firmware: '',
};

// Module-level handle to the live-readings subscription so it survives across
// store updates and can be torn down on disconnect.
let readingsUnsub: (() => void) | null = null;

interface DeviceState {
  connectionState: BleConnectionState;
  discovered: DiscoveredDevice[];
  status: DeviceStatus;
  liveSample: LiveSample | null;
  calibrating: boolean;
  calibrationPct: number;
  error: string | null;

  init: () => Promise<void>;
  scan: () => Promise<void>;
  connect: (deviceId: string) => Promise<void>;
  disconnect: () => Promise<void>;
  startMeasuring: () => Promise<void>;
  stopMeasuring: () => Promise<void>;
  calibrate: () => Promise<void>;
}

export const useDeviceStore = create<DeviceState>((set) => ({
  connectionState: 'idle',
  discovered: [],
  status: { ...DISCONNECTED },
  liveSample: null,
  calibrating: false,
  calibrationPct: 0,
  error: null,

  init: async () => {
    const userId = useAuthStore.getState().userId;
    if (!userId) return;
    try {
      const status = await DeviceService.getDeviceStatus(userId);
      set({ status, connectionState: status.connected ? 'connected' : 'idle' });
    } catch {
      // leave defaults
    }
  },

  scan: async () => {
    set({ connectionState: 'scanning', discovered: [], error: null });
    try {
      const discovered = await DeviceService.scan();
      set({ discovered, connectionState: 'idle' });
    } catch {
      set({ connectionState: 'error', error: 'Scan failed. Please try again.' });
    }
  },

  connect: async (deviceId) => {
    set({ connectionState: 'connecting', error: null });
    try {
      const status = await DeviceService.connect(deviceId);
      readingsUnsub?.();
      readingsUnsub = DeviceService.subscribeReadings((sample) => {
        set((s) => ({
          liveSample: sample,
          status: {
            ...s.status,
            inPlace: true,
            batteryPct: sample.batteryPct,
            lastSync: sample.timestamp,
          },
        }));
      });
      set({ status, connectionState: 'connected' });
    } catch {
      set({ connectionState: 'error', error: 'Could not connect to the device.' });
    }
  },

  disconnect: async () => {
    try {
      await DeviceService.disconnect();
    } finally {
      readingsUnsub?.();
      readingsUnsub = null;
      set({
        status: { ...DISCONNECTED },
        liveSample: null,
        connectionState: 'idle',
      });
    }
  },

  startMeasuring: async () => {
    try {
      await DeviceService.startMeasurement();
      set({ connectionState: 'measuring' });
    } catch {
      set({ error: 'Could not start measurement.' });
    }
  },

  stopMeasuring: async () => {
    try {
      await DeviceService.stopMeasurement();
    } finally {
      set((s) => ({
        connectionState: s.status.connected ? 'connected' : 'idle',
        status: { ...s.status, inPlace: false },
      }));
    }
  },

  calibrate: async () => {
    set({ calibrating: true, calibrationPct: 0 });
    try {
      await DeviceService.calibrate((pct) => set({ calibrationPct: pct }));
      set((s) => ({ status: { ...s.status, calibrationValid: true } }));
    } finally {
      set({ calibrating: false });
    }
  },
}));
