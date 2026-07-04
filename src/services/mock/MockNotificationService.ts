import { INotificationService } from '../interfaces/INotificationService';
import type { AppNotification } from '../../types';
import { mockNotifications } from '../../mocks/fixtures/notifications';

const delay = (min = 250, max = 600) =>
  new Promise<void>((resolve) => setTimeout(resolve, Math.random() * (max - min) + min));

let seq = 0;

export class MockNotificationService implements INotificationService {
  private notifications: AppNotification[] = mockNotifications.map((n) => ({ ...n }));

  async getNotifications(_userId: string): Promise<AppNotification[]> {
    await delay();
    return this.notifications
      .map((n) => ({ ...n }))
      .sort((a, b) => (a.time < b.time ? 1 : -1));
  }

  async getUnreadCount(_userId: string): Promise<number> {
    await delay();
    return this.notifications.filter((n) => !n.read).length;
  }

  async markAsRead(notificationId: string): Promise<void> {
    await delay();
    const notif = this.notifications.find((n) => n.id === notificationId);
    if (notif) notif.read = true;
  }

  async markAllAsRead(_userId: string): Promise<void> {
    await delay();
    this.notifications.forEach((n) => { n.read = true; });
  }

  async addNotification(
    _userId: string,
    entry: Omit<AppNotification, 'id' | 'time' | 'read'>,
  ): Promise<AppNotification> {
    await delay();
    seq += 1;
    const created: AppNotification = {
      ...entry,
      id: `notif-${Date.now()}-${seq}`,
      time: new Date().toISOString(),
      read: false,
    };
    this.notifications.unshift(created);
    return created;
  }
}
