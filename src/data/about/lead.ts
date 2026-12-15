import type { Localized } from '@/i18n';
import type { Person } from '@/types/about';
import ignacioImg from '@/assets/images/equipo proguatemala/IGNACIO PADILLA.jpeg';

/**
 * Lider de la Agencia. Se muestra en una tarjeta aparte, sobre los equipos de
 * trabajo, porque no integra ninguno de ellos.
 */
export const lead: Localized<Person> = {
  es: {
    name: 'Ignacio Padilla',
    position: 'Líder',
    email: 'jipadillas@mineco.gob.gt',
    image: ignacioImg,
  },
  en: {
    name: 'Ignacio Padilla',
    position: 'Leader',
    email: 'jipadillas@mineco.gob.gt',
    image: ignacioImg,
  },
};
