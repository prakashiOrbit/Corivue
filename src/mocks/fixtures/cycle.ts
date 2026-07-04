import dayjs from 'dayjs';
import type { CycleState } from '../../types';

export const mockCycleState: CycleState = {
  phase: 'luteal',
  dayOfCycle: 21,
  cycleLength: 28,
  fertileWindow: {
    start: dayjs().subtract(12, 'day').format('YYYY-MM-DD'),
    end: dayjs().subtract(6, 'day').format('YYYY-MM-DD'),
  },
  ovulationDate: dayjs().subtract(8, 'day').format('YYYY-MM-DD'),
  nextPeriodDate: dayjs().add(7, 'day').format('YYYY-MM-DD'),
};
