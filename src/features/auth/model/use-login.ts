import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, type AuthUser } from '@shared/auth';
import { loginRequest } from '@shared/api/auth';

export interface LoginCredentials {
  username: string;
  password: string;
  remember: boolean;
}

export const useLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitLogin = useCallback(async (credentials: LoginCredentials) => {
    setError(null);
    setLoading(true);

    try {
      const response = await loginRequest(credentials.username, credentials.password);

      const user: AuthUser = {
        id: response.id,
        username: response.username,
        firstName: response.firstName,
        lastName: response.lastName,
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
      };

      login(user, credentials.remember);
      navigate('/products', { replace: true });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Не удалось выполнить вход. Попробуйте ещё раз.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [login, navigate]);

  return { submitLogin, loading, error };
};
