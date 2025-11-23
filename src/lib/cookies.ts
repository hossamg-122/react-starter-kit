import Cookies from 'js-cookie';

const TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

export const getAccessToken = () => Cookies.get(TOKEN_KEY);
export const setAccessToken = (token: string) => {
  Cookies.set(TOKEN_KEY, token, {
    expires: 1 / 96, // 15 minutes (1/96 of a day)
    secure: import.meta.env.PROD,
    sameSite: 'strict',
  });
};
export const removeAccessToken = () => Cookies.remove(TOKEN_KEY);

export const getRefreshToken = () => Cookies.get(REFRESH_TOKEN_KEY);
export const setRefreshToken = (token: string) => {
  Cookies.set(REFRESH_TOKEN_KEY, token, {
    expires: 7, // 7 days
    secure: import.meta.env.PROD,
    sameSite: 'strict',
  });
};
export const removeRefreshToken = () => Cookies.remove(REFRESH_TOKEN_KEY);

export const clearAuthTokens = () => {
  removeAccessToken();
  removeRefreshToken();
};
