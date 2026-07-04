import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ConsentService } from '../services';
import { useAuthStore } from '../store';
import type { ConsentState } from '../types';

export function useConsent() {
  const userId = useAuthStore((s) => s.userId);
  return useQuery({
    queryKey: ['consent'],
    queryFn: () => ConsentService.getConsent(userId!),
    enabled: !!userId,
  });
}

export function useUpdateConsent() {
  const qc = useQueryClient();
  const userId = useAuthStore((s) => s.userId);
  return useMutation({
    mutationFn: (updates: Partial<ConsentState>) => ConsentService.updateConsent(userId!, updates),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['consent'] }),
  });
}
