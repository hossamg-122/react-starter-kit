import i18n from './config';

export const isRTL = (language?: string): boolean => {
  return i18n.dir(language) === 'rtl';
};

export const getDirection = (language?: string): 'rtl' | 'ltr' => {
  return i18n.dir(language) as 'rtl' | 'ltr';
};
