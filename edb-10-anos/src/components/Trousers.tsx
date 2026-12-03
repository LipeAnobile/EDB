import { useId } from 'react';

/** Calça de alfaiataria ampla, mesma lógica de camadas da camiseta. */
export function Trousers({ color, className }: { color: string; className?: string }) {
  const uid = useId().replace(/:/g, '');
  const id = (n: string) => `${n}-${uid}`;
  const body =
    'M150,20 L450,20 L462,120 C476,300 490,480 500,640 L330,640 L306,170 L294,170 L270,640 L100,640 C110,480 124,300 138,120 Z';
  return (
    <svg className={className} viewBox="0 20 600 625" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <clipPath id={id('c')}>
          <path d={body} />
        </clipPath>
        <filter id={id('b')} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id={id('l')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
      </defs>
      <path d={body} fill={color} className="garment-fabric" />
      <g clipPath={`url(#${id('c')})`}>
        <rect width="600" height="660" fill={`url(#${id('l')})`} />
        <g filter={`url(#${id('b')})`} fill="#000">
          <rect x="140" y="20" width="320" height="34" opacity="0.18" />
          <path d="M200,80 C196,260 186,460 178,640 L196,640 C204,460 214,260 216,80 Z" opacity="0.16" />
          <path d="M400,80 C404,260 414,460 422,640 L404,640 C396,460 386,260 384,80 Z" opacity="0.14" />
          <path d="M300,60 L300,200 L286,640 L270,640 Z" opacity="0.2" />
          <path d="M300,60 L300,200 L314,640 L330,640 Z" opacity="0.16" />
        </g>
      </g>
      <g fill="none" stroke="#000" strokeOpacity="0.3" strokeWidth="1.3" strokeDasharray="4 3">
        <path d="M150,54 L450,54" />
        <path d="M300,54 L300,168" />
        <path d="M190,60 C200,80 214,100 236,108" />
        <path d="M410,60 C400,80 386,100 364,108" />
      </g>
      <path d={body} fill="none" stroke="#000" strokeOpacity="0.16" />
    </svg>
  );
}
