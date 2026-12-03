import { useEffect, useRef, useState } from 'react';
import { PALETTE_FILENAME, renderPaletteImage } from '../lib/savePalette';

type State = 'idle' | 'working' | 'ready' | 'error';

/**
 * Gera a imagem da paleta e:
 *  - no celular, abre a folha de compartilhamento nativa (Salvar imagem / Fotos / WhatsApp);
 *  - se não houver suporte (ex.: navegador interno de app), mostra a imagem logo abaixo
 *    com download e a instrução de tocar e segurar para salvar.
 */
export function SavePalette() {
  const [state, setState] = useState<State>('idle');
  const [url, setUrl] = useState<string | null>(null);
  const blobRef = useRef<Blob | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url]);

  async function getBlob() {
    if (!blobRef.current) blobRef.current = await renderPaletteImage();
    return blobRef.current;
  }

  async function onSave() {
    setState('working');
    try {
      const blob = await getBlob();
      const file = new File([blob], PALETTE_FILENAME, { type: 'image/png' });
      const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      if (coarse && nav.share && nav.canShare?.({ files: [file] })) {
        try {
          await nav.share({ files: [file], title: 'Paleta dos convidados — EDB 10 anos' });
          setState('idle');
          return;
        } catch (err) {
          if ((err as DOMException)?.name === 'AbortError') {
            setState('idle');
            return;
          }
          // cai para a visualização abaixo
        }
      }
      const objectUrl = URL.createObjectURL(blob);
      setUrl(objectUrl);
      setState('ready');
      if (!coarse) triggerDownload(objectUrl);
      requestAnimationFrame(() =>
        previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }),
      );
    } catch (e) {
      console.warn(e);
      setState('error');
    }
  }

  function triggerDownload(href: string) {
    const a = document.createElement('a');
    a.href = href;
    a.download = PALETTE_FILENAME;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  return (
    <div className="save">
      <button type="button" className="btn-save" onClick={onSave} disabled={state === 'working'} aria-describedby="save-hint">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {state === 'working' ? 'Preparando imagem…' : 'Salvar paleta de cores'}
      </button>
      <p id="save-hint" className="save-hint">
        Imagem com as seis cores, para consultar depois pelo celular.
      </p>
      {state === 'error' && (
        <p className="save-hint" role="alert">
          Não foi possível gerar a imagem agora. Tente novamente.
        </p>
      )}
      <div className="save-preview" ref={previewRef} aria-live="polite" hidden={state !== 'ready' || !url}>
        {url && (
          <>
            <img src={url} alt="Paleta de cores sugerida para os convidados: marrom cacau, terracota, vinho, oliva, bege e off-white." />
            <p className="save-hint">Toque e segure a imagem para salvar nas suas fotos.</p>
            <div className="save-actions">
              <a className="btn-ghost" href={url} download={PALETTE_FILENAME}>
                Baixar imagem
              </a>
              <button type="button" className="btn-ghost" onClick={() => setState('idle')}>
                Fechar
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
