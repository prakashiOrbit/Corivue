import type { AppNotification } from '../../types';

export interface INotificationService {
  getNotifications(userId: string): Promise<AppNotification[]>;
  getUnreadCount(userId: string): Promise<number>;
  markAsRead(notificationId: string): Promise<void>;
  markAllAsRead(userId: string): Promise<void>;
  addNotification(
    userId: string,
    entry: Omit<AppNotification, 'id' | 'time' | 'read'>,
  ): Promise<AppNotification>;
}
