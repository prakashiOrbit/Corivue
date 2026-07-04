import dayjs from 'dayjs';
import type { UserProfile } from '../../types';

export const mockProfile: UserProfile = {
  id: 'user-a1b2c3',
  name: 'Sarah Johnson',
  gender: 'female',
  birthDate: dayjs().subtract(28, 'year').format('YYYY-MM-DD'),
  avgCycleLength: 28,
  lastPeriodDate: dayjs().subtract(21, 'day').format('YYYY-MM-DD'),
};
