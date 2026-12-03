import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Evita recálculos (e saltos) quando a barra de endereço do celular aparece/some.
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.defaults({ ease: 'power2.out' });

export const REDUCED = '(prefers-reduced-motion: reduce)';
export const FULL = '(prefers-reduced-motion: no-preference)';

/** Posição de um elemento relativa a um ancestral, ignorando transforms. */
export function offsetWithin(el: HTMLElement, ancestor: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

export { gsap, ScrollTrigger };

if (import.meta.env.DEV) (window as unknown as { ST: typeof ScrollTrigger }).ST = ScrollTrigger;
