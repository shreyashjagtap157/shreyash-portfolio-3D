import { profile } from '../data.js';
import Magnetic from './Magnetic.jsx';
import { t } from '../i18n/index.js';

// Hero copy only. The 3D is drawn by the full-page scene behind all sections (see Scene.jsx).
export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__copy">
        <p className="eyebrow reveal">{profile.role}</p>
        <h1 className="hero__name" aria-label={profile.name}>
          {profile.name.split(' ').map((w, i) => (
            <span key={i} className="hero__word" aria-hidden="true" style={{ animationDelay: `${0.15 + i * 0.12}s` }}>{w}</span>
          ))}
        </h1>
        <p className="hero__tagline reveal">{profile.headline} {profile.tagline}</p>
        <div className="hero__cta reveal">
          <Magnetic><a className="btn btn--primary" href="#work">{t('hero.viewWork')}</a></Magnetic>
          <Magnetic><a className="btn" href="#contact">{t('hero.getInTouch')}</a></Magnetic>
          <Magnetic><a className="btn" href="#about">{t('hero.about')}</a></Magnetic>
        </div>
      </div>
      <div className="hero__meta">{profile.location} · Scroll</div>
    </section>
  );
}
