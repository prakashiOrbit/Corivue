import { ILogService } from '../interfaces/ILogService';
import type { LogEntry } from '../../types';
import { mockStore } from './mockStore';

const delay = (min = 200, max = 500) =>
  new Promise<void>((resolve) => setTimeout(resolve, Math.random() * (max - min) + min));

// Monotonic-ish id counter (avoids collisions when two logs are added quickly).
let seq = 0;

export class MockLogService implements ILogService {
  async getLogs(userId: string): Promise<LogEntry[]> {
    await delay();
    const logs = await mockStore.getLogs(userId);
    return [...logs].sort((a, b) => (a.date < b.date ? 1 : -1));
  }

  async addLog(userId: string, entry: Omit<LogEntry, 'id'>): Promise<LogEntry> {
    await delay();
    seq += 1;
    // entry is already a valid union member; re-attaching id keeps it valid, but the
    // spread widens the discriminant, so assert back to LogEntry.
    const created = { ...entry, id: `log-${Date.now()}-${seq}` } as LogEntry;
    const logs = await mockStore.getLogs(userId);
    await mockStore.saveLogs(userId, [...logs, created]);
    return created;
  }

  async updateLog(userId: string, entry: LogEntry): Promise<LogEntry> {
    await delay();
    const logs = await mockStore.getLogs(userId);
    await mockStore.saveLogs(userId, logs.map((l) => (l.id === entry.id ? entry : l)));
    return entry;
  }

  async deleteLog(userId: string, id: string): Promise<void> {
    await delay();
    const logs = await mockStore.getLogs(userId);
    await mockStore.saveLogs(userId, logs.filter((l) => l.id !== id));
  }
}
