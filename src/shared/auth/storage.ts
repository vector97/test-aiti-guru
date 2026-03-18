import type { AuthUser } from './interfaces';

export const AUTH_STORAGE_KEY = 'aiti-guru-auth';

export const readStoredAuth = (): AuthUser | null => {
  if (typeof window === 'undefined') {
    return null;
  }

  const stored =
    window.localStorage.getItem(AUTH_STORAGE_KEY) ?? window.sessionStorage.getItem(AUTH_STORAGE_KEY);

  if (!stored) {
    return null;
  }

  try {
    return JSON.parse(stored) as AuthUser;
  } catch {
    return null;
  }
};
