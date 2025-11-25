import i18n from 'i18next';
import { useEffect } from 'react';

import { Providers } from '@/providers';

import { getDirection } from './lib/i18n';
import type { AppLocale } from './lib/i18n/types';

export function App() {
  useEffect(() => {
    const updateDirection = () => {
      const dir = getDirection(i18n.language as AppLocale);

      document.documentElement.dir = dir;
      document.documentElement.lang = i18n.language;
    };

    updateDirection();
    i18n.on('languageChanged', updateDirection);

    return () => {
      i18n.off('languageChanged', updateDirection);
    };
  }, []);

  return <Providers />;
}
