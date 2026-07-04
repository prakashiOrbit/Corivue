import { parseMeasurementFrame } from '../src/services/ble/shecanGatt';

describe('parseMeasurementFrame', () => {
  it('parses a full temp+pH+ts+battery frame', () => {
    // flags: TEMP|PH|TS|BAT|STABLE = 0x1F
    // temp 3712 => 37.12 C (0x0E80 LE), pH 4200 => 4.200 (0x1068 LE), battery 77
    const secs = 1_700_000_000;
    const bytes = [
      0x1f, 0x01,
      0x80, 0x0e, // temp 3712
      0x68, 0x10, // pH 4200
      secs & 0xff, (secs >> 8) & 0xff, (secs >> 16) & 0xff, (secs >> 24) & 0xff,
      77,
    ];
    const s = parseMeasurementFrame(bytes)!;
    expect(s.temperature).toBeCloseTo(37.12, 2);
    expect(s.ph).toBeCloseTo(4.2, 3);
    expect(s.batteryPct).toBe(77);
    expect(s.stable).toBe(true);
    expect(s.artifact).toBe(false);
    expect(s.timestamp).toBe(new Date(secs * 1000).toISOString());
  });

  it('treats sentinels as NaN (failed sensor read)', () => {
    // flags TEMP|PH; temp 0x8000 (invalid), pH 0xFFFF (invalid)
    const bytes = [0x03, 0x02, 0x00, 0x80, 0xff, 0xff];
    const s = parseMeasurementFrame(bytes)!;
    expect(Number.isNaN(s.temperature)).toBe(true);
    expect(Number.isNaN(s.ph)).toBe(true);
  });

  it('flags motion artifacts', () => {
    // flags TEMP|ARTIFACT = 0x21, temp 3650 => 36.50
    const bytes = [0x21, 0x05, 0x42, 0x0e];
    const s = parseMeasurementFrame(bytes)!;
    expect(s.temperature).toBeCloseTo(36.5, 2);
    expect(s.artifact).toBe(true);
    expect(s.stable).toBe(false);
  });

  it('returns null on a too-short frame', () => {
    expect(parseMeasurementFrame([0x00])).toBeNull();
  });
});
