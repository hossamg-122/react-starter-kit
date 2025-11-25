import { useMutation } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import type { AppLocale } from '@/lib/i18n/types';
import { useAuth } from '@/providers/AuthProvider';
import type { IUser } from '@/types';

import { Button } from './ui/button';

export const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();
  const { updateUser, isAuthenticated } = useAuth();
  const { mutateAsync } = useMutation({
    mutationFn: async (data: Partial<IUser>) => {
      await updateUser(data);
    },
    onSuccess: async () => {
      const newLang = getNewLang();
      await i18n.changeLanguage(newLang);

      setTimeout(() => {
        toast.success(i18n.t('language.updateSuccess'));
      }, 100);
    },
    onError: () => {
      toast.error(t('language.updateError'));
    },
  });
  const getNewLang = (): AppLocale => {
    return i18n.language === 'en' ? 'ar' : 'en';
  };
  const toggleLanguage = async () => {
    if (isAuthenticated) {
      await mutateAsync({
        language: getNewLang().toUpperCase() as IUser['language'],
      });
    } else {
      i18n.changeLanguage(getNewLang());
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      aria-label="Toggle language"
    >
      {i18n.language === 'en' ? 'العربية' : 'English'}
    </Button>
  );
};
