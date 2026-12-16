import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import type { TranslationKey } from '@/i18n';
import { smoothScrollTo } from '@/lib/scroll';

/** Una entrada del mini menu: el id de la seccion y su etiqueta corta. */
export interface SectionNavItem {
  id: string;
  label: TranslationKey;
  /**
   * El fondo de la seccion (verde, morado, etc.) deja ilegible el texto con
   * `mix-blend-difference` (tira a un tono sucio). En esas secciones el menu usa
   * blanco solido con una sombra sutil en vez de la mezcla.
   */
  solidWhite?: boolean;
}

interface SectionNavProps {
  /** Secciones navegables, en su orden de aparicion en la pagina. */
  sections: SectionNavItem[];
}

/**
 * Mini menu flotante y transparente que aparece en la parte superior izquierda.
 *
 * - No es un sidebar: flota sobre el contenido (fixed) sin ocupar layout.
 * - Resalta dinamicamente la seccion visible usando IntersectionObserver.
 * - Solo se ve en pantallas grandes; en movil se usa el menu del header.
 *
 * Lo comparten las paginas con subsecciones (Por que Guatemala, Sectores de
 * Inversion y Nosotros); cada una pasa su propia lista de secciones.
 */
export default function SectionNav({ sections }: SectionNavProps) {
  const { t } = useLanguage();
  const [active, setActive] = useState<string>(sections[0]?.id ?? '');

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    // Se considera "activa" la seccion cuya parte superior cruza el tercio
    // superior del viewport; la que entra mas recientemente gana.
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          const top = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b,
          );
          setActive(top.target.id);
        }
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  if (sections.length === 0) return null;

  // Sobre fondos de color (verde, morado…) se desactiva la mezcla y se usa
  // blanco solido con sombra, que la mezcla deja ilegible.
  const activeIsSolidWhite = sections.some((section) => section.id === active && section.solidWhite);

  return (
    <motion.nav
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      aria-label={t('nav.sections')}
      className={`fixed left-4 top-28 z-40 hidden lg:block ${
        activeIsSolidWhite ? 'drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]' : 'mix-blend-difference'
      }`}
    >
      <ul className="flex flex-col text-white">
        {sections.map((section, index) => {
          const isActive = active === section.id;
          return (
            <li key={section.id}>
              {index > 0 && <span className="mx-1 block h-px bg-white opacity-20" aria-hidden />}
              <button
                type="button"
                onClick={() => smoothScrollTo(section.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`block py-2 pr-2 text-left text-xs tracking-wide transition-all duration-300 ${
                  isActive ? 'font-semibold opacity-100' : 'font-medium opacity-55 hover:opacity-90'
                }`}
              >
                {t(section.label)}
              </button>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}
