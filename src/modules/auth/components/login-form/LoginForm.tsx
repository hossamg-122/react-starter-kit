import { useMutation } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
  Alert,
  AlertDescription,
  type FieldConfig,
  FormEngine,
} from '@/components';
import { getApiErrorCode } from '@/lib/api';
import { useErrorMessages } from '@/lib/errorMessages';
import { useAuth } from '@/providers/AuthProvider';

import { createLoginSchema, type LoginFormData } from './schema';

export const LoginForm = () => {
  const [apiError, setApiError] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { getErrorMessage } = useErrorMessages();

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
      const errorCode = getApiErrorCode(error);
      let message;
      if (!errorCode) return;
      if (errorCode === 'AUTH_001') {
        message = 'auth.login.invalidCredentials';
      } else {
        message = getErrorMessage(errorCode);
      }
      setApiError(message);
    },
  });

  const handleLogin = async (data: LoginFormData) => {
    setApiError(null);
    await mutateAsync(data);

    setTimeout(() => {
      navigate({ to: '/' });
    }, 100);
  };

  return (
    <div className="mt-8">
      {apiError && (
        <Alert variant="destructive" className="mb-2">
          <AlertDescription>
            <div className="mb-1 font-medium">{t('auth.login.errorTitle')}</div>
            <div>{t(apiError)}</div>
          </AlertDescription>
        </Alert>
      )}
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
