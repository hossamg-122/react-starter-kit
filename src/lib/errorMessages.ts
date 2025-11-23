import { useTranslation } from 'react-i18next';

export const ErrorCodes = {
  // Authentication errors
  AUTH_001: 'AUTH_001',
  AUTH_002: 'AUTH_002',
  AUTH_003: 'AUTH_003',
  AUTH_004: 'AUTH_004',
  AUTH_005: 'AUTH_005',
  AUTH_006: 'AUTH_006',
  AUTH_007: 'AUTH_007',
  AUTH_008: 'AUTH_008',
  AUTH_009: 'AUTH_009',

  // User errors
  USER_001: 'USER_001',
  USER_002: 'USER_002',
  USER_003: 'USER_003',
  USER_004: 'USER_004',
  USER_005: 'USER_005',
  USER_006: 'USER_006',
  USER_007: 'USER_007',
  USER_008: 'USER_008',
  USER_009: 'USER_009',

  // Organization errors
  ORG_001: 'ORG_001',
  ORG_002: 'ORG_002',
  ORG_003: 'ORG_003',
  ORG_004: 'ORG_004',
  ORG_005: 'ORG_005',
  ORG_006: 'ORG_006',
  ORG_007: 'ORG_007',
  ORG_008: 'ORG_008',
  ORG_009: 'ORG_009',
  ORG_010: 'ORG_010',
  ORG_011: 'ORG_011',

  // Invitation errors
  INV_001: 'INV_001',
  INV_002: 'INV_002',
  INV_003: 'INV_003',
  INV_004: 'INV_004',
  INV_005: 'INV_005',
  INV_006: 'INV_006',
  INV_007: 'INV_007',
  INV_008: 'INV_008',
  INV_009: 'INV_009',
  INV_010: 'INV_010',
  INV_011: 'INV_011',
  INV_012: 'INV_012',
  INV_013: 'INV_013',

  // Role errors
  ROLE_001: 'ROLE_001',
  ROLE_002: 'ROLE_002',
  ROLE_003: 'ROLE_003',
  ROLE_004: 'ROLE_004',
  ROLE_005: 'ROLE_005',

  // Store errors
  STORE_001: 'STORE_001',
  STORE_002: 'STORE_002',
  STORE_003: 'STORE_003',
  STORE_004: 'STORE_004',
  STORE_005: 'STORE_005',
  STORE_006: 'STORE_006',

  // Validation errors
  VAL_001: 'VAL_001',
  VAL_002: 'VAL_002',
  VAL_003: 'VAL_003',
  VAL_004: 'VAL_004',
  VAL_005: 'VAL_005',
  VAL_006: 'VAL_006',
  VAL_007: 'VAL_007',
  VAL_008: 'VAL_008',
  VAL_009: 'VAL_009',
  VAL_010: 'VAL_010',
  VAL_011: 'VAL_011',

  // System errors
  SYS_001: 'SYS_001',
  SYS_002: 'SYS_002',
  SYS_003: 'SYS_003',
  SYS_004: 'SYS_004',
  SYS_005: 'SYS_005',
  SYS_006: 'SYS_006',

  // Unknown error
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
} as const;

export const useErrorMessages = () => {
  const { t } = useTranslation();

  const getErrorMessage = (errorCode: string): string => {
    // Map error codes to translation keys
    const errorKey = errorCode as keyof typeof ErrorCodes;
    const translatedMessage = t(`errors.${errorKey}`);

    // Return translated message or fallback
    return (
      translatedMessage ||
      t('errors.UNKNOWN_ERROR') ||
      `An error occurred. Please try again.`
    );
  };

  return { getErrorMessage };
};
