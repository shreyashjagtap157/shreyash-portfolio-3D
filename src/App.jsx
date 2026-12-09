import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { themes } from './themes.js';
import { profile } from './data.js';
import Loader from './components/Loader.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import SceneBoundary from './components/SceneBoundary.jsx';

const Scene = lazy(() => import('./components/Scene.jsx'));
import ScrollProgress from './components/ScrollProgress.jsx';
import StageIndicator from './components/StageIndicator.jsx';
import Cursor from './components/Cursor.jsx';
import Ticker from './components/Ticker.jsx';
import About from './components/About.jsx';
import Method from './components/Method.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Capabilities from './components/Capabilities.jsx';
import Credentials from './components/Credentials.jsx';
import Contact from './components/Contact.jsx';

const THEME_KEY = 'sj-portfolio-theme';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return themes[saved] ? saved : 'void';
    } catch {
      return 'void';
    }
  });
  const [loaded, setLoaded] = useState(false);
  const handleLoaded = useCallback(() => setLoaded(true), []);

  // Always start at the top of the page, even on reload or when the URL has no hash.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (window.location.hash === '#main') history.replaceState(null, '', window.location.pathname);
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  // Apply semantic tokens as CSS custom properties.
  useEffect(() => {
    const t = themes[theme];
    const root = document.documentElement;
    Object.entries(t).forEach(([k, v]) => {
      if (typeof v === 'string') root.style.setProperty(`--${k}`, v);
    });
    root.dataset.theme = theme;
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* storage unavailable */ }
  }, [theme]);

  // Scroll reveal: adds .in to .reveal elements once they enter the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {!loaded && <Loader onDone={handleLoaded} />}
      <div className="global-scene" aria-hidden="true">
        <SceneBoundary>
          <Suspense fallback={null}>
            <Scene theme={themes[theme]} />
          </Suspense>
        </SceneBoundary>
      </div>
      <ScrollProgress />
      <StageIndicator />
      <Cursor />
      <Nav theme={theme} setTheme={setTheme} />
      <main id="main">
        <Hero />
        <Ticker />
        <About />
        <Method />
        <Projects />
        <Experience />
        <Capabilities />
        <Credentials />
        <Contact />
      </main>
      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React, Three.js and Vite</span>
      </footer>
    </>
  );
}
