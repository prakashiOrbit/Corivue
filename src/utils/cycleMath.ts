import dayjs from 'dayjs';
import type { CycleState, CyclePhase } from '../types';

/**
 * Cycle phase for any date, given the last period date + average cycle length.
 * Wraps across multiple cycles, so dates before/after the recorded LMP resolve
 * correctly. Shared by the trends chart overlay and the calendar.
 */
export function phaseForDate(date: string, lastPeriodDate: string, cycleLength: number): CyclePhase {
  const len = cycleLength > 0 ? cycleLength : 28;
  const daysSince = dayjs(date).startOf('day').diff(dayjs(lastPeriodDate).startOf('day'), 'day');
  const cycleDay = (((daysSince % len) + len) % len) + 1;
  return getCyclePhase(cycleDay, len);
}

export function getCycleDay(lastPeriodDate: string, today?: string): number {
  const start = dayjs(lastPeriodDate);
  const now = today ? dayjs(today) : dayjs();
  return now.diff(start, 'day') + 1;
}

export function getCyclePhase(cycleDay: number, avgCycleLength: number): 'menstrual' | 'follicular' | 'ovulation' | 'luteal' {
  const ovulationDay = avgCycleLength - 14;
  if (cycleDay <= 5) return 'menstrual';
  if (cycleDay <= ovulationDay - 1) return 'follicular';
  if (cycleDay <= ovulationDay + 1) return 'ovulation';
  return 'luteal';
}

export function getFertileWindow(lastPeriodDate: string, avgCycleLength: number): { start: string; end: string } {
  const ovulationDay = avgCycleLength - 14;
  const start = dayjs(lastPeriodDate).add(ovulationDay - 5, 'day');
  const end = dayjs(lastPeriodDate).add(ovulationDay + 1, 'day');
  return { start: start.format('YYYY-MM-DD'), end: end.format('YYYY-MM-DD') };
}

export function getOvulationDate(lastPeriodDate: string, avgCycleLength: number): string {
  return dayjs(lastPeriodDate).add(avgCycleLength - 14, 'day').format('YYYY-MM-DD');
}

export function getNextPeriodDate(lastPeriodDate: string, avgCycleLength: number): string {
  return dayjs(lastPeriodDate).add(avgCycleLength, 'day').format('YYYY-MM-DD');
}

/**
 * Derive the full current cycle state from the user's last period date + average
 * cycle length. Wraps forward if the recorded last period is more than one cycle
 * ago, so the state always reflects the cycle the user is in *today* and advances
 * with the calendar. This is the logic the backend inference engine will own later;
 * for now it powers the mock so the dashboard reflects real onboarding input.
 */
export function computeCycleState(lastPeriodDate: string, avgCycleLength: number): CycleState {
  const length = avgCycleLength > 0 ? avgCycleLength : 28;
  const daysSince = Math.max(0, dayjs().startOf('day').diff(dayjs(lastPeriodDate).startOf('day'), 'day'));
  const cyclesElapsed = Math.floor(daysSince / length);
  const cycleStart = dayjs(lastPeriodDate).add(cyclesElapsed * length, 'day');
  const dayOfCycle = daysSince % length + 1;
  const startStr = cycleStart.format('YYYY-MM-DD');

  return {
    phase: getCyclePhase(dayOfCycle, length),
    dayOfCycle,
    cycleLength: length,
    fertileWindow: getFertileWindow(startStr, length),
    ovulationDate: getOvulationDate(startStr, length),
    nextPeriodDate: getNextPeriodDate(startStr, length),
  };
}

export function getPhaseColor(phase: string): string {
  const map: Record<string, string> = {
    menstrual: '#E86B8A',
    follicular: '#F4A261',
    ovulation: '#2A9D8F',
    luteal: '#A78BFA',
  };
  return map[phase] || '#6B7280';
}
