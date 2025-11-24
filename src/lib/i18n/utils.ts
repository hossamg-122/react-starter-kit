import i18n from './config';
import type { AppDirection, AppLocale } from './types';

export const isRTL = (language?: string): boolean => {
  return i18n.dir(language) === 'rtl';
};

export const getDirection = (language?: AppLocale): AppDirection => {
  return i18n.dir(language) as AppDirection;
};
