import { useQuery, useQueryClient } from '@tanstack/react-query';
import i18n from 'i18next';
import { type ReactNode, useEffect } from 'react';

import { USER_STORAGE_KEY } from '@/constants';
import type { ApiResponse } from '@/lib/api';
import { apiClient } from '@/lib/api';
import {
  clearAuthTokens,
  setAccessToken,
  setRefreshToken,
} from '@/lib/cookies';
import type { IUser } from '@/types';

import { AuthContext } from './hooks';
import type { AuthContextType, LoginResponse } from './types';

const getStoredUser = (): IUser | null => {
  const stored = localStorage.getItem(USER_STORAGE_KEY);
  return stored ? JSON.parse(stored) : null;
};

const setStoredUser = (user: IUser | null) => {
  if (user) {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(USER_STORAGE_KEY);
  }
};

const fetchUser = async (): Promise<IUser> => {
  const response = await apiClient.get<{ data: IUser }>('/me');
  const userData = response.data.data;
  setStoredUser(userData);
  return userData;
};
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const queryClient = useQueryClient();

  const { data: user, isLoading } = useQuery({
    queryKey: [USER_STORAGE_KEY],
    queryFn: fetchUser,
    initialData: getStoredUser,
    retry: false,
    refetchOnReconnect: false,
  });

  useEffect(() => {
    if (user?.language) {
      const userLang = user.language.toLowerCase();
      if (i18n.language !== userLang) {
        i18n.changeLanguage(userLang);
      }
    }
  }, [user?.language]);

  const login = async (email: string, password: string) => {
    const response = await apiClient.post<ApiResponse<LoginResponse>>(
      '/auth/login',
      { email, password }
    );

    const { accessToken, refreshToken } = response.data.data;

    setAccessToken(accessToken);
    setRefreshToken(refreshToken);

    try {
      const user = await fetchUser();
      queryClient.setQueryData([USER_STORAGE_KEY], user);
    } catch (error) {
      clearAuthTokens();
      setStoredUser(null);
      queryClient.setQueryData([USER_STORAGE_KEY], null);
      throw error;
    }
  };

  const logout = () => {
    clearAuthTokens();
    setStoredUser(null);
    queryClient.clear();
    window.location.href = '/login';
  };

  const refetch = async () => {
    await queryClient.invalidateQueries({ queryKey: [USER_STORAGE_KEY] });
  };

  const updateUser = async (payload: Partial<IUser>): Promise<void> => {
    const response = await apiClient.put<{ data: IUser }>('/me', payload);
    const userData = response.data.data;
    setStoredUser(userData);
    await refetch();
  };

  const value: AuthContextType = {
    user: user ?? null,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    refetch,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
