import { ParksSection } from './sections/zdeep';

/**
 * Zonas de Desarrollo Economico Especial Publicas (ZDEEP). Vivia como una
 * seccion de "Por que Guatemala"; ahora es una pagina propia, a la que solo se
 * llega desde el boton "Conoce mas" de Regimenes especiales en el inicio: no
 * figura en el menu ni en las subsecciones de ninguna pagina.
 */
export default function Zdeep() {
  return (
    <div>
      <ParksSection />
    </div>
  );
}
