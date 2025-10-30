import { createContext } from 'react';

export const LanguageContext = createContext({
  language: 'en',
  translations: {},
  toggleLanguage: () => {},
  t: (key) => key,
});
