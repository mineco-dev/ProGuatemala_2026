import { motion } from 'framer-motion';
import { TableauEmbed } from '@/components/layouts/TableauEmbed';
import { useLanguage } from '@/contexts/LanguageContext';
import { dashboards, tableauLanguage } from '@/data/dashboards';

export default function OpportunityMapSection() {
  const { t, language } = useLanguage();

  return (
    <section
      id="mapa-oportunidades"
      className="py-16 scroll-mt-20"
      // Continua el degradado morado del tablero de sectores, que termina en
      // #A98FC4, para que ambos tableros se lean como un mismo bloque.
      style={{ background: 'linear-gradient(135deg, #A98FC4 0%, #9478B8 50%, #8063AC 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-[0.15em] text-white mb-3 drop-shadow-sm">
            {t('sectors.opportunityMap.title')}
          </h2>
          <p className="text-lg text-white/90">{t('sectors.opportunityMap.subtitle')}</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden border border-black/5"
        >
          <div className="p-4 sm:p-6 bg-white">
            <TableauEmbed
              vizName={dashboards.opportunityMap[language]}
              title={t('sectors.opportunityMap.name')}
              // El embed publicado mide 1160x787 px: 787 / 1160 = 0.68.
              aspectRatio={0.68}
              minMobileHeight={787}
              language={tableauLanguage(language)}
              // El filtro solo viene en el libro en ingles.
              params={language === 'en' ? { publish: 'yes' } : undefined}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
