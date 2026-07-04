import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { InsightService } from '../services';
import { useAuthStore } from '../store';

export function useCurrentInsight() {
  const userId = useAuthStore((s) => s.userId);
  return useQuery({
    queryKey: ['insight', 'current'],
    queryFn: () => InsightService.getCurrentInsight(userId!),
    enabled: !!userId,
  });
}

export function useDismissInsight() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => InsightService.dismissInsight(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['insight'] }),
  });
}
