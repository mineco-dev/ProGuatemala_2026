import type { Localized } from '@/i18n';
import type { TeamGroup } from '@/types/about';
import beatrizImg from '@/assets/images/equipo proguatemala/BEATRIZ.jpeg';
import ingridImg from '@/assets/images/equipo proguatemala/INGRID.jpeg';
import gabrielaImg from '@/assets/images/equipo proguatemala/GABRIELA.jpeg';
import evelynImg from '@/assets/images/equipo proguatemala/EVELYN.jpg.jpeg';
import priscillaImg from '@/assets/images/equipo proguatemala/PRISCILLA.jpg.jpeg';
import julissaImg from '@/assets/images/equipo proguatemala/JULISSA.jpg.jpeg';
import flaviaImg from '@/assets/images/equipo proguatemala/FLAVIA.jpg.jpeg';
import diegoImg from '@/assets/images/equipo proguatemala/DIEGO.jpg.jpeg';
import karlaImg from '@/assets/images/equipo proguatemala/KAREN.jpg.jpeg';
import rodrigoImg from '@/assets/images/equipo proguatemala/RODRIGO.jpg.jpeg';
import mayteImg from '@/assets/images/equipo proguatemala/MAYTE.jpg.jpeg';

export const team: Localized<TeamGroup[]> = {
  es: [
    {
      title: 'Promoción de Inversión Extranjera Directa',
      members: [
        {
          name: 'Ignacio Padilla',
          position: 'Líder',
          email: 'jipadillas@mineco.gob.gt',
        },
        {
          name: 'Beatriz Sánchez',
          position: 'Asesora de Atracción de Inversión Extranjera',
          bio: 'Licenciada en Relaciones Internacionales, con especialización en Organizaciones Internacionales y Comercio Exterior, con un Máster en Comercio Exterior por la Universidad de Valladolid en España. Cuenta con más de 10 años de experiencia en la promoción de inversiones y exportaciones. Ha organizado eventos internacionales, participación en ferias, gestión de misiones empresariales y ruedas de negocios B2B con compradores e inversionistas extranjeros.',
          email: 'mbsanchezp@mineco.gob.gt',
          image: beatrizImg,
        },
        {
          name: 'Ingrid Chea',
          position: 'Asesora de Atracción de Inversión Extranjera',
          bio: 'Licenciada en Relaciones Internacionales con Maestría en Administración de Empresas de la Universidad Rafael Landívar. Cuenta con más de 10 años de experiencia en la atracción de comercio e inversiones trabajando en agencias internacionales de promoción en Guatemala para el Gobierno de México, Gobierno de Guatemala y cooperación internacional USAID. Ha trabajado de manera cercana con instituciones gubernamentales, cámaras de comercio y empresas multinacionales.',
          email: 'ilcheam@mineco.gob.gt',
          image: ingridImg,
        },
        {
          name: 'Priscilla Ayapan',
          position: 'Asesora de Atracción de Inversión Extranjera',
          bio: 'Licenciada en Relaciones Internacionales con especialización en Comercio Exterior y Maestría en Políticas Públicas por la KDI School of Public Policy and Management (Corea del Sur). Cuenta con experiencia en los sectores público y privado en promoción de inversiones, comercio internacional y desarrollo económico. Ha brindado acompañamiento a empresas nacionales e internacionales en procesos de inversión y expansión, así como en la promoción comercial, la coordinación interinstitucional, la organización de eventos y la facilitación de proyectos orientados al fortalecimiento de la competitividad. ',
          email: 'pdayapan@mineco.gob.gt',
          image: priscillaImg,
        },
        {
          name: 'Gabriela Maldonado',
          position: 'Asesora de Atracción de Inversión Extranjera',
          bio: 'Licenciada en Ciencia Política y Relaciones Internacionales, con una Maestría en Políticas Públicas con especialización en Gobernanza y Desarrollo por la Universidad Erasmo de Róterdam y la Universidad de York. Cuenta con trayectoria multisectorial, en los ámbitos público, privado y de cooperación internacional, con experiencia en planificación estratégica, gestión de proyectos, coordinación interinstitucional, investigación, prospección e inteligencia corporativa.',
          email: 'agmaldonadop@mineco.gob.gt',
          image: gabrielaImg,
        },
        {
          name: 'Julissa Aquino',
          position: 'Asesora de Atracción de Inversión Extranjera',
          bio: 'Licenciada en Relaciones Internacionales con Posgrado en Asuntos Globales, Políticos y Económicos por la Universidad del Valle de Guatemala. Cuenta con experiencia en el ámbito del comercio internacional y logística, destacándose en procesos de fortalecimiento institucional y en la gestión de alianzas estratégicas que promueven el comercio y competitividad del país.',
          email: 'mjaquinop@mineco.gob.gt',
          image: julissaImg,
        },
      ],
    },
    {
      title: 'Inteligencia de Inversión Extranjera Directa',
      members: [
        {
          name: 'Diego Solares',
          position: 'Asesor de Inteligencia de Inversión',
          bio: 'Licenciado en Economía Empresarial por la Universidad Rafael Landívar, especializado en análisis macroeconómico, inteligencia de inversión y sistematización de datos estratégicos para la toma de decisiones. Cuenta con experiencia en la investigación y el perfilamiento de empresas para la atracción de Inversión Extranjera Directa (IED), así como en el diseño de tableros interactivos e indicadores estadísticos en Tableau que destacan los factores competitivos de sectores clave como tecnología, servicios empresariales y desarrollo de software. Además, tiene sólida formación y práctica en el análisis cuantitativo de mercados financieros internacionales y en la gestión autónoma de portafolios de inversión, con evaluación de tendencias globales, indicadores socioeconómicos y variables de riesgo. Su perfil se complementa con una alta capacidad analítica, competencia técnica en visualización de datos y dominio del inglés para trabajar con clientes y proyectos internacionales.',
          email: 'dpsolaress@mineco.gob.gt',
          image: diegoImg,
        },
        {
          name: 'Karla Angel',
          position: 'Asesora de Inteligencia de Inversión',
          bio: 'Economista egresada de la Universidad Rafael Landívar. Cuenta con experiencia en investigación económica, análisis de datos y desarrollo de estudios sectoriales, contribuyendo a la elaboración de perfiles empresariales, análisis de industrias e identificación de oportunidades para el desarrollo productivo y la atracción de inversión. Su perfil combina el análisis cuantitativo con el procesamiento y visualización de información mediante herramientas como Python, Power BI, Tableau y Excel, con el propósito de generar información estratégica para la toma de decisiones.',
          email: 'kdangelc@mineco.gob.gt',
          image: karlaImg,
        },
        {
          name: 'Mayté Milián',
          position: 'Asesora de Inteligencia de inversión',
          bio: 'Licenciada en Economía con especialidad en Finanzas, con más de una década de experiencia. Cuenta con una Maestría en Finanzas de la Universidad Francisco Marroquín. Ha desempeñado asesorías en entidades gubernamentales, así como en organizaciones de investigación y educación. Cuenta con experiencia en el diseño de políticas públicas y en la generación de información estratégica para la toma de decisiones, especializada en información de interés para las empresas que buscan invertir en diferentes países.',
          email: 'emilian@mineco.gob.gt',
          image: mayteImg,
        },
        {
          name: 'Rodrigo Matute',
          position: 'Asesor de Inteligencia de inversión',
          bio: 'Licenciado en Economía, con una sólida orientación hacia la resolución de desafíos y un enfoque colaborativo en equipos multidisciplinarios. Cuenta con amplia experiencia en análisis de mercados, recopilación de datos macroeconómicos y análisis de datos clave para la toma de decisiones estratégicas en el ámbito de la atracción de inversión extranjera directa y la exportación. Cuenta con un MBA en Business Intelligence de la escuela de negocios española Formato Educativo.',
          email: 'jrmatutes@mineco.gob.gt',
          image: rodrigoImg,
        },
      ],
    },
    {
      title: 'Ruta del Chip',
      members: [
        {
          name: 'Evelyn Córdova',
          position: 'Asesora Atracción de Inversión Extranjera - Temas estratégicos',
          bio: 'Arquitecta con Maestría en Gestión para la Reducción de Riesgo, egresada de la Universidad de San Carlos de Guatemala. Estudios de posgrado en Ambiente y Sostenibilidad, Ciencia Política, Planificación Estratégica y especialización en Dirección de Proyectos Complejos de Cambridge/Judge Business School. Coordinó el Diseño de las Estrategias Territoriales de Competitividad, Planificación de Corredores Económicos y fue asesora de Inteligencia de Inversión para proyecto de cooperación de USAID.',
          email: 'elcordoval@mineco.gob.gt',
          image: evelynImg,
        },
        {
          name: 'Flavia Salvietti Cignetti',
          position: 'Asesora de Inversión Extranjera Directa',
          bio: 'Economista egresada del Tecnológico de Monterrey, con maestría en Liderazgo Organizacional y más de 18 años de experiencia como consultora estratégica. Su trayectoria comprende la investigación aplicada, planificación estratégica integral, la elaboración de diagnósticos sectoriales, la evaluación de localizaciones y vocaciones de uso del suelo, el análisis macroeconómico y estudios de prefactibilidad comercial y financiera para empresas. Ha liderado y participado en más de 90 estudios especializados para organizaciones del sector público y privado en Guatemala. Su experiencia abarca sectores estratégicos como construcción y desarrollo inmobiliario, parques industriales y ZDEEP, retail, agroindustria, alimentos y bebidas, manufactura ligera y farmacéutica.',
          email: 'frsalviettic@mineco.gob.gt',
          image: flaviaImg,
        },
      ],
    },
  ],
  en: [
    {
      title: 'Foreign Direct Investment Promotion',
      members: [
        {
          name: 'Ignacio Padilla',
          position: 'Lead',
          email: 'jipadillas@mineco.gob.gt',
        },
        {
          name: 'Beatriz Sánchez',
          position: 'Foreign Investment Attraction Advisor',
          bio: 'She holds a Bachelor’s degree in International Relations with a specialization in International Organizations and Foreign Trade, and a Master’s degree in Foreign Trade from Universidad de Valladolid, Spain. She has more than 10 years of experience in investment and export promotion. She has organized international events, trade fair participation, business missions and B2B matchmaking sessions with foreign buyers and investors.',
          email: 'mbsanchezp@mineco.gob.gt',
          image: beatrizImg,
        },
        {
          name: 'Ingrid Chea',
          position: 'Foreign Investment Attraction Advisor',
          bio: 'She holds a Bachelor’s degree in International Relations and an MBA from Universidad Rafael Landívar. She has more than 10 years of experience in trade and investment attraction, working at international promotion agencies in Guatemala for the Government of Mexico, the Government of Guatemala and USAID international cooperation. She has worked closely with government institutions, chambers of commerce and multinational companies.',
          email: 'ilcheam@mineco.gob.gt',
          image: ingridImg,
        },
        {
          name: 'Priscilla Ayapan',
          position: 'Foreign Investment Attraction Advisor',
          bio: 'She holds a Bachelor’s degree in International Relations with a specialization in Foreign Trade and a Master’s degree in Public Policy from the KDI School of Public Policy and Management (South Korea). She has public and private sector experience in investment promotion, international trade and economic development. She has supported domestic and international companies through investment and expansion processes, as well as trade promotion, inter-institutional coordination, event organization and the facilitation of projects aimed at strengthening competitiveness.',
          email: 'pdayapan@mineco.gob.gt',
          image: priscillaImg,
        },
        {
          name: 'Gabriela Maldonado',
          position: 'Foreign Investment Attraction Advisor',
          bio: 'She holds a Bachelor’s degree in Political Science and International Relations and a Master’s degree in Public Policy with a specialization in Governance and Development from Erasmus University Rotterdam and the University of York. She brings multisector experience across the public, private and international cooperation spheres, with a background in strategic planning, project management, inter-institutional coordination, research, prospecting and corporate intelligence.',
          email: 'agmaldonadop@mineco.gob.gt',
          image: gabrielaImg,
        },
        {
          name: 'Julissa Aquino',
          position: 'Foreign Investment Attraction Advisor',
          bio: 'She holds a Bachelor’s degree in International Relations and a graduate certificate in Global, Political and Economic Affairs from Universidad del Valle de Guatemala. She has experience in international trade and logistics, with a track record in institutional strengthening processes and in managing strategic partnerships that promote the country’s trade and competitiveness.',
          email: 'mjaquinop@mineco.gob.gt',
          image: julissaImg,
        },
      ],
    },
    {
      title: 'Foreign Direct Investment Intelligence',
      members: [
        {
          name: 'Diego Solares',
          position: 'Investment Intelligence Advisor',
          bio: 'A Business Economics graduate from Universidad Rafael Landívar, specializing in macroeconomic analysis, investment intelligence and the systematization of strategic data for decision-making. He has experience researching and profiling companies for Foreign Direct Investment (FDI) attraction, as well as designing interactive dashboards and statistical indicators in Tableau that highlight the competitive factors of key sectors such as technology, business services and software development. He also has solid training and hands-on practice in the quantitative analysis of international financial markets and independent investment portfolio management, assessing global trends, socioeconomic indicators and risk variables. His profile is rounded out by strong analytical skills, technical proficiency in data visualization and fluency in English for working with international clients and projects.',
          email: 'dpsolaress@mineco.gob.gt',
          image: diegoImg,
        },
        {
          name: 'Karla Angel',
          position: 'Investment Intelligence Advisor',
          bio: 'An economist and graduate of Universidad Rafael Landívar. She has experience in economic research, data analysis and the development of sector studies, contributing to company profiles, industry analysis and the identification of opportunities for productive development and investment attraction. Her profile combines quantitative analysis with data processing and visualization using tools such as Python, Power BI, Tableau and Excel, in order to generate strategic information for decision-making.',
          email: 'kdangelc@mineco.gob.gt',
          image: karlaImg,
        },
        {
          name: 'Mayté Milián',
          position: 'Investment Intelligence Advisor',
          bio: 'An economist specializing in Finance with more than a decade of experience. She holds a Master’s degree in Finance from Universidad Francisco Marroquín. She has advised government bodies as well as research and education organizations. She has experience in public policy design and in generating strategic information for decision-making, specializing in the information that matters to companies looking to invest across different countries.',
          email: 'emilian@mineco.gob.gt',
          image: mayteImg,
        },
        {
          name: 'Rodrigo Matute',
          position: 'Investment Intelligence Advisor',
          bio: 'An economist with a strong problem-solving orientation and a collaborative approach to multidisciplinary teams. He has extensive experience in market analysis, macroeconomic data collection and the analysis of key data for strategic decision-making in foreign direct investment attraction and exports. He holds an MBA in Business Intelligence from the Spanish business school Formato Educativo.',
          email: 'jrmatutes@mineco.gob.gt',
          image: rodrigoImg,
        },
      ],
    },
    {
      title: 'Chip Route',
      members: [
        {
          name: 'Evelyn Córdova',
          position: 'Foreign Investment Attraction Advisor — Strategic Affairs',
          bio: 'An architect with a Master’s degree in Risk Reduction Management from Universidad de San Carlos de Guatemala. She has completed graduate studies in Environment and Sustainability, Political Science and Strategic Planning, and a specialization in Complex Project Management from Cambridge/Judge Business School. She coordinated the design of the Territorial Competitiveness Strategies and Economic Corridor Planning, and served as an Investment Intelligence advisor for a USAID cooperation project.',
          email: 'elcordoval@mineco.gob.gt',
          image: evelynImg,
        },
        {
          name: 'Flavia Salvietti Cignetti',
          position: 'Foreign Direct Investment Advisor',
          bio: 'An economist from Tecnológico de Monterrey, with a Master’s degree in Organizational Leadership and more than 18 years of experience as a strategic consultant. Her career spans applied research, comprehensive strategic planning, the development of sector diagnostics, the assessment of locations and land-use vocations, macroeconomic analysis and commercial and financial prefeasibility studies for companies. She has led and participated in more than 90 specialized studies for public and private sector organizations in Guatemala. Her experience covers strategic sectors such as construction and real estate development, industrial parks and ZDEEPs, retail, agribusiness, food and beverages, and light and pharmaceutical manufacturing.',
          email: 'frsalviettic@mineco.gob.gt',
          image: flaviaImg,
        },
      ],
    },
  ],
};
