import type { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';

import type { IUser } from '@/types';

type RouterContext = {
  queryClient: QueryClient;
  auth: {
    user: IUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;
  };
};

export const Route = createRootRouteWithContext<RouterContext>()({
  component: () => (
    <>
      <Outlet />
      <TanStackRouterDevtools />
    </>
  ),
  notFoundComponent: () => <h1>Not Found</h1>,
});
