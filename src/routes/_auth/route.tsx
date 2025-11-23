import { createFileRoute, Outlet } from '@tanstack/react-router';

import logo from '@/assets/images/logo.png';

export const Route = createFileRoute('/_auth')({
  component: AuthLayout,
});

function AuthLayout() {
  return (
    <div className="flex min-h-screen bg-white">
      <div className="flex flex-1 flex-col px-6 py-8 lg:px-8">
        <div className="flex flex-1 items-center justify-center">
          <div className="-mt-12 w-full max-w-md">
            <Outlet />
          </div>
        </div>

        <div className="mt-auto text-center text-sm text-gray-400">
          <p>© 2025 Saylogix. All Rights Reserved.</p>
        </div>
      </div>

      <div className="bg-primary relative hidden rounded-bl-[200px] lg:block lg:w-1/2">
        <div className="flex h-full flex-col items-center justify-center">
          <img src={logo} alt="SayLogix Logo" className="h-20 w-auto" />
        </div>
      </div>
    </div>
  );
}
