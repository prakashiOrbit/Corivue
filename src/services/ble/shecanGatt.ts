import type { LiveSample } from '../../types';

/**
 * SheCan GATT profile constants + Measurement-frame parser.
 *
 * Pure, dependency-free, and unit-testable — it needs no native module. When
 * react-native-ble-plx is installed (Sprint 8 native step), the BLE client subscribes
 * to the Measurement characteristic and passes each notification's bytes to
 * parseMeasurementFrame() to produce a LiveSample. See SHECAN_GATT_PROFILE_SPEC.md.
 *
 * UUID base: 53484543-XXXX-4B69-9C2D-696F72626974 ("SHEC…iorbit").
 */
export const SHECAN_GATT = {
  service: '53484543-0001-4b69-9c2d-696f72626974',
  measurement: '53484543-0002-4b69-9c2d-696f72626974',
  controlPoint: '53484543-0003-4b69-9c2d-696f72626974',
  sensorStatus: '53484543-0004-4b69-9c2d-696f72626974',
  calibration: '53484543-0005-4b69-9c2d-696f72626974',
  deviceConfig: '53484543-0006-4b69-9c2d-696f72626974',
  // Standard services
  batteryService: '0000180f-0000-1000-8000-00805f9b34fb',
  batteryLevel: '00002a19-0000-1000-8000-00805f9b34fb',
} as const;

// Measurement flags (§7.1)
const FLAG_TEMP = 0x01;
const FLAG_PH = 0x02;
const FLAG_TS = 0x04;
const FLAG_BAT = 0x08;
const FLAG_STABLE = 0x10;
const FLAG_ARTIFACT = 0x20;

const TEMP_INVALID = -32768; // 0x8000 as sint16
const PH_INVALID = 0xffff;

/**
 * Parse a Measurement-characteristic notification (little-endian, flag-gated) into a
 * LiveSample. Returns null on a malformed/too-short frame. Sentinel values
 * (temp 0x8000, pH 0xFFFF) become NaN (failed sensor read).
 */
export function parseMeasurementFrame(input: Uint8Array | number[]): LiveSample | null {
  try {
    const b = input instanceof Uint8Array ? input : Uint8Array.from(input);
    if (b.length < 2) return null;
    const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);

    const flags = b[0];
    let o = 2; // skip flags(0) + sequence(1)

    let temperature = NaN;
    let ph = NaN;
    let batteryPct = 0;
    let timestamp: string | null = null;

    if (flags & FLAG_TEMP) {
      const raw = dv.getInt16(o, true); o += 2;
      temperature = raw === TEMP_INVALID ? NaN : raw / 100;
    }
    if (flags & FLAG_PH) {
      const raw = dv.getUint16(o, true); o += 2;
      ph = raw === PH_INVALID ? NaN : raw / 1000;
    }
    if (flags & FLAG_TS) {
      const secs = dv.getUint32(o, true); o += 4;
      timestamp = new Date(secs * 1000).toISOString();
    }
    if (flags & FLAG_BAT) {
      batteryPct = b[o]; o += 1;
    }

    return {
      temperature,
      ph,
      batteryPct,
      stable: !!(flags & FLAG_STABLE),
      artifact: !!(flags & FLAG_ARTIFACT),
      timestamp: timestamp ?? new Date().toISOString(),
    };
  } catch {
    return null;
  }
}
