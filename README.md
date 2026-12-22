# ShortsPilot: Automated Short-Video Pipeline (Demo)

An interactive demo of a pipeline that plans, produces and schedules **3 short vertical videos a day** to **Instagram Reels, TikTok and YouTube Shorts**, with about zero manual edits. Content is aimed at an African audience: money tips, Nairobi tech and small business ideas.

> Demo with sample data. Nothing is posted, no APIs are called and no real video is generated. All data is made up and generated in code with a seeded random generator, so it is the same on every load.

## Features

- **Hero** with the outcome: 3 videos a day, 3 platforms, about 0 manual edits, with animated phone previews.
- **Generate today's batch**: an animated 7-step pipeline (Trend & topic pick, Script, Voiceover, Visuals, Captions, Render, Schedule) with a live, timestamped log, including brand-safety scores and a simulated rate-limit retry.
  - Produces 3 videos as 9:16 phone mockups with animated gradients, kinetic captions that cycle through the script, and a progress bar.
  - Each video shows title, caption, hashtags, voice, music and safety score, with Play/Pause, Copy caption and Swap topic actions.
  - Optional **human review** switch pauses the run after rendering until you approve. **Fast mode** speeds the simulation up.
- **Content calendar**: this week's grid (7:00 AM, 12:30 PM, 7:00 PM EAT) with per-platform status chips (Scheduled, Posted, Failed · retry), platform filter, slot details, and Retry now / Retry all failed. Today's slots pick up the batch you just generated.
- **Analytics**: 4 weeks of views, average watch % and follows per platform, with KPI tiles, weekly bar chart, daily line chart, platform toggles and a top-videos table.
- **Architecture and guardrails**: clickable diagram of the scheduler (cron), topic bank, LLM scripting, brand-safety checks, TTS, visuals library, ffmpeg render, optional human review, platform APIs and retry queue, each with its failure handling, plus guardrail cards and a sample cron/config.
- Responsive down to 360px, keyboard accessible, respects reduced-motion settings.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # preview the build
```

Stack: Vite 5, React 18, Recharts, plain CSS.

## Credits

Built by [Blessed Masai](https://blessedmasai.inkristdesigns.tech).
