import { useEffect } from 'react';
import { ScrollTrigger } from './lib/gsap';
import { Opening } from './sections/Opening';
import { Letter } from './sections/Letter';
import { WardrobeIntro } from './sections/WardrobeIntro';
import { Palette } from './sections/Palette';
import { Lookbook } from './sections/Lookbook';
import { Closing } from './sections/Closing';
import { ScrollCue } from './components/ScrollCue';

export default function App() {
  useEffect(() => {
    // Recalcula as posições quando as fontes terminam de carregar e ao girar o aparelho.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const onOrient = () => setTimeout(() => ScrollTrigger.refresh(), 250);
    window.addEventListener('orientationchange', onOrient);
    return () => window.removeEventListener('orientationchange', onOrient);
  }, []);

  return (
    <main>
      <Opening />
      <Letter />
      <WardrobeIntro />
      <Palette />
      <Lookbook />
      <Closing />
      <ScrollCue />
    </main>
  );
}
