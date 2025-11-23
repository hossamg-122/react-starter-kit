import { useMutation } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';

import { type FieldConfig, FormEngine } from '@/components';
import { getApiErrorCode, getErrorMessage } from '@/lib/api';
import { Logger } from '@/lib/logger';
import { useAuth } from '@/providers/AuthProvider';

import { type LoginFormData, loginSchema } from './schema';

const loginFields: FieldConfig<LoginFormData>[] = [
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'admin@saylogix.com',
    required: true,
    autoComplete: 'email',
  },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    placeholder: '••••••••',
    required: true,
    autoComplete: 'current-password',
  },
  {
    name: 'rememberMe',
    label: 'Keep me logged in',
    type: 'checkbox',
  },
];

export const LoginForm = () => {
  const { login } = useAuth();

  const navigate = useNavigate();

  const { isPending, mutateAsync } = useMutation({
    mutationFn: async (data: LoginFormData) => {
      await login(data.email, data.password);
    },
    onError: (error) => {
      const message = getErrorMessage(error);
      const errorCode = getApiErrorCode(error);
      Logger.error('Login failed:', message);
      Logger.error('Login errorCode:', errorCode);
    },
  });

  const handleLogin = async (data: LoginFormData) => {
    await mutateAsync(data);

    setTimeout(() => {
      navigate({ to: '/' });
    }, 100);
  };

  return (
    <div className="mt-8">
      <FormEngine
        fields={loginFields}
        schema={loginSchema}
        onSubmit={handleLogin}
        mode="create"
        submitButtonText="Sign In"
        isSubmitting={isPending}
        defaultValues={{
          email: '',
          password: '',
          rememberMe: false,
        }}
      ></FormEngine>
    </div>
  );
};
