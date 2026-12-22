// All data in this demo is made-up sample data, generated deterministically.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
const between = (rng, min, max) => min + rng() * (max - min);

export const CHANNEL = '@kesho.daily';

export const PLATFORMS = [
  { id: 'ig', name: 'Instagram Reels', short: 'Reels', color: '#e86bff' },
  { id: 'tt', name: 'TikTok', short: 'TikTok', color: '#2ee6d6' },
  { id: 'yt', name: 'YouTube Shorts', short: 'Shorts', color: '#ffc53d' },
];

export const PILLARS = {
  money: { label: 'Money tips', gradient: ['#ff4d2e', '#7a1fa2'] },
  tech: { label: 'Nairobi tech', gradient: ['#1fb6ff', '#5b21b6'] },
  business: { label: 'Small business ideas', gradient: ['#f59e0b', '#be123c'] },
};

export const SLOTS = [
  { id: 's1', time: '07:00', hour: 7, minute: 0, label: '7:00 AM', pillar: 'money', why: 'Morning commute scroll' },
  { id: 's2', time: '12:30', hour: 12, minute: 30, label: '12:30 PM', pillar: 'tech', why: 'Lunch break peak' },
  { id: 's3', time: '19:00', hour: 19, minute: 0, label: '7:00 PM', pillar: 'business', why: 'Evening prime time' },
];

