import { useLayoutEffect, useRef } from 'react';
import { gsap, FULL, REDUCED } from '../lib/gsap';
import { Signature, Stamp } from '../components/Brand';

/**
 * Carta de agradecimento — texto oficial integral, sem alterações.
 * Os trechos em destaque são o próprio texto da carta com outra hierarquia (não há duplicação).
 */
export function Letter() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    const q = gsap.utils.selector(el);

    mm.add(FULL, () => {
      q('[data-reveal]').forEach((node) => {
        gsap.from(node, {
          autoAlpha: 0,
          y: 34,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: node, start: 'top 88%', toggleActions: 'play none none reverse' },
        });
      });
      // revelação por máscara, linha a linha, nos trechos em destaque
      q('[data-display]').forEach((node) => {
        gsap.fromTo(
          node,
          { clipPath: 'inset(-0.4em -0.3em 100% -0.3em)', y: 24 },
          {
            clipPath: 'inset(-0.4em -0.3em -0.2em -0.3em)',
            y: 0,
            ease: 'none',
            scrollTrigger: { trigger: node, start: 'top 92%', end: 'top 55%', scrub: 0.6 },
          },
        );
      });
      // marca-texto amarelo acompanhando a rolagem
      q('mark').forEach((node) => {
        gsap.fromTo(
          node,
          { backgroundSize: '0% 38%' },
          {
            backgroundSize: '100% 38%',
            ease: 'none',
            scrollTrigger: { trigger: node, start: 'top 82%', end: 'top 52%', scrub: 0.6 },
          },
        );
      });
      gsap.fromTo(
        q('[data-sign] .mask-art'),
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          ease: 'power1.inOut',
          duration: 1.8,
          scrollTrigger: { trigger: q('[data-sign]')[0], start: 'top 85%', toggleActions: 'play none none reverse' },
        },
      );
      gsap.fromTo(
        q('.letter-seal'),
        { rotation: -30 },
        { rotation: 20, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
      );
    });

    mm.add(REDUCED, () => {
      q('[data-reveal], [data-display]').forEach((node) => {
        gsap.from(node, {
          autoAlpha: 0,
          duration: 0.6,
          ease: 'none',
          scrollTrigger: { trigger: node, start: 'top 92%', toggleActions: 'play none none none' },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="letter-section paper" ref={root} aria-labelledby="carta-titulo">
      <div className="letter-col">
        {/* aparece na parte de baixo da tela assim que a carta termina de abrir */}
        <div className="peek-cue" aria-hidden="true">
          <span>Continue lendo</span>
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path d="M12 4v15m0 0-6-6m6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <header className="letter-head">
          <span className="rule rule--short" />
          <h2 id="carta-titulo" className="eyebrow">
            10 ANOS – ENCONTRO DE BATUQUEIROS
          </h2>
        </header>

        <p className="body lead" data-reveal>
          No dia 12 de dezembro, vamos celebrar um dos momentos mais especiais da nossa trajetória: a gravação do
          audiovisual de 10 anos do Encontro de Batuqueiros.
        </p>

        <p className="display" data-display>
          São <mark>10 anos de sonhos, desafios, conquistas, aprendizados</mark> e, acima de tudo, muito amor e respeito
          pelo samba.
        </p>

        <div className="para-group">
          <p className="body" data-reveal>
            Queremos agradecer de coração por ter aceitado o nosso convite para fazer parte desse momento tão importante
            das nossas vidas.
          </p>
          <p className="display display--navy" data-display>
            Sua participação vai muito além de uma presença no palco.
          </p>
          <p className="body" data-reveal>
            É uma honra poder dividir essa conquista com pessoas que admiramos, respeitamos e que, de alguma forma, fazem
            parte da nossa caminhada.
          </p>
        </div>

        <Stamp className="letter-seal" color="var(--green)" />

        <p className="body">
          <span className="display display--block" data-display>
            Somos um grupo do interior que sempre sonhou grande,
          </span>{' '}
          <span className="body-inline" data-reveal>
            e poder celebrar essa primeira década ao lado de pessoas tão especiais torna tudo ainda mais significativo.
          </span>
        </p>

        <p className="body quote" data-reveal>
          Que essa gravação seja mais do que um registro musical, seja uma celebração da amizade, do respeito, da união e
          do amor pela nossa cultura.
        </p>

        <p className="body" data-reveal>
          Obrigado por dedicar um pouco do seu tempo e por contribuir com a sua arte para{' '}
          <mark className="mark-strong">eternizar esse capítulo da nossa história.</mark>
        </p>

        <p className="display display--center" data-display>
          Que seja um dia inesquecível para todos nós!
        </p>

        <footer className="sign" data-sign>
          <p className="body sign-greeting" data-reveal>
            Com carinho, respeito e gratidão,
          </p>
          <p className="sign-name" data-reveal>
            Encontro de Batuqueiros
          </p>
          <Signature className="sign-script" color="var(--navy)" label="edb 10 anos" />
        </footer>
      </div>
    </section>
  );
}
