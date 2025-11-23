import { QueryProvider } from './QueryProvider';
import { RouterProvider } from './RouterProvider';
import { AuthProvider } from './AuthProvider';

export const Providers = () => {
  return (
    <QueryProvider>
      <AuthProvider>
        <RouterProvider />
      </AuthProvider>
    </QueryProvider>
  );
};
