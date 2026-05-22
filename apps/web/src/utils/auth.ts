export const AUTH_TOKEN_KEY = 'compos.auth.token';

export const getToken = (): string | null => localStorage.getItem(AUTH_TOKEN_KEY);

export const setToken = (token: string): void => {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
};

export const clearToken = (): void => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
};
