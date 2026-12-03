import { useState } from 'react'
import './ProjectArchiveImages.css'

const projects = [
  { name: 'Wartiket', image: '/img/wartiket_user-1.png', type: 'Web', area: 'Events', story: 'An event has two sides: the organizer has to set up and manage tickets, and buyers have to find the event and get in. Wartiket brings both sides into one platform.' },
  { name: 'Senayan Inovasi Digital', image: '/img/senayan_web.png', type: 'Web', area: 'Company site', story: 'A visitor shouldn’t have to ask what a digital services company does. This site gives prospective clients a place to understand what Senayan Inovasi Digital offers.', link: 'https://senayaninovasidigital.com/' },
  { name: 'Hotspot Monitoring', image: '/img/hotspot.png', type: 'Web', area: 'IoT', story: 'When a hotspot goes down, the first question is where. This dashboard brings network status, a map, and monitoring data into one view.', link: 'https://hotspot-monitoring.web.app/' },
  { name: 'Edunav', image: '/img/edunav_student.png', type: 'Mobile', area: 'Education', story: 'A student checking an assignment and a parent checking progress are looking for different things. Edunav brings school activity, learning, and communication into one app.' },
  { name: 'Super App BGN', image: '/images/mobile-clean.png', type: 'Mobile', area: 'Operations', story: 'A collection of services is hard to get around when each has its own entry point. The Super App brings several BGN services together in one mobile experience.' },
  { name: 'Telekomedika Mobile', image: '/images/mobile-modern.png', type: 'Mobile', area: 'Telemedicine', story: 'When someone needs a doctor, they shouldn’t have to guess where to start. Telekomedika gives them one place to book a doctor and use telemedicine services.' },
  { name: 'Volta Mobile', image: '/img/volta_home.png', type: 'Mobile', area: 'Electric vehicles', story: 'An electric-vehicle owner may need to track their vehicle or plan a battery swap. Volta Mobile puts those tasks on the phone they already carry.' },
  { name: 'Semolis', image: '/img/semolis.png', type: 'Mobile', area: 'Rental', story: 'Someone renting an electric motorbike needs to know how to book it and how to track the rental. Semolis puts vehicle booking and tracking in the same app.' },
  { name: 'ReCharge', image: '/img/recharge.png', type: 'Mobile', area: 'Rental', story: 'A nearly dead phone is a bad time to hunt for a charger. ReCharge helps people find a nearby power-bank rental on a map and pay by QR.' },
  { name: 'SGB Mobile', image: '/img/sgb_mobile.png', type: 'Mobile', area: 'Battery exchange', story: 'A battery swap should be a straightforward errand. SGB Mobile gives electric-vehicle owners an app for the battery-exchange service.' },
  { name: 'Digiresto iOS', image: '/images/mobile-modern.png', type: 'Mobile', area: 'Food ordering', story: 'Digiresto brought restaurant ordering to iPhone. The iOS experience included Apple Pay, so users could check out with a payment method already on their device.' },
  { name: 'Latihan.id', image: '/img/latihan_id.png', type: 'Mobile', area: 'Online exams', story: 'Schools need a way to offer exams online and supervise them. Latihan.id brings the exam and online proctoring into the same platform.' },
]
const filters = ['All', 'Web', 'Mobile']

export default function ProjectArchive() {
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? projects : projects.filter((project) => project.type === filter)
  return (
    <section id="projects" className="project-archive wrap" aria-labelledby="project-archive-title">
      <div className="section-side">
        <span className="section-number">04 / PROJECTS</span>
        <span>Web & mobile</span>
      </div>
      <div className="section-main">
        <div className="archive-heading">
          <div>
            <h2 id="project-archive-title">Other work<span className="accent">.</span></h2>
            <p>Different projects started with different questions. Here’s what each app set out to do.</p>
          </div>
          <div className="archive-filters" role="group" aria-label="Filter projects">
            {filters.map((option) => (
              <button type="button" key={option} aria-pressed={option === filter} onClick={() => setFilter(option)}>
                {option}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">{visible.length} projects shown</p>
        <ul className="archive-list">
          {visible.map((project) => (
            <li className="archive-card" key={project.name}>
              <a className="archive-image" href={project.image} target="_blank" rel="noopener" aria-label={`Open original ${project.name} image in a new tab`}>
                <img src={project.image} alt="" loading="lazy" />
              </a>
              <div className="archive-meta"><span>{project.type}</span><span>{project.area}</span></div>
              <h3>{project.name}</h3>
              <p>{project.story}</p>
              {project.link && <a className="underlined-link" href={project.link}>Visit the site <span aria-hidden="true">↗</span></a>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
