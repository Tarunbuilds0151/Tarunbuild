/**
 * Centralized personal portfolio data for Tarun Kumar.
 * Sources: https://webcrafte.netlify.app & https://github.com/Tarunbuilds0151
 * All copy is written in first-person ("I / me / my").
 * Core focus: web development, Expo apps, APK builds, app publishing & social media.
 */

export const SITE_CONFIG = {
  brand: 'tarun',
  brandTitle: 'Tarun Kumar',
  location: 'Delhi',
  timezone: 'Asia/Kolkata',
  email: 'tk04361801@gmail.com',
  altEmail: 'webcraftmedia.in@gmail.com',
  phoneDisplay: '+91 70113 58952',
  phoneTel: '+917011358952',
  whatsappNumber: '917011358952',
  calendly: 'https://calendly.com/tk04361801/30min',
  github: 'https://github.com/Tarunbuilds0151',
  linkedin: 'https://www.linkedin.com/in/tarun-kumar-680844305/',
  instagram: 'https://www.instagram.com/tarun.web/',
  instagramBrand: 'https://instagram.com/webcraftmedia.in',
  facebook: 'https://www.facebook.com/profile.php?id=61586900052007',
  copyright: '© 2026 Tarun Kumar · Delhi, India',
  botHello: "Hi! I'm Tarun's guide. Scroll on to explore my projects, skills & GitHub — or tap me to jump ahead.",
  whatsappFabLabel: 'Chat on WhatsApp',
  whatsappDefaultMsg: "Hi Tarun! I checked out your portfolio and I'd love to discuss a project.",
};

