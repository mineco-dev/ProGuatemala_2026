import { useLanguage } from '@/contexts/LanguageContext';
import { onePagers } from '@/data/onePagers';
import factSheetBannerEs from '@/assets/images/inicio/BANNER-11.jpg.jpeg';
import factSheetBannerEn from '@/assets/images/inicio/en/HOME BANNER.jpg';

export default function FactSheetSection() {
  const { t, language } = useLanguage();

  // El texto viene horneado en la imagen, por eso hay una version por idioma.
  const factSheetBanner = language === 'en' ? factSheetBannerEn : factSheetBannerEs;

  return (
    <section className="relative">
      {/* Banner oficial tal cual: folleto, texto, boton y degradado vienen horneados en la imagen */}
      <img
        src={factSheetBanner}
        alt={t('home.factsheet.title')}
        className="block w-full h-auto"
      />

      {/* Zona clickeable transparente alineada con el boton "Descargar perfil Pais" dibujado en la imagen */}
      <a
        href={onePagers.country[language]}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('home.factsheet.downloadProfile')}
        className="absolute cursor-pointer"
        style={{ left: '46%', top: '58%', width: '16%', height: '27%' }}
      />
    </section>
  );
}