export const TOPICS = [
  // Money tips
  {
    pillar: 'money',
    title: 'The 50/30/20 rule on a KES 40k salary',
    lines: ['Earning KES 40,000?', 'KES 20,000 for needs: rent, food, fare', 'KES 12,000 for wants, guilt-free', 'KES 8,000 to savings, first', 'Automate it the day salary lands'],
    hashtags: ['#MoneyTipsKE', '#Budgeting', '#PersonalFinance', '#Nairobi'],
  },
  {
    pillar: 'money',
    title: 'The M-Pesa savings hack: lock it before you see it',
    lines: ['Salary lands. Money vanishes.', 'Move 10% out the same hour', 'Use a locked savings goal', 'Out of sight, out of spend', 'Small amount. Every month. Wins.'],
    hashtags: ['#MPesa', '#SavingsChallenge', '#MoneyTipsKE', '#Kenya'],
  },
  {
    pillar: 'money',
    title: 'Money market funds explained in 30 seconds',
    lines: ['Savings account paying almost nothing?', 'A money market fund pools your cash', 'It buys short, low-risk paper', 'Interest accrues daily', 'Compare fees before you join'],
    hashtags: ['#MMF', '#InvestingKE', '#PersonalFinance', '#WealthBuilding'],
  },
  {
    pillar: 'money',
    title: 'Chama 2.0: run your group like a business',
    lines: ['Your chama has idle cash?', 'Write a simple constitution', 'Record every contribution digitally', 'Invest by vote, not by vibes', 'Audit quarterly. Trust grows.'],
    hashtags: ['#Chama', '#InvestmentGroup', '#MoneyTipsKE', '#Africa'],
  },
  {
    pillar: 'money',
    title: 'Emergency fund: how much is enough?',
    lines: ['One hospital bill can wipe you out', 'Target 3 to 6 months of expenses', 'Start with just one month', 'Keep it liquid, not in your wallet', 'Then invest the rest'],
    hashtags: ['#EmergencyFund', '#FinancialFreedom', '#MoneyTipsKE', '#Kenya'],
  },
  {
    pillar: 'money',
    title: 'Break the overdraft loop in 60 days',
    lines: ['Borrowing to the next payday?', 'Every top-up carries a daily fee', 'List what triggers the borrowing', 'Build a KES 2,000 buffer first', 'Break the loop in 60 days'],
    hashtags: ['#DebtFree', '#MoneyTipsKE', '#Budgeting', '#Nairobi'],
  },
  // Nairobi tech
  {
    pillar: 'tech',
    title: '5 free tools every Nairobi freelancer needs',
    lines: ['Freelancing from Nairobi?', 'A free invoicing tool', 'A shared calendar for clients', 'Cloud backup for every file', 'And a portfolio link in your bio'],
    hashtags: ['#NairobiTech', '#Freelancing', '#RemoteWork', '#Kenya'],
  },
  {
    pillar: 'tech',
    title: 'How Kenyan developers land remote roles',
    lines: ['Remote salary, Nairobi rent', 'Ship 3 public projects', 'Write about what you built', 'Apply in your overlap hours', 'Follow up. Politely. Always.'],
    hashtags: ['#SiliconSavannah', '#RemoteJobs', '#DevsInKenya', '#NairobiTech'],
  },
  {
    pillar: 'tech',
    title: 'M-Pesa payments API 101 for small shops',
    lines: ['Still screenshotting M-Pesa messages?', 'A payments API confirms instantly', 'STK push: customer just enters PIN', 'Your till reconciles itself', 'Start in the sandbox, free'],
    hashtags: ['#Fintech', '#MPesa', '#NairobiTech', '#BuildInPublic'],
  },
  {
    pillar: 'tech',
    title: 'Learn data analysis with just a spreadsheet',
    lines: ['No laptop budget for fancy tools?', 'Start with pivot tables', 'Then lookups and clean data', 'Build one dashboard a week', 'Post it. Get hired.'],
    hashtags: ['#DataAnalysis', '#TechSkills', '#NairobiTech', '#Upskill'],
  },
  {
    pillar: 'tech',
    title: 'Why Nairobi is called the Silicon Savannah',
    lines: ['Mobile money started here', 'Hubs and co-working everywhere', 'Startups solving local problems', 'Global investors are watching', 'Your idea could be next'],
    hashtags: ['#SiliconSavannah', '#StartupsKE', '#AfricaTech', '#Nairobi'],
  },
  {
    pillar: 'tech',
    title: 'Automate your WhatsApp business replies',
    lines: ['Answering the same question 50 times?', 'Set a greeting message', 'Save quick replies for prices', 'Add a product catalogue', 'Reply in seconds, not hours'],
    hashtags: ['#SmallBusinessTech', '#WhatsAppBusiness', '#NairobiTech', '#Productivity'],
  },
  // Small business ideas
  {
    pillar: 'business',
    title: 'Start a car-wash with under KES 50k',
    lines: ['Pressure washer: about KES 25k', 'Water source and a good spot', 'Branded towels, clean uniforms', 'Loyalty card: 5th wash free', 'Profit from week one'],
    hashtags: ['#SmallBusinessKE', '#SideHustle', '#Entrepreneur', '#Kenya'],
  },
  {
    pillar: 'business',
    title: 'Weekend laundry pickup for busy estates',
    lines: ['Busy professionals hate laundry day', 'Pick up Friday, return Sunday', 'Charge per kilo, pay by M-Pesa', 'Start with one estate WhatsApp group', 'Scale with a second machine'],
    hashtags: ['#SideHustle', '#SmallBusinessKE', '#Nairobi', '#ServiceBusiness'],
  },
  {
    pillar: 'business',
    title: 'Mitumba: how to pick a winning bale',
    lines: ['Not all bales are equal', 'Know your buyer before you buy', 'Grade A costs more, sells faster', 'Sort, steam and photograph', 'Sell online and on the street'],
    hashtags: ['#Mitumba', '#SmallBusinessKE', '#Fashion', '#Entrepreneur'],
  },
  {
    pillar: 'business',
    title: 'Grow microgreens and sell to restaurants',
    lines: ['Harvest in about 10 days', 'Grow in trays on a balcony', 'Chefs pay premium for fresh', 'Deliver twice a week', 'A small space, a real income'],
    hashtags: ['#Agribusiness', '#UrbanFarming', '#SmallBusinessKE', '#Kenya'],
  },
  {
    pillar: 'business',
    title: 'Turn your phone into a design and print shop',
    lines: ['Every event needs posters', 'Design on your phone', 'Partner with a local printer', 'Sell bundles to churches and schools', 'Repeat customers, every month'],
    hashtags: ['#CreativeBusiness', '#SideHustle', '#SmallBusinessKE', '#Mombasa'],
  },
  {
    pillar: 'business',
    title: 'Run a profitable snack kiosk: the real math',
    lines: ['Sell 200 snacks a day at KES 30', 'Cost per unit about KES 18', 'That is KES 2,400 gross a day', 'Rent and permit come first', 'Track every shilling, daily'],
    hashtags: ['#SmallBusinessKE', '#Kisumu', '#Entrepreneur', '#Hustle'],
  },
];

const VOICES = ['Warm female, Kenyan English', 'Calm male, Kenyan English', 'Energetic female, Kenyan English', 'Deep male, Kenyan English'];
const MUSIC = ['Afro-house, 118 bpm', 'Amapiano, 112 bpm', 'Lo-fi Afrobeat, 96 bpm', 'Gengetone instrumental, 124 bpm'];
const TRENDS = ['payday week', 'back-to-school costs', 'fuel price update', 'end-month budgeting', 'new tech hub opening', 'weekend hustle ideas'];

const CAPTION_PILLAR = { money: 'money tips', tech: 'Nairobi tech', business: 'small business ideas' };
const endPunct = (s) => (/[.?!]$/.test(s) ? s : `${s}.`);

