import dayjs from 'dayjs';
import type { AppNotification } from '../../types';

export const mockNotifications: AppNotification[] = [
  {
    id: 'notif-001',
    kind: 'fertile',
    title: 'Fertile Window',
    body: 'Your fertile window starts tomorrow. Consider tracking your temperature.',
    time: dayjs().subtract(12, 'day').toISOString(),
    read: false,
  },
  {
    id: 'notif-002',
    kind: 'ph-nudge',
    title: 'pH Reading Due',
    body: 'Time for your daily pH reading.',
    time: dayjs().subtract(1, 'day').toISOString(),
    read: false,
  },
  {
    id: 'notif-003',
    kind: 'battery',
    title: 'Low Battery',
    body: 'Your Corivue Temp probe battery is at 15%. Please recharge.',
    time: dayjs().subtract(2, 'day').toISOString(),
    read: true,
  },
  {
    id: 'notif-004',
    kind: 'sync',
    title: 'Sync Complete',
    body: 'Your device data has been synced successfully.',
    time: dayjs().subtract(3, 'day').toISOString(),
    read: true,
  },
  {
    id: 'notif-005',
    kind: 'fertile',
    title: 'Ovulation Likely',
    body: 'Based on your cycle, ovulation may occur today.',
    time: dayjs().subtract(8, 'day').toISOString(),
    read: false,
  },
];
