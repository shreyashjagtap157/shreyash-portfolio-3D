import { projects } from '../data.js';

function trackPointer(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export default function Projects() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <p className="eyebrow reveal">Selected work</p>
      <h2 id="work-title" className="section__title reveal">Projects built from scratch</h2>
      <div className="cards">
        {projects.map((p) => (
          <article key={p.id} className="card reveal" onPointerMove={trackPointer}>
            <div className="card__top">
              <span className="badge">{p.maturity}</span>
              <span className="card__group">{p.group}</span>
            </div>
            <h3 className="card__title">{p.name}</h3>
            <p>{p.summary}</p>
            <ul className="tags">
              {p.stack.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <a className="card__link" href={p.href} target="_blank" rel="noreferrer">View on GitHub →</a>
          </article>
        ))}
      </div>
    </section>
  );
}
