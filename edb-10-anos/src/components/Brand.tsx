import type { CSSProperties } from 'react';

const MEDIA = '/media';

/** Lockup oficial "Aniversário 10 anos — Encontro de Batuqueiros". */
export function Lockup({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <img
      className={className}
      style={style}
      src={`${MEDIA}/10-anos.webp`}
      width={1200}
      height={623}
      alt="Aniversário 10 anos — Encontro de Batuqueiros"
      decoding="async"
    />
  );
}

type MaskProps = { className?: string; color?: string; label?: string; style?: CSSProperties };

/** Arte monocromática aplicada como máscara, para poder ser colorida com a paleta oficial. */
function MaskArt({ src, ratio, className, color, label, style }: MaskProps & { src: string; ratio: number }) {
  return (
    <span
      className={`mask-art ${className ?? ''}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{
        ...style,
        aspectRatio: String(ratio),
        backgroundColor: color ?? 'currentColor',
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
      }}
    />
  );
}

/** Selo "Claro que dá pra fazer!". */
export function Stamp(p: MaskProps) {
  return <MaskArt src={`${MEDIA}/selo-claro-que-da.png`} ratio={1} {...p} />;
}

/** Assinatura manuscrita "edb 10 anos". */
export function Signature(p: MaskProps) {
  return <MaskArt src={`${MEDIA}/edb-10-anos-script.png`} ratio={2000 / 667} {...p} />;
}