export function waUrl(text = '') {
  const base = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function gmailUrl(
  subject = 'Project inquiry for Tarun Kumar',
  body = "Hi Tarun,\n\nI saw your portfolio and I'd love to talk about a project.\n\nMy idea: [one or two lines]\nType: [web / Expo app / APK / social media]\nTimeline: [when]\n\nThanks,\n[Your name]"
) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE_CONFIG.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const NAV_LINKS = [
  { label: 'Skills', href: '#services' },
  { label: 'Projects', href: '#work' },
  { label: 'GitHub', href: SITE_CONFIG.github, badge: 'Live', className: 'nav__fm', external: true },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact', openBrief: true },
];

export const HERO_DATA = {
  eyebrow: 'Developer & Creator · Delhi → Worldwide',
  proof: [
    { count: 9, suffix: '+', label: 'public repos' },
    { count: 6, suffix: '+', label: 'live websites' },
    { count: 6, suffix: '', label: 'core skills' },
  ],
  imageBase: '/img/hero/duo_base.webp',
  imageFx: '/img/hero/duo_fx.webp',
  imageDepth: '/img/hero/duo_depth.webp',
  imageAlt: 'Tarun Kumar — web and Expo mobile app developer',
  tags: [
    {
      side: 'ice',
      name: 'Tarun Kumar',
      role: 'Web & Expo App Developer',
      avatar: '/img/about/about_ice.jpg',
    },
    {
      side: 'fire',
      name: 'Tarunbuilds0151',
      role: 'Learning · Building · Deploying',
      avatar: '/img/about/about_fire.jpg',
    },
  ],
  titleLine1: [
    { text: 'Build', cls: '' },
    { text: 'digital', cls: '' },
    { text: 'craft', cls: 'serif' },
  ],
  titleLine2Prefix: 'with',
  titleBrand: 'tarun',
  subHtml:
    'I build fast <a class="u" href="#work">web apps</a>, <a class="u" href="#work">Expo mobile apps</a>, APK releases and digital presence that grow brands. See my code on <a class="u" href="https://github.com/Tarunbuilds0151" target="_blank" rel="noopener">GitHub</a>.',
  primaryCta: { label: 'Explore my GitHub', href: SITE_CONFIG.github, external: true, cursor: 'GitHub' },
  secondaryCta: { label: 'View my projects', href: '#work' },
};

export const BRAND_MARQUEE = {
  label: 'Projects & stacks I build, ship & run',
  items: [
    { name: 'Nexus Store', style: 'bold', dot: '#3048ff' },
    { name: 'Nile Music', style: 'caps', dot: '#0e0d0c' },
    { name: 'GymMate', style: 'bold', dot: '#ff4d12' },
    { name: 'Sketchboard', style: 'mono', dot: '#7b3fe4' },
    { name: 'ScamShield', style: 'tracked', dot: '#16a34a' },
    { name: 'NEEEV CMS', style: 'bold', dot: '#ff7a00' },
    { name: 'SVMS Expo', style: 'caps', dot: '#38d6ff' },
    { name: 'Hotel Manager', style: 'serif', dot: '#c9a24a' },
  ],
};

export const FORGE_DATA = {
  kicker: 'How I take an idea live',
  leftWord: 'From idea',
  rightPrefix: 'to',
  rightSerif: 'shipped.',
  steps: [
    { num: '01', title: 'Discovery & scope', desc: 'I map your goal, users and core features clearly.' },
    { num: '02', title: 'Wireframe', desc: 'Clean mobile-first flows before writing a line of code.' },
    { num: '03', title: 'Polished UI', desc: 'Fast, responsive layouts with smooth interactions.' },
    { num: '04', title: 'Code & APK build', desc: 'React, Next.js, or Expo EAS compiled to real APKs.' },
    { num: '05', title: 'Published live', desc: 'Deployed on the web, Play Store ready, & promoted.' },
  ],
  images: {
    sketch: '/img/build/app_sketch.jpg',
    wire: '/img/build/app_wire.jpg',
    ui: '/img/build/app_ui.jpg',
  },
  wireNotes: ['Mobile-first', 'Clean UX flows', 'Fast load times'],
  uiSwatches: ['#c8ff2e', '#3048ff', '#ff5cc8', '#ffd23f'],
  uiNotes: [
    { text: 'Expo & React', boldPrefix: 'UI', y: '26%', side: 'right' },
    { text: 'Smooth animations', y: '66%', side: 'left' },
  ],
  push: {
    app: 'tarun.',
    title: 'APK build ready 📦',
    meta: 'app-release.apk · signed & tested',
  },
  stores: [
    { sub: 'Published to', label: 'Google Play', kind: 'play' },
    { sub: 'Built with', label: 'Expo EAS', kind: 'apple' },
    { sub: 'Hosted on', label: 'GitHub / Web', kind: 'spotlight' },
  ],
  codeFile: 'app_screen.tsx',
  codeLines: [
    '<span class="k">export default function</span> <span class="t">HomeScreen</span>() {',
    '  <span class="k">return</span> (',
    '    &lt;<span class="t">AppShell</span> city=<span class="s">"Delhi"</span>&gt;',
    '      &lt;<span class="t">HeroCard</span> title=<span class="s">"Built by Tarun"</span> /&gt;',
    '      &lt;<span class="t">ExpoStack</span> mode=<span class="s">"release-apk"</span> /&gt;',
    '      &lt;<span class="t">PublishBar</span> onPress={deployLive} /&gt;',
    '    &lt;/<span class="t">AppShell</span>&gt;',
    '  );',
    '}',
  ],
};

export const SERVICES_DATA = {
  kicker: 'What I do',
  titlePrefix: 'My skills.',
  titleHighlight: 'No fluff.',
  botHint: 'Scroll through my core skills: web dev, Expo apps, publishing, APK builds, social media & content.',
  items: [
    {
      num: '01',
      label: 'Web development',
      key: 'apps',
      captionLead: 'Modern, fast & responsive websites.',
      captionBody: 'Built from scratch with React, Next.js, TypeScript, Tailwind CSS & clean architecture.',
    },
    {
      num: '02',
      label: 'Expo app development',
      key: 'saas',
      captionLead: 'Cross-platform mobile apps with Expo.',
      captionBody: 'React Native screens, file-based routing, smooth gestures and real-device testing.',
    },
    {
      num: '03',
      label: 'App publishing',
      key: 'ai',
      captionLead: 'From build to live store launch.',
      captionBody: 'Play Console setup, app signing, store assets, metadata and release rollouts.',
    },
    {
      num: '04',
      label: 'APK building',
      key: 'ops',
      captionLead: 'Installable signed Android APKs.',
      captionBody: 'EAS & Gradle release builds, version bumps and clean APK download landing pages.',
    },
    {
      num: '05',
      label: 'Social media management',
      key: 'web',
      captionLead: 'Consistent growth & brand voice.',
      captionBody: 'Content calendars, post scheduling, engagement tracking and cohesive creator presence.',
    },
    {
      num: '06',
      label: 'Content creation',
      key: 'games',
      captionLead: 'Clear copy, visuals & storytelling.',
      captionBody: 'High-converting landing copy, carousels, graphics and launch posts that earn attention.',
    },
  ],
  chat: {
    name: 'App Publishing Checklist',
    status: 'ready to ship · release v1.0',
    messages: [
      { dir: 'in', text: 'Is the Expo Android build signed and tested?' },
      { dir: 'out', text: 'Yes! EAS release APK & AAB passed install checks on real Android devices.' },
      { dir: 'in', text: 'Store listing icons, screenshots & privacy URL?' },
      { dir: 'out', text: 'All uploaded and configured — ready to publish live! 🚀' },
    ],
  },
  terminal: {
    title: 'eas build · android apk',
    lines: [
      '<span class="t-d">$</span> npx eas build -p android --profile preview',
      '<span class="t-m">→ bundle</span>  expo router + assets <span class="t-ok">✓ 18s</span>',
      '<span class="t-m">→ sign</span>    release keystore     <span class="t-ok">✓ valid</span>',
      '<span class="t-m">→ compile</span> app-release.apk      <span class="t-ok">✓ ready</span>',
      '<span class="t-m">→ ship</span>    github release tag   <span class="t-ok">✓ live</span>',
      '<span class="t-d">$</span> <span class="t-cur"></span>',
    ],
  },
};

export const STACK_DATA = {
  kicker: 'Tools & skills',
  titleLine1: '25 tools.',
  titleHighlight: 'One builder.',
  sub: 'Everything I use to design, code, compile APKs, publish apps, and manage online growth.',
  botHint: 'This wheel spins as you scroll — every tool here powers my live sites, Expo apps, or workflows.',
  tools: [
    { badge: 'Ex', name: 'Expo', color: '#0e0d0c' },
    { badge: 'RN', name: 'React Native', color: '#38d6ff' },
    { badge: 'R', name: 'React 19', color: '#3048ff' },
    { badge: 'N', name: 'Next.js', color: '#0e0d0c' },
    { badge: 'TS', name: 'TypeScript', color: '#3048ff' },
    { badge: 'JS', name: 'JavaScript', color: '#ffd23f' },
    { badge: 'TW', name: 'Tailwind CSS', color: '#38d6ff' },
    { badge: 'V', name: 'Vite', color: '#8a5cff' },
    { badge: 'H5', name: 'HTML5', color: '#ff4d12' },
    { badge: 'C3', name: 'CSS3', color: '#1e9bff' },
    { badge: 'FM', name: 'Framer Motion', color: '#ff5cc8' },
    { badge: 'G', name: 'GSAP', color: '#88ce02' },
    { badge: 'N', name: 'Node.js', color: '#7bd35b' },
    { badge: 'Ex', name: 'Express', color: '#0e0d0c' },
    { badge: 'Sq', name: 'SQLite', color: '#336791' },
    { badge: 'Sb', name: 'Supabase', color: '#47a248' },
    { badge: 'EA', name: 'EAS Build', color: '#3048ff' },
    { badge: 'AK', name: 'APK Building', color: '#16a34a' },
    { badge: 'GP', name: 'App Publishing', color: '#c8ff2e' },
    { badge: 'WA', name: 'Web Audio API', color: '#ff5cc8' },
    { badge: 'CV', name: 'Canvas API', color: '#ff7a00' },
    { badge: 'Vt', name: 'Vercel', color: '#0e0d0c' },
    { badge: 'Nf', name: 'Netlify', color: '#38d6ff' },
    { badge: 'GH', name: 'Git & GitHub', color: '#0e0d0c' },
    { badge: 'SM', name: 'Social Media', color: '#ff4d12' },
  ],
};

export const WORK_DATA = {
  ringKicker: 'Selected builds & experiments',
  ringCount: 12,
  ringSub: 'projects',
  ringSerif: 'shipped.',
  ringBot: 'Real websites, apps and open-source repos from webcrafte.netlify.app & my GitHub.',
  ringItems: [
    { name: 'Nexus Store', type: 'E-commerce web app', accent: '#3048ff', kind: 'web', theme: 'nexus' },
    { name: 'Nile Music', type: 'Streaming web app', accent: '#0e0d0c', kind: 'phone', theme: 'nile' },
    { name: 'GymMate', type: 'Fitness web app', accent: '#ff4d12', kind: 'phone', theme: 'gym' },
    { name: 'Sketchboard', type: 'Whiteboard canvas', accent: '#7b3fe4', kind: 'web', theme: 'sketch' },
    { name: 'SmileCare', type: 'Clinic & booking UI', accent: '#1e9bff', kind: 'phone', theme: 'clinic' },
    { name: 'Hotel Manager', type: 'Hospitality interface', accent: '#c9a24a', kind: 'web', theme: 'hotel' },
    { name: 'NEEEV CMS', type: 'Full-stack showcase', accent: '#ff7a00', kind: 'web', theme: 'neeev' },
    { name: 'ScamShield', type: 'Mobile-built prototype', accent: '#16a34a', kind: 'phone', theme: 'scam' },
    { name: 'SVMS App', type: 'Expo mobile app', accent: '#5b4cf5', kind: 'phone', theme: 'expo' },
    { name: 'Nile Website', type: 'OLED APK landing', accent: '#0e0d0c', kind: 'web', theme: 'nile-web' },
    { name: 'MK Media', type: 'Creator & brand site', accent: '#ff5cc8', kind: 'web', theme: 'mk' },
    { name: 'Nile Mobile', type: 'Android music app', accent: '#3048ff', kind: 'phone', theme: 'nile' },
  ],
  introKicker: 'Featured work',
  introTitle: 'Real builds,',
  introHighlight: 'live links.',
  introLead: 'Websites, Expo apps, and open-source tools — built by me and linked straight to live demos & GitHub.',
  introBot: 'Scroll sideways to check out 7 of my featured builds with live demos and GitHub repos!',
  cases: [
    {
      num: '01',
      brand: 'Nexus Store',
      accent: '#3048ff',
      fg: '#ffffff',
      meta: 'E-Commerce Platform · Web Development',
      title: 'Fast, animated shopping experience.',
      desc: 'A modern e-commerce platform focused on performance, type safety, clean UI and smooth micro-interactions.',
      chips: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      ctaLabel: 'View Live Site',
      ctaHref: 'https://nexusecommerce-webcraft.netlify.app/',
      studyLabel: 'My GitHub',
      studyHref: SITE_CONFIG.github,
      layout: 'browser-2phones',
      browserUrl: 'nexusecommerce-webcraft.netlify.app',
      browserTheme: 'nexus',
      phones: ['nexus', 'nile'],
    },
    {
      num: '02',
      brand: 'Nile Music',
      accent: '#0e0d0c',
      fg: '#ffffff',
      meta: 'Ad-Free Streaming · Web App & Android APK',
      title: 'Liquid Glass UI with 10-band EQ.',
      desc: 'OLED monochrome music streaming app with synced LRCLIB lyrics, Web Audio DSP studio, and direct APK distribution.',
      chips: ['Next.js', 'React 19', 'TypeScript', 'Web Audio API'],
      ctaLabel: 'GitHub Repo',
      ctaHref: 'https://github.com/Tarunbuilds0151/Nile-music',
      studyLabel: 'Website Repo',
      studyHref: 'https://github.com/Tarunbuilds0151/Nile-Music-website',
      layout: '2phones',
      phones: ['nile', 'expo'],
    },
    {
      num: '03',
      brand: 'Sketchboard',
      accent: '#7b3fe4',
      fg: '#ffffff',
      meta: 'Collaborative Whiteboard · Open Source',
      title: 'Draw, diagram & think visually.',
      desc: 'An Excalidraw-inspired infinite canvas whiteboard for sketches, shapes, arrows, text labels and quick flowcharts.',
      chips: ['TypeScript', 'Canvas API', 'Vite', 'CSS'],
      ctaLabel: 'Try Live App',
      ctaHref: 'https://sketchboardd.vercel.app/',
      studyLabel: 'GitHub Repo',
      studyHref: 'https://github.com/Tarunbuilds0151/Sketchboard',
      layout: 'browser-2phones',
      browserUrl: 'sketchboardd.vercel.app',
      browserTheme: 'sketch',
      phones: ['sketch', 'scam'],
    },
    {
      num: '04',
      brand: 'GymMate',
      accent: '#ff4d12',
      fg: '#ffffff',
      meta: 'Fitness Web App · Responsive UI',
      title: 'Clean, motivating fitness hub.',
      desc: 'A fitness-focused web app helping users explore workout plans and gym services with fast, mobile-first navigation.',
      chips: ['React', 'Tailwind CSS', 'Mobile UI'],
      ctaLabel: 'View Live Site',
      ctaHref: 'https://gymmateofficial.netlify.app/',
      studyLabel: 'All Repos',
      studyHref: SITE_CONFIG.github,
      layout: 'phone-stat',
      phones: ['gym'],
      stat: { value: '100', suffix: '%', label: 'mobile responsive' },
    },
    {
      num: '05',
      brand: 'SmileCare Clinic',
      accent: '#1e9bff',
      fg: '#0e0d0c',
      meta: 'Healthcare Landing · Booking Flow',
      title: 'Patient trust, cleanly designed.',
      desc: 'A dental clinic landing page featuring an integrated appointment request flow, clear services and fast mobile loads.',
      chips: ['React', 'Tailwind CSS', 'Medical UI', 'Booking Flow'],
      ctaLabel: 'View Live Site',
      ctaHref: 'http://dentistexamplewebsite.netlify.app/',
      studyLabel: 'Contact Me',
      studyHref: '#contact',
      layout: 'phone-stat',
      phones: ['clinic'],
      stat: { value: '30', suffix: 's', label: 'quick booking flow' },
    },
    {
      num: '06',
      brand: 'Hotel Manager',
      brandSerif: true,
      accent: '#ffd23f',
      fg: '#0e0d0c',
      meta: 'Hospitality Concept · Booking UI',
      title: 'Rooms, amenities & clear flow.',
      desc: 'A modern hotel presentation and management interface structuring rooms, services and booking cleanly across devices.',
      chips: ['React', 'Tailwind CSS', 'Hospitality UI'],
      ctaLabel: 'View Live Site',
      ctaHref: 'https://hotelmanagerofficial.netlify.app/',
      studyLabel: 'My GitHub',
      studyHref: SITE_CONFIG.github,
      layout: 'phone-stat',
      phones: ['hotel'],
      stat: null,
    },
    {
      num: '07',
      brand: 'NEEEV CMS',
      accent: '#c8ff2e',
      fg: '#0e0d0c',
      meta: 'Full-Stack Showcase & CMS · Delhi',
      title: 'School showcase with live admin.',
      desc: 'Full-stack React + Vite + Express + SQLite showcase and content management system built for CM SHRI School, Rohini, Delhi.',
      chips: ['React', 'Vite', 'Express', 'SQLite'],
      ctaLabel: 'View Live Site',
      ctaHref: 'https://cm-shri.vercel.app',
      studyLabel: 'GitHub Repo',
      studyHref: 'https://github.com/Tarunbuilds0151/NEEEV-website',
      layout: '2browsers',
      browsers: [
        { url: 'cm-shri.vercel.app', theme: 'neeev' },
        { url: 'mkmedia.netlify.app', theme: 'mk' },
      ],
    },
  ],
  endCard: {
    kicker: 'Your turn',
    titlePrefix: 'Project 08',
    titleSerif: 'could be yours.',
    ctaLabel: 'Start a conversation',
  },
};

export const STATS_DATA = [
  { value: 9, prefix: '', suffix: '+', small: '', label: 'public repos on my GitHub profile' },
  { value: 25, prefix: '', suffix: '', small: '', label: 'tools & skills in my workflow' },
  { value: 6, prefix: '', suffix: '+', small: '', label: 'live websites deployed online' },
  { value: 2, prefix: '~', suffix: '', small: 'hrs', label: 'fastest prototype built on my phone' },
];

export const ABOUT_DATA = {
  kicker: 'About me',
  titlePrefix: 'Tarun Kumar.',
  titleHighlight: 'Solo builder.',
  botHint: "That's me! Learning, building & deploying web apps, Expo mobile builds and digital growth.",
  moreLabel: 'Visit my GitHub',
  moreHref: SITE_CONFIG.github,
  people: [
    {
      num: '01',
      name: 'Tarun Kumar',
      variant: 'ice',
      image: '/img/about/about_ice.jpg',
      alt: 'Tarun Kumar — web and Expo app developer',
      cursor: 'GitHub',
      roles: ['Web Developer', 'Expo App Builder', 'APK Publisher', 'Content Creator'],
      href: SITE_CONFIG.github,
      external: true,
    },
    {
      num: '02',
      name: 'How I Ship',
      variant: 'fire',
      image: '/img/about/about_fire.jpg',
      alt: 'Tarun Kumar — learning, building and deploying',
      cursor: 'Projects',
      roles: ['Learning', 'Building', 'Deploying', 'Always Shipping'],
      href: '#work',
      external: false,
    },
  ],
};

export const SPOTLIGHT_DATA = {
  kicker: 'Open source & builds',
  logo: 'github',
  titlePrefix: 'Build in public.',
  titleSerif: 'Ship real code.',
  botHint: 'Every experiment, Expo app, and website I share lives on github.com/Tarunbuilds0151.',
  lead: "I'm a developer and creator who loves turning ideas into real, working products — from fast React websites and full-stack CMS tools to signed Android APKs built with Expo. Explore my code directly on GitHub.",
  features: [
    'Web development with React, Next.js, TypeScript & Vite',
    'App development using Expo & React Native routing',
    'APK building, release signing & app publishing workflows',
    'Social media management & consistent brand content',
  ],
  primaryCta: { label: 'Visit GitHub', href: SITE_CONFIG.github },
  secondaryCta: { label: 'Book a free call', href: SITE_CONFIG.calendly },
  note: 'github.com/Tarunbuilds0151 · Learning | Building | Deploying',
  screens: [
    { cls: 's1', url: 'github.com/Tarunbuilds0151', theme: 'spotlight-overview' },
    { cls: 's2', url: 'steady-valkyrie-867035.netlify.app', theme: 'spotlight-servers' },
    { cls: 's3', url: 'expo.dev/builds/svms-app', theme: 'spotlight-db' },
  ],
};

export const PROCESS_DATA = {
  kicker: 'My workflow',
  titlePrefix: 'From your idea to a',
  titleHighlight: 'launch-ready',
  titleSuffix: 'build.',
  botHint: 'Four simple steps I follow on every website, Expo app, or APK build.',
  steps: [
    {
      num: '01',
      title: 'Discover',
      desc: 'A quick chat to understand your goals, audience and the exact features needed.',
      tag: 'Strategy',
      mod: 'fp--1',
      svg: `<svg viewBox="0 0 320 240"><g class="v-notes"><rect x="40" y="40" width="90" height="70" rx="8" fill="#ffd23f"/><rect x="150" y="30" width="90" height="70" rx="8" fill="#ff5cc8"/><rect x="90" y="120" width="90" height="70" rx="8" fill="#38d6ff"/><rect x="200" y="120" width="80" height="62" rx="8" fill="#c8ff2e"/></g><g class="v-lens"><circle cx="150" cy="120" r="42" fill="rgba(255,255,255,.25)" stroke="#fff" stroke-width="8"/><path d="M180 150l40 40" stroke="#fff" stroke-width="12" stroke-linecap="round"/></g></svg>`,
    },
    {
      num: '02',
      title: 'Design',
      desc: 'A clean, modern layout and interactive preview so you can review the look before build.',
      tag: 'Preview',
      mod: 'fp--2',
      svg: `<svg viewBox="0 0 320 240"><rect x="70" y="20" width="180" height="200" rx="22" fill="none" stroke="#fff" stroke-width="5"/><path class="v-draw" d="M95 55h130M95 80h80M95 110h130v50H95zM95 180h55M170 180h55" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g class="v-pen"><path d="M232 150l40-40 14 14-40 40-20 6z" fill="#ffd23f" stroke="#0e0d0c" stroke-width="4" stroke-linejoin="round"/></g></svg>`,
    },
    {
      num: '03',
      title: 'Build',
      desc: 'Clean web code or an Expo mobile app compiled into smooth, testable Android APKs.',
      tag: 'Development',
      mod: 'fp--3',
      svg: `<svg viewBox="0 0 320 240"><text x="40" y="150" font-family="Geist Mono, monospace" font-size="120" font-weight="700" fill="#fff">&lt;/&gt;</text><g class="v-bars"><rect x="40" y="185" width="70" height="12" rx="6" fill="#c8ff2e"/><rect x="120" y="185" width="110" height="12" rx="6" fill="#ffd23f"/><rect x="40" y="205" width="140" height="12" rx="6" fill="#38d6ff"/></g></svg>`,
    },
    {
      num: '04',
      title: 'Launch',
      desc: 'Fast deployment, app publishing setup, APK sharing and social media support.',
      tag: '1–3 weeks',
      mod: 'fp--4',
      svg: `<svg viewBox="0 0 320 240"><g class="v-rocket"><path d="M160 30c30 24 40 64 30 110h-60c-10-46 0-86 30-110z" fill="#fff" stroke="#0e0d0c" stroke-width="5"/><circle cx="160" cy="88" r="14" fill="#38d6ff" stroke="#0e0d0c" stroke-width="5"/><path d="M130 120l-24 30h28M190 120l24 30h-28" fill="#ffd23f" stroke="#0e0d0c" stroke-width="5" stroke-linejoin="round"/><path class="v-fire" d="M140 142c6 30 14 44 20 48 6-4 14-18 20-48-7 6-13 4-20-6-7 10-13 12-20 6z" fill="#ffd23f" stroke="#0e0d0c" stroke-width="4"/></g></svg>`,
    },
  ],
};

export const TESTIMONIALS_DATA = {
  kicker: 'Highlights & notes',
  titlePrefix: 'Real builds.',
  titleSerif: 'Honest craft.',
  items: [
    {
      quote: '“I coded the ScamShield Hindi-first fraud awareness prototype in 1–2 hours entirely on my smartphone — proving you just need an idea and drive.”',
      name: 'ScamShield',
      role: 'Mobile-first challenge · Netlify',
      initials: 'SS',
      color: '#16a34a',
    },
    {
      quote: '“Nile Music pairs a deep obsidian Liquid Glass UI with a 10-band Web Audio DSP equalizer, synced lyrics and direct Android APK delivery.”',
      name: 'Nile Music',
      role: 'Next.js · TypeScript · Web Audio',
      initials: 'NM',
      color: '#0e0d0c',
    },
    {
      quote: '“Sketchboard is an infinite collaborative canvas whiteboard experience inspired by Excalidraw with shapes, arrows and clean UX.”',
      name: 'Sketchboard',
      role: 'TypeScript · Canvas · Vite',
      initials: 'SB',
      color: '#7b3fe4',
    },
    {
      quote: '“Built a complete React + Express + SQLite showcase and admin CMS for CM SHRI School, Sector 11, Rohini, Delhi.”',
      name: 'NEEEV CMS',
      role: 'Full-stack · Live on Vercel',
      initials: 'NV',
      color: '#ff7a00',
    },
    {
      quote: '“Using Expo and EAS Build, I take React Native apps from local file-based routing all the way to signed Android APKs and publishing.”',
      name: 'Expo & APKs',
      role: 'Mobile apps · App publishing',
      initials: 'EX',
      color: '#3048ff',
    },
    {
      quote: '“Beyond code, I handle content creation and social media management so products actually reach and engage the right audience.”',
      name: 'Brand Growth',
      role: 'Content · Social management',
      initials: 'SM',
      color: '#ff4d12',
    },
  ],
};

export const FAQ_DATA = {
  kicker: 'Frequently asked',
  titlePrefix: 'Good',
  titleSerif: 'questions.',
  botHint: 'Quick answers before we start. Still curious? Message me on WhatsApp or email me directly.',
  subHtml: `Have another question? <a href="${waUrl()}" target="_blank" rel="noopener" class="u">Message me on WhatsApp</a> — I reply directly.`,
  items: [
    {
      q: 'What services do you offer?',
      aHtml:
        'I focus on <strong>Web development</strong>, <strong>App development using Expo</strong>, <strong>App publishing</strong>, <strong>APK building</strong>, <strong>Social media management</strong>, and <strong>Content creation</strong> — built cleanly to help you launch and grow.',
    },
    {
      q: 'How long does a project usually take?',
      aHtml: 'Most websites and MVPs are completed within 1–3 weeks depending on scope. I share a clear timeline before starting.',
    },
    {
      q: 'Can you build and deliver an Android APK using Expo?',
      aHtml: 'Yes. I build mobile apps with Expo / React Native, compile signed release APKs via EAS or Gradle, and help you publish or distribute them cleanly.',
    },
    {
      q: 'Where can I check your source code and live projects?',
      aHtml: `Explore all my open-source repos on <a class="u" href="${SITE_CONFIG.github}" target="_blank" rel="noopener">github.com/Tarunbuilds0151</a> or scroll up to my featured projects section for live links.`,
    },
    {
      q: 'How do I get started with you?',
      aHtml: `Send me a quick brief using the button below, email me at <a class="u" href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a>, message me on WhatsApp, or <a class="u" href="${SITE_CONFIG.calendly}" target="_blank" rel="noopener">book a free 30-min call</a>.`,
    },
  ],
};

export const CTA_DATA = {
  kicker: "Let's build",
  titlePrefix: 'Got an idea?',
  titleSerif: "Let's make it",
  titleGrad: 'real.',
  botHint: 'Ready to collaborate? Book a free 30-min call, send me a brief, or visit my GitHub!',
  primaryLabel: 'Book a free call',
  waLabel: 'WhatsApp me',
  waHref: waUrl(SITE_CONFIG.whatsappDefaultMsg),
  gmailLabel: 'Email me in Gmail',
  gmailHref: gmailUrl(),
  facts: ['Direct reply from Tarun', 'Web, Expo & APK builds', 'Code on GitHub'],
};

export const FOOTER_DATA = {
  taglineLine1: 'Learn. Build.',
  taglineSerif: 'Deploy without the hassle.',
  ctaLabel: 'Send a brief',
  columns: [
    {
      groups: [
        {
          heading: 'Portfolio',
          links: [
            { label: 'Skills', href: '#services' },
            { label: 'Projects', href: '#work' },
            { label: 'Process', href: '#process' },
            { label: 'About me', href: '#about' },
            { label: 'FAQ', href: '#faq' },
            { label: 'Contact', href: '#contact', openBrief: true },
          ],
        },
      ],
    },
    {
      groups: [
        {
          heading: 'Skills',
          links: [
            { label: 'Web development', href: '#services' },
            { label: 'Expo app development', href: '#services' },
            { label: 'App publishing', href: '#services' },
            { label: 'APK building', href: '#services' },
            { label: 'Social media management', href: '#services' },
            { label: 'Content creation', href: '#services' },
          ],
        },
      ],
    },
    {
      groups: [
        {
          heading: 'Follow me',
          links: [
            { label: 'GitHub — Tarunbuilds0151&nbsp;↗', href: SITE_CONFIG.github, external: true },
            { label: 'LinkedIn — Tarun Kumar&nbsp;↗', href: SITE_CONFIG.linkedin, external: true },
            { label: 'Instagram — @tarun.web&nbsp;↗', href: SITE_CONFIG.instagram, external: true },
            { label: 'Facebook&nbsp;↗', href: SITE_CONFIG.facebook, external: true },
          ],
        },
        {
          heading: 'Live demos',
          extraClass: 'footer__k2',
          links: [
            { label: 'Nexus E-Commerce&nbsp;↗', href: 'https://nexusecommerce-webcraft.netlify.app/', external: true },
            { label: 'Sketchboard&nbsp;↗', href: 'https://sketchboardd.vercel.app/', external: true },
            { label: 'ScamShield&nbsp;↗', href: 'https://steady-valkyrie-867035.netlify.app/', external: true },
          ],
        },
      ],
    },
    {
      groups: [
        {
          heading: 'Say hi',
          links: [
            { label: 'tk04361801@gmail.com&nbsp;↗', href: gmailUrl(), external: true },
            { label: '+91 70113 58952&nbsp;↗', href: waUrl(), external: true },
            { label: 'Call me', href: `tel:${SITE_CONFIG.phoneTel}` },
          ],
        },
        {
          heading: 'Quick links',
          extraClass: 'footer__k2',
          links: [
            { label: 'Book 30-min call (Calendly)&nbsp;↗', href: SITE_CONFIG.calendly, external: true },
            { label: 'webcrafte.netlify.app&nbsp;↗', href: 'https://webcrafte.netlify.app/', external: true },
          ],
          showClock: true,
        },
      ],
    },
  ],
  legal: [
    { label: 'GitHub', href: SITE_CONFIG.github, external: true },
    { label: 'LinkedIn', href: SITE_CONFIG.linkedin, external: true },
    { label: 'Instagram', href: SITE_CONFIG.instagram, external: true },
  ],
};

export const BRIEF_STEPS = [
  {
    key: 'type',
    label: 'Build',
    q: 'What can I build for you?',
    multi: true,
    bot: "Hi! Let's put together your project brief in 30 seconds. Pick everything you need.",
    opts: [
      { v: 'Web development', emoji: '💻', hint: 'React, Next.js, Tailwind', say: 'Clean, fast, responsive websites are my core strength.' },
      { v: 'Expo mobile app', emoji: '📱', hint: 'React Native + Expo', say: 'Expo lets me ship smooth cross-platform apps fast.' },
      { v: 'APK building', emoji: '📦', hint: 'Signed Android APKs', say: 'I can compile release APKs ready to install & share.' },
      { v: 'App publishing', emoji: '🚀', hint: 'Play Store launch prep', say: "I'll help handle signing, assets, listings and rollout." },
      { v: 'Social media mgmt', emoji: '📈', hint: 'Strategy & consistency', say: 'Consistent posting and content calendars grow real brands.' },
      { v: 'Not sure yet', emoji: '💬', hint: "Let's figure it out", say: "No problem — let's chat on a quick call and plan it out." },
    ],
  },
  {
    key: 'stage',
    label: 'Stage',
    q: 'Where is your idea right now?',
    bot: 'Nice! Where are things at right now?',
    opts: [
      { v: 'Just an idea', hint: "I'll help shape it", say: "Love starting fresh — I'll map the flows with you." },
      { v: 'Designs ready', hint: 'Figma or notes', say: 'Great — I can jump straight into development.' },
      { v: 'Live project', hint: 'Needs updates or APK', say: "I'll review what you have and upgrade it cleanly." },
    ],
  },
  {
    key: 'budget',
    label: 'Budget',
    q: "What's your budget range?",
    kind: 'range',
    bot: 'Sharing a range helps me suggest the best approach. Totally flexible!',
    opts: [{ v: 'Under ₹10k' }, { v: '₹10k – ₹30k' }, { v: '₹30k – ₹75k' }, { v: '₹75k+' }, { v: 'Not sure yet' }],
  },
  {
    key: 'time',
    label: 'Timeline',
    q: 'When do you want to launch?',
    bot: 'What timeline works best for you?',
    opts: [
      { v: 'ASAP', hint: 'Fast turnaround' },
      { v: '1–3 weeks', hint: 'Typical web build' },
      { v: '1–2 months', hint: 'Full app + publishing' },
      { v: 'Flexible', hint: 'Quality first' },
    ],
  },
  {
    key: 'you',
    label: 'You',
    q: 'Who should I reply to?',
    kind: 'form',
    bot: 'Last step — drop your name so I can reply personally!',
  },
  {
    key: 'review',
    label: 'Send',
    q: 'Your brief is ready.',
    kind: 'review',
    bot: 'Looks awesome! Send it on WhatsApp or Gmail and I will reply directly.',
  },
];
