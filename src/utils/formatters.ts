import dayjs from 'dayjs';

export function formatDate(date: string, fmt = 'MMM D, YYYY'): string {
  return dayjs(date).format(fmt);
}

export function formatTime(date: string): string {
  return dayjs(date).format('h:mm A');
}

export function formatRelative(date: string): string {
  const d = dayjs(date);
  const now = dayjs();
  const diffMin = now.diff(d, 'minute');
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHour = now.diff(d, 'hour');
  if (diffHour < 24) return `${diffHour}h ago`;
  const diffDay = now.diff(d, 'day');
  if (diffDay === 1) return 'Yesterday';
  if (diffDay < 7) return `${diffDay}d ago`;
  return d.format('MMM D');
}

export function formatTemp(value: number): string {
  return `${value.toFixed(1)}°C`;
}

export function formatPh(value: number): string {
  return value.toFixed(2);
}
