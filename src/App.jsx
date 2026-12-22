import { useEffect, useState } from 'react';
import PhoneMock from './components/PhoneMock.jsx';
import Pipeline from './components/Pipeline.jsx';
import Calendar from './components/Calendar.jsx';
import Analytics from './components/Analytics.jsx';
import Architecture from './components/Architecture.jsx';
import { generateBatch } from './data.js';

const PORTFOLIO = 'https://blessedmasai.inkristdesigns.tech';

const NAV = [
  { href: '#pipeline', label: 'Generate' },
  { href: '#calendar', label: 'Calendar' },
  { href: '#analytics', label: 'Analytics' },
  { href: '#architecture', label: 'Architecture' },
];

const heroBatch = generateBatch(42).videos;

function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          </span>
          ShortsPilot
        </a>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
        <nav id="nav-links" className={`nav-links ${open ? 'open' : ''}`} aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
          <a className="btn btn-primary btn-sm" href={PORTFOLIO} target="_blank" rel="noopener noreferrer">Portfolio</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">Automation case study</span>
          <h1>
            3 short videos a day.<br />
            3 platforms. <span className="accent">About 0 manual edits.</span>
          </h1>
          <p className="lead">
            A pipeline that picks a topic, writes the script, records the voice, finds visuals, renders a
            9:16 video and schedules it to Instagram Reels, TikTok and YouTube Shorts, every single day.
            Built for an African audience: money tips, Nairobi tech and small business ideas.
          </p>
          <div className="hero-cta">
            <a href="#pipeline" className="btn btn-primary btn-lg">Run the pipeline</a>
            <a href="#architecture" className="btn btn-ghost btn-lg">See the architecture</a>
          </div>
          <dl className="hero-stats">
            <div><dt>Videos a day</dt><dd>3</dd></div>
            <div><dt>Posts a week</dt><dd>63</dd></div>
            <div><dt>Time per batch</dt><dd>~6 min</dd></div>
            <div><dt>Manual edits</dt><dd>~0</dd></div>
          </dl>
        </div>
        <div className="hero-phones" aria-hidden="true">
          <div className="hp hp-1"><PhoneMock video={heroBatch[0]} compact /></div>
          <div className="hp hp-2"><PhoneMock video={heroBatch[1]} /></div>
          <div className="hp hp-3"><PhoneMock video={heroBatch[2]} compact /></div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [humanReview, setHumanReview] = useState(false);
  const [batch, setBatch] = useState(null);
  const [running, setRunning] = useState(false);

  return (
    <>
      <a className="skip" href="#pipeline">Skip to the demo</a>
      <div className="demo-banner">
        Demo with sample data · Built by{' '}
        <a href={PORTFOLIO} target="_blank" rel="noopener noreferrer">Blessed Masai</a>
        <span className="hide-sm"> · No real posting or API calls</span>
      </div>
      <Nav />
      <main>
        <Hero />
        <Pipeline humanReview={humanReview} setHumanReview={setHumanReview} onBatch={setBatch} onBusy={setRunning} />
        <Calendar batch={batch} />
        <Analytics />
        <Architecture humanReview={humanReview} setHumanReview={setHumanReview} locked={running} />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong>ShortsPilot</strong>
            <p className="muted">An automated short-video pipeline, shown as an interactive demo.</p>
          </div>
          <p>
            Demo with sample data · Built by{' '}
            <a href={PORTFOLIO} target="_blank" rel="noopener noreferrer">Blessed Masai</a>
          </p>
        </div>
      </footer>
    </>
  );
}
