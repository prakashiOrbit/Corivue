import { INotificationService } from '../interfaces/INotificationService';
import type { AppNotification } from '../../types';
import { apiFetch, shecanPath, jsonBody } from './httpClient';

export class ApiNotificationService implements INotificationService {
  async getNotifications(_userId: string): Promise<AppNotification[]> {
    return apiFetch<AppNotification[]>(shecanPath('/notifications'));
  }

  async getUnreadCount(_userId: string): Promise<number> {
    const res = await apiFetch<{ count: number }>(shecanPath('/notifications/unread-count'));
    return res.count;
  }

  async markAsRead(notificationId: string): Promise<void> {
    await apiFetch<void>(shecanPath(`/notifications/${encodeURIComponent(notificationId)}/read`), { method: 'POST' });
  }

  async markAllAsRead(_userId: string): Promise<void> {
    await apiFetch<void>(shecanPath('/notifications/read-all'), { method: 'POST' });
  }

  async addNotification(
    _userId: string,
    entry: Omit<AppNotification, 'id' | 'time' | 'read'>,
  ): Promise<AppNotification> {
    return apiFetch<AppNotification>(shecanPath('/notifications'), { method: 'POST', ...jsonBody(entry) });
  }
}
