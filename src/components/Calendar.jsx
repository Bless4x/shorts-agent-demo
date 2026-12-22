import { useMemo, useState } from 'react';
import { PILLARS, PLATFORMS, SLOTS, buildWeek } from '../data.js';

const STATUS_LABEL = { posted: 'Posted', scheduled: 'Scheduled', failed: 'Failed · retry', retrying: 'Retrying' };

export default function Calendar({ batch }) {
  const initial = useMemo(() => buildWeek(), []);
  const [days, setDays] = useState(initial.days);
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  // Today's slots show the freshly generated batch when there is one.
  const view = useMemo(() => {
    if (!batch) return days;
    return days.map((d) =>
      d.isToday
        ? { ...d, slots: d.slots.map((s, i) => ({ ...s, title: batch[i]?.title || s.title, fresh: true })) }
        : d
    );
  }, [days, batch]);

  const counts = useMemo(() => {
    const c = { posted: 0, scheduled: 0, failed: 0 };
    view.forEach((d) => d.slots.forEach((s) => PLATFORMS.forEach((p) => {
      if (filter !== 'all' && filter !== p.id) return;
      const st = s.status[p.id];
      if (st === 'retrying') c.failed += 1;
      else c[st] += 1;
    })));
    return c;
  }, [view, filter]);

  function setStatus(keys, value) {
    setDays((prev) => prev.map((d) => ({
      ...d,
      slots: d.slots.map((s) => {
        const hit = keys.filter((k) => k.slot === s.key);
        if (!hit.length) return s;
        const status = { ...s.status };
        hit.forEach((k) => { status[k.plat] = value; });
        return { ...s, status };
      }),
    })));
  }

  function retry(keys) {
    if (!keys.length) return;
    setStatus(keys, 'retrying');
    setTimeout(() => setStatus(keys, 'posted'), 1200);
  }

  const failedKeys = [];
  view.forEach((d) => d.slots.forEach((s) => PLATFORMS.forEach((p) => {
    if (s.status[p.id] === 'failed') failedKeys.push({ slot: s.key, plat: p.id });
  })));

  const selectedSlot = selected && view.flatMap((d) => d.slots.map((s) => ({ ...s, day: d }))).find((s) => s.key === selected);
  const visiblePlatforms = PLATFORMS.filter((p) => filter === 'all' || filter === p.id);

  return (
    <section id="calendar" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Content calendar</span>
          <h2>This week, on autopilot</h2>
          <p>Three slots a day, picked for when Kenyan audiences scroll most. Click any slot for details or to retry a failed upload.</p>
        </div>

        <div className="cal-toolbar">
          <div className="seg" role="group" aria-label="Filter by platform">
            <button className={filter === 'all' ? 'on' : ''} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All platforms</button>
            {PLATFORMS.map((p) => (
              <button key={p.id} className={filter === p.id ? 'on' : ''} aria-pressed={filter === p.id} onClick={() => setFilter(p.id)}>
                {p.short}
              </button>
            ))}
          </div>
          <div className="cal-stats">
            <span className="st st-posted">{counts.posted} posted</span>
            <span className="st st-scheduled">{counts.scheduled} scheduled</span>
            <span className="st st-failed">{counts.failed} failed</span>
            <button className="btn btn-sm" onClick={() => retry(failedKeys)} disabled={!failedKeys.length}>
              Retry all failed
            </button>
          </div>
        </div>

        <div className="cal-scroll">
          <div className="cal-grid">
            <div className="cal-corner">EAT</div>
            {view.map((d) => (
              <div key={d.name} className={`cal-day ${d.isToday ? 'today' : ''}`}>
                <strong>{d.name}</strong>
                <span>{d.label}</span>
                {d.isToday && <em>Today</em>}
              </div>
            ))}
            {SLOTS.map((slot, si) => (
              <div className="cal-row" key={slot.id}>
                <div className="cal-time">
                  <strong>{slot.label}</strong>
                  <span>{slot.why}</span>
                </div>
                {view.map((d) => {
                  const s = d.slots[si];
                  return (
                    <button
                      key={s.key}
                      className={`cal-cell ${d.isToday ? 'today' : ''} ${selected === s.key ? 'sel' : ''} ${s.fresh ? 'fresh' : ''}`}
                      onClick={() => setSelected(selected === s.key ? null : s.key)}
                      aria-pressed={selected === s.key}
                      style={{ '--pc1': PILLARS[s.pillar].gradient[0] }}
                    >
                      <span className="cell-title">{s.title}</span>
                      <span className="cell-chips">
                        {visiblePlatforms.map((p) => (
                          <span key={p.id} className={`mini st-${s.status[p.id]}`} title={`${p.name}: ${STATUS_LABEL[s.status[p.id]]}`}>
                            {p.short}
                          </span>
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="legend">
          <span><i className="lg st-posted" />Posted</span>
          <span><i className="lg st-scheduled" />Scheduled</span>
          <span><i className="lg st-failed" />Failed · retry</span>
          {batch && <span><i className="lg fresh-dot" />From today's generated batch</span>}
        </div>

        {selectedSlot && (
          <div className="slot-detail card" role="region" aria-label="Slot details">
            <div className="slot-detail-head">
              <div>
                <span className="eyebrow">{selectedSlot.day.name} {selectedSlot.day.label} · {selectedSlot.slot.label} EAT</span>
                <h3>{selectedSlot.title}</h3>
                <p className="muted">{PILLARS[selectedSlot.pillar].label} · {selectedSlot.slot.why}</p>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => setSelected(null)}>Close</button>
            </div>
            <ul className="plat-status">
              {PLATFORMS.map((p) => {
                const st = selectedSlot.status[p.id];
                return (
                  <li key={p.id}>
                    <span className="plat" style={{ '--pc': p.color }}><i />{p.name}</span>
                    <span className={`chip-st st-${st}`}>{STATUS_LABEL[st]}</span>
                    {st === 'failed' && (
                      <button className="btn btn-sm btn-primary" onClick={() => retry([{ slot: selectedSlot.key, plat: p.id }])}>Retry now</button>
                    )}
                    {st === 'failed' && <small className="muted">Upload timed out. Auto-retry queued with back-off.</small>}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
