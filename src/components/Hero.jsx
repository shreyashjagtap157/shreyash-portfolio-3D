import { lazy, Suspense } from 'react';
import { profile } from '../data.js';
import SceneBoundary from './SceneBoundary.jsx';

const Hero3D = lazy(() => import('./Hero3D.jsx'));

export default function Hero({ theme }) {
  return (
    <section id="top" className="hero">
      <div className="hero__scene" aria-hidden="true">
        <SceneBoundary>
          <Suspense fallback={null}>
            <Hero3D theme={theme} />
          </Suspense>
        </SceneBoundary>
      </div>
      <div className="hero__copy">
        <p className="eyebrow reveal">{profile.role}</p>
        <h1 className="hero__name reveal">{profile.name}</h1>
        <p className="hero__tagline reveal">{profile.tagline}</p>
        <div className="hero__cta reveal">
          <a className="btn btn--primary" href="#work">View work</a>
          <a className="btn" href="#contact">Get in touch</a>
        </div>
      </div>
      <div className="hero__meta">{profile.location} · Scroll</div>
    </section>
  );
}
