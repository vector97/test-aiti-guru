export interface DummyJsonAuthResponse {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

export const loginRequest = async (
  username: string,
  password: string,
): Promise<DummyJsonAuthResponse> => {
  const response = await fetch('https://dummyjson.com/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      username,
      password,
      expiresInMins: 60,
    }),
  });

  if (!response.ok) {
    let message = 'Ошибка авторизации';

    try {
      const data = (await response.json()) as { message?: string };

      if (data.message) {
        message = data.message;
      }
    } catch {}

    throw new Error(message);
  }

  const data = (await response.json()) as DummyJsonAuthResponse;

  return data;
};
