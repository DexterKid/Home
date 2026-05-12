import { useEffect, useRef } from 'react';
import { MaterialArtSvg, TrustSignalsSvg } from './HeroSvgArt.jsx';

const ASSETS = {
  background: '/assets/hero-background.png',
  house: '/assets/hero-house.png',
  card: '/assets/Card.svg',
  header: '/assets/Header.svg',
};

export function ParallaxHero() {
  const shellRef = useRef(null);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      shell.style.setProperty('--scroll', '0');
      shell.style.setProperty('--mx', '0');
      shell.style.setProperty('--my', '0');
      return undefined;
    }

    let frame = 0;

    const updateScroll = () => {
      const rect = shell.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      shell.style.setProperty('--scroll', progress.toFixed(4));
    };

    const scheduleScroll = () => {
      if (frame) {
        return;
      }
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateScroll();
      });
    };

    const handlePointerMove = (event) => {
      const rect = shell.getBoundingClientRect();
      const mx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const my = ((event.clientY - rect.top) / window.innerHeight - 0.5) * 2;
      shell.style.setProperty('--mx', Math.max(-1, Math.min(1, mx)).toFixed(4));
      shell.style.setProperty('--my', Math.max(-1, Math.min(1, my)).toFixed(4));
    };

    const handlePointerLeave = () => {
      shell.style.setProperty('--mx', '0');
      shell.style.setProperty('--my', '0');
    };

    updateScroll();
    window.addEventListener('scroll', scheduleScroll, { passive: true });
    window.addEventListener('resize', scheduleScroll);
    shell.addEventListener('pointermove', handlePointerMove);
    shell.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener('scroll', scheduleScroll);
      window.removeEventListener('resize', scheduleScroll);
      shell.removeEventListener('pointermove', handlePointerMove);
      shell.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <main className="hero-shell" ref={shellRef}>
      <section className="parallax-hero" aria-label="Ranty perfect home hero">
        <img className="hero-bg" src={ASSETS.background} alt="" aria-hidden="true" />
        <div className="hero-vignette" aria-hidden="true" />

        <header className="site-header">
          <img src={ASSETS.header} alt="Ranty navigation" />
        </header>

        <div className="heading-art">
          <h1 className="hero-title">
            <span>Elevated</span>
            <span>Living</span>
            <span>Begins Here</span>
          </h1>
          <p className="heading-kicker">/ We craft homes /</p>
          <a className="heading-cta" href="#interior" aria-label="Interior">
            interior
          </a>
        </div>

        <img className="showcase-card" src={ASSETS.card} alt="Unique design and ergonomics card" />
        <img className="hero-house" src={ASSETS.house} alt="" aria-hidden="true" />

        <div className="material-art">
          <MaterialArtSvg />
          <p className="sr-only">We use the best material. Work with verified supplier.</p>
        </div>

        <div className="trustsignals-art">
          <TrustSignalsSvg />
          <p className="sr-only">12M+ customers. We can combine natural and home comfort.</p>
          <a className="trustsignals-link" href="#learn" aria-label="Learn more" />
        </div>
      </section>
    </main>
  );
}
