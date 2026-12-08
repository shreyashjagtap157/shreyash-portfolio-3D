import { about, principles, profile } from '../data.js';
import ScrambleText from './ScrambleText.jsx';

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="about__grid">
        <div>
          <p className="eyebrow reveal">About</p>
          <h2 id="about-title" className="section__title reveal"><ScrambleText>{about.heading}</ScrambleText></h2>
          <p className="reveal about__intro">{profile.intro}</p>
        </div>
        <div className="about__body">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="reveal">{p}</p>
          ))}
        </div>
      </div>
      <div className="principles">
        {principles.map((p, i) => (
          <article key={p.title} className="principle reveal" style={{ transitionDelay: `${i * 120}ms` }}>
            <span className="principle__n">0{i + 1}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
