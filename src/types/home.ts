import type { LucideIcon } from 'lucide-react';
import type { Localized, TranslationKey } from '@/i18n';

/**
 * Cada recuadro de "Por que Guatemala" guarda claves de traduccion, no textos:
 * el texto se resuelve en tiempo de render con el idioma activo.
 */
export interface HomeAdvantage {
  /** Ancla usada por los hotspots del mapa (`#id`). */
  id: string;
  /** Icono (lucide-react) del recuadro. */
  icon: LucideIcon;
  /**
   * Color de fondo (hex) del recuadro del icono. Va como estilo inline y no
   * como clase Tailwind: el sistema de marca redibuja todas las utilidades de
   * color sobre la paleta `--support-*` con `!important` (ver `index.css`), asi
   * que `bg-emerald-400` y `bg-yellow-400` colapsarian al mismo cian.
   */
  iconBg: string;
  titleKey: TranslationKey;
  detailKeys: TranslationKey[];
  /**
   * PDF descargable al que apunta el boton "Conoce mas", en cada idioma. Es
   * parcial a proposito: hay temas sin documento publicado todavia y el boton
   * se oculta cuando falta el PDF del idioma activo.
   */
  docUrl: Partial<Localized<string>>;
  /**
   * Ruta interna a la que apunta el boton cuando el tema no tiene PDF: por
   * ejemplo "Regimenes especiales", que lleva a la seccion de parques de "Por
   * que Guatemala". Tiene prioridad sobre `docUrl`.
   */
  linkTo?: string;
}

export interface AdvantageHotspot {
  id: string;
  labelKey: TranslationKey;
  /** Posicion porcentual sobre la imagen del mapa. */
  top: string;
  left: string;
  /** Id de la HomeAdvantage que resalta al hacer clic. */
  targetId: string;
}
