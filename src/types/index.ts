export type CyclePhase = 'menstrual' | 'follicular' | 'ovulation' | 'luteal';

export type MetricType = 'TEMP' | 'PH';

export interface UserProfile {
  id: string;
  name: string;
  gender: string;
  birthDate: string;
  avgCycleLength: number;
  lastPeriodDate: string;
}

export interface FertileWindow {
  start: string;
  end: string;
}

export interface CycleState {
  phase: CyclePhase;
  dayOfCycle: number;
  cycleLength: number;
  fertileWindow: FertileWindow;
  ovulationDate: string;
  nextPeriodDate: string;
}

export interface Reading {
  metric: MetricType;
  value: number;
  unit: string;
  timestamp: string;
  stable: boolean;
  artifact: boolean;
}

export interface DeviceStatus {
  connected: boolean;
  inPlace: boolean;
  batteryPct: number;
  calibrationValid: boolean;
  lastSync: string;
  firmware: string;
}

// A device found during a BLE scan (mirrors advertising data in the GATT spec:
// local name + Manufacturer Specific Data). rssi drives the signal-strength UI.
export interface DiscoveredDevice {
  id: string;
  name: string;
  rssi: number;
  batteryPct: number;
}

// Connection lifecycle — mirrors the GATT measurement state machine
// (advertising → connecting → connected/idle → measuring), plus scanning/error.
export type BleConnectionState =
  | 'idle'
  | 'scanning'
  | 'connecting'
  | 'connected'
  | 'measuring'
  | 'error';

// One live Measurement-characteristic notification: temperature + pH in a single
// frame, with the stable/artifact flags and battery from the GATT spec (§7.1).
export interface LiveSample {
  temperature: number;
  ph: number;
  batteryPct: number;
  stable: boolean;
  artifact: boolean;
  timestamp: string;
}

export type LogType = 'period' | 'symptom' | 'note';

export type FlowLevel = 'light' | 'medium' | 'heavy';

export interface PeriodLogData {
  boundary?: 'start' | 'end';
  flow?: FlowLevel;
}
export interface SymptomLogData {
  symptoms: string[];
  mood?: string;
}
export interface NoteLogData {
  text: string;
}

// Discriminated union — narrowing on `type` gives a correctly-typed `data`.
export type LogEntry =
  | { id: string; type: 'period'; date: string; data: PeriodLogData }
  | { id: string; type: 'symptom'; date: string; data: SymptomLogData }
  | { id: string; type: 'note'; date: string; data: NoteLogData };

export type NotificationKind = 'fertile' | 'ph-nudge' | 'battery' | 'sync';

export interface AppNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export interface ConsentState {
  dataSharing: boolean;
  reproductiveHealth: boolean;
  clinicianShare: boolean;
  analytics: boolean;
}

export type { Insight } from './insight';