function captionFor(topic) {
  return `${endPunct(topic.title)} ${endPunct(topic.lines[0])} Save this for later and follow ${CHANNEL} for daily ${CAPTION_PILLAR[topic.pillar]}.`;
}

function buildVideo(rng, topic, slot, index) {
  const lineSec = 1.8;
  const duration = Math.round(topic.lines.length * lineSec * 3 + between(rng, 2, 9));
  return {
    id: `${slot.id}-${index}-${Math.floor(rng() * 1e6)}`,
    slot,
    pillar: topic.pillar,
    title: topic.title,
    lines: topic.lines,
    hashtags: topic.hashtags,
    caption: captionFor(topic),
    duration,
    voice: pick(rng, VOICES),
    music: pick(rng, MUSIC),
    clips: 5 + Math.floor(rng() * 5),
    trend: pick(rng, TRENDS),
    trendScore: Math.round(between(rng, 71, 97)),
    safety: Math.round(between(rng, 94, 100)),
    hue: Math.round(between(rng, -25, 25)),
    likes: Math.round(between(rng, 1.2, 9.8) * 10) / 10,
    comments: Math.round(between(rng, 40, 420)),
  };
}

// A batch = 3 videos, one per daily slot, one per content pillar.
export function generateBatch(batchNo) {
  const rng = mulberry32(9001 + batchNo * 7919);
  const videos = SLOTS.map((slot, i) => {
    const pool = TOPICS.filter((t) => t.pillar === slot.pillar);
    const topic = pool[(batchNo + Math.floor(rng() * pool.length)) % pool.length];
    return buildVideo(rng, topic, slot, i);
  });
  return { batchNo, videos };
}

// Swap a single video for another topic in the same pillar.
export function rerollVideo(video, salt) {
  const rng = mulberry32(31337 + salt * 104729);
  const pool = TOPICS.filter((t) => t.pillar === video.pillar && t.title !== video.title);
  return buildVideo(rng, pick(rng, pool), video.slot, salt);
}

export const STEPS = [
  { id: 'topic', label: 'Trend & topic pick', short: 'Topic' },
  { id: 'script', label: 'Script', short: 'Script' },
  { id: 'voice', label: 'Voiceover', short: 'Voice' },
  { id: 'visuals', label: 'Visuals', short: 'Visuals' },
  { id: 'captions', label: 'Captions', short: 'Captions' },
  { id: 'render', label: 'Render', short: 'Render' },
  { id: 'schedule', label: 'Schedule', short: 'Schedule' },
];

// Log lines for each pipeline step. level: info | ok | warn
export function stepLogs(stepIndex, batch, opts) {
  const v = batch.videos;
  const rng = mulberry32(777 + batch.batchNo * 13 + stepIndex);
  switch (STEPS[stepIndex].id) {
    case 'topic':
      return [
        { level: 'info', msg: 'cron fired: daily-batch (04:00 EAT)' },
        { level: 'info', msg: `Scanning trend signals: "${v[0].trend}", "${v[1].trend}"` },
        { level: 'info', msg: `Topic bank: ${TOPICS.length} topics, 3 pillars, de-duplicating last 14 days` },
        ...v.map((x) => ({ level: 'ok', msg: `${x.slot.label} · ${PILLARS[x.pillar].label}: "${x.title}" (score ${x.trendScore})` })),
      ];
    case 'script':
      return [
        { level: 'info', msg: 'LLM drafting hook + 5 beats + call to action per video' },
        ...v.map((x) => ({ level: 'ok', msg: `Script ready: ${x.lines.length} beats, ~${x.duration}s, hook "${x.lines[0]}"` })),
        { level: 'info', msg: 'Fact check: figures flagged for review = 0' },
      ];
    case 'voice':
      return [
        ...v.map((x) => ({ level: 'ok', msg: `TTS: "${x.voice}" · ${x.duration}s · loudness -14 LUFS` })),
        { level: 'info', msg: 'Pronunciation dictionary applied (M-Pesa, chama, mitumba)' },
      ];
    case 'visuals':
      return [
        ...v.map((x) => ({ level: 'ok', msg: `Visuals: ${x.clips} clips matched to beats · music "${x.music}"` })),
        { level: 'info', msg: 'Imagery filter: African people and places only, licensed sources' },
      ];
    case 'captions':
      return [
        { level: 'info', msg: 'Word-level timestamps aligned to voiceover' },
        { level: 'ok', msg: 'Kinetic captions styled: max 6 words per line, safe zones respected' },
        { level: 'info', msg: 'Brand-safety check: claims, profanity, medical and financial advice rules' },
        ...v.map((x) => ({ level: 'ok', msg: `Safety score ${x.safety}/100 · "${x.title.slice(0, 38)}..." passed` })),
      ];
    case 'render':
      return [
        { level: 'info', msg: 'ffmpeg: 1080x1920 · 30fps · H.264 · AAC 192k' },
        ...v.map((x) => ({ level: 'ok', msg: `Rendered ${x.slot.id}.mp4 (${(x.duration * 0.42 + rng() * 2).toFixed(1)} MB) in ${(3 + rng() * 6).toFixed(1)}s` })),
        ...(opts.humanReview ? [{ level: 'warn', msg: 'Human review is ON: waiting for approval before scheduling' }] : []),
      ];
    case 'schedule': {
      const failIdx = Math.floor(rng() * 3);
      const failPlat = PLATFORMS[Math.floor(rng() * 3)];
      const out = [];
      v.forEach((x, i) => {
        if (i === failIdx) {
          out.push({ level: 'warn', msg: `${failPlat.name} upload for ${x.slot.label} returned 429 (rate limit). Retry 1/3 in 30s` });
          out.push({ level: 'ok', msg: `${failPlat.name} retry succeeded for ${x.slot.label}` });
        }
        out.push({ level: 'ok', msg: `Scheduled ${x.slot.label} EAT on Reels, TikTok, Shorts` });
      });
      out.push({ level: 'ok', msg: 'Batch complete: 3 videos x 3 platforms = 9 posts queued. Manual edits: 0' });
      return out;
    }
    default:
      return [];
  }
}

