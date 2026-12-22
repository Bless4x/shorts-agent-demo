import { useMemo, useState } from 'react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line,
} from 'recharts';
import { PILLARS, PLATFORMS, buildAnalytics } from '../data.js';

const METRICS = [
  { id: 'views', label: 'Views', fmt: (n) => fmtK(n) },
  { id: 'watch', label: 'Avg watch %', fmt: (n) => `${n}%` },
  { id: 'follows', label: 'Follows', fmt: (n) => fmtK(n) },
];

function fmtK(n) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}k`;
  return String(Math.round(n));
}

const tooltipStyle = {
  background: '#17171c', border: '1px solid #2c2c35', borderRadius: 10, color: '#f4f4f6', fontSize: 13,
};

export default function Analytics() {
  const data = useMemo(() => buildAnalytics(), []);
  const [metric, setMetric] = useState('views');
  const [active, setActive] = useState(() => new Set(PLATFORMS.map((p) => p.id)));
  const m = METRICS.find((x) => x.id === metric);
  const shown = PLATFORMS.filter((p) => active.has(p.id));

  function toggle(id) {
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(id)) { if (next.size > 1) next.delete(id); } else next.add(id);
      return next;
    });
  }

  const kpis = useMemo(() => {
    const sum = (key) => data.days.reduce((s, d) => s + shown.reduce((a, p) => a + d[`${p.id}_${key}`], 0), 0);
    const views = sum('views');
    const follows = sum('follows');
    const watch = data.days.reduce((s, d) => s + shown.reduce((a, p) => a + d[`${p.id}_watch`], 0), 0) / (data.days.length * shown.length);
    const w1 = data.weeks[0];
    const w4 = data.weeks[3];
    const v1 = shown.reduce((a, p) => a + w1[`${p.id}_views`], 0);
    const v4 = shown.reduce((a, p) => a + w4[`${p.id}_views`], 0);
    return { views, follows, watch: watch.toFixed(1), growth: Math.round(((v4 - v1) / v1) * 100), posts: 84 * shown.length };
  }, [data, shown]);

  return (
    <section id="analytics" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Analytics</span>
          <h2>Four weeks of results</h2>
          <p>Sample performance across the three platforms. Toggle platforms and switch metrics to explore.</p>
        </div>

        <div className="an-toolbar">
          <div className="seg" role="group" aria-label="Metric">
            {METRICS.map((x) => (
              <button key={x.id} className={metric === x.id ? 'on' : ''} aria-pressed={metric === x.id} onClick={() => setMetric(x.id)}>
                {x.label}
              </button>
            ))}
          </div>
          <div className="plat-toggles" role="group" aria-label="Platforms">
            {PLATFORMS.map((p) => (
              <button
                key={p.id}
                className={`plat-toggle ${active.has(p.id) ? 'on' : ''}`}
                style={{ '--pc': p.color }}
                aria-pressed={active.has(p.id)}
                onClick={() => toggle(p.id)}
              >
                <i />{p.short}
              </button>
            ))}
          </div>
        </div>

        <div className="kpis">
          <div className="kpi card"><span>Total views</span><strong>{fmtK(kpis.views)}</strong><small className={kpis.growth >= 0 ? 'up' : 'down'}>{kpis.growth >= 0 ? '+' : ''}{kpis.growth}% week 1 to 4</small></div>
          <div className="kpi card"><span>Avg watch</span><strong>{kpis.watch}%</strong><small>of each video watched</small></div>
          <div className="kpi card"><span>New follows</span><strong>{fmtK(kpis.follows)}</strong><small>across selected platforms</small></div>
          <div className="kpi card"><span>Posts published</span><strong>{kpis.posts}</strong><small>3 a day × 28 days × {shown.length} platform{shown.length > 1 ? 's' : ''}</small></div>
        </div>

        <div className="charts">
          <div className="chart card">
            <h3>{m.label} by week</h3>
            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.weeks} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                  <CartesianGrid stroke="#26262e" vertical={false} />
                  <XAxis dataKey="label" stroke="#8b8b96" tickLine={false} axisLine={false} fontSize={12} />
                  <YAxis stroke="#8b8b96" tickLine={false} axisLine={false} fontSize={12} tickFormatter={m.fmt}
                    domain={metric === 'watch' ? [0, 100] : [0, 'auto']} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} formatter={(v) => m.fmt(v)} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  {shown.map((p) => (
                    <Bar key={p.id} dataKey={`${p.id}_${metric}`} name={p.short} fill={p.color} radius={[5, 5, 0, 0]} maxBarSize={28} />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="chart card">
            <h3>Daily {m.label.toLowerCase()}</h3>
            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.days} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                  <CartesianGrid stroke="#26262e" vertical={false} />
                  <XAxis dataKey="label" stroke="#8b8b96" tickLine={false} axisLine={false} fontSize={12} interval={6} />
                  <YAxis stroke="#8b8b96" tickLine={false} axisLine={false} fontSize={12} tickFormatter={m.fmt}
                    domain={metric === 'watch' ? [30, 90] : [0, 'auto']} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => m.fmt(v)} labelFormatter={(l) => `Day ${String(l).slice(1)}`} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  {shown.map((p) => (
                    <Line key={p.id} type="monotone" dataKey={`${p.id}_${metric}`} name={p.short} stroke={p.color} strokeWidth={2.2} dot={false} activeDot={{ r: 4 }} />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="card top-videos">
          <h3>Top videos, last 28 days</h3>
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th scope="col">Video</th><th scope="col">Pillar</th><th scope="col">Best platform</th><th scope="col" className="num">Views</th><th scope="col" className="num">Watch %</th><th scope="col" className="num">Follows</th></tr>
              </thead>
              <tbody>
                {data.top.map((r) => (
                  <tr key={r.title}>
                    <td>{r.title}</td>
                    <td><span className="chip">{PILLARS[r.pillar].label}</span></td>
                    <td><span className="plat" style={{ '--pc': r.platform.color }}><i />{r.platform.short}</span></td>
                    <td className="num">{fmtK(r.views)}</td>
                    <td className="num">{r.watch}%</td>
                    <td className="num">{fmtK(r.follows)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
