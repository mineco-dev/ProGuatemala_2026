import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { smoothScrollToTop } from '@/lib/scroll';

/** A partir de cuantos pixeles de scroll aparece el boton. */
const SHOW_AFTER = 400;

/**
 * Boton flotante para volver arriba. Aparece al desplazar la pagina hacia
 * abajo y se oculta cerca del tope. Va abajo a la izquierda para no chocar con
 * el ChatBot (abajo a la derecha).
 */
export default function ScrollToTopButton() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => smoothScrollToTop()}
      aria-label={t('common.scroll-top')}
      title={t('common.scroll-top')}
      className={`fixed bottom-6 left-6 z-40 bg-primary-500 hover:bg-primary-600 text-white p-3.5 rounded-full shadow-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
        visible ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-4'
      }`}
    >
      <ArrowUp className="w-5 h-5" strokeWidth={2.5} />
    </button>
  );
}
