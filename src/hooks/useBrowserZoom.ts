import { useEffect, useState } from 'react';

/**
 * Factor de zoom del navegador, relativo al que habia al cargar la pagina.
 *
 * El zoom de pagina multiplica `devicePixelRatio`, asi que comparandolo contra
 * su valor inicial se sabe cuanto ha acercado o alejado el usuario. Sirve para
 * que un elemento medido en porcentaje del viewport (que por definicion nunca
 * cambia de tamano fisico al hacer zoom) escale como el resto de la pagina.
 */
export function useBrowserZoom(): number {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const base = window.devicePixelRatio || 1;
    // El zoom cambia el ancho del viewport, por lo que siempre dispara resize.
    const update = () => setZoom((window.devicePixelRatio || 1) / base);

    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return zoom;
}
