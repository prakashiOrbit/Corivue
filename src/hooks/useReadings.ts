import { useQuery } from '@tanstack/react-query';
import { ReadingService } from '../services';
import { useAuthStore } from '../store';

export function useTemperatureTrend(days?: number) {
  const userId = useAuthStore((s) => s.userId);
  return useQuery({
    queryKey: ['readings', 'temp', days],
    queryFn: () => ReadingService.getReadings(userId!, 'TEMP', days),
    enabled: !!userId,
  });
}

export function usePhTrend(days?: number) {
  const userId = useAuthStore((s) => s.userId);
  return useQuery({
    queryKey: ['readings', 'ph', days],
    queryFn: () => ReadingService.getReadings(userId!, 'PH', days),
    enabled: !!userId,
  });
}

export function useLatestReading(metric: string) {
  const userId = useAuthStore((s) => s.userId);
  return useQuery({
    queryKey: ['readings', 'latest', metric],
    queryFn: () => ReadingService.getLatestReading(userId!, metric),
    enabled: !!userId,
  });
}
