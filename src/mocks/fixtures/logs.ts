import dayjs from 'dayjs';
import type { LogEntry } from '../../types';

const at = (daysAgo: number) => dayjs().subtract(daysAgo, 'day').hour(12).minute(0).second(0).toISOString();

export const mockLogs: LogEntry[] = [
  {
    id: 'log-001',
    type: 'period',
    date: at(21),
    data: { boundary: 'start', flow: 'medium' },
  },
  {
    id: 'log-002',
    type: 'symptom',
    date: at(14),
    data: { symptoms: ['Cramps'], mood: 'Irritable' },
  },
  {
    id: 'log-003',
    type: 'symptom',
    date: at(8),
    data: { symptoms: ['Ovulation pain'] },
  },
  {
    id: 'log-004',
    type: 'note',
    date: at(3),
    data: { text: 'Felt more energetic today' },
  },
  {
    id: 'log-005',
    type: 'symptom',
    date: at(1),
    data: { symptoms: ['Bloating', 'Fatigue'], mood: 'Tired' },
  },
];
