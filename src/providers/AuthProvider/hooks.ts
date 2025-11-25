import { createContext, useContext } from 'react';

import type { AuthContextType } from './types';

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  isAuthenticated: false,
  login: async () => {},
  logout: () => {},
  refetch: async () => {},
  updateUser: async () => {},
});

export const useAuth = (): AuthContextType => useContext(AuthContext);
