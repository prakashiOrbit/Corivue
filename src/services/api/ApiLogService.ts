import { ILogService } from '../interfaces/ILogService';
import type { LogEntry } from '../../types';
import { apiFetch, shecanPath, jsonBody } from './httpClient';

export class ApiLogService implements ILogService {
  async getLogs(_userId: string): Promise<LogEntry[]> {
    return apiFetch<LogEntry[]>(shecanPath('/logs'));
  }

  async addLog(_userId: string, entry: Omit<LogEntry, 'id'>): Promise<LogEntry> {
    return apiFetch<LogEntry>(shecanPath('/logs'), { method: 'POST', ...jsonBody(entry) });
  }

  async updateLog(_userId: string, entry: LogEntry): Promise<LogEntry> {
    return apiFetch<LogEntry>(shecanPath(`/logs/${encodeURIComponent(entry.id)}`), { method: 'PUT', ...jsonBody(entry) });
  }

  async deleteLog(_userId: string, id: string): Promise<void> {
    await apiFetch<void>(shecanPath(`/logs/${encodeURIComponent(id)}`), { method: 'DELETE' });
  }
}
