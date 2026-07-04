import { create } from 'zustand';

interface SignupData {
  name: string;
  email: string;
}

interface ProfileData {
  birthDate: string;
  avgCycleLength: number;
  lastPeriodDate: string;
}

interface OnboardingState {
  signup: SignupData;
  profile: ProfileData;
  setSignup: (data: SignupData) => void;
  setProfile: (data: ProfileData) => void;
  reset: () => void;
}

const emptySignup: SignupData = { name: '', email: '' };
const emptyProfile: ProfileData = { birthDate: '', avgCycleLength: 28, lastPeriodDate: '' };

/**
 * Holds the data collected across the multi-screen onboarding flow so it can be
 * assembled and persisted at the final step. Replaces passing values through
 * mutable closure variables in the navigator (which reset on every render).
 */
export const useOnboardingStore = create<OnboardingState>((set) => ({
  signup: { ...emptySignup },
  profile: { ...emptyProfile },
  setSignup: (data) => set({ signup: data }),
  setProfile: (data) => set({ profile: data }),
  reset: () => set({ signup: { ...emptySignup }, profile: { ...emptyProfile } }),
}));
