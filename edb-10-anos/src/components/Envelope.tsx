import { forwardRef, useId } from 'react';
import { Signature, Stamp } from './Brand';

/**
 * Envelope em camadas independentes (fundo, carta, bolso frontal, aba e selo),
 * para que cada parte possa ser animada separadamente pela rolagem.
 * Proporção 290 × 200.
 */
export const Envelope = forwardRef<HTMLDivElement>(function Envelope(_, ref) {
  const uid = useId().replace(/:/g, '');
  const id = (n: string) => `${n}-${uid}`;
  const url = (n: string) => `url(#${id(n)})`;

  const liner = (name: string) => (
    <pattern id={id(name)} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="10" height="10" fill="#2c6428" />
      <line x1="0" y1="0" x2="0" y2="10" stroke="#f9af3b" strokeOpacity="0.22" strokeWidth="1" />
    </pattern>
  );

  return (
    <div className="env" ref={ref}>
      <div className="env-shadow env-part" aria-hidden="true" />

      {/* fundo (parte interna, com forro verde) */}
      <svg className="env-back env-part" viewBox="0 0 290 200" aria-hidden="true">
        <defs>{liner('liner')}</defs>
        <rect width="290" height="200" rx="3" fill="#e7dbc0" />
        <path d="M7,7 L283,7 L283,150 L145,96 L7,150 Z" fill={url('liner')} />
        <path d="M7,7 L283,7" stroke="#000" strokeOpacity="0.25" strokeWidth="1.5" />
      </svg>

      {/* carta */}
      <div className="letter paper" data-letter>
        <div className="letter-preview">
          <Stamp className="letter-stamp" color="var(--green)" />
          <span className="letter-kicker">Uma carta para você</span>
          <span className="letter-rule" />
        </div>
      </div>

      {/* bolso frontal */}
      <svg className="env-front env-part" viewBox="0 0 290 200" aria-hidden="true">
        <defs>
          <linearGradient id={id('sideL')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#efe4cc" />
            <stop offset="1" stopColor="#e2d3b3" />
          </linearGradient>
          <linearGradient id={id('sideR')} x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#ece0c6" />
            <stop offset="1" stopColor="#ddcdab" />
          </linearGradient>
          <linearGradient id={id('bottom')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6eedb" />
            <stop offset="1" stopColor="#ebdfc3" />
          </linearGradient>
          <filter id={id('fold')} x="-10%" y="-20%" width="120%" height="140%">
            <feDropShadow dx="0" dy="-1.2" stdDeviation="1.6" floodColor="#5a4320" floodOpacity="0.28" />
          </filter>
          <filter id={id('grain')} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="7" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.27  0 0 0 0 0.15  0 0 0 -1.1 0.9" />
          </filter>
          <clipPath id={id('frontClip')}>
            <path d="M0,0 L128,104 Q134,110 128,116 L0,200 Z M290,0 L162,104 Q156,110 162,116 L290,200 Z M0,200 L131,93 Q145,82 159,93 L290,200 Z" />
          </clipPath>
        </defs>
        <path d="M0,0 L128,104 Q134,110 128,116 L0,200 Z" fill={url('sideL')} />
        <path d="M290,0 L162,104 Q156,110 162,116 L290,200 Z" fill={url('sideR')} />
        <path d="M0,200 L131,93 Q145,82 159,93 L290,200 Z" fill={url('bottom')} filter={url('fold')} />
        <g clipPath={url('frontClip')}>
          <rect width="290" height="200" filter={url('grain')} opacity="0.18" />
        </g>
        <path d="M2,198 L131,94 Q145,84 159,94 L288,198" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="0.6" />
        <text x="145" y="192" textAnchor="middle" className="env-meta">GRAVAÇÃO AUDIOVISUAL · 12.12.2026</text>
      </svg>
      <div className="env-sign env-part" aria-hidden="true">
        <Signature color="var(--navy)" />
      </div>

      {/* aba superior: duas faces, trocadas quando a aba passa de 90° */}
      <div className="env-flap" data-flap>
        <svg viewBox="0 0 290 124" aria-hidden="true">
          <defs>
            {liner('liner2')}
            <linearGradient id={id('flapOut')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#efe5cf" />
              <stop offset="1" stopColor="#f8f1e1" />
            </linearGradient>
            <filter id={id('flapShadow')} x="-10%" y="-10%" width="120%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#4a3818" floodOpacity="0.3" />
            </filter>
          </defs>
          <g data-face="out">
            <path d="M0,0 L290,0 L159,110 Q145,121 131,110 Z" fill={url('flapOut')} filter={url('flapShadow')} />
            <path d="M3,1 L131,108 Q145,119 159,108 L287,1" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="0.6" />
          </g>
          <g data-face="in" opacity="0">
            <path d="M0,0 L290,0 L159,110 Q145,121 131,110 Z" fill="#e5d8bc" />
            <path d="M8,4 L282,4 L156,104 Q145,113 134,104 Z" fill={url('liner2')} />
          </g>
        </svg>
      </div>

      {/* selo de cera */}
      <div className="seal" data-seal aria-hidden="true">
        {['l', 'r'].map((side) => (
          <div key={side} className={`seal-half seal-${side}`} data-seal-half={side}>
            <div className="seal-wax">
              <span className="seal-emboss">
                <Stamp className="seal-mark" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});
