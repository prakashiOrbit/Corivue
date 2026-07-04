import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { LogService, ProfileService } from '../services';
import { useAuthStore } from '../store';
import type { FlowLevel, LogEntry } from '../types';

export function useLogs() {
  const userId = useAuthStore((s) => s.userId);
  return useQuery({
    queryKey: ['logs'],
    queryFn: () => LogService.getLogs(userId!),
    enabled: !!userId,
  });
}

export function useAddLog() {
  const qc = useQueryClient();
  const userId = useAuthStore((s) => s.userId);
  return useMutation({
    mutationFn: (entry: Omit<LogEntry, 'id'>) => LogService.addLog(userId!, entry),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['logs'] }),
  });
}

export function useUpdateLog() {
  const qc = useQueryClient();
  const userId = useAuthStore((s) => s.userId);
  return useMutation({
    mutationFn: (entry: LogEntry) => LogService.updateLog(userId!, entry),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['logs'] }),
  });
}

export function useDeleteLog() {
  const qc = useQueryClient();
  const userId = useAuthStore((s) => s.userId);
  return useMutation({
    mutationFn: (id: string) => LogService.deleteLog(userId!, id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['logs'] }),
  });
}

/**
 * Logging a period start does two things: records the log AND updates the profile's
 * lastPeriodDate, which feeds the cycle prediction — so the dashboard/calendar
 * recompute the current cycle. Orchestrated here (in the hook layer) to keep the
 * individual services single-responsibility.
 */
export function useLogPeriodStart() {
  const qc = useQueryClient();
  const userId = useAuthStore((s) => s.userId);
  return useMutation({
    mutationFn: async ({ dateISO, flow }: { dateISO: string; flow?: FlowLevel }) => {
      await LogService.addLog(userId!, {
        type: 'period',
        date: dateISO,
        data: { boundary: 'start', ...(flow ? { flow } : {}) },
      });
      const profile = await ProfileService.getProfile(userId!);
      await ProfileService.saveProfile(userId!, {
        ...profile,
        lastPeriodDate: dateISO.slice(0, 10),
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['logs'] });
      qc.invalidateQueries({ queryKey: ['profile'] });
      qc.invalidateQueries({ queryKey: ['cycle'] });
    },
  });
}
