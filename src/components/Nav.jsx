import { useEffect, useState } from 'react';
import { themes } from '../themes.js';
import { profile } from '../data.js';

import { t } from '../i18n/index.js';

const LINKS = [
  ['#about', 'nav.about'],
  ['#work', 'nav.work'],
  ['#experience', 'nav.experience'],
  ['#stack', 'nav.capabilities'],
  ['#contact', 'nav.contact'],
];

export default function Nav({ theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#top');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['#top', ...LINKS.map(([h]) => h)];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(`#${e.target.id}`);
            break;
          }
        }
      },
      { rootMargin: '-20% 0% -65% 0%', threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.querySelector(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <a href="#top" className="nav__brand" aria-label={`${profile.name} home`}>
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <path d="M16 3 L28 10 L28 22 L16 29 L4 22 L4 10 Z" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="3.2" fill="var(--accent2)" />
        </svg>
        <span>{profile.shortName}</span>
      </a>

      <button className="nav__toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        Menu
      </button>

      <nav id="nav-links" className={`nav__links ${open ? 'nav__links--open' : ''}`} onClick={() => setOpen(false)}>
        {LINKS.map(([href, key]) => (
          <a key={href} href={href} className={active === href ? 'nav__link--active' : ''}>
            {t(key)}
          </a>
        ))}
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </nav>

      <div className="theme-switch" role="group" aria-label="Theme">
        {Object.entries(themes).map(([key, t]) => (
          <button
            key={key}
            className={`theme-switch__btn ${theme === key ? 'is-active' : ''}`}
            onClick={() => setTheme(key)}
            aria-pressed={theme === key}
            title={`${t.label} theme`}
          >
            {t.label}
          </button>
        ))}
      </div>
    </header>
  );
}
