import { projects } from '../data.js';
import ScrambleText from './ScrambleText.jsx';

function trackPointer(e) {
  const r = e.currentTarget.getBoundingClientRect();
  const mx = e.clientX - r.left;
  const my = e.clientY - r.top;
  const cx = r.width / 2;
  const cy = r.height / 2;
  const rx = ((my - cy) / cy) * -6;
  const ry = ((mx - cx) / cx) * 6;
  e.currentTarget.style.setProperty('--mx', `${mx}px`);
  e.currentTarget.style.setProperty('--my', `${my}px`);
  e.currentTarget.style.setProperty('--tilt', `rotateX(${rx}deg) rotateY(${ry}deg)`);
}

function resetTilt(e) {
  e.currentTarget.style.removeProperty('--tilt');
  e.currentTarget.style.removeProperty('--mx');
  e.currentTarget.style.removeProperty('--my');
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const archive = projects.filter((p) => !p.featured);
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <p className="eyebrow reveal">Selected work</p>
      <h2 id="work-title" className="section__title reveal"><ScrambleText>Projects, with their status stated plainly</ScrambleText></h2>
      <p className="section__lede reveal">Each project shows its maturity and its limits. Labels are Research, Specification, Prototype, In progress, Alpha, or Candidate.</p>
      <div className="cards">
        {featured.map((p) => (
          <article key={p.id} className="card reveal" onPointerMove={trackPointer} onPointerLeave={resetTilt}>
            <div className="card__top">
              <span className="badge">{p.maturity}</span>
              <span className="card__group">{p.group}</span>
            </div>
            <h3 className="card__title">{p.name}</h3>
            <p>{p.summary}</p>
            <p className="card__limits"><strong>Limits:</strong> {p.limits}</p>
            <ul className="tags">
              {p.stack.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <a className="card__link" href={p.href} target="_blank" rel="noreferrer">Source on GitHub →</a>
          </article>
        ))}
      </div>
      <h3 className="sub reveal">Archive</h3>
      <ul className="archive">
        {archive.map((p) => (
          <li key={p.id} className="archive__item reveal">
            <span className="badge">{p.maturity}</span>
            <strong>{p.name}</strong>
            <span className="archive__sum">{p.summary}</span>
            <span className="archive__lim">{p.limits}</span>
            <a href={p.href} target="_blank" rel="noreferrer">Source →</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