// ---------- Content calendar ----------

const EAT_OFFSET = 3 * 60 * 60 * 1000;

export function nowEAT() {
  return new Date(Date.now() + EAT_OFFSET); // read with getUTC* methods
}

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function buildWeek() {
  const now = nowEAT();
  const dow = (now.getUTCDay() + 6) % 7; // Monday = 0
  const monday = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - dow);
  const weekSeed = Math.floor(monday / 86400000);
  const rng = mulberry32(weekSeed);
  // Rotate through each pillar's topics from a seeded start, so a topic never repeats on consecutive days.
  const starts = SLOTS.map(() => Math.floor(rng() * 6));
  const days = DAY_NAMES.map((name, d) => {
    const date = new Date(monday + d * 86400000);
    const slots = SLOTS.map((slot, si) => {
      const at = monday + d * 86400000 + (slot.hour * 60 + slot.minute) * 60000;
      const past = at <= now.getTime();
      const pool = TOPICS.filter((t) => t.pillar === slot.pillar);
      const topic = pool[(starts[si] + d) % pool.length];
      const status = {};
      PLATFORMS.forEach((p) => {
        const r = rng();
        status[p.id] = past ? (r < 0.08 ? 'failed' : 'posted') : 'scheduled';
      });
      return { key: `${d}-${slot.id}`, slot, title: topic.title, pillar: slot.pillar, status, at };
    });
    return {
      name,
      label: `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}`,
      isToday: d === dow,
      slots,
    };
  });
  return { days, todayIndex: dow };
}

// ---------- Analytics (4 weeks) ----------

export function buildAnalytics() {
  const rng = mulberry32(2026);
  const base = { ig: 3800, tt: 7200, yt: 2600 };
  const growth = { ig: 0.034, tt: 0.041, yt: 0.047 };
  const watch = { ig: 58, tt: 64, yt: 52 };
  const followRate = { ig: 0.011, tt: 0.008, yt: 0.014 };
  const days = [];
  for (let i = 0; i < 28; i++) {
    const row = { day: i + 1, label: `D${i + 1}`, week: Math.floor(i / 7) + 1 };
    const weekend = i % 7 >= 5 ? 1.18 : 1;
    PLATFORMS.forEach(({ id }) => {
      const views = Math.round(base[id] * Math.pow(1 + growth[id], i) * weekend * between(rng, 0.78, 1.25));
      row[`${id}_views`] = views;
      row[`${id}_watch`] = Math.round((watch[id] + i * 0.18 + between(rng, -4, 4)) * 10) / 10;
      row[`${id}_follows`] = Math.round(views * followRate[id] * between(rng, 0.7, 1.3));
    });
    days.push(row);
  }
  const weeks = [1, 2, 3, 4].map((w) => {
    const rows = days.filter((d) => d.week === w);
    const out = { label: `Week ${w}` };
    PLATFORMS.forEach(({ id }) => {
      out[`${id}_views`] = rows.reduce((s, r) => s + r[`${id}_views`], 0);
      out[`${id}_follows`] = rows.reduce((s, r) => s + r[`${id}_follows`], 0);
      out[`${id}_watch`] = Math.round((rows.reduce((s, r) => s + r[`${id}_watch`], 0) / rows.length) * 10) / 10;
    });
    return out;
  });
  const top = TOPICS.map((t, i) => {
    const r = mulberry32(500 + i);
    const views = Math.round(between(r, 18000, 140000));
    return {
      title: t.title,
      pillar: t.pillar,
      platform: PLATFORMS[Math.floor(r() * 3)],
      views,
      watch: Math.round(between(r, 48, 82)),
      follows: Math.round(views * between(r, 0.006, 0.016)),
    };
  })
    .sort((a, b) => b.views - a.views)
    .slice(0, 6);
  return { days, weeks, top };
}

