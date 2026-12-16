import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { guatemalaAdvantages } from '@/data/home';
import advantagesBg from '@/assets/images/inicio/advantages-bg.jpg';

/** Estilo compartido del boton "Conoce mas", sea PDF o ruta interna. */
const ctaClassName =
  'mt-auto inline-flex items-center gap-2 self-start rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:gap-3';

/** Separa el primer termino del titulo para darle el acento dorado del diseno. */
function splitTitle(title: string): [string, string] {
  const [first, ...rest] = title.split(' ');
  return [first, rest.join(' ')];
}

export default function AdvantagesSection() {
  const { t, language } = useLanguage();

  return (
    <section
      className="relative py-20 bg-gray-100 bg-no-repeat bg-right bg-contain"
      style={{ backgroundImage: `url(${advantagesBg})` }}
    >
      <div className="absolute inset-0 bg-gray-100/40" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase mb-5 tracking-tight" style={{ color: '#2BB9DB' }}>
            {t('home.advantages.title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('home.advantages.subtitle')}
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-7">
          {guatemalaAdvantages.map((advantage, index) => {
            const [firstWord, restWords] = splitTitle(t(advantage.titleKey));
            const Icon = advantage.icon;
            // PDF del idioma activo; si falta, se usa el otro idioma. Si no
            // hay ninguno ni `linkTo`, se oculta el boton "Conoce mas".
            const docUrl = advantage.docUrl[language] ?? advantage.docUrl.es ?? advantage.docUrl.en;

            return (
              <motion.div
                key={advantage.id}
                id={advantage.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="scroll-mt-24 flex flex-col w-full md:w-[calc(50%-0.875rem)] lg:w-[calc(33.333%-1.167rem)] rounded-2xl p-7 border border-dashed border-white/25 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
                style={{ background: '#11223B' }}
              >
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center shadow-md mb-6"
                  style={{ background: advantage.iconBg }}
                >
                  <Icon className="w-8 h-8" style={{ color: '#11223B' }} strokeWidth={2} />
                </div>

                <h3 className="text-base font-bold leading-snug mb-4">
                  <span style={{ color: advantage.iconBg }}>{firstWord}</span>{' '}
                  <span className="text-gray-100">{restWords}</span>
                </h3>

                <ul className="space-y-2.5 mb-6">
                  {advantage.detailKeys.map((detailKey) => (
                    <li key={detailKey} className="flex items-start">
                      <span
                        className="w-1.5 h-1.5 rounded-full mr-3 mt-1.5 flex-shrink-0"
                        style={{ background: '#97DCEE' }}
                      />
                      <span className="text-gray-200 text-sm leading-relaxed">{t(detailKey)}</span>
                    </li>
                  ))}
                </ul>

                {advantage.linkTo ? (
                  <Link
                    to={advantage.linkTo}
                    aria-label={`${t('common.learn-more')}: ${t(advantage.titleKey)}`}
                    className={ctaClassName}
                    style={{ background: advantage.iconBg, color: '#11223B' }}
                  >
                    {t('common.learn-more')}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : docUrl ? (
                  <a
                    href={docUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t('common.learn-more')}: ${t(advantage.titleKey)}`}
                    className={ctaClassName}
                    style={{ background: advantage.iconBg, color: '#11223B' }}
                  >
                    {t('common.learn-more')}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                ) : null}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
