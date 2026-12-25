/**
 * Crisp, scalable HTML/CSS UI mockups for Tarun Kumar's phone and browser previews.
 * Reuses the exact existing .mock-ph and .mock-br visual classes untouched.
 */

const PHONE_THEMES = {
  nexus: {
    css: 'deals',
    top: 'Nexus Store', pill: 'LIVE', search: 'Search drops, tech, gear…',
    title: 'Shop faster.', sub: 'React + TypeScript + Motion',
    chips: ['⚡', '🛍', '✨', '📦'],
    cards: [['🎧', 'Studio Pods', '₹4,990'], ['⌚', 'Pulse Watch', '₹7,490']],
    bar: ['2 items · ₹12,480', 'Checkout →'],
  },
  nile: {
    css: 'scan',
    top: 'Nile Music', pill: 'HI-FI', search: 'Search tracks, artists, lyrics…',
    title: 'Ad-free audio', sub: '10-band EQ · Synced lyrics',
    chips: ['🎵', '🎛', '💬', '⬇'],
    cards: [['EQ', '10-Band DSP', 'Live'], ['APK', 'Android App', 'Direct']],
    bar: ['Now Playing', 'Open EQ →'],
  },
  gym: {
    css: 'fresh',
    top: 'GymMate', pill: 'FIT', search: 'Search workouts, plans…',
    title: 'Train smarter', sub: 'Responsive fitness web app',
    chips: ['💪', '🏃', '🔥', '⏱'],
    cards: [['Push', 'Upper Split', '45 min'], ['Core', 'HIIT Flow', '20 min']],
    bar: ['Today: 4 sets', 'Start →'],
  },
  sketch: {
    css: 'grocery',
    top: 'Sketchboard', pill: 'DRAW', search: 'Shapes, arrows, labels…',
    title: 'Infinite canvas', sub: 'Excalidraw-inspired board',
    chips: ['▢', '○', '→', 'T'],
    cards: [['Flow', 'Wireframe', 'Auto'], ['Note', 'Diagram', 'Export']],
    bar: ['Canvas Ready', 'Draw →'],
  },
  clinic: {
    css: 'partner',
    top: 'SmileCare', pill: 'BOOK', search: 'Dental care & checkups…',
    title: 'Book in 30 sec', sub: 'Clean, trust-first medical UI',
    chips: ['🦷', '✓', '📅', '💬'],
    cards: [['Clean', 'Checkup', '₹500'], ['Care', 'Consultation', 'Free']],
    bar: ['Next slot · 4 PM', 'Reserve →'],
  },
  hotel: {
    css: 'luxury',
    top: 'Hotel Manager', pill: 'STAY', search: 'Rooms, suites, amenities…',
    title: 'Rooms & stays', sub: 'Clear booking presentation',
    chips: ['🛏', '✨', '🍽', '📍'],
    cards: [['Suite', 'Deluxe King', '₹4,200'], ['View', 'Balcony', '₹5,800']],
    bar: ['2 nights available', 'Book →'],
  },
  scam: {
    css: 'vendor',
    top: 'ScamShield', pill: 'SAFE', search: 'Check suspicious number…',
    title: 'Stay protected', sub: 'Hindi-first scam call alerts',
    chips: ['🛡', '📞', '⚠', '✓'],
    cards: [['Scan', 'Number Check', 'Live'], ['Built', 'On Mobile', '1–2 hrs']],
    bar: ['Database Ready', 'Check →'],
  },
  expo: {
    css: 'laundry',
    top: 'SVMS · Expo', pill: 'APK', search: 'Expo router & builds…',
    title: 'Expo to APK', sub: 'Signed Android release build',
    chips: ['📱', '⚙', '📦', '🚀'],
    cards: [['EAS', 'Release APK', 'Signed'], ['Play', 'Store Ready', 'v1.0']],
    bar: ['app-release.apk', 'Install →'],
  },
  // Legacy keys mapped safely
  grocery: {
    css: 'grocery',
    top: 'Sketchboard', pill: 'DRAW', search: 'Shapes, arrows, labels…',
    title: 'Infinite canvas', sub: 'Excalidraw-inspired board',
    chips: ['▢', '○', '→', 'T'],
    cards: [['Flow', 'Wireframe', 'Auto'], ['Note', 'Diagram', 'Export']],
    bar: ['Canvas Ready', 'Draw →'],
  },
};

