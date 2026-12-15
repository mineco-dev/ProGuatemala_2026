import { useRef, useState } from 'react';
import { Download, MessageCircle, Play } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAdvisorModal } from '@/contexts/AdvisorModalContext';
import { useBrowserZoom } from '@/hooks/useBrowserZoom';
import { onePagers } from '@/data/onePagers';
import heroBannerEs from '@/assets/images/inicio/BANNER-ESP.jpg';
import heroBannerEn from '@/assets/images/inicio/en/BANNER-ENG.jpg';
import heroVideo from '@/assets/videos/video-institucional.mp4';
import heroVideoPoster from '@/assets/images/inicio/video-institucional-poster.jpg';

/**
 * Borde izquierdo del bloque de texto horneado en cada banner, medido sobre
 * los pixeles de la imagen. Los dos no coinciden, asi que los botones se
 * alinean con el que toque segun el idioma.
 */
const TEXT_LEFT = { es: '16.3%', en: '18.6%' } as const;

/**
 * Alto al que arrancan los botones. El parrafo horneado termina cerca del 71%
 * en ambos banners; esto deja el mismo aire que tenia el diseno anterior.
 */
const BUTTONS_TOP = '76%';

export default function HeroSection() {
  const { t, language } = useLanguage();
  const { open: openAdvisorModal } = useAdvisorModal();
  const zoom = useBrowserZoom();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  // El titular viene horneado en la imagen, por eso hay una version por idioma.
  const heroBanner = language === 'en' ? heroBannerEn : heroBannerEs;

  return (
    <section className="relative w-full overflow-hidden flex justify-center">
      {/* El banner va siempre de borde a borde, pero medido en 100% del
          viewport su tamano fisico no cambiaria nunca al hacer zoom: el
          viewport se mide en menos pixeles CSS y la imagen sigue ocupandolo
          entero. Por eso se multiplica su ancho por el factor de zoom, de modo
          que crece y encoge como el texto; al acercar, el sobrante se recorta
          por igual a ambos lados (overflow-hidden + justify-center). El
          max(1, zoom) evita que al alejar deje de cubrir el 100%.

          `container-type: inline-size` convierte este div en el contenedor de
          referencia de las unidades cqw que usan los botones. */}
      <div
        className="relative shrink-0"
        style={{ width: `${100 * Math.max(1, zoom)}%`, containerType: 'inline-size' }}
      >
        {/* Banner oficial: el titular, el subtitulo y el degradado vienen
            horneados en la imagen; los botones se dibujan encima en HTML para
            poder traducirlos (espanol / ingles). */}
        <img
          src={heroBanner}
          alt={t('home.hero.title')}
          className="block w-full h-auto"
        />

        {/* Video institucional, de 64% a 94% y de 31% a 75.5% del banner. Los
            banners nuevos ya no traen el logo horneado, asi que la tarjeta se
            puede mover libremente; lo unico que tiene que respetar es el texto
            de la imagen, que termina en 45.9% (es) y 49.1% (en). Va en % para
            acompanar cualquier ancho y el zoom. */}
        <div
          className="absolute overflow-hidden bg-[#11223B] shadow-2xl ring-1 ring-white/10"
          style={{
            left: '64%',
            top: '31%',
            width: '30%',
            aspectRatio: '16 / 9',
            borderRadius: '0.9cqw',
          }}
        >
          {/* `preload="none"` evita bajar los 49 MB hasta que alguien le da a
              play. Los controles nativos solo aparecen una vez empezado, para
              que en reposo se vea la tarjeta limpia con el boton. */}
          <video
            ref={videoRef}
            src={heroVideo}
            poster={heroVideoPoster}
            preload="none"
            playsInline
            controls={hasStarted}
            className="w-full h-full object-contain bg-[#11223B]"
          >
            {t('resources.video.unsupported')}
          </video>

          {!hasStarted && (
            <button
              type="button"
              onClick={() => {
                setHasStarted(true);
                void videoRef.current?.play();
              }}
              aria-label={t('home.hero.videoCaption')}
              className="absolute inset-0 group flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-inset"
            >
              <span
                className="flex items-center justify-center rounded-full bg-white/40 backdrop-blur-sm shadow-lg transition duration-300 group-hover:bg-yellow-500/90 group-hover:scale-105"
                style={{ width: '6.15cqw', height: '6.15cqw' }}
              >
                <Play
                  className="text-[#11223B] translate-x-[8%]"
                  style={{ width: '2.65cqw', height: '2.65cqw' }}
                  fill="currentColor"
                  strokeWidth={0}
                />
              </span>
            </button>
          )}
        </div>

        {/* Botones reales alineados con el hueco bajo el parrafo horneado. Se
            miden en cqw (porcentaje del ancho del banner) para escalar en
            proporcion con la imagen y no desalinearse. */}
        <div
          className="absolute flex"
          style={{ left: TEXT_LEFT[language], top: BUTTONS_TOP, gap: '1cqw' }}
        >
          <a
            href={onePagers.welcomePackage[language]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white text-primary-500 font-semibold whitespace-nowrap transition-colors hover:bg-yellow-500"
            style={{
              gap: '0.6cqw',
              fontSize: '1.15cqw',
              paddingBlock: '0.9cqw',
              paddingInline: '1.6cqw',
              borderRadius: '0.55cqw',
              boxShadow: '0 0.2cqw 0.6cqw rgba(0,0,0,0.25)',
            }}
          >
            <Download style={{ width: '1.5cqw', height: '1.5cqw' }} strokeWidth={2.25} />
            {t('home.hero.download')}
          </a>

          <button
            type="button"
            onClick={openAdvisorModal}
            className="inline-flex items-center bg-transparent text-white font-semibold whitespace-nowrap border border-white/80 transition-colors hover:bg-white/10"
            style={{
              gap: '0.6cqw',
              fontSize: '1.15cqw',
              paddingBlock: '0.9cqw',
              paddingInline: '1.6cqw',
              borderRadius: '0.55cqw',
              borderWidth: '0.12cqw',
            }}
          >
            <MessageCircle style={{ width: '1.5cqw', height: '1.5cqw' }} strokeWidth={2.25} />
            {t('home.hero.contact')}
          </button>
        </div>
      </div>
    </section>
  );
}
