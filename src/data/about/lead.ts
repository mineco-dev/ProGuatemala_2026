import type { Localized } from '@/i18n';
import type { Person } from '@/types/about';

/**
 * Lider de la Agencia. Se muestra en una tarjeta aparte, sobre los equipos de
 * trabajo, porque no integra ninguno de ellos.
 */
export const lead: Localized<Person> = {
  es: {
    name: 'Ignacio Padilla',
    position: 'Líder',
    email: 'jipadillas@mineco.gob.gt',
  },
  en: {
    name: 'Ignacio Padilla',
    position: 'Lead',
    email: 'jipadillas@mineco.gob.gt',
  },
};
