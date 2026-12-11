import SectionNav, { type SectionNavItem } from '@/components/ui/SectionNav';
import { useHashScroll } from '@/hooks/useHashScroll';
import {
  AuthoritiesSection,
  BenefitsSection,
  HeroSection,
  ServicesSection,
  StrategyDownloadSection,
  TeamSection,
} from './sections/about';

/** Subsecciones navegables, en su orden de aparicion. */
const SECTIONS: SectionNavItem[] = [
  { id: 'about-servicios', label: 'about.nav.services' },
  { id: 'about-beneficios', label: 'about.nav.benefits' },
  { id: 'about-autoridades', label: 'about.nav.authorities' },
  { id: 'equipo', label: 'about.nav.team' },
  { id: 'about-estrategia', label: 'about.nav.strategy' },
];

export default function About() {
  useHashScroll();

  return (
    <div>
      <SectionNav sections={SECTIONS} />
      <HeroSection />
      <ServicesSection />
      <BenefitsSection />
      <AuthoritiesSection />
      <TeamSection />
      <StrategyDownloadSection />
    </div>
  );
}
