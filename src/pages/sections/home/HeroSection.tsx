import { Download, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAdvisorModal } from '@/contexts/AdvisorModalContext';
import { onePagers } from '@/data/onePagers';
import heroBannerEs from '@/assets/images/inicio/BANNER-01.jpg.jpeg';
import heroBannerEn from '@/assets/images/inicio/en/BANNER HOME-13.jpg';

export default function HeroSection() {
  const { t, language } = useLanguage();
  const { open: openAdvisorModal } = useAdvisorModal();

  // El titular viene horneado en la imagen, por eso hay una version por idioma.
  const heroBanner = language === 'en' ? heroBannerEn : heroBannerEs;

  return (
    <section className="relative">
      {/* Banner oficial: el titular, el subtitulo y el degradado vienen horneados
          en la imagen; los botones se dibujan encima en HTML para poder
          traducirlos (espanol / ingles). */}
      <img
        src={heroBanner}
        alt={t('home.hero.title')}
        className="block w-full h-auto"
      />

      {/* Botones reales alineados con el hueco bajo el parrafo horneado. Se miden
          en vw para escalar en proporcion con la imagen a ancho completo y no
          desalinearse al cambiar el ancho de la ventana. */}
      <div
        className="absolute flex"
        style={{ left: '22.8%', top: '74.5%', gap: '1vw' }}
      >
        <a
          href={onePagers.welcomePackage[language]}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center bg-white text-primary-500 font-semibold whitespace-nowrap transition-colors hover:bg-yellow-500"
          style={{
            gap: '0.6vw',
            fontSize: '1.15vw',
            paddingBlock: '0.9vw',
            paddingInline: '1.6vw',
            borderRadius: '0.55vw',
            boxShadow: '0 0.2vw 0.6vw rgba(0,0,0,0.25)',
          }}
        >
          <Download style={{ width: '1.5vw', height: '1.5vw' }} strokeWidth={2.25} />
          {t('home.hero.download')}
        </a>

        <button
          type="button"
          onClick={openAdvisorModal}
          className="inline-flex items-center bg-transparent text-white font-semibold whitespace-nowrap border border-white/80 transition-colors hover:bg-white/10"
          style={{
            gap: '0.6vw',
            fontSize: '1.15vw',
            paddingBlock: '0.9vw',
            paddingInline: '1.6vw',
            borderRadius: '0.55vw',
            borderWidth: '0.12vw',
          }}
        >
          <MessageCircle style={{ width: '1.5vw', height: '1.5vw' }} strokeWidth={2.25} />
          {t('home.hero.contact')}
        </button>
      </div>
    </section>
  );
}
