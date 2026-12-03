import { useLayoutEffect, useRef } from 'react';
import { gsap, FULL, REDUCED } from '../lib/gsap';
import { Lockup, Signature, Stamp } from '../components/Brand';

/**
 * Encerramento com a fotografia do grupo.
 * FOTO TEMPORÁRIA: /public/media/foto-grupo.webp é um recorte da arte oficial do cartaz.
 * Para usar a foto oficial, substitua os arquivos foto-grupo.webp e foto-grupo-640.webp
 * (mantendo os nomes) e ajuste PHOTO_RATIO abaixo.
 */
const PHOTO_RATIO = 1080 / 896;

export function Closing() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    const q = gsap.utils.selector(el);

    mm.add(FULL, () => {
      gsap.set(q('[data-line]'), { yPercent: 115 });
      gsap.fromTo(
        q('.photo-frame'),
        { clipPath: 'inset(18% 14% 18% 14% round 220px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 6px)',
          ease: 'power2.out',
          scrollTrigger: { trigger: q('.photo-frame')[0], start: 'top 95%', end: 'center 55%', scrub: 0.8 },
        },
      );
      // parallax muito sutil, sem cortar a composição
      gsap.fromTo(
        q('.photo-frame img'),
        { scale: 1.12, yPercent: 3 },
        { scale: 1, yPercent: 0, ease: 'none', scrollTrigger: { trigger: q('.photo-frame')[0], start: 'top bottom', end: 'bottom 40%', scrub: true } },
      );
      const tl = gsap.timeline({
        scrollTrigger: { trigger: q('.closing-copy')[0], start: 'top 80%', toggleActions: 'play none none reverse' },
      });
      tl.to(q('[data-line]'), { yPercent: 0, duration: 1, stagger: 0.12, ease: 'power3.out' })
        .from(q('.closing-date'), { autoAlpha: 0, y: 30, duration: 1, ease: 'power3.out' }, 0.4)
        .from(q('.closing-claro'), { autoAlpha: 0, duration: 1 }, 0.7)
        .fromTo(q('.closing-stamp'), { rotation: -50, scale: 0.8, autoAlpha: 0 }, { rotation: 0, scale: 1, autoAlpha: 1, duration: 1.4, ease: 'power3.out' }, 0.6);
      gsap.from(q('.closing-brand > *'), {
        autoAlpha: 0,
        y: 30,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: q('.closing-brand')[0], start: 'top 88%', toggleActions: 'play none none reverse' },
      });
    });

    mm.add(REDUCED, () => {
      gsap.from(q('.photo-frame, .closing-copy, .closing-brand'), {
        autoAlpha: 0,
        duration: 0.8,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 80%' },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="closing" ref={root} aria-labelledby="final-titulo">
      <figure className="photo">
        <div className="photo-frame" style={{ aspectRatio: String(PHOTO_RATIO) }}>
          <img
            src="/media/foto-grupo.webp"
            srcSet="/media/foto-grupo-640.webp 640w, /media/foto-grupo.webp 1080w"
            sizes="(min-width: 900px) 760px, 100vw"
            width={1080}
            height={896}
            loading="lazy"
            decoding="async"
            alt="Integrantes do Encontro de Batuqueiros reunidos, sorrindo."
          />
        </div>
      </figure>

      <div className="closing-copy">
        <h2 id="final-titulo" className="closing-title">
          <span className="line"><span data-line>Que seja um dia</span></span>
          <span className="line"><span data-line>inesquecível para</span></span>
          <span className="line"><span data-line>todos nós.</span></span>
        </h2>
        <p className="closing-date">
          <time dateTime="2026-12-12">12.12.2026</time>
        </p>
        <div className="closing-claro">
          <Stamp className="closing-stamp" color="var(--cream)" />
          <p>Claro que Dá pra Fazer.</p>
        </div>
      </div>

      <footer className="closing-brand">
        <Lockup className="closing-lockup" />
        <Signature className="closing-sign" color="var(--cream)" label="edb 10 anos" />
      </footer>
    </section>
  );
}
