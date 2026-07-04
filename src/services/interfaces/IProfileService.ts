import type { UserProfile } from '../../types';

export interface IProfileService {
  getProfile(userId: string): Promise<UserProfile>;
  saveProfile(userId: string, profile: UserProfile): Promise<UserProfile>;
}