// ---------- Architecture ----------

export const ARCH_NODES = [
  { id: 'cron', name: 'Scheduler (cron)', tech: 'cron · 04:00 EAT daily', group: 'Plan', desc: 'Kicks off one batch a day, early enough to finish rendering before the 7:00 AM slot. Jobs are idempotent: a re-run never double-posts.', fail: 'Missed run alerts after 15 minutes; next run catches up.' },
  { id: 'bank', name: 'Topic bank + trends', tech: 'Spreadsheet / DB · trend signals', group: 'Plan', desc: 'Curated topics in three pillars (money, Nairobi tech, small business), scored against trending searches and de-duplicated over 14 days.', fail: 'Falls back to evergreen topics if trend data is unavailable.' },
  { id: 'llm', name: 'LLM scripting', tech: 'Prompt templates · JSON output', group: 'Create', desc: 'Writes a hook, 5 beats and a call to action per video, in a fixed JSON shape so every later step can rely on it.', fail: 'Schema validation; invalid output is regenerated up to 2 times.' },
  { id: 'safety', name: 'Brand-safety checks', tech: 'Rules + classifier', group: 'Guard', desc: 'Blocks profanity, unverified claims, guaranteed-returns language, medical advice and off-brand topics. Scores each script out of 100.', fail: 'Below threshold: video is held for human review, never auto-posted.' },
  { id: 'tts', name: 'Text-to-speech', tech: 'Neural TTS · Kenyan English', group: 'Create', desc: 'Generates voiceover with a custom pronunciation dictionary for local words, normalised to -14 LUFS.', fail: 'Secondary voice provider on error.' },
  { id: 'visuals', name: 'Visuals library', tech: 'Licensed stock + AI b-roll', group: 'Create', desc: 'Matches clips to each script beat by keywords. Imagery must show African people and places.', fail: 'Gradient + kinetic-type template if no clip matches.' },
  { id: 'render', name: 'ffmpeg render', tech: '1080x1920 · H.264 · burned captions', group: 'Create', desc: 'Stitches clips, voice, music and word-timed captions into a 9:16 MP4 that respects each platform safe zone.', fail: 'Render is retried once, then flagged in the daily report.' },
  { id: 'review', name: 'Human review (optional)', tech: 'Approve / edit / reject', group: 'Guard', desc: 'When switched on, the batch waits for a one-tap approval before scheduling. Off by default once trust is built.', fail: 'Unapproved videos simply do not post.' },
  { id: 'apis', name: 'Platform APIs', tech: 'Reels · TikTok · Shorts', group: 'Publish', desc: 'Uploads with platform-specific captions and hashtags, scheduled for 7:00 AM, 12:30 PM and 7:00 PM EAT.', fail: 'Exponential back-off retries (30s, 2m, 10m) on rate limits.' },
  { id: 'monitor', name: 'Retry queue + report', tech: 'Queue · daily summary', group: 'Publish', desc: 'Tracks every post status, retries failures and sends a daily summary with views, watch time and follows.', fail: 'After 3 failed retries, alerts a human with the file ready to post manually.' },
];

export const GUARDRAILS = [
  { title: 'Brand safety first', text: 'Every script is scored. Anything under the threshold is held, not posted.' },
  { title: 'No financial promises', text: 'Phrases like "guaranteed returns" are blocked; money videos carry an education-only line.' },
  { title: 'Idempotent posting', text: 'Each post has a unique key, so retries can never create duplicates.' },
  { title: 'Rate-limit aware', text: 'Back-off retries and spaced uploads keep accounts in good standing.' },
  { title: 'Human in the loop', text: 'One switch turns on approval before scheduling, for sensitive weeks.' },
  { title: 'Representation', text: 'Visual library is filtered for African people, places and contexts.' },
];
