import { capabilities } from '../data.js';
import ScrambleText from './ScrambleText.jsx';

function trackPointer(e) {
  const r = e.currentTarget.getBoundingClientRect();
  const mx = e.clientX - r.left;
  const my = e.clientY - r.top;
  e.currentTarget.style.setProperty('--mx', `${mx}px`);
  e.currentTarget.style.setProperty('--my', `${my}px`);
}

export default function Capabilities() {
  return (
    <section id="stack" className="section" aria-labelledby="cap-title">
      <p className="eyebrow reveal">Capabilities</p>
      <h2 id="cap-title" className="section__title reveal"><ScrambleText>What I work with</ScrambleText></h2>
      <div className="grid4">
        {capabilities.map((c, i) => (
          <div key={c.group} className="panel reveal spotlight" style={{ transitionDelay: `${i * 90}ms` }} onPointerMove={trackPointer}>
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
