import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/interactive.css';
import './styles/responsive.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { renderApp } from './modules/render.js';
import { startVeilProgress } from './modules/veil.js';
import { initNav } from './modules/nav.js';
import { initCursor } from './modules/cursor.js';
import { initPhoneFrames } from './modules/phoneFrames.js';
import { initDoodles } from './modules/doodles.js';
import { initGuideBot } from './modules/guideBot.js';
import { initBriefModal } from './modules/briefModal.js';
import { initCtaFx } from './modules/ctaFx.js';
import { initWaFloat } from './modules/waFloat.js';
import { initAnimations } from './modules/animations.js';
import { prefersReduced } from './modules/dom.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

if (prefersReduced) {
  document.documentElement.classList.add('reduced');
}

// 1. Render complete DOM from centralized src/data/siteData.js
const root = document.getElementById('app');
renderApp(root);

// 2. Start preloader veil progress & mark ready
const veil = startVeilProgress();
document.documentElement.classList.add('ready');

// 3. Smooth scrolling with Lenis synced to GSAP ticker
const lenis = new Lenis({
  lerp: 0.11,
  smoothWheel: !prefersReduced,
  wheelMultiplier: 1,
  touchMultiplier: 1.4,
});
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();

// 4. Initialize interactive modules
initPhoneFrames();
initNav(lenis);
initCursor();
initDoodles();
initCtaFx();
initBriefModal(lenis);
initWaFloat();
initGuideBot(lenis);

// 5. Launch scroll-triggered animations & hero entrance
initAnimations(lenis, veil);

window.addEventListener('load', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());
