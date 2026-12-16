import SectionNav, { type SectionNavItem } from '@/components/ui/SectionNav';
import { useHashScroll } from '@/hooks/useHashScroll';
import {
  AdvantagesSection,
  ComparisonSection,
  CtaSection,
  HeroSection,
  MapSection,
  StatisticsSection,
} from './sections/whyGuatemala';

/** Subsecciones navegables, en su orden de aparicion. */
const SECTIONS: SectionNavItem[] = [
  { id: 'why-estadisticas', label: 'why.nav.stats' },
  { id: 'advantages-grid', label: 'why.nav.advantages' },
  { id: 'stats-grid', label: 'why.nav.map' },
  { id: 'why-comparativa', label: 'why.nav.comparison', solidWhite: true },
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
      <ComparisonSection />
      <CtaSection />
    </div>
  );
}
