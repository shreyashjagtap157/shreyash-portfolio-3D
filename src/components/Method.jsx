import { method } from '../data.js';
import ScrambleText from './ScrambleText.jsx';

export default function Method() {
  return (
    <section className="section" aria-labelledby="method-title">
      <p className="eyebrow reveal">How I work</p>
      <h2 id="method-title" className="section__title reveal"><ScrambleText>Specify, Build, Verify, Report</ScrambleText></h2>
      <p className="section__lede reveal">An iterative loop. Verification can send work back to the specification or the build, so the method is not a one-way line.</p>
      <ol className="method">
        {method.map((m, i) => (
          <li key={m.step} className="method__item reveal" style={{ transitionDelay: `${i * 120}ms` }}>
            <span className="method__step">{m.step}</span>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
            <p className="method__out"><strong>Output:</strong> {m.output}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
