import { az } from './az';
import { en } from './en';
import { ru } from './ru';

export type Language = 'az' | 'en' | 'ru';

export const translations = {
  az,
  en,
  ru
};

export type TranslationKeys = typeof az;