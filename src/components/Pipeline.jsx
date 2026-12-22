import { useEffect, useRef, useState } from 'react';
import PhoneMock from './PhoneMock.jsx';
import { PILLARS, PLATFORMS, STEPS, generateBatch, rerollVideo, stepLogs } from '../data.js';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function clock(sec) {
  const h = 4 + Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
}

export default function Pipeline({ humanReview, setHumanReview, onBatch, onBusy }) {
  const [batchNo, setBatchNo] = useState(0);
  const [videos, setVideos] = useState([]);
  const [stage, setStage] = useState(0); // completed steps
  const [active, setActive] = useState(-1);
  const [status, setStatus] = useState('idle'); // idle | running | waiting | done
  const [logs, setLogs] = useState([]);
  const [fast, setFast] = useState(false);
  const [playing, setPlaying] = useState({});
  const [copied, setCopied] = useState('');
  const runRef = useRef(0);
  const approveRef = useRef(null);
  const logRef = useRef(null);
  const fastRef = useRef(fast);
  fastRef.current = fast;

  useEffect(() => () => { runRef.current += 1; }, []);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [logs]);

  async function run() {
    const runId = ++runRef.current;
    const nextNo = batchNo + 1;
    setBatchNo(nextNo);
    const batch = generateBatch(nextNo);
    setVideos(batch.videos);
    setPlaying(Object.fromEntries(batch.videos.map((v) => [v.id, true])));
    setStage(0);
    setLogs([]);
    setStatus('running');
    let sec = 0;
    for (let i = 0; i < STEPS.length; i++) {
      if (runRef.current !== runId) return;
      setActive(i);
      const lines = stepLogs(i, batch, { humanReview });
      for (const l of lines) {
        await sleep(fastRef.current ? 90 : 380 + Math.random() * 220);
        if (runRef.current !== runId) return;
        sec += 3 + Math.floor(Math.random() * 40);
        const ts = clock(sec);
        setLogs((prev) => [...prev, { ...l, ts, step: STEPS[i].short, id: prev.length }]);
      }
      if (STEPS[i].id === 'render' && humanReview) {
        setStage(i + 1);
        setStatus('waiting');
        await new Promise((res) => { approveRef.current = res; });
        if (runRef.current !== runId) return;
        setStatus('running');
        sec += 60;
        const ts = clock(sec);
        setLogs((prev) => [...prev, { level: 'ok', msg: 'Approved by reviewer. Moving to scheduling.', ts, step: 'Review', id: prev.length }]);
      }
      setStage(i + 1);
    }
    setActive(-1);
    setStatus('done');
    onBatch(batch.videos);
  }

  function approve() {
    if (approveRef.current) {
      approveRef.current();
      approveRef.current = null;
    }
  }

  function reset() {
    runRef.current += 1;
    approveRef.current = null;
    setVideos([]);
    setLogs([]);
    setStage(0);
    setActive(-1);
    setStatus('idle');
    onBatch(null);
  }

  function reroll(idx) {
    const next = videos.map((v, i) => (i === idx ? rerollVideo(v, batchNo * 10 + idx + Date.now() % 1000) : v));
    setVideos(next);
    setPlaying((p) => ({ ...p, [next[idx].id]: true }));
    setLogs((prev) => [...prev, { level: 'info', msg: `Re-rolled ${next[idx].slot.label}: "${next[idx].title}" (rescripted, re-rendered, rescheduled)`, ts: 'manual', step: 'Edit', id: prev.length }]);
    onBatch(next);
  }

  async function copyCaption(v) {
    const text = `${v.caption}\n\n${v.hashtags.join(' ')}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      ta.remove();
    }
    setCopied(v.id);
    setTimeout(() => setCopied(''), 1600);
  }

  const busy = status === 'running' || status === 'waiting';
  useEffect(() => { if (onBusy) onBusy(busy); }, [busy, onBusy]);

  return (
    <section id="pipeline" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Live simulation</span>
          <h2>Generate today's batch</h2>
          <p>Press the button to watch one daily run: seven steps, three finished videos, nine scheduled posts. Nothing is actually posted.</p>
        </div>

        <div className="controls card">
          <button className="btn btn-primary btn-lg" onClick={run} disabled={busy}>
            {status === 'idle' ? "Generate today's batch" : busy ? 'Running...' : 'Generate a new batch'}
          </button>
          <div className="toggles">
            <label className="switch">
              <input type="checkbox" checked={humanReview} onChange={(e) => setHumanReview(e.target.checked)} disabled={busy} />
              <span className="slider" aria-hidden="true" />
              Human review before posting
            </label>
            <label className="switch">
              <input type="checkbox" checked={fast} onChange={(e) => setFast(e.target.checked)} />
              <span className="slider" aria-hidden="true" />
              Fast mode
            </label>
            {status !== 'idle' && (
              <button className="btn btn-ghost" onClick={reset}>Reset</button>
            )}
          </div>
        </div>

        <ol className="steps" aria-label="Pipeline steps">
          {STEPS.map((s, i) => {
            const st = i < stage ? 'done' : i === active ? (status === 'waiting' ? 'waiting' : 'running') : 'todo';
            return (
              <li key={s.id} className={`step step-${st}`}>
                <span className="step-dot">{st === 'done' ? '✓' : i + 1}</span>
                <span className="step-label">{s.label}</span>
              </li>
            );
          })}
        </ol>

        <div className="pipe-grid">
          <div className="log card">
            <div className="log-head">
              <span className="dots" aria-hidden="true"><i /><i /><i /></span>
              <span>pipeline.log</span>
              <span className={`badge badge-${status}`}>{status === 'waiting' ? 'awaiting review' : status}</span>
            </div>
            <div className="log-body" ref={logRef} aria-live="polite">
              {logs.length === 0 && <p className="log-empty">$ waiting for the daily trigger. Press "Generate today's batch".</p>}
              {logs.map((l) => (
                <p key={l.id} className={`log-line lv-${l.level}`}>
                  <span className="ts">{l.ts}</span>
                  <span className="tag">{l.step}</span>
                  <span>{l.msg}</span>
                </p>
              ))}
              {status === 'running' && <p className="log-line cursor">_</p>}
            </div>
            {status === 'waiting' && (
              <div className="review-bar">
                <span>3 videos rendered and waiting for your approval.</span>
                <button className="btn btn-primary" onClick={approve}>Approve all and schedule</button>
              </div>
            )}
          </div>

          <div className="videos">
            {videos.length === 0 ? (
              <div className="videos-empty card">
                <div className="ghost-phones" aria-hidden="true"><span /><span /><span /></div>
                <p>Your 3 videos for 7:00 AM, 12:30 PM and 7:00 PM will appear here.</p>
              </div>
            ) : (
              videos.map((v, i) => (
                <article key={v.id} className="video-card card">
                  <PhoneMock video={v} stage={stage} playing={playing[v.id] !== false} />
                  <div className="video-meta">
                    <div className="chips">
                      <span className="chip chip-accent">{v.slot.label} EAT</span>
                      <span className="chip">{PILLARS[v.pillar].label}</span>
                      <span className="chip">{v.duration}s</span>
                    </div>
                    <h3>{v.title}</h3>
                    {stage >= 6 ? (
                      <>
                        <p className="caption">{v.caption}</p>
                        <p className="hashtags">{v.hashtags.join(' ')}</p>
                        <div className="plat-row">
                          {PLATFORMS.map((p) => (
                            <span key={p.id} className="plat" style={{ '--pc': p.color }}>
                              <i />{p.short}{stage >= 7 ? ' · queued' : ''}
                            </span>
                          ))}
                        </div>
                        <dl className="specs">
                          <div><dt>Voice</dt><dd>{v.voice}</dd></div>
                          <div><dt>Music</dt><dd>{v.music}</dd></div>
                          <div><dt>Safety</dt><dd>{v.safety}/100</dd></div>
                        </dl>
                        <div className="card-actions">
                          <button className="btn btn-sm" onClick={() => setPlaying((p) => ({ ...p, [v.id]: p[v.id] === false }))}>
                            {playing[v.id] === false ? 'Play' : 'Pause'}
                          </button>
                          <button className="btn btn-sm" onClick={() => copyCaption(v)}>
                            {copied === v.id ? 'Copied' : 'Copy caption'}
                          </button>
                          <button className="btn btn-sm" onClick={() => reroll(i)} disabled={status !== 'done'}>
                            Swap topic
                          </button>
                        </div>
                      </>
                    ) : (
                      <p className="muted">In production: {STEPS[Math.min(stage, 6)].label.toLowerCase()}...</p>
                    )}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
