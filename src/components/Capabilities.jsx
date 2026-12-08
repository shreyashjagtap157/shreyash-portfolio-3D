import { capabilities } from '../data.js';

export default function Capabilities() {
  return (
    <section id="stack" className="section" aria-labelledby="cap-title">
      <p className="eyebrow reveal">Capabilities</p>
      <h2 id="cap-title" className="section__title reveal">What I work with</h2>
      <div className="grid4">
        {capabilities.map((c, i) => (
          <div key={c.group} className="panel reveal" style={{ transitionDelay: `${i * 90}ms` }}>
            <h3>{c.group}</h3>
            <ul>
              {c.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
