/**
 * Desplazamiento animado hacia un elemento por su id.
 *
 * Usa requestAnimationFrame con easing para que la animacion se vea siempre,
 * sin depender del `scroll-behavior` del navegador (que algunos hacen instantaneo).
 *
 * @param id       id del elemento destino.
 * @param offset   pixeles que se dejan libres arriba (para el header fijo).
 * @param duration duracion en milisegundos (corta, para que el clic se sienta inmediato).
 */
export function smoothScrollTo(id: string, offset = 80, duration = 300): void {
  const target = document.getElementById(id);
  if (!target) return;

  const startY = window.scrollY;
  const endY = target.getBoundingClientRect().top + startY - offset;
  const distance = endY - startY;
  let startTime: number | null = null;

  // Arranca a toda velocidad y frena al final: el recorrido empieza en el
  // mismo instante del clic, sin la pausa inicial de un ease-in.
  const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

  const step = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    window.scrollTo(0, startY + distance * easeOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

/**
 * Desplazamiento animado hasta una posicion `y` absoluta del documento. Mismo
 * easing que `smoothScrollTo`, pero sin depender de un elemento con id (lo usa
 * la flecha de "desliza para ver mas" del hero).
 *
 * @param endY     posicion final en pixeles.
 * @param duration duracion en milisegundos.
 */
export function smoothScrollToY(endY: number, duration = 500): void {
  const startY = window.scrollY;
  const distance = endY - startY;
  if (distance === 0) return;
  let startTime: number | null = null;

  const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

  const step = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    window.scrollTo(0, startY + distance * easeOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

/**
 * Desplazamiento animado hasta el tope de la pagina. Mismo easing que
 * `smoothScrollTo`, pero sin depender de un elemento destino (lo usa el boton
 * flotante de "volver arriba").
 *
 * @param duration duracion en milisegundos.
 */
export function smoothScrollToTop(duration = 400): void {
  if (window.scrollY <= 0) return;
  smoothScrollToY(0, duration);
}
