import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import Work from './Work';
import FieldNote from './FieldNote';

const linkedIn = 'https://www.linkedin.com/in/zakky-nur-ali';
const gitHub = 'https://github.com/zakkyna';

function Monogram() {
  return (
    <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34" fill="none">
      <rect width="34" height="34" rx="2" fill="currentColor" />
      <path d="M8 9h18L14 21h10v4H6l12-12H8z" fill="#f6f3eb" />
    </svg>
  );
}

function ProductShowcase() {
  function followPointer(event) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const figure = event.currentTarget;
    const bounds = figure.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    figure.style.setProperty('--stage-yaw', `${x * 12}deg`);
    figure.style.setProperty('--stage-pitch', `${-y * 8}deg`);
  }

  function resetPerspective(event) {
    event.currentTarget.style.removeProperty('--stage-yaw');
    event.currentTarget.style.removeProperty('--stage-pitch');
  }

  return (
    <figure className="product-showcase" onPointerMove={followPointer}
      onPointerLeave={resetPerspective} onPointerCancel={resetPerspective}>
      <div className="product-set">
        <div className="display-plinth" aria-hidden="true"><i /><b /></div>
        <div className="studio-monitor">
          <div className="monitor-stand" aria-hidden="true" />
          <img src="/img/buatresume-web.webp" width="1350" height="900"
            alt="BuatResume homepage with an AI résumé review and ATS score preview" />
        </div>
        <img className="studio-handset" src="/img/edunav_student.png" width="495" height="1000"
          alt="Edunav student app with classes, timetables and school announcements" fetchPriority="high" />
      </div>
      <figcaption><span>Edunav <i>/</i> Mobile</span><span>BuatResume <i>/</i> Web</span></figcaption>
    </figure>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="masthead">
        <div className="wrap masthead-inner">
          <a href="#top" className="brand" aria-label="Zakky Nur Ali, home"><Monogram /><span>Zakky Nur Ali</span></a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a><a href="#independent">Personal projects</a>
            <a className="contact-nav" href="#contact">Contact <ArrowDownRight size={15} aria-hidden="true" /></a>
          </nav>
        </div>
      </header>
      <main id="main">
        <section className="intro" id="top" aria-labelledby="profile-title">
          <div className="wrap cover">
            <div className="profile">
              <p className="practice">Mobile <span>/</span> Web <span>/</span> AI</p>
              <h1 id="profile-title">Senior Software <em>Engineer.</em></h1>
              <p className="bio">A generalist with roots in mobile. Since 2018, I’ve shipped Flutter apps, built web platforms and developed my own AI résumé tool.</p>
              <div className="intro-links">
                <a className="work-button" href="#work">View all projects <ArrowDownRight size={18} aria-hidden="true" /></a>
                <a className="text-link" href={gitHub}>GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
            </div>
            <ProductShowcase />
          </div>
        </section>
        <Work />
        <FieldNote />
      </main>
      <footer id="contact" className="footer wrap">
        <div><p className="footer-label">Contact</p><h2>Let’s talk.</h2></div>
        <div className="footer-links"><a href={linkedIn}>Connect on LinkedIn <ArrowUpRight size={18} aria-hidden="true" /></a><a href={gitHub}>GitHub <ArrowUpRight size={18} aria-hidden="true" /></a></div>
      </footer>
    </>
  );
}
