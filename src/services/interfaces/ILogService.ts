import type { LogEntry } from '../../types';

export interface ILogService {
  getLogs(userId: string): Promise<LogEntry[]>;
  addLog(userId: string, entry: Omit<LogEntry, 'id'>): Promise<LogEntry>;
  updateLog(userId: string, entry: LogEntry): Promise<LogEntry>;
  deleteLog(userId: string, id: string): Promise<void>;
}
