import SectionNav, { type SectionNavItem } from '@/components/ui/SectionNav';
import { useHashScroll } from '@/hooks/useHashScroll';
import SectorsCarousel from '@/components/SectorsCarousel';
import {
  CtaSection,
  DashboardSection,
  HeroSection,
  RutaDelChipSection,
} from './sections/strategicSectors';

/** Subsecciones navegables, en su orden de aparicion. */
const SECTIONS: SectionNavItem[] = [
  { id: 'sectores-estrategicos', label: 'nav.sectors.strategic' },
  { id: 'sectores-dashboard', label: 'nav.sectors.dashboard' },
  { id: 'ruta-del-chip', label: 'nav.sectors.rutaChip' },
];

export default function StrategicSectors() {
  useHashScroll();

  return (
    <div>
      <SectionNav sections={SECTIONS} />
      <HeroSection />
      <div id="sectores-estrategicos" className="scroll-mt-20">
        <SectorsCarousel />
        <DashboardSection />
      </div>
      <RutaDelChipSection />
      <CtaSection />
    </div>
  );
}