export function renderPhoneMockup(theme = 'nexus') {
  const t = PHONE_THEMES[theme] || PHONE_THEMES.nexus;
  return `
    <div class="mock-ph mock-ph--${t.css}">
      <div class="mock-ph__top"><span>${t.top}</span><span class="mock-ph__pill">${t.pill}</span></div>
      <div class="mock-ph__search">🔍 ${t.search}</div>
      <div class="mock-ph__hero"><b>${t.title}</b><small>${t.sub}</small></div>
      <div class="mock-ph__chips">${t.chips.map((c) => `<i>${c}</i>`).join('')}</div>
      <div class="mock-ph__grid">
        ${t.cards.map(([i, n, p]) => `<div class="mock-ph__card"><div class="mock-ph__img">${i}</div><b>${n}</b><span>${p}</span></div>`).join('')}
      </div>
      <div class="mock-ph__bar"><span>${t.bar[0]}</span><span>${t.bar[1]}</span></div>
    </div>`;
}

export function renderBrowserMockup(theme = 'nexus') {
  if (theme === 'mk') {
    return `
      <div class="mock-br mock-br__studio">
        <span class="mono" style="color:#ffd23f;font-size:9px;margin-bottom:6px">Social &amp; Brand Growth</span>
        <h4>MK Media Showcase</h4>
        <p>Creator-first glassmorphic site · Netlify Forms · Smooth motion</p>
      </div>`;
  }
  if (theme === 'nile-web') {
    return `
      <div class="mock-br mock-br__studio">
        <span class="mono" style="color:#c8ff2e;font-size:9px;margin-bottom:6px">OLED Landing + APK Hub</span>
        <h4>Nile Music Website</h4>
        <p>React 19 + TypeScript + Vite · Direct Android APK distribution</p>
      </div>`;
  }
  const isDark = theme.startsWith('spotlight') || theme === 'nile-web';
  const titleMap = {
    nexus: 'Nexus E-Commerce Store',
    sketch: 'Sketchboard Canvas',
    hotel: 'Hotel Manager UI',
    neeev: 'NEEEV Showcase & CMS',
    'spotlight-overview': 'GitHub · Tarunbuilds0151',
    'spotlight-servers': 'ScamShield Prototype',
    'spotlight-db': 'Expo EAS · APK Builds',
    builder: 'Social Media Calendar',
    pos: 'Expo Release Pipeline',
    game: 'Content Creation Studio',
    studio: 'Creator Showcase',
  };
  const kpis = isDark
    ? [['Repos', '9+'], ['Live', '6+'], ['APKs', 'Ready']]
    : theme === 'sketch'
      ? [['Canvas', '∞'], ['Tools', '8+'], ['FPS', '60']]
      : theme === 'neeev'
        ? [['Stack', 'Full'], ['DB', 'SQLite'], ['Live', 'Vercel']]
        : [['Perf', '98'], ['UI', 'React'], ['Motion', 'TS']];
  const bars = [44, 68, 56, 86, 74, 96, 70, 90];
  const rows = isDark
    ? [['Nile-Music-website', 'react'], ['Sketchboard', 'live'], ['svms-app (Expo)', 'apk']]
    : [['React + TypeScript', 'ready'], ['Tailwind + Motion', 'live'], ['Responsive Mobile', 'pass']];
  const barColors = isDark ? ['#3048ff', '#38d6ff', '#c8ff2e'] : ['#3048ff', '#ff5cc8', '#ffd23f'];

  return `
    <div class="mock-br ${isDark ? 'mock-br--dark' : ''}">
      <div class="mock-br__head">
        <b>${titleMap[theme] || 'Portfolio Project'}</b>
        <span>${isDark ? 'OPEN' : 'LIVE'}</span>
      </div>
      <div class="mock-br__body">
        <div style="display:flex;flex-direction:column;gap:8px;min-height:0">
          <div class="mock-br__cols">
            ${kpis.map(([k, v]) => `<div class="mock-br__kpi"><small>${k}</small><b>${v}</b></div>`).join('')}
          </div>
          <div class="mock-br__chart" style="flex:1">
            ${bars.map((h, i) => `<i style="height:${h}%;--c:${barColors[i % barColors.length]}"></i>`).join('')}
          </div>
        </div>
        <div class="mock-br__rows">
          ${rows.map(([l, s]) => `<div class="mock-br__row"><span>${l}</span><em>● ${s}</em></div>`).join('')}
        </div>
      </div>
    </div>`;
}
