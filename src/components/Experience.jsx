import { experience, education } from '../data.js';
import ScrambleText from './ScrambleText.jsx';

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <p className="eyebrow reveal">Experience</p>
      <h2 id="exp-title" className="section__title reveal"><ScrambleText>Where I have worked</ScrambleText></h2>
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.org + e.period} className="timeline__item reveal">
            <span className={`timeline__dot ${e.current ? 'is-live' : ''}`} aria-hidden="true" />
            <p className="timeline__period">{e.period}</p>
            <h3>{e.role}</h3>
            <p className="timeline__org">{e.org} · {e.place}</p>
          </li>
        ))}
      </ol>
      <h3 className="sub reveal">Education</h3>
      {education.map((ed) => (
        <div key={ed.degree} className="edu reveal">
          <h4>{ed.degree}</h4>
          <p>{ed.org} · {ed.period}{ed.detail ? ` · ${ed.detail}` : ''}</p>
        </div>
      ))}
    </section>
  );
}
