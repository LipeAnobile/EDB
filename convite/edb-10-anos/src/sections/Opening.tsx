import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, FULL, offsetWithin } from '../lib/gsap';
import { Lockup } from '../components/Brand';
import { Envelope } from '../components/Envelope';
import { Intro } from './Intro';

/**
 * Abertura: envelope fixado na tela; a rolagem controla cada etapa
 * (selo → aba → carta sobe → envelope sai → carta cresce → textos).
 * Rolar para cima retrocede tudo, pois a timeline é "scrubbed".
 */
export function Opening() {
  const root = useRef<HTMLElement>(null);
  const envRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();

    mm.add(FULL, () => {
      const q = gsap.utils.selector(el);
      const env = envRef.current!;
      const letter = q('[data-letter]')[0] as HTMLElement;
      const flap = q('[data-flap]')[0] as HTMLElement;
      const parts = q('.env-part');
      const sealL = q('[data-seal-half="l"]');
      const sealR = q('[data-seal-half="r"]');
      const seal = q('[data-seal]');
      const lines = q('[data-intro] [data-line]');
      const float = q('[data-float]');

      // movimento inicial muito sutil, convidando à interação
      const idle = gsap.to(float, {
        y: -6,
        rotation: -0.6,
        duration: 2.6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      gsap.set(flap, { transformPerspective: 900, transformOrigin: '50% 0%' });
      gsap.set(lines, { yPercent: 130 });
      gsap.set(q('[data-rule]'), { scaleX: 0 });
      gsap.set(q('[data-intro]'), { autoAlpha: 0 });

      // medidas (recalculadas a cada refresh / mudança de orientação)
      const m = () => {
        const L = offsetWithin(letter, el);
        return { L, W: el.clientWidth, H: el.clientHeight, envH: env.offsetHeight };
      };
      let geo = m();

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 1 },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 4.6)}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            geo = m();
          },
          onUpdate: (self) => {
            if (self.progress > 0.001 && !idle.paused()) {
              idle.pause();
              gsap.to(float, { y: 0, rotation: 0, duration: 0.5, ease: 'power2.out' });
            } else if (self.progress <= 0.001 && idle.paused()) {
              idle.resume();
            }
          },
        },
      });

      // 0 — dica e lockup se recolhem
      tl.to(q('[data-hint]'), { autoAlpha: 0, y: 12, duration: 0.5, ease: 'power1.out' }, 0)
        .to(q('[data-top]'), { autoAlpha: 0, y: -30, duration: 0.9 }, 0.1)
        .to(env, { scale: 1.04, duration: 1.2 }, 0)

        // 1 — o selo se desprende e rompe
        .to(seal, { scale: 1.08, duration: 0.35, ease: 'power1.out' }, 0.35)
        .to(sealL, { xPercent: -26, yPercent: 40, rotation: -24, autoAlpha: 0, duration: 0.9, ease: 'power2.in' }, 0.75)
        .to(sealR, { xPercent: 24, yPercent: 46, rotation: 20, autoAlpha: 0, duration: 0.9, ease: 'power2.in' }, 0.8)

        // 2 — a aba abre em perspectiva
        .to(flap, { rotationX: 180, duration: 1.3, ease: 'power2.inOut' }, 1.25)
        .set(q('[data-face="out"]'), { opacity: 0 }, 1.9)
        .set(q('[data-face="in"]'), { opacity: 1 }, 1.9)
        .set(flap, { zIndex: 1 }, 1.9)

        // 3 — a carta sai e sobe
        .to(letter, { y: () => -geo.envH * 0.66, duration: 1.3, ease: 'power2.out' }, 2.35)

        // 4 — o envelope deixa a composição
        .to(parts.concat(flap, seal), {
          y: () => geo.H * 0.9,
          rotation: 2,
          duration: 1.3,
          ease: 'power2.in',
        }, 3.45)
        .to(parts.concat(flap), { autoAlpha: 0, duration: 0.4, ease: 'none' }, 4.3)
        .set(letter, { zIndex: 6 }, 3.6)

        // 5 — a carta vem até o convidado e vira a próxima tela
        .to(letter, {
          x: () => geo.W / 2 - (geo.L.x + geo.L.w / 2),
          y: () => geo.H / 2 - (geo.L.y + geo.L.h / 2),
          rotation: 0,
          duration: 1.1,
          ease: 'power2.inOut',
        }, 3.7)
        .to(q('.letter-preview'), { autoAlpha: 0, duration: 0.5, ease: 'none' }, 4.7)
        .to(letter, {
          scale: () => Math.max(geo.W / geo.L.w, geo.H / geo.L.h) * 1.06,
          borderRadius: 0,
          boxShadow: '0 0 0 rgba(0,0,0,0)',
          duration: 1.4,
          ease: 'power3.inOut',
        }, 4.6)

        // 6 — abertura tipográfica
        .to(q('[data-intro-paper]'), { autoAlpha: 1, duration: 0.3, ease: 'none' }, 5.7)
        .set(q('[data-intro]'), { autoAlpha: 1 }, 5.95)
        .to(lines.slice(0, 2), { yPercent: 0, duration: 0.9, stagger: 0.18, ease: 'power3.out' }, 6.0)
        .to(lines.slice(2, 4), { yPercent: 0, duration: 0.9, stagger: 0.18, ease: 'power3.out' }, 6.9)
        .to(q('[data-rule]'), { scaleX: 1, duration: 0.8, ease: 'power3.inOut' }, 7.7)
        .to(lines.slice(4), { yPercent: 0, duration: 0.8, ease: 'power3.out' }, 7.9)
        .fromTo(q('.intro-stamp'), { rotation: -40, autoAlpha: 0 }, { rotation: 0, autoAlpha: 1, duration: 2, ease: 'power2.out' }, 6.0)
        .to({}, { duration: 0.6 }); // respiro final antes de liberar a rolagem

      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener('load', onLoad);
      return () => {
        window.removeEventListener('load', onLoad);
        idle.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="opening" ref={root} aria-label="Abertura: carta do Encontro de Batuqueiros">
      <div className="opening-top" data-top>
        <p className="eyebrow eyebrow--light">Gravação audiovisual</p>
        <Lockup className="opening-lockup" />
      </div>

      <div className="opening-stage">
        <div className="float" data-float>
          <Envelope ref={envRef} />
        </div>
      </div>

      <div className="hint" data-hint aria-hidden="true">
        <span>Deslize para abrir</span>
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path d="M12 4v15m0 0-6-6m6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="intro-paper paper" data-intro-paper aria-hidden="true" />
      <Intro />
    </section>
  );
}
