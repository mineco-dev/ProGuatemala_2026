import { Coins, MapPin, Scale, Users, Zap } from 'lucide-react';
import type { Localized } from '@/i18n';
import type { Advantage } from '@/types/whyGuatemala';

/** Los estilos son iguales en ambos idiomas; solo cambian titulo y vinetas. */
const STYLES = [
  { icon: Coins, color: 'from-amber-500 to-yellow-600', bgColor: 'from-amber-50 to-yellow-50' },
  { icon: MapPin, color: 'from-orange-500 to-amber-600', bgColor: 'from-orange-50 to-amber-50' },
  { icon: Users, color: 'from-emerald-500 to-teal-600', bgColor: 'from-emerald-50 to-teal-50' },
  { icon: Zap, color: 'from-green-500 to-emerald-600', bgColor: 'from-green-50 to-emerald-50' },
  { icon: Scale, color: 'from-indigo-500 to-blue-600', bgColor: 'from-indigo-50 to-blue-50' },
] as const;

const COPY: Localized<Array<Pick<Advantage, 'title' | 'details'>>> = {
  es: [
    {
      title: 'Macroeconomía robusta',
      details: [
        '3.7%: Estabilidad macroeconómica de crecimiento promedio en los últimos 8 años',
        'US$85.94 mil millones: Sistema financiero sólido, activos totales (2025)',
        'US$106.39 mil millones: el país de Centroamérica con mayor gasto de consumo final de los hogares (2025)',
        '3.94%: En promedio, inflación moderada y estable durante los últimos 12 años',
        '26.8%: El nivel más bajo de deuda soberana en Centroamérica del PIB',
        'US$32.74 mil millones: de reservas internacionales, las más grandes de Centroamérica (2025)',
        "Calificación de Riesgo País: Fitch Ratings (BB+ estable), Moody's (Ba1 estable), Standard & Poor's (BB+ estable)",
        'PIB nominal 2025 de US$122,036.80 millones, la economía más grande de Centroamérica',
        'Clima favorable para negocios: tipo de cambio promedio de los últimos 20 años US$1 = Q7.73',
      ],
    },
    {
      title: 'Ubicación estratégica',
      details: [
        'Puerta de entrada al mercado más grande de Latinoamérica, México: PIB en 2025 de US$1.83 billones',
        'Cercanía y Tratado de Libre Comercio con Estados Unidos, la mayor economía del mundo, cuyo PIB alcanzó US$30.77 billones en 2025',
        'Oportunidad de acceso al mercado centroamericano con un PIB conjunto de más de US$413,677 millones, desde el país con la economía más grande de la región',
        'Conectividad: 2 aeropuertos internacionales, 9 aeródromos locales, 19 líneas de carga operando',
        'La mayor operación de carga marítima en Centroamérica (40.4%) en 3 puertos marítimos principales: Santo Tomás de Castilla y Puerto Barrios en el Atlántico y Puerto Quetzal en el Pacífico',
        'Unión Aduanera entre Guatemala, Honduras y El Salvador, con un intercambio comercial intrarregional de más de US$6,497 millones (2025)',
      ],
    },
    {
      title: 'Talento humano',
      details: [
        'Guatemala se encuentra en pleno bono demográfico: el 69% de la población total se encuentra en edad de trabajar',
        '66% de la población en edad de trabajar se encuentra económicamente activa',
        'El 40.8% de la población en edad de trabajar tiene entre 15 y 29 años, mientras que el 59.2% tiene 30 años o más',
        'Instituto Técnico de Capacitación y Productividad brinda asistencia técnica a empresas con +32 centros, 3 delegaciones (Totonicapán, El Progreso y Quiché), 5 regiones, 72 especialidades y 26 laboratorios de alta tecnología',
        '14 universidades privadas y 1 pública: formación técnica, profesional de grado y posgrado',
        'Tasa de desempleo: 2.2%',
      ],
    },
    {
      title: 'Energía renovable',
      details: [
        '4,207.9 MW de capacidad instalada para atender la demanda de nuevas operaciones industriales',
        'Mercado eléctrico abierto que permite a los grandes usuarios negociar sus condiciones de suministro',
        'Matriz energética diversificada con generación hidroeléctrica, biomasa, solar, eólica y geotérmica',
        '62.6% renovable y 37.4% no renovable',
      ],
    },
    {
      title: 'Regímenes especiales',
      details: [
        'Tres regímenes especiales para actividades de manufactura, transformación, prestación de servicios y tecnología',
        'Exenciones fiscales y aduaneras que fortalecen la competitividad y reducen costos operativos',
        'Flexibilidad para establecer operaciones en todo el territorio nacional o en áreas geográficas delimitadas',
        'Marco legal especializado a través de la Ley de Fomento y Desarrollo de la Actividad Exportadora y de Maquila, la Ley de Zonas Francas y las Zonas de Desarrollo Económico Especial Públicas (ZDEEP)',
      ],
    },
  ],
  en: [
    {
      title: 'Robust macroeconomy',
      details: [
        '3.7%: Macroeconomic stability, average growth over the last 8 years',
        'US$85.94 billion: Solid financial system, total assets (2025)',
        'US$106.39 billion: the Central American country with the highest household final consumption expenditure (2025)',
        '3.94%: Moderate and stable average inflation over the last 12 years',
        '26.8% of GDP: the lowest sovereign debt level in Central America',
        'US$32.74 billion: in international reserves, the largest in Central America (2025)',
        "Country risk rating: Fitch Ratings (BB+ stable), Moody's (Ba1 stable), Standard & Poor's (BB+ stable)",
        '2025 nominal GDP of US$122,036.80 million, the largest economy in Central America',
        'Business-friendly climate: average exchange rate over the last 20 years US$1 = Q7.73',
      ],
    },
    {
      title: 'Strategic location',
      details: [
        'Gateway to the largest market in Latin America, Mexico: 2025 GDP of US$1.83 trillion',
        'Proximity and a Free Trade Agreement with the United States, the largest economy in the world, whose GDP reached US$30.77 trillion in 2025',
        'Access to the Central American market with a combined GDP of more than US$413,677 million, from the country with the largest economy in the region',
        'Connectivity: 2 international airports, 9 local airfields, 19 cargo lines in operation',
        'The largest maritime cargo operation in Central America (40.4%) across 3 main seaports: Santo Tomás de Castilla and Puerto Barrios on the Atlantic and Puerto Quetzal on the Pacific',
        'Customs Union between Guatemala, Honduras and El Salvador, with intraregional trade of more than US$6,497 million (2025)',
      ],
    },
    {
      title: 'Human talent',
      details: [
        'Guatemala is in the midst of its demographic dividend: 69% of the total population is of working age',
        '66% of the working-age population is economically active',
        '40.8% of the working-age population is between 15 and 29 years old, while 59.2% is 30 or older',
        'The Technical Training and Productivity Institute (INTECAP) provides technical assistance to companies through +32 centers, 3 delegations (Totonicapán, El Progreso and Quiché), 5 regions, 72 specialties and 26 high-tech laboratories',
        '14 private universities and 1 public university: technical, undergraduate and graduate education',
        'Unemployment rate: 2.2%',
      ],
    },
    {
      title: 'Renewable energy',
      details: [
        '4,207.9 MW of installed capacity to meet the demand of new industrial operations',
        'An open electricity market that lets large users negotiate their supply conditions',
        'A diversified energy mix with hydroelectric, biomass, solar, wind and geothermal generation',
        '62.6% renewable and 37.4% non-renewable',
      ],
    },
    {
      title: 'Special regimes',
      details: [
        'Three special regimes for manufacturing, processing, service provision and technology activities',
        'Tax and customs exemptions that strengthen competitiveness and reduce operating costs',
        'Flexibility to set up operations anywhere in the country or within defined geographic areas',
        'A specialized legal framework through the Export and Maquila Activity Promotion and Development Law, the Free Trade Zones Law and the Public Special Economic Development Zones (ZDEEP)',
      ],
    },
  ],
};

const build = (copy: Array<Pick<Advantage, 'title' | 'details'>>): Advantage[] =>
  copy.map((item, index) => ({ ...STYLES[index], ...item }));

export const advantages: Localized<Advantage[]> = {
  es: build(COPY.es),
  en: build(COPY.en),
};
