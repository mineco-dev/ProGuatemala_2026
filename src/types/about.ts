import type { CSSProperties } from 'react';
import type { LucideIcon } from 'lucide-react';

export type { Service } from './service';

/** Paleta de una tarjeta de valor. Los `style*` son respaldo ante la purga de Tailwind. */
export interface ValueTheme {
  cardBg: string;
  iconBg: string;
  shadowColor: string;
  styleCard: CSSProperties;
  styleIcon: CSSProperties;
}

export interface Value {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  bgColor: string;
  iconColor: string;
  shadowColor: string;
}

/** Autoridad o integrante del equipo. `image` es opcional: sin ella se usa un avatar generico. */
export interface Person {
  name: string;
  position: string;
  /** Solo se muestra en las autoridades; las tarjetas del equipo no la usan. */
  bio?: string;
  email?: string;
  image?: string;
}

/** Equipo de trabajo de ProGuatemala: un titulo y las personas que lo integran. */
export interface TeamGroup {
  title: string;
  members: Person[];
}

export interface Pillar {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  iconColor: string;
  borderColor: string;
}

export interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
  hexColor: string;
  hexBg: string;
  hexBorder: string;
}
