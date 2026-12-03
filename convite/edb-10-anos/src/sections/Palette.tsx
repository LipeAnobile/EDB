import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { gsap, FULL } from '../lib/gsap';
import { GUEST_COLORS } from '../lib/palette';
import { Garment } from '../components/Garment';

/** Paleta interativa: a peça, o fundo, o nome e a descrição mudam com a cor escolhida. */
export function Palette() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLElement>(null);
  const garmentRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const color = GUEST_COLORS[active];

  useLayoutEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    const q = gsap.utils.selector(el);
    mm.add(FULL, () => {
      gsap.from(q('[data-in]'), {
        autoAlpha: 0,
        y: 30,
        stagger: 0.1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none reverse' },
      });
      gsap.fromTo(
        q('.palette-garment-inner'),
        { yPercent: 6 },
        { yPercent: -6, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
      );
    });
    return () => mm.revert();
  }, []);

  const prev = useRef(active);
  useEffect(() => {
    const from = prev.current;
    prev.current = active;
    if (from === active || !window.matchMedia(FULL).matches) return;
    // microinteração: a peça "respira" e o nome entra por máscara
    gsap.fromTo(garmentRef.current, { scale: 0.97, rotation: active > from ? 1.2 : -1.2 }, { scale: 1, rotation: 0, duration: 0.8, ease: 'power3.out' });
    gsap.fromTo(nameRef.current!.children, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out' });
    gsap.fromTo('.palette-desc', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.6, delay: 0.08, ease: 'power2.out' });
  }, [active]);

  function select(i: number) {
    setActive(i);
  }

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const n = GUEST_COLORS.length;
    let next = active;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (active + 1) % n;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (active - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    else return;
    e.preventDefault();
    select(next);
    btns.current[next]?.focus();
  }

  return (
    <section
      className="palette"
      ref={root}
      aria-labelledby="paleta-titulo"
      style={{ ['--stage' as string]: color.stage, ['--ink' as string]: color.ink, ['--muted' as string]: color.muted }}
    >
      <div className="palette-head">
        <p className="eyebrow eyebrow--ink">Paleta dos convidados</p>
        <h2 id="paleta-titulo" className="palette-title">Escolha um tom</h2>
      </div>

      <div className="palette-garment" data-in>
        <div className="palette-garment-inner" ref={garmentRef}>
          <Garment color={color.hex} title={`Camiseta oversized na cor ${color.name}`} className="garment" />
        </div>
      </div>

      <div className="palette-info" data-in aria-live="polite">
        <div className="palette-name" ref={nameRef}>
          <span>{color.name}</span>
        </div>
        <p className="palette-desc">{color.description}</p>
      </div>

      <div className="swatches" role="radiogroup" aria-label="Cores sugeridas para o figurino" onKeyDown={onKey} data-in>
        {GUEST_COLORS.map((c, i) => (
          <button
            key={c.id}
            ref={(b) => (btns.current[i] = b)}
            type="button"
            role="radio"
            aria-checked={i === active}
            aria-label={`${c.name} — ${c.description}`}
            tabIndex={i === active ? 0 : -1}
            className={`swatch ${i === active ? 'is-active' : ''}`}
            style={{ ['--c' as string]: c.hex }}
            onClick={() => select(i)}
          >
            <span className="swatch-dot" />
          </button>
        ))}
      </div>
      <p className="palette-count" aria-hidden="true">
        {String(active + 1).padStart(2, '0')} / {String(GUEST_COLORS.length).padStart(2, '0')}
      </p>
    </section>
  );
}
