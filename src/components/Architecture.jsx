import { useState } from 'react';
import { ARCH_NODES, GUARDRAILS } from '../data.js';

const GROUPS = ['Plan', 'Create', 'Guard', 'Publish'];

const JOB = `# crontab (server time = EAT)
0 4 * * *   run-batch --slots 07:00,12:30,19:00
*/10 * * * * retry-queue --max-attempts 3

# batch.config
platforms: [reels, tiktok, shorts]
pillars:   [money, nairobi-tech, small-business]
safety_threshold: 90
human_review: false   # one switch`;

export default function Architecture({ humanReview, setHumanReview, locked = false }) {
  const [sel, setSel] = useState('cron');
  const node = ARCH_NODES.find((n) => n.id === sel);

  return (
    <section id="architecture" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Architecture and guardrails</span>
          <h2>How it works under the hood</h2>
          <p>Ten small, replaceable parts. Click any block to see what it does and what happens when it fails.</p>
        </div>

        <div className="arch">
          <div className="arch-flow">
            {GROUPS.map((g) => (
              <div key={g} className={`arch-group g-${g.toLowerCase()}`}>
                <span className="arch-group-label">{g}</span>
                <div className="arch-nodes">
                  {ARCH_NODES.filter((n) => n.group === g).map((n) => (
                    <button
                      key={n.id}
                      className={`arch-node ${sel === n.id ? 'on' : ''} ${n.id === 'review' && humanReview ? 'live' : ''}`}
                      aria-pressed={sel === n.id}
                      onClick={() => setSel(n.id)}
                    >
                      <strong>{n.name}</strong>
                      <span>{n.tech}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <aside className="arch-detail card" aria-live="polite">
            <span className="eyebrow">{node.group}</span>
            <h3>{node.name}</h3>
            <p className="tech">{node.tech}</p>
            <p>{node.desc}</p>
            <div className="fail">
              <strong>If it fails</strong>
              <p>{node.fail}</p>
            </div>
            {node.id === 'review' && (
              <label className="switch">
                <input type="checkbox" checked={humanReview} onChange={(e) => setHumanReview(e.target.checked)} disabled={locked} />
                <span className="slider" aria-hidden="true" />
                Human review is {humanReview ? 'ON' : 'OFF'} for the simulation above{locked ? ' (locked while a batch runs)' : ''}
              </label>
            )}
          </aside>
        </div>

        <div className="arch-bottom">
          <div className="guardrails">
            {GUARDRAILS.map((g) => (
              <div key={g.title} className="guard card">
                <span className="guard-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3z" fill="currentColor" /></svg>
                </span>
                <div>
                  <h4>{g.title}</h4>
                  <p>{g.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="code card">
            <div className="log-head">
              <span className="dots" aria-hidden="true"><i /><i /><i /></span>
              <span>schedule + config</span>
            </div>
            <pre><code>{JOB.replace('human_review: false', `human_review: ${humanReview}`)}</code></pre>
          </div>
        </div>
      </div>
    </section>
  );
}
