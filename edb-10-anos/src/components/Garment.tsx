import { useId } from 'react';

type Props = {
  color: string;
  className?: string;
  /** Desliga a textura de trama (mais leve para miniaturas). */
  lite?: boolean;
  title?: string;
};

/**
 * Camiseta oversized construída em camadas:
 *  1. silhueta (única camada que recebe a cor);
 *  2. trama do tecido, dobras, sombras e brilhos — neutros (preto/branco com alfa),
 *     recortados pela silhueta, por isso preservados em qualquer cor;
 *  3. costuras e ribana.
 * Assim, a troca de cor atinge apenas o tecido, mantendo luz, dobras e costuras.
 */
export function Garment({ color, className, lite, title }: Props) {
  const uid = useId().replace(/:/g, '');
  const id = (n: string) => `${n}-${uid}`;
  const url = (n: string) => `url(#${id(n)})`;

  const body =
    'M246,66 C214,78 166,90 130,102 C104,112 86,140 72,172 L40,238 C66,258 92,276 118,290 L150,252 C153,330 150,470 146,600 C200,610 250,614 300,614 C350,614 400,610 454,600 C450,470 447,330 450,252 L482,290 C508,276 534,258 560,238 L528,172 C514,140 496,112 470,102 C434,90 386,78 354,66 C340,92 322,104 300,104 C278,104 260,92 246,66 Z';
  const neckBack = 'M246,66 C262,56 338,56 354,66 C340,92 322,104 300,104 C278,104 260,92 246,66 Z';

  return (
    <svg
      className={className}
      viewBox="0 0 600 660"
      role="img"
      aria-label={title ?? 'Camiseta oversized'}
    >
      <defs>
        <clipPath id={id('clip')}>
          <path d={body} />
        </clipPath>
        <filter id={id('soft')} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id={id('softer')} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <filter id={id('ground')} x="-30%" y="-200%" width="160%" height="500%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        {!lite && (
          <filter id={id('weave')} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="1.15 0.9" numOctaves="2" seed="4" result="n" />
            <feColorMatrix
              in="n"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.05"
            />
          </filter>
        )}
        <linearGradient id={id('light')} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id={id('sides')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0.18" stopColor="#000" stopOpacity="0.28" />
          <stop offset="0.32" stopColor="#000" stopOpacity="0" />
          <stop offset="0.68" stopColor="#000" stopOpacity="0" />
          <stop offset="0.82" stopColor="#000" stopOpacity="0.3" />
        </linearGradient>
        <radialGradient id={id('chest')} cx="0.47" cy="0.3" r="0.42">
          <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* sombra no chão */}
      <ellipse cx="300" cy="636" rx="190" ry="10" fill="#000" opacity="0.22" filter={url('ground')} />

      {/* parte interna da gola (costas) */}
      <path d={neckBack} style={{ fill: color }} className="garment-fabric" />
      <path d={neckBack} fill="#000" opacity="0.42" />

      {/* tecido */}
      <path d={body} style={{ fill: color }} className="garment-fabric" />

      <g clipPath={url('clip')}>
        {/* luz geral e volume lateral */}
        <rect x="0" y="0" width="600" height="660" fill={url('light')} />
        <rect x="0" y="0" width="600" height="660" fill={url('sides')} />
        <rect x="0" y="0" width="600" height="660" fill={url('chest')} />

        {/* sombras do caimento (dobras verticais) */}
        <g filter={url('soft')} fill="#000">
          <path d="M214,300 C206,390 212,500 226,612 L246,612 C232,500 226,392 230,302 Z" opacity="0.16" />
          <path d="M372,288 C384,380 380,500 368,612 L388,612 C402,500 404,380 390,290 Z" opacity="0.14" />
          <path d="M296,380 C292,450 296,540 302,612 L314,612 C308,540 306,452 308,382 Z" opacity="0.08" />
          {/* axilas puxando o tecido */}
          <path d="M150,256 C180,282 206,316 222,360 L232,352 C214,306 190,274 160,250 Z" opacity="0.32" />
          <path d="M450,256 C420,282 394,316 378,360 L368,352 C386,306 410,274 440,250 Z" opacity="0.32" />
          {/* mangas */}
          <path d="M98,170 C112,200 128,232 140,262 L150,252 C140,224 124,192 108,164 Z" opacity="0.3" />
          <path d="M502,170 C488,200 472,232 460,262 L450,252 C460,224 476,192 492,164 Z" opacity="0.3" />
          <path d="M52,232 C74,250 98,266 120,280 L118,290 C92,276 66,258 40,238 Z" opacity="0.28" />
          <path d="M548,232 C526,250 502,266 480,280 L482,290 C508,276 534,258 560,238 Z" opacity="0.28" />
          {/* barra */}
          <rect x="140" y="590" width="320" height="30" opacity="0.18" />
          {/* sombra da gola no peito */}
          <path d="M252,80 C270,108 286,118 300,118 C314,118 330,108 348,80 C340,112 322,128 300,128 C278,128 260,112 252,80 Z" opacity="0.28" />
        </g>

        {/* brilhos suaves (onde o tecido "sobe") */}
        <g filter={url('softer')} fill="#fff">
          <path d="M240,200 C236,300 244,420 258,560 L288,560 C276,420 270,300 272,200 Z" opacity="0.1" />
          <path d="M330,190 C340,300 340,420 330,560 L352,560 C364,420 364,300 352,190 Z" opacity="0.08" />
          <ellipse cx="170" cy="130" rx="40" ry="20" opacity="0.14" />
          <ellipse cx="430" cy="130" rx="40" ry="20" opacity="0.1" />
        </g>

        {/* trama do tecido */}
        {!lite && (
          <rect
            x="0"
            y="0"
            width="600"
            height="660"
            filter={url('weave')}
            opacity="0.16"
            style={{ mixBlendMode: 'multiply' }}
          />
        )}
      </g>

      {/* ribana da gola */}
      <path
        d="M246,66 C260,92 278,104 300,104 C322,104 340,92 354,66"
        fill="none"
        style={{ stroke: color }}
        strokeWidth="13"
        className="garment-fabric-stroke"
      />
      <path
        d="M246,66 C260,92 278,104 300,104 C322,104 340,92 354,66"
        fill="none"
        stroke="#000"
        strokeOpacity="0.12"
        strokeWidth="13"
      />
      <path
        d="M240,70 C256,100 276,112 300,112 C324,112 344,100 360,70"
        fill="none"
        stroke="#000"
        strokeOpacity="0.3"
        strokeWidth="1.2"
      />
      <path
        d="M241,72 C257,102 277,114 300,114 C323,114 343,102 359,72"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.14"
        strokeWidth="1"
      />

      {/* costuras */}
      <g fill="none" strokeLinecap="round">
        <g stroke="#000" strokeOpacity="0.32" strokeWidth="1.3" strokeDasharray="4 3.2">
          {/* cava (ombro caído) */}
          <path d="M130,104 C142,150 150,200 150,252" />
          <path d="M470,104 C458,150 450,200 450,252" />
          {/* barra das mangas */}
          <path d="M46,226 C70,244 96,262 124,276" />
          <path d="M554,226 C530,244 504,262 476,276" />
          {/* barra da camiseta */}
          <path d="M147,584 C200,594 250,598 300,598 C350,598 400,594 453,584" />
          <path d="M147,590 C200,600 250,604 300,604 C350,604 400,600 453,590" />
        </g>
        <g stroke="#fff" strokeOpacity="0.12" strokeWidth="1">
          <path d="M132,105 C144,150 152,200 152,252" />
          <path d="M468,105 C456,150 448,200 448,252" />
          <path d="M147,586 C200,596 250,600 300,600 C350,600 400,596 453,586" />
        </g>
      </g>

      {/* contorno muito sutil */}
      <path d={body} fill="none" stroke="#000" strokeOpacity="0.18" strokeWidth="1" />
    </svg>
  );
}
