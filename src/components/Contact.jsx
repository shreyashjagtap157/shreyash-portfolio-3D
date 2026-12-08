import { profile } from '../data.js';
import ScrambleText from './ScrambleText.jsx';

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <p className="eyebrow reveal">Contact</p>
      <h2 id="contact-title" className="section__title reveal"><ScrambleText>Let's build something precise.</ScrambleText></h2>
      <p className="section__lede reveal">Email is the fastest route. GitHub shows the source for each project.</p>
      <div className="contact__links reveal">
        <a className="btn btn--primary" href={`mailto:${profile.email}`}>{profile.email}</a>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </section>
  );
}
