import { RouterProvider as TanStackRouterProvider } from '@tanstack/react-router';

import { router } from '@/router';

import { useAuth } from './AuthProvider';

export const RouterProvider = () => {
  const { user, isAuthenticated, isLoading } = useAuth();

  return (
    <TanStackRouterProvider
      router={router}
      context={{ auth: { user, isAuthenticated, isLoading } }}
    />
  );
};
