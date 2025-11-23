import { useTranslation } from 'react-i18next';

import { Heading, LanguageSwitcher } from '@/components';

import { LoginForm } from '../components';

export function LoginPage() {
  const { t } = useTranslation();

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <LanguageSwitcher />
      </div>
      <Heading level={1}>{t('auth.login.title')}</Heading>
      <Heading
        as="p"
        level={5}
        className="text-muted-foreground mt-2 font-normal"
      >
        {t('auth.login.subtitle')}
      </Heading>

      <LoginForm />
    </div>
  );
}
