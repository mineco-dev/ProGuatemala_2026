import { useEffect, useState } from 'react';
import { Download, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAdvisorModal } from '@/contexts/AdvisorModalContext';
import { onePagers } from '@/data/onePagers';
import heroLoop from '@/assets/videos/hero-loop.mp4';
import heroLoopPoster from '@/assets/images/inicio/hero-loop-poster.jpg';

/** `true` si el sistema pide reducir el movimiento (accesibilidad). */
function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Prueba: en lugar del banner horneado, un loop mudo del video institucional
 * como fondo. Al no venir el titular dentro de una imagen, el texto vuelve a
 * ser HTML (se traduce solo, sin una version del banner por idioma) y los
 * botones son los mismos de siempre.
 */
export default function HeroSection() {
  const { t, language } = useLanguage();
  const { open: openAdvisorModal } = useAdvisorModal();
  const reduceMotion = usePrefersReducedMotion();

  return (
    <section className="relative w-full overflow-hidden flex items-center min-h-[560px] aspect-[8000/3030] bg-[#11223B]">
      {/* Fondo: 16 segundos del video institucional, sin sonido y en bucle.
          `muted` + `playsInline` son obligatorios para que los navegadores lo
          dejen arrancar solo; mientras carga se ve el poster. Si el sistema
          pide reducir el movimiento, se queda en el poster fijo. */}
      {reduceMotion ? (
        <img
          src={heroLoopPoster}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <video
          src={heroLoop}
          poster={heroLoopPoster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Velo oscuro: el video tiene tomas claras y el texto va en blanco. */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#11223B]/95 via-[#11223B]/75 to-[#11223B]/30" />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-xl lg:max-w-2xl">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white leading-tight tracking-tight mb-5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            {t('home.hero.title')}
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed mb-8 max-w-xl">
            {t('home.hero.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={onePagers.welcomePackage[language]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-primary-500 shadow-lg transition-colors hover:bg-yellow-500"
            >
              <Download className="w-5 h-5" strokeWidth={2.25} />
              {t('home.hero.download')}
            </a>

            <button
              type="button"
              onClick={openAdvisorModal}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/80 bg-transparent px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              <MessageCircle className="w-5 h-5" strokeWidth={2.25} />
              {t('home.hero.contact')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
