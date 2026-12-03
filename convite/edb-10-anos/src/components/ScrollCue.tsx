import { useEffect, useState } from 'react';

/**
 * Indicação discreta de "tem mais abaixo": aparece quando o convidado para de rolar
 * no meio da página e some assim que ele volta a rolar ou chega ao final.
 */
export function ScrollCue() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let timer = 0;
    const check = () => {
      const letter = document.querySelector<HTMLElement>('.letter-section');
      const doc = document.documentElement;
      const remaining = doc.scrollHeight - (window.scrollY + window.innerHeight);
      const pastOpening = letter ? window.scrollY > letter.offsetTop : window.scrollY > 40;
      setShow(pastOpening && remaining > window.innerHeight * 0.6);
    };
    const onScroll = () => {
      setShow(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(check, 1600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className={`scroll-cue ${show ? 'is-on' : ''}`} aria-hidden="true">
      <span>Continue</span>
      <svg viewBox="0 0 24 24" width="16" height="16">
        <path d="M12 4v15m0 0-6-6m6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
