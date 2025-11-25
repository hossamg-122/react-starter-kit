import { Toaster } from '@/components/ui/sonner';

import { AuthProvider } from './AuthProvider';
import { QueryProvider } from './QueryProvider';
import { RouterProvider } from './RouterProvider';

export const Providers = () => {
  return (
    <QueryProvider>
      <AuthProvider>
        <RouterProvider />
      </AuthProvider>
      <Toaster position="top-right" />
    </QueryProvider>
  );
};
