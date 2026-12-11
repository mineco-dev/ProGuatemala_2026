import SectionNav, { type SectionNavItem } from '@/components/ui/SectionNav';
import { useHashScroll } from '@/hooks/useHashScroll';
import {
  AdvantagesSection,
  ComparisonSection,
  CtaSection,
  HeroSection,
  MapSection,
  ParksSection,
  StatisticsSection,
} from './sections/whyGuatemala';

/** Subsecciones navegables, en su orden de aparicion. */
const SECTIONS: SectionNavItem[] = [
  { id: 'why-estadisticas', label: 'why.nav.stats' },
  { id: 'advantages-grid', label: 'why.nav.advantages' },
  { id: 'stats-grid', label: 'why.nav.map' },
  { id: 'why-parques', label: 'why.nav.parks' },
  { id: 'why-comparativa', label: 'why.nav.comparison' },
];

export default function WhyGuatemala() {
  useHashScroll();

  return (
    <div>
      <SectionNav sections={SECTIONS} />
      <HeroSection />
      <StatisticsSection />
      <AdvantagesSection />
      <MapSection />
      <ParksSection />
      <ComparisonSection />
      <CtaSection />
    </div>
  );
}
