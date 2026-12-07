import { useEffect, useRef } from 'react';
import './Work.css';

const mobileProjects = [
  {
    slug: 'edunav', name: 'Edunav', domain: 'Education',
    description: 'School activity, learning, and communication in one app.',
    image: '/img/edunav_student.png',
  },
  {
    slug: 'volta', name: 'Volta Mobile', domain: 'Electric vehicles',
    description: 'Riders can track their vehicle and find a battery swap station.',
    image: '/img/volta_home.png',
  },
  {
    slug: 'semolis', name: 'Semolis', domain: 'Electric motorbike rental',
    description: 'Book an electric motorbike and track the rental.',
    image: '/img/semolis.png',
  },
  {
    slug: 'sgb-mobile', name: 'SGB Mobile', domain: 'Battery exchange',
    description: 'An app for electric vehicle battery exchange.',
    image: '/img/sgb_mobile.png',
  },
  {
    slug: 'recharge', name: 'ReCharge', domain: 'Power-bank rental',
    description: 'Find a nearby power bank on a map and pay by QR.',
    image: '/img/recharge.png',
  },
  {
    slug: 'latihan-id', name: 'Latihan.id', domain: 'Online exams',
    description: 'Online exams with supervision for schools.',
    image: '/img/latihan_id.png',
  },
  {
    slug: 'super-app-bgn', name: 'Super App BGN', domain: 'Operations',
    description: 'Several BGN services brought together in one app.',
  },
  {
    slug: 'telekomedika-mobile', name: 'Telekomedika Mobile', domain: 'Telemedicine',
    description: 'Book a doctor and access telemedicine services.',
  },
  {
    slug: 'digiresto-ios', name: 'Digiresto iOS', domain: 'Food ordering',
    description: 'Restaurant ordering for iPhone, with Apple Pay.',
  },
];

const webProjects = [
  {
    slug: 'buatresume', name: 'BuatResume', domain: 'Résumé builder',
    description: 'An AI résumé app where applicants choose which edits to keep.',
    image: '/img/buatresume-web.webp', href: 'https://buatresume.com/',
  },
  {
    slug: 'hotspot-monitoring', name: 'Hotspot Monitoring', domain: 'Geospatial monitoring',
    description: 'One map brings the last 24 hours of hotspot reports into view.',
    image: '/img/hotspot.png', href: 'https://hotspot-monitoring.web.app/',
  },
  {
    slug: 'wartiket', name: 'Wartiket', domain: 'Event ticketing',
    description: 'A platform for event organizers and ticket buyers.',
    image: '/img/wartiket_user-1.png',
  },
];

function ProjectCard({ project }) {
  const href = project.href || project.image;
  const Body = href ? 'a' : 'div';
  const classNames = `project-card poster ${project.image ? '' : 'illustrated '}${project.slug}`;
  const linkProps = href ? {
    href, target: '_blank', rel: 'noreferrer',
    'aria-label': project.href ? `Visit ${project.name}` : `Open ${project.name} screenshot`,
  } : {};
  return (
    <article className={classNames}>
      <Body className={`project-panel ${href ? 'project-link' : ''}`} {...linkProps}>
        <div className="project-art">
          {project.image
            ? <img src={project.image} alt={`${project.name} project preview`} loading="lazy" />
            : <span className="poster-object" aria-hidden="true"><i /><i /><i /></span>}
        </div>
        <div className="project-copy">
          <span className="project-domain">{project.domain}</span>
          <h4>{project.name}</h4>
          <p>{project.description}</p>
          {href && <span className="project-arrow" aria-hidden="true">↗</span>}
        </div>
      </Body>
    </article>
  );
}

export default function Work() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-exposed');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });

    section.querySelectorAll('.project-card').forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="work-section" id="work" aria-labelledby="work-title" ref={sectionRef}>
      <div className="wrap">
        <header className="work-heading">
          <h2 id="work-title">Projects</h2>
          <nav aria-label="Jump to project category">
            <a href="#mobile">Mobile</a>
            <a href="#web">Web</a>
          </nav>
        </header>
        <section className="project-group" id="mobile" aria-labelledby="mobile-title">
          <h3 id="mobile-title">Mobile</h3>
          <div className="project-grid">
            {mobileProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </section>
        <section className="project-group" id="web" aria-labelledby="web-title">
          <h3 id="web-title">Web</h3>
          <div className="project-grid">
            {webProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </section>
      </div>
    </section>
  );
}
