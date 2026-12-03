import { Stamp } from '../components/Brand';

/**
 * Abertura tipográfica. Fica sobre a carta já ampliada, dentro da seção fixada;
 * a revelação de cada linha é controlada pela timeline da abertura (Opening.tsx).
 */
export function Intro() {
  return (
    <div className="intro" data-intro>
      <Stamp className="intro-stamp" color="var(--green)" />
      <h1 className="intro-title">
        <span className="line"><span data-line>Uma década</span></span>
        <span className="line"><span data-line>de história.</span></span>
      </h1>
      <p className="intro-sub">
        <span className="line"><span data-line>E você faz</span></span>
        <span className="line"><span data-line>parte dela.</span></span>
      </p>
      <div className="intro-date">
        <span className="intro-rule" data-rule />
        <span className="line">
          <time dateTime="2026-12-12" data-line>
            12 de dezembro de 2026.
          </time>
        </span>
      </div>
    </div>
  );
}
