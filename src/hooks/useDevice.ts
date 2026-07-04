import { useDeviceStore } from '../store';

/** Live device status from the connection state machine (deviceStore). */
export function useDeviceStatus() {
  return useDeviceStore((s) => s.status);
}

/** Full device connection state + actions. */
export function useDeviceConnection() {
  return useDeviceStore();
}
