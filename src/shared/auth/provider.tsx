import React, { useCallback, useMemo, useState } from 'react';
import type { AuthUser } from './interfaces';
import { AuthContext, type AuthContextValue } from './context';
import { AUTH_STORAGE_KEY, readStoredAuth } from './storage';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredAuth());

  const login = useCallback((authUser: AuthUser, remember: boolean) => {
    setUser(authUser);

    const storage = remember ? window.localStorage : window.sessionStorage;
    storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authUser));

    const otherStorage = remember ? window.sessionStorage : window.localStorage;
    otherStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user?.accessToken),
      login,
      logout,
    }),
    [login, logout, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
