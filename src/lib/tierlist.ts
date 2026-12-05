// The tier lists live on their own subdomain. In the build they sit under
// /app-tier-list/; worker.js serves that folder at the root of appreview.ugurucar.work.
export const TL_ORIGIN = 'https://appreview.ugurucar.work';
export const TL_NAME = 'App Tier List';
// Links between tier-list pages: root-relative on the subdomain, prefixed in `astro dev`.
export const tlHref = (p = '/') => (import.meta.env.DEV ? '/app-tier-list' : '') + p;
// Canonical URL for a page built at /app-tier-list/...
export const tlUrl = (buildPath: string) => TL_ORIGIN + (buildPath.replace(/^\/app-tier-list/, '') || '/');
export const catSlug = (c: string) => c.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
export const fmtDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
export const appCount = (l: { data: { tiers: { apps: unknown[] }[] } }) => l.data.tiers.reduce((n, t) => n + t.apps.length, 0);
export const topApp = (l: { data: { tiers: { tier: string; apps: { name: string }[] }[] } }) => l.data.tiers.find((t) => t.tier === 'S')?.apps[0]?.name;
export const appSlug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
// App icons from each app's App Store listing (public/tl/icons).
import { existsSync } from 'node:fs';
export const iconFor = (n: string) => (existsSync(`public/tl/icons/${appSlug(n)}.jpg`) ? `/tl/icons/${appSlug(n)}.jpg` : undefined);
// Lalami's own screenshots, shown in its section of every list.
export const LALAMI_SHOTS = [
  { src: '/tl/shots/lalami-today.webp', alt: 'Lalami Today screen with the daily practice plan' },
  { src: '/tl/shots/lalami-lesson.webp', alt: 'A Lalami breathing lesson with a diagram' },
  { src: '/tl/shots/lalami-sing.webp', alt: 'Live pitch line while singing a five-note scale in Lalami' },
  { src: '/tl/shots/lalami-results.webp', alt: 'Lalami results screen with a score of 89' },
  { src: '/tl/shots/lalami-coach.webp', alt: 'Lalami AI coach report after a unit' },
];
export const ogFor = (id: string) => `/og/tl/${id}.jpg`;

// Category hubs: order on the homepage and intro copy on each category page.
export const CATS: Record<string, { music?: boolean; related?: string[]; intro: string; faq: { q: string; a: string }[] }> = {
  Singing: { music: true, related: ['Karaoke', 'Music Tools', 'Music Production'], intro: 'Apps that teach you to sing: lessons, live pitch feedback, warm-ups and vocal coaching. Ranked on what helps a beginner improve, not on marketing.',
    faq: [{ q: 'What is the best app to learn to sing?', a: 'See the singing apps tier list on this page. Pick an app with a lesson path and live pitch feedback, not just a karaoke catalog.' },
          { q: 'Are singing apps worth it?', a: 'For the basics (pitch, breath, range, a daily habit) yes. For advanced technique or voice problems, add a human teacher.' }] },
  Karaoke: { music: true, related: ['Singing', 'Music Production'], intro: 'Karaoke apps for parties, TV, duets and kids. Ranked on song library, what is free, ads, scoring and how well they work on a TV.',
    faq: [{ q: 'What is the best karaoke app?', a: 'It depends on where you sing. For a TV and a party, pick one with Apple TV or casting support; for singing alone, look at the free version and scoring.' },
          { q: 'Is a karaoke app the same as a singing app?', a: 'No. Karaoke apps are for singing songs for fun. Singing apps teach technique with lessons and feedback.' }] },
  Guitar: { music: true, related: ['Music Tools', 'Drums & Strings', 'Piano'], intro: 'Guitar and ukulele apps: courses, tuners, chord and tab libraries. Ranked on feedback, free content, price and how fast a beginner gets playing.',
    faq: [{ q: 'Can you learn guitar with an app?', a: 'Yes, especially chords, strumming and first songs. Apps that listen to you through the mic give the most useful feedback.' },
          { q: 'Do I need a paid tuner app?', a: 'Usually not. Several free tuners are accurate enough for standard tuning; paid ones add alternate tunings and extras.' }] },
  Piano: { music: true, related: ['Music Tools', 'Guitar'], intro: 'Piano learning apps for beginners, free learners and digital piano owners. Ranked on feedback, MIDI support, free lessons and yearly price.',
    faq: [{ q: 'Can you learn piano with an app?', a: 'Yes, for reading notes, first songs and timing. A MIDI connection to a digital piano makes the feedback much more accurate.' },
          { q: 'Do piano apps work with a real piano?', a: 'Most listen through the microphone, so they work with acoustic pianos. MIDI support is better for digital pianos.' }] },
  'Drums & Strings': { music: true, related: ['Music Tools', 'Guitar'], intro: 'Apps for learning drums, violin and other instruments. Ranked on feedback, lesson structure, free content and price.',
    faq: [{ q: 'Can you learn drums with an app?', a: 'You can learn rhythms, rudiments and reading. Electronic drum kits with MIDI give apps the best feedback.' }] },
  'Music Tools': { music: true, related: ['Singing', 'Piano', 'Guitar'], intro: 'Practice tools for musicians: ear training, metronomes, music theory and sheet music readers. Ranked on depth, free features and price.',
    faq: [{ q: 'Which music tool should a beginner get first?', a: 'A metronome and an ear training app. Both are cheap or free and help every instrument, voice included.' }] },
  'Music Production': { music: true, related: ['Singing', 'Karaoke'], intro: 'Apps for recording vocals, making beats, DJing and producing music on iPhone and iPad. Ranked on features, sound library, export and price.',
    faq: [{ q: 'Can you make music on an iPhone?', a: 'Yes. Several apps record multitrack, add effects and export finished songs. Headphones and an external mic help a lot.' }] },
  'Music Listening': { related: ['Music Tools', 'Karaoke'], intro: 'Music streaming and player apps. Ranked on catalog, what the free plan allows, ads, offline listening and price.',
    faq: [{ q: 'What is the best free music app?', a: 'Free plans differ on ads, skips and offline play. See the free music apps list for what each one allows without paying.' }] },
  Education: { intro: 'Learning apps outside music, starting with languages. Ranked on what you learn for free, structure and price.', faq: [] },
  'Health & Wellness': { intro: 'Meditation, sleep and home workout apps. Ranked on free content, ads, price and how easy it is to build a habit.', faq: [] },
  Productivity: { intro: 'Apps that help you build habits and get things done. Ranked on core features, widgets, free tier and price.', faq: [] },
};
export const catOrder = (c: string) => { const i = Object.keys(CATS).indexOf(c); return i < 0 ? 99 : i; };
