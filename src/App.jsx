import { useState } from 'react'
import ProjectArchive from './ProjectArchive.jsx'

const sentences = {
  original: 'I helped the team make the onboarding process easier.',
  proposed: 'I improved the onboarding flow to make it easier for new users to get started.',
}

function ReviewDemo() {
  const [choice, setChoice] = useState('proposed')
  const [applied, setApplied] = useState('original')

  return (
    <div className="review-card">
      <div className="card-top"><span><span className="signal-dot" /> BuatResume <span className="card-divider">/</span> Edit review</span><span className="demo-label">Illustration</span></div>
      <div className="review-body">
        <div className="review-heading"><div><span className="micro">Experience / 01</span><h3>Choose your sentence</h3></div><span className="review-index">01<span>/</span>02</span></div>
        <p className="review-help">A suggestion is ready. You decide what stays.</p>
        <fieldset className="options">
          <legend className="sr-only">Choose a sentence</legend>
          {Object.entries(sentences).map(([key, sentence]) => (
            <label className={`option ${choice === key ? 'selected' : ''}`} key={key}>
              <input type="radio" name="sentence" value={key} checked={choice === key} onChange={() => setChoice(key)} />
              <span className="option-content"><span className="option-label">{key === 'original' ? 'Original' : 'AI proposal'}</span><span>{sentence}</span></span>
              <span className="radio-mark" aria-hidden="true" />
            </label>
          ))}
        </fieldset>
        <div className="review-actions"><button className="button button-dark" onClick={() => setApplied(choice)}>Apply choice <span aria-hidden="true">↗</span></button><button className="text-button" onClick={() => { setApplied('original'); setChoice('original') }}>Undo</button></div>
        <div className="result" aria-live="polite"><span className="micro">Current sentence</span><p>{sentences[applied]}</p><span className="result-status"><span className="signal-dot" /> {applied === 'original' ? 'Original retained' : 'Proposal applied'}</span></div>
      </div>
    </div>
  )
}

function FlowVisual() {
  return <div className="flow-visual" aria-label="Illustration of a workflow with a check and human approval"><div className="flow-top"><span>Workflow / illustration</span><span>02 — 03</span></div><div className="flow-row"><span className="flow-number">01</span><div><strong>Run the check</strong><small>Verify before moving on</small></div><span className="flow-state">✓ Passed</span></div><div className="flow-connector" /><div className="flow-row approval"><span className="flow-number">02</span><div><strong>Ask for approval</strong><small>A person makes the call</small></div><span className="flow-state">Awaiting review</span></div><div className="flow-connector" /><div className="flow-row muted"><span className="flow-number">03</span><div><strong>Complete step</strong><small>Continue when ready</small></div><span className="flow-state">Pending</span></div></div>
}

export default function App() {
  return <>
    <header className="site-header wrap"><a className="brand" href="#top" aria-label="Zakky Nur Ali, home"><span className="brand-mark">z<span>.</span></span><span>Zakky Nur Ali</span></a><nav aria-label="Main navigation"><a href="#web">Work</a><a className="archive-nav-link" href="#projects">Projects</a><a href="#mobile">Approach</a><a href="#contact">Contact <span aria-hidden="true">↗</span></a></nav></header>
    <main id="top">
      <section className="hero wrap"><div className="hero-copy"><p className="eyebrow"><span className="signal-dot" /> Senior Software Engineer</p><h1>I build apps.<br /><em>I stay after</em><br />they ship<span className="accent">.</span></h1><p className="hero-role">AI product development <span>/</span> Flutter</p><p className="hero-intro">I’m Zakky. On several Flutter projects, my work continued after the stores approved the app. I stayed on to ship features for the people already using it. That experience shapes how I build AI products today.</p><div className="hero-links"><a className="button button-dark" href="#web">Explore the work <span aria-hidden="true">↓</span></a><a className="underlined-link" href="#contact">Work with me <span aria-hidden="true">↗</span></a></div></div><div className="hero-visual"><div className="visual-caption"><span>THE HUMAN DECISION</span><span>01 / 03</span></div><ReviewDemo /><p className="visual-note"><span>↳</span> Try an edit. This example uses fictional text.</p></div></section>
      <div className="section-rule wrap"><span>Selected work & studio notes</span><span>01 / 04</span></div>
      <section id="web" className="case-section wrap"><div className="section-side"><span className="section-number">01 / CASE STUDY</span><span>Personal product<br />Web · AI</span></div><div className="section-main"><div className="case-heading"><div><p className="eyebrow accent-text">A product built end to end</p><h2>BuatResume<span className="accent">.</span></h2></div><a className="round-link" href="https://buatresume.com/" aria-label="Visit BuatResume">↗</a></div><p className="large-copy">I had to decide what the AI could change.</p><div className="case-columns"><p>I built the frontend and backend of BuatResume, my own AI résumé app.</p><p>AI can suggest a clearer sentence, but the person applying for the job still has to stand behind it. They choose which edits to keep.</p></div><a className="underlined-link" href="https://buatresume.com/">Visit buatresume.com <span aria-hidden="true">↗</span></a></div></section>
      <section id="mobile" className="approach"><div className="wrap approach-grid"><div className="section-side"><span className="section-number">02 / PERSPECTIVE</span><span>Since 2018<br />Web · Mobile · AI</span></div><div className="approach-content"><h2>Shipping is a<br /><em>beginning.</em></h2><div className="approach-text"><p>I’ve been building web and mobile software since 2018. On several Flutter apps, my work continued after their iOS and Android releases: shipping changes and keeping the apps useful.</p><p>That experience shapes how I build with AI. Good software leaves room for people to understand, review, and decide.</p></div></div></div></section>
      <section className="case-section flow-section wrap"><div className="section-side"><span className="section-number">03 / IN DEVELOPMENT</span><span>Personal project<br />Desktop</span></div><div className="section-main flow-layout"><div><p className="eyebrow accent-text">An idea in progress</p><h2>FlowDriven<span className="accent">.</span></h2><p className="flow-lead">How do you know the agent finished?</p><p>FlowDriven is a desktop project I’m building. It checks the result before a step counts as done. For some actions, the workflow stops and waits for a person to approve it.</p></div><FlowVisual /></div></section>
      <ProjectArchive />
      <section className="work-together"><div className="wrap together-grid"><div><p className="section-number">WORKING TOGETHER</p><h2>What I can<br /><em>help with.</em></h2></div><div className="audiences"><div><span>01</span><div><h3>For product owners</h3><p>I can build the first version or add an AI feature to an app you already run.</p></div></div><div><span>02</span><div><h3>For teams looking for talent</h3><p>I work on the backend and the frontend. For iOS and Android, I build and ship with Flutter.</p></div></div></div></div></section>
      <section id="contact" className="contact wrap"><p className="section-number">LET’S TALK</p><div><h2>What are you<br />building<span className="accent">?</span></h2><p>Tell me what users should be able to do. I’ll tell you where I’d start.</p><a className="button button-dark" href="https://www.linkedin.com/in/zakky-nur-ali">Connect on LinkedIn <span aria-hidden="true">↗</span></a></div></section>
    </main><footer className="site-footer wrap"><span>Zakky Nur Ali <span className="accent">/</span> Software Engineer</span><div><a href="https://github.com/zakkyna">GitHub ↗</a><a href="https://www.linkedin.com/in/zakky-nur-ali">LinkedIn ↗</a><a href="#top">Back to top ↑</a></div></footer>
  </>
}
