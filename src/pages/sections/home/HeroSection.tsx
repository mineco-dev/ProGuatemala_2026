import { useEffect, useRef, useState } from 'react';
import { Download, MessageCircle, Play } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAdvisorModal } from '@/contexts/AdvisorModalContext';
import { onePagers } from '@/data/onePagers';
import VideoModal from '@/components/ui/VideoModal';
import heroLoop from '@/assets/videos/hero-loop.mp4';
import heroLoopPoster from '@/assets/images/inicio/hero-loop-poster.jpg';
import institutionalVideo from '@/assets/videos/video-institucional.mp4';
import institutionalPoster from '@/assets/images/inicio/hero-institucional-poster.jpg';

/**
 * Prueba: en lugar del banner horneado, un loop mudo del video institucional
 * como fondo. Al no venir el titular dentro de una imagen, el texto vuelve a
 * ser HTML (se traduce solo, sin una version del banner por idioma) y los
 * botones son los mismos de siempre.
 */
export default function HeroSection() {
  const { t, language } = useLanguage();
  const { open: openAdvisorModal } = useAdvisorModal();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOpen, setVideoOpen] = useState(false);

  // React no refleja de forma fiable la *propiedad* `muted` en el DOM (solo el
  // atributo), asi que el navegador cree que el video tiene sonido y bloquea el
  // autoplay: se queda en el primer frame. Forzamos `muted` por codigo e
  // intentamos `play()` cuando el video ya puede reproducirse. Si aun asi el
  // navegador lo bloquea (politica de autoplay, ahorro de energia), arrancamos
  // en la primera interaccion del usuario; y lo reanudamos al volver a la pestana.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;

    const interactionEvents = ['pointerdown', 'keydown', 'touchstart', 'scroll'] as const;
    const removeInteraction = () => {
      interactionEvents.forEach((evt) =>
        window.removeEventListener(evt, playOnInteraction),
      );
    };
    function playOnInteraction() {
      video?.play().catch(() => {});
      removeInteraction();
    }

    const tryPlay = () => {
      video.play().then(removeInteraction).catch(() => {
        // Bloqueado: esperamos un gesto del usuario para arrancar.
        interactionEvents.forEach((evt) =>
          window.addEventListener(evt, playOnInteraction, { once: true, passive: true }),
        );
      });
    };

    const onVisible = () => {
      if (document.visibilityState === 'visible') tryPlay();
    };

    tryPlay();
    video.addEventListener('canplay', tryPlay);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      video.removeEventListener('canplay', tryPlay);
      document.removeEventListener('visibilitychange', onVisible);
      removeInteraction();
    };
  }, []);

  return (
    <>
    <section className="relative w-full overflow-hidden flex items-center min-h-[560px] aspect-[8000/3030] bg-[#11223B]">
      {/* Fondo: 16 segundos del video institucional, sin sonido y en bucle.
          `muted` + `playsInline` son obligatorios para que los navegadores lo
          dejen arrancar solo; mientras carga se ve el poster. El video corre
          siempre, incluso con "reducir movimiento" activo (decision del cliente). */}
      <video
        ref={videoRef}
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

          {/* Enlace con icono de play: abre el modal con el video institucional. */}
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            className="group mt-5 inline-flex items-center gap-2.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/40 transition-colors group-hover:bg-white/25">
              <Play className="h-4 w-4 fill-white text-white" strokeWidth={0} />
            </span>
            <span className="text-sm sm:text-base font-bold text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
              {t('home.hero.videoTitle')}
            </span>
            <span className="text-xs sm:text-sm text-accent-500 transition-colors group-hover:text-accent-600">
              {t('home.hero.videoWatch')}
            </span>
          </button>
        </div>
      </div>
    </section>

      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        src={institutionalVideo}
        poster={institutionalPoster}
        title={t('home.hero.videoTitle')}
        description={t('home.hero.videoCaption')}
      />
    </>
  );
}
