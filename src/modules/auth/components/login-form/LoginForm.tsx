import { useMutation } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { type FieldConfig, FormEngine } from '@/components';
import { getApiErrorCode, getErrorMessage } from '@/lib/api';
import { Logger } from '@/lib/logger';
import { useAuth } from '@/providers/AuthProvider';

import { createLoginSchema, type LoginFormData } from './schema';

export const LoginForm = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const loginFields: FieldConfig<LoginFormData>[] = [
    {
      name: 'email',
      label: t('auth.login.emailLabel'),
      type: 'email',
      placeholder: t('auth.login.emailPlaceholder'),
      required: true,
      autoComplete: 'email',
    },
    {
      name: 'password',
      label: t('auth.login.passwordLabel'),
      type: 'password',
      placeholder: t('auth.login.passwordPlaceholder'),
      required: true,
      autoComplete: 'current-password',
    },
    {
      name: 'rememberMe',
      label: t('auth.login.rememberMe'),
      type: 'checkbox',
    },
  ];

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
        schema={createLoginSchema(t)}
        onSubmit={handleLogin}
        mode="create"
        submitButtonText={t('auth.login.submitButton')}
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
