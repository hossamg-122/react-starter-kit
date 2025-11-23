import type { TFunction } from 'i18next';
import { z } from 'zod';

export const createLoginSchema = (t: TFunction) =>
  z.object({
    email: z.string().email({ message: t('validation.email.invalid') }),
    password: z
      .string()
      .min(1, t('validation.password.required'))
      .min(6, t('validation.password.minLength', { min: 6 })),
    rememberMe: z.boolean().optional(),
  });

export type LoginFormData = z.infer<ReturnType<typeof createLoginSchema>>;
