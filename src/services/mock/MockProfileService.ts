import { IProfileService } from '../interfaces/IProfileService';
import type { UserProfile } from '../../types';
import { mockStore } from './mockStore';

const delay = (min = 300, max = 800) =>
  new Promise<void>((resolve) => setTimeout(resolve, Math.random() * (max - min) + min));

export class MockProfileService implements IProfileService {
  async getProfile(userId: string): Promise<UserProfile> {
    await delay();
    console.log(`[MockProfileService] getProfile for ${userId}`);
    return mockStore.getProfile(userId);
  }

  async saveProfile(userId: string, profile: UserProfile): Promise<UserProfile> {
    await delay();
    console.log(`[MockProfileService] saveProfile for ${userId}`, profile);
    return mockStore.saveProfile(userId, profile);
  }
}
