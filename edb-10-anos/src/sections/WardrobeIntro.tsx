import { useLayoutEffect, useRef } from 'react';
import { gsap, FULL } from '../lib/gsap';
import { GUEST_COLORS } from '../lib/palette';

/**
 * Transição da carta (papel) para o figurino (verde):
 * o verde nasce de baixo em forma orgânica, como o selo, e o título é revelado por máscara.
 */
export function WardrobeIntro() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    const q = gsap.utils.selector(el);

    mm.add(FULL, () => {
      gsap.set(q('[data-line]'), { yPercent: 115 });
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: 0.7 },
      });
      tl.fromTo(q('[data-green]'), { clipPath: 'circle(0% at 50% 100%)' }, { clipPath: 'circle(150% at 50% 100%)', duration: 1.2, ease: 'power1.in' }, 0)
        .to(q('[data-line]'), { yPercent: 0, stagger: 0.12, duration: 0.5, ease: 'power3.out' }, 1.0)
        .from(q('[data-sub]'), { autoAlpha: 0, y: 20, duration: 0.5, ease: 'power2.out' }, 1.5)
        .from(q('[data-chip]'), { scale: 0, autoAlpha: 0, stagger: 0.06, duration: 0.4, ease: 'back.out(1.6)' }, 1.6)
        .to({}, { duration: 0.4 });
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="wardrobe-intro" ref={root} aria-labelledby="identidade-titulo">
      <div className="wardrobe-sticky">
        <div className="wardrobe-green" data-green />
        <div className="wardrobe-copy">
          <p className="eyebrow eyebrow--yellow">Direcionamento de figurino</p>
          <h2 id="identidade-titulo" className="wardrobe-title">
            <span className="line"><span data-line>Nossa identidade</span></span>
            <span className="line"><span data-line>também veste</span></span>
            <span className="line"><span data-line>histórias.</span></span>
          </h2>
          <p className="wardrobe-sub" data-sub>
            Preparamos um direcionamento de cores para que todos façam parte da mesma harmonia visual neste momento
            especial.
          </p>
          <div className="wardrobe-chips" aria-hidden="true">
            {GUEST_COLORS.map((c) => (
              <span key={c.id} data-chip style={{ background: c.hex }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
