import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, FULL } from '../lib/gsap';
import { LOOKS, byId } from '../lib/palette';
import { Garment } from '../components/Garment';
import { Trousers } from '../components/Trousers';
import { SavePalette } from '../components/SavePalette';

/** Referências de combinação — galeria horizontal com gesto nativo (scroll-snap). */
export function Lookbook() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useLayoutEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    const q = gsap.utils.selector(el);
    mm.add(FULL, () => {
      gsap.from(q('[data-in]'), {
        autoAlpha: 0,
        y: 30,
        stagger: 0.12,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 75%', toggleActions: 'play none none reverse' },
      });
      gsap.from(q('.look'), {
        autoAlpha: 0,
        x: 60,
        stagger: 0.08,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: track.current, start: 'top 85%', toggleActions: 'play none none reverse' },
      });
    });
    return () => mm.revert();
  }, []);

  // atualiza o indicador conforme o convidado desliza
  useEffect(() => {
    const t = track.current!;
    const cards = Array.from(t.children) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && e.intersectionRatio > 0.6) setIndex(cards.indexOf(e.target as HTMLElement));
        });
      },
      { root: t, threshold: [0.6] },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  // índice a partir da posição real (funciona mesmo durante uma rolagem suave em andamento)
  function current() {
    const t = track.current!;
    const first = t.children[0] as HTMLElement;
    const step = (t.children[1] as HTMLElement).offsetLeft - first.offsetLeft;
    return Math.round(t.scrollLeft / step);
  }
  const step = (d: number) => go(current() + d);

  function go(i: number) {
    const t = track.current!;
    const card = t.children[Math.max(0, Math.min(LOOKS.length - 1, i))] as HTMLElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    t.scrollTo({ left: card.offsetLeft - (t.children[0] as HTMLElement).offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  }

  return (
    <section className="lookbook" ref={root} aria-labelledby="looks-titulo">
      <div className="lookbook-head">
        <p className="eyebrow eyebrow--yellow">Referências de figurino</p>
        <h2 id="looks-titulo" className="lookbook-title">
          Combinações que conversam com o palco
        </h2>
        <p className="lookbook-text" data-in>
          Tons terrosos e neutros, que harmonizam com o grupo, o cenário e a identidade do projeto de 10 anos do EDB.
        </p>
      </div>

      <div
        className="looks"
        ref={track}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Sugestões de combinações"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
        }}
      >
        {LOOKS.map((look, i) => {
          const top = byId(look.top);
          const bottom = byId(look.bottom);
          const bottomHex = look.bottomHex ?? bottom.hex;
          return (
            <article
              key={look.id}
              className="look"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${LOOKS.length}: ${look.title}`}
              style={{ ['--top' as string]: top.hex, ['--bottom' as string]: bottomHex }}
            >
              <div className="look-figure" aria-hidden="true">
                <span className="look-index">{String(i + 1).padStart(2, '0')}</span>
                <div className="look-outfit">
                  <Trousers color={bottomHex} className="look-trousers" />
                  <Garment color={top.hex} lite className="look-top" />
                </div>
                <div className="look-swatches">
                  <span style={{ background: top.hex }} />
                  <span style={{ background: bottomHex }} />
                </div>
              </div>
              <div className="look-copy">
                <h3>{look.title}</h3>
                <p>{look.note}</p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="looks-nav">
        <button type="button" className="nav-btn" onClick={() => step(-1)} disabled={index === 0} aria-label="Combinação anterior">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <div className="dots" aria-hidden="true">
          {LOOKS.map((l, i) => (
            <span key={l.id} className={i === index ? 'is-active' : ''} />
          ))}
        </div>
        <button type="button" className="nav-btn" onClick={() => step(1)} disabled={index === LOOKS.length - 1} aria-label="Próxima combinação">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>

      <div className="lookbook-notes" data-in>
        <p>
          <strong>É uma sugestão, não uma regra.</strong> O direcionamento serve para criar harmonia visual — fique à
          vontade para adaptar ao seu estilo, com conforto.
        </p>
        <p>
          <strong>Azul e jeans são do grupo.</strong> Essa é a paleta do Encontro de Batuqueiros no palco; para os
          convidados, a sugestão são os tons terrosos e neutros acima.
        </p>
      </div>

      <SavePalette />
    </section>
  );
}
