import { Heading } from '@/components';

import { LoginForm } from '../components';

export function LoginPage() {
  return (
    <div>
      <Heading level={1}>Sign In</Heading>
      <Heading
        as="p"
        level={5}
        className="text-muted-foreground mt-2 font-normal"
      >
        Enter your email and password to sign in!
      </Heading>

      <LoginForm />
    </div>
  );
}
