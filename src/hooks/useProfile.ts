import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ProfileService } from '../services';
import { useAuthStore } from '../store';
import type { UserProfile } from '../types';

export function useProfile() {
  const userId = useAuthStore((s) => s.userId);
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => ProfileService.getProfile(userId!),
    enabled: !!userId,
  });
}

export function useUpdateProfile() {
  const qc = useQueryClient();
  const userId = useAuthStore((s) => s.userId);
  return useMutation({
    mutationFn: (profile: UserProfile) => ProfileService.saveProfile(userId!, profile),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['profile'] });
      qc.invalidateQueries({ queryKey: ['cycle'] });
    },
  });
}
