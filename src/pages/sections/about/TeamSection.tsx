import { motion } from 'framer-motion';
import { Mail, User } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useLocalized } from '@/hooks/useLocalized';
import { team } from '@/data/about';

export default function TeamSection() {
  const { t } = useLanguage();
  const groups = useLocalized(team);

  return (
    <section id="equipo" className="py-16 bg-white scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 max-w-4xl mx-auto"
        >
          <h2
            className="text-3xl md:text-4xl font-bold uppercase tracking-[0.12em] mb-4"
            style={{ color: '#3DB08B' }}
          >
            {t('about.team.title')}
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">{t('about.team.subtitle')}</p>
        </motion.div>

        {/* Un bloque por equipo de trabajo, con su titulo y la grilla de personas. */}
        <div className="space-y-16">
          {groups.map((group) => (
            <div key={group.title}>
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-4"
                style={{ color: '#11223B' }}
              >
                <span className="h-7 w-1.5 rounded-full shrink-0" style={{ background: '#3DB08B' }} />
                {group.title}
              </motion.h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {group.members.map((member, index) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
                  >
                    {/* Avatar: foto si existe, de lo contrario circulo solido neutro.
                        Las fotos son de cuerpo entero, por eso se anclan arriba
                        (object-top) para encuadrar el rostro. */}
                    <div className="w-28 h-28 rounded-full overflow-hidden mb-6 shadow-md bg-slate-600 flex items-center justify-center shrink-0">
                      {member.image ? (
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <User className="w-12 h-12 text-white/70" />
                      )}
                    </div>

                    <h4 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h4>
                    <p className="font-semibold mb-4" style={{ color: '#3DB08B' }}>
                      {member.position}
                    </p>

                    {member.email && (
                      <div className="flex items-center gap-2 mt-auto pt-2">
                        <div className="p-2 rounded-lg shrink-0" style={{ background: '#11223B' }}>
                          <Mail className="w-4 h-4 text-white" />
                        </div>
                        <a
                          href={`mailto:${member.email}`}
                          className="text-sm font-medium hover:underline break-all"
                          style={{ color: '#3DB08B' }}
                        >
                          {member.email}
                        </a>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
