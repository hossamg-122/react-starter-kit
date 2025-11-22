import { FormEngine, type FieldConfig } from '@/components';
import { loginSchema, type LoginFormData } from './schema';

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
  const handleLogin = async (data: LoginFormData) => {
    console.log('Login data:', data);
    // TODO: Implement login logic with API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  return (
    <div className="mt-8">
      <FormEngine
        fields={loginFields}
        schema={loginSchema}
        onSubmit={handleLogin}
        mode="create"
        submitButtonText="Sign In"
        defaultValues={{
          email: '',
          password: '',
          rememberMe: false,
        }}
      ></FormEngine>
    </div>
  );
};
