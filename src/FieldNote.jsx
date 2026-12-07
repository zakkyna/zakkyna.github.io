import { ArrowUpRight } from 'lucide-react';
import './FieldNote.css';

export default function FieldNote() {
  return (
    <section className="field-note" id="independent" aria-labelledby="personal-title">
      <div className="wrap field-note__inner">
        <h2 id="personal-title">Personal<br /> projects</h2>
        <div className="field-note__projects">
          <article className="field-note__project">
            <h3>BuatResume</h3>
            <p>I built this résumé app from frontend to backend. AI suggests edits. The applicant keeps the final say.</p>
            <a href="https://buatresume.com/">Visit BuatResume <ArrowUpRight size={15} aria-hidden="true" /></a>
          </article>
          <article className="field-note__project">
            <h3>FlowDriven</h3>
            <p>I’m building a Mac app that turns a recurring task into a reusable AI workflow. Each step has a result you can check.</p>
            <span className="development-status">In development</span>
          </article>
        </div>
      </div>
    </section>
  );
}
