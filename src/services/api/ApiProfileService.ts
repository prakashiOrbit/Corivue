import { IProfileService } from '../interfaces/IProfileService';
import type { UserProfile } from '../../types';
import { apiFetch, shecanPath, jsonBody } from './httpClient';

export class ApiProfileService implements IProfileService {
  async getProfile(_userId: string): Promise<UserProfile> {
    return apiFetch<UserProfile>(shecanPath('/profile'));
  }

  async saveProfile(_userId: string, profile: UserProfile): Promise<UserProfile> {
    return apiFetch<UserProfile>(shecanPath('/profile'), { method: 'PUT', ...jsonBody(profile) });
  }
}
