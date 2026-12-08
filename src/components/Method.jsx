import { method } from '../data.js';

export default function Method() {
  return (
    <section className="section" aria-labelledby="method-title">
      <p className="eyebrow reveal">How I work</p>
      <h2 id="method-title" className="section__title reveal">Specify, Build, Verify, Report</h2>
      <p className="section__lede reveal">An iterative loop. Each pass tightens the specification.</p>
      <ol className="method">
        {method.map((m, i) => (
          <li key={m.step} className="method__item reveal" style={{ transitionDelay: `${i * 120}ms` }}>
            <span className="method__step">{m.step}</span>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
