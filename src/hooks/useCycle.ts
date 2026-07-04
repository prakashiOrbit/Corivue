import { useQuery } from '@tanstack/react-query';
import { CycleService } from '../services';
import { useAuthStore } from '../store';

export function useCurrentCycleState() {
  const userId = useAuthStore((s) => s.userId);
  return useQuery({
    queryKey: ['cycle', 'current'],
    queryFn: () => CycleService.getCurrentCycleState(userId!),
    enabled: !!userId,
  });
}
