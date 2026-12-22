import { useEffect, useState } from 'react';
import { CHANNEL, PILLARS } from '../data.js';

const LINE_SEC = 1.8;

function Icon({ d }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

const HEART = 'M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.3 1.1 4.1 2.3h3C14.3 6.1 15.6 5 17.6 5 21 5 23.1 8.4 21.6 11.8 19.5 16.4 12 21 12 21z';
const BUBBLE = 'M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z';
const SHARE = 'M14 4l7 7-7 7v-4c-5 0-8.5 1.6-11 5 1-5 4-10 11-11V4z';

// 9:16 phone mockup with an animated gradient and kinetic captions.
// stage: number of completed pipeline steps (0-7). Plays once rendered (stage >= 6).
export default function PhoneMock({ video, stage = 7, playing = true, compact = false }) {
  const [t, setT] = useState(0);
  const rendered = stage >= 6;
  const total = video ? video.lines.length * LINE_SEC : 1;

  useEffect(() => {
    setT(0);
  }, [video?.id]);

  useEffect(() => {
    if (!rendered || !playing) return undefined;
    const id = setInterval(() => setT((x) => (x + 0.1) % total), 100);
    return () => clearInterval(id);
  }, [rendered, playing, total]);

  if (!video) return null;
  const [c1, c2] = PILLARS[video.pillar].gradient;
  const lineIdx = Math.floor(t / LINE_SEC) % video.lines.length;
  const line = video.lines[lineIdx];
  const words = line.split(' ');
  const progress = (t / total) * 100;

  const stageText = ['Picking topic', 'Writing script', 'Recording voice', 'Matching visuals', 'Timing captions', 'Rendering', 'Ready'][Math.min(stage, 6)];

  return (
    <div className={`phone ${compact ? 'phone-compact' : ''}`} aria-label={`Video preview: ${video.title}`} role="img">
      <div className="phone-notch" />
      <div
        className={`phone-screen ${rendered && playing ? 'is-playing' : ''}`}
        style={{ '--c1': c1, '--c2': c2, filter: `hue-rotate(${video.hue}deg)` }}
      >
        <div className="phone-blob b1" />
        <div className="phone-blob b2" />
        {rendered ? (
          <>
            <div className="phone-top">
              <span className="phone-pill">{PILLARS[video.pillar].label}</span>
              <span className="phone-time">{Math.round((t / total) * video.duration)}s / {video.duration}s</span>
            </div>
            <div className="kinetic" key={`${video.id}-${lineIdx}`}>
              {words.map((w, i) => (
                <span key={i} style={{ animationDelay: `${i * 0.09}s` }} className={i === words.length - 1 ? 'hl' : ''}>
                  {w}{' '}
                </span>
              ))}
            </div>
            <div className="phone-side">
              <div><Icon d={HEART} /><small>{video.likes}k</small></div>
              <div><Icon d={BUBBLE} /><small>{video.comments}</small></div>
              <div><Icon d={SHARE} /><small>Share</small></div>
            </div>
            <div className="phone-bottom">
              <strong>{CHANNEL}</strong>
              <p>{video.title}</p>
              <p className="phone-tags">{video.hashtags.slice(0, 3).join(' ')}</p>
            </div>
            <div className="phone-progress"><span style={{ width: `${progress}%` }} /></div>
          </>
        ) : (
          <div className="phone-building">
            <div className="spinner" aria-hidden="true" />
            <strong>{stageText}</strong>
            <div className="build-bar"><span style={{ width: `${(stage / 6) * 100}%` }} /></div>
            {stage >= 2 && <p className="build-hook">"{video.lines[0]}"</p>}
          </div>
        )}
      </div>
    </div>
  );
}
