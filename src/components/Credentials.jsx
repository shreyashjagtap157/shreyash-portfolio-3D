import { certifications } from '../data.js';

export default function Credentials() {
  const row = [...certifications, ...certifications];
  return (
    <section className="section section--tight" aria-labelledby="cert-title">
      <p className="eyebrow reveal">Certifications · Anthropic Academy</p>
      <h2 id="cert-title" className="sr-only">Certifications</h2>
      <div className="marquee reveal" aria-label="Certifications">
        <div className="marquee__track">
          {row.map((c, i) => <span key={i}>{c}</span>)}
        </div>
      </div>
    </section>
  );
}
