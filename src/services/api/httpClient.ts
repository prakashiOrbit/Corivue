import { API_BASE_URL, SHECAN_BASE } from '../../config';
// Import the store module directly (not the barrel) to avoid a circular import
// through services/index.
import { useAuthStore } from '../../store/authStore';

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Thin fetch wrapper for the platform API. Attaches the JWT (Keycloak) from the auth
 * store, sets JSON headers, and maps non-2xx responses to ApiError. The user is
 * identified by the token, so app endpoints don't take a userId in the path.
 */
export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const token = useAuthStore.getState().token;
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers ?? {}),
    },
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new ApiError(res.status, body || res.statusText);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

/** Build a shecan-plugin endpoint path, e.g. shecanPath('/cycle'). */
export const shecanPath = (p: string) => `${SHECAN_BASE}${p}`;

export const jsonBody = (data: unknown): RequestInit => ({
  body: JSON.stringify(data),
});
