import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { NotificationService } from '../services';
import { useAuthStore } from '../store';
import type { AppNotification } from '../types';

export function useNotifications() {
  const userId = useAuthStore((s) => s.userId);
  return useQuery({
    queryKey: ['notifications'],
    queryFn: () => NotificationService.getNotifications(userId!),
    enabled: !!userId,
  });
}

export function useUnreadCount() {
  const userId = useAuthStore((s) => s.userId);
  return useQuery({
    queryKey: ['notifications', 'unread'],
    queryFn: () => NotificationService.getUnreadCount(userId!),
    enabled: !!userId,
  });
}

export function useMarkAsRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => NotificationService.markAsRead(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['notifications'] }),
  });
}

export function useMarkAllAsRead() {
  const qc = useQueryClient();
  const userId = useAuthStore((s) => s.userId);
  return useMutation({
    mutationFn: () => NotificationService.markAllAsRead(userId!),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['notifications'] }),
  });
}

export function useAddNotification() {
  const qc = useQueryClient();
  const userId = useAuthStore((s) => s.userId);
  return useMutation({
    mutationFn: (entry: Omit<AppNotification, 'id' | 'time' | 'read'>) =>
      NotificationService.addNotification(userId!, entry),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['notifications'] }),
  });
}
