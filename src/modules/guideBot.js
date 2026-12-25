import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, hasFinePointer, prefersReduced } from './dom.js';

const INK = '#0e0d0c';
const BOT_H = 172;
const STAND_RATIO = 160 / BOT_H;
const SIT_RATIO = 140 / BOT_H;

const PERCH_SEL = '.h2,.svc__h,.hero__title .w,.btn,.eyebrow,.qa summary,.quote,.stat,.pcard,.logos__label,.case__title,.wheel__drum,.flow__word,.footer__lead,.scene,.cta__title,.ring__title,.odo';

export function botSvg(extraClass = '') {
  return `<svg class="botsvg ${extraClass}" viewBox="0 0 140 ${BOT_H}" aria-hidden="true">
    <g class="b-flame"><path d="M58 146c4 14 8 22 12 24 4-2 8-10 12-24-4 4-8 3-12-4-4 7-8 8-12 4z" fill="#ff4d12" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M65 148c2 6 3 9 5 10 2-1 3-4 5-10-2 2-3 1-5-2-2 3-3 4-5 2z" fill="#ffd23f"/></g>
    <g class="b-legL"><path d="M57 134v18" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><rect x="45" y="150" width="20" height="10" rx="5" fill="#ff5cc8" stroke="${INK}" stroke-width="3.5"/></g>
    <g class="b-legR"><path d="M83 134v18" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><rect x="75" y="150" width="20" height="10" rx="5" fill="#ff5cc8" stroke="${INK}" stroke-width="3.5"/></g>
    <g class="b-armL"><path d="M44 110c-14 2-22 10-24 22" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="134" r="8" fill="#c8ff2e" stroke="${INK}" stroke-width="3.5"/></g>
    <g class="b-armR"><path d="M96 110c14 2 22 10 24 22" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="120" cy="134" r="8" fill="#c8ff2e" stroke="${INK}" stroke-width="3.5"/></g>
    <rect x="42" y="98" width="56" height="42" rx="15" fill="#3048ff" stroke="${INK}" stroke-width="4"/>
    <text x="70" y="127" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="22" fill="#fff">s.</text>
    <rect x="61" y="90" width="18" height="10" rx="3" fill="${INK}"/>
    <g class="b-head">
      <line x1="70" y1="24" x2="70" y2="10" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <circle class="b-orb" cx="70" cy="8" r="6.5" fill="#ff4d12" stroke="${INK}" stroke-width="3.5"/>
      <rect x="10" y="46" width="14" height="26" rx="7" fill="#ff5cc8" stroke="${INK}" stroke-width="3.5"/>
      <rect x="116" y="46" width="14" height="26" rx="7" fill="#ff5cc8" stroke="${INK}" stroke-width="3.5"/>
      <rect x="20" y="22" width="100" height="72" rx="26" fill="#c8ff2e" stroke="${INK}" stroke-width="4"/>
      <rect x="31" y="33" width="78" height="48" rx="16" fill="${INK}"/>
      <g class="b-eyes">
        <g class="b-eye"><rect x="45" y="44" width="15" height="22" rx="7.5" fill="#38d6ff"/><circle cx="55" cy="50" r="3" fill="#fff"/></g>
        <g class="b-eye"><rect x="80" y="44" width="15" height="22" rx="7.5" fill="#ff7a2e"/><circle cx="90" cy="50" r="3" fill="#fff"/></g>
      </g>
      <path class="b-mouth" d="M63 72q7 5 14 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`;
}

const HAND_SVG = `<svg viewBox="0 0 90 60" aria-hidden="true"><path d="M8 52c-2-14 2-30 14-38 10-6 22-6 30-2 10-6 22-4 28 6 6 10 4 24-2 34" fill="#c8ff2e" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M30 18v34M46 14v38M62 18v34" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></svg>`;

function bindBlinkAndOrb(svg) {
  if (prefersReduced) return;
  const eyes = svg.querySelectorAll('.b-eye');
  gsap.set(eyes, { transformOrigin: '50% 50%' });
  const blink = () => {
    if (!svg.isConnected) return;
    if (!svg.closest('.is-sleep')) {
      gsap.timeline().to(eyes, { scaleY: 0.1, duration: 0.07 }).to(eyes, { scaleY: 1, duration: 0.12 });
    }
    gsap.delayedCall(2 + Math.random() * 3.5, blink);
  };
  gsap.delayedCall(1.5, blink);
  gsap.to(svg.querySelector('.b-orb'), { fill: '#38d6ff', duration: 1.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
}

function trackEyes(eyesEl, svg, x, y, amp = 5) {
  const r = svg.getBoundingClientRect();
  const angle = Math.atan2(y - (r.top + r.height * 0.33), x - (r.left + r.width / 2));
  const dist = Math.min(1, Math.hypot(x - r.left - r.width / 2, y - r.top) / 300);
  gsap.to(eyesEl, { x: Math.cos(angle) * amp * dist, y: Math.sin(angle) * amp * 0.8 * dist, duration: 0.35, ease: 'power3', overwrite: true });
}

function initFooterPeek() {
  const peek = $('[data-peek]');
  if (!peek) return;
  peek.innerHTML = `<div class="peek__bot">${botSvg('botsvg--big')}</div><div class="peek__hand peek__hand--l">${HAND_SVG}</div><div class="peek__hand peek__hand--r">${HAND_SVG}</div>`;
  const svg = $('svg', peek);
  bindBlinkAndOrb(svg);
  gsap.set(svg.querySelectorAll('.b-flame, .b-armL, .b-armR, .b-legL, .b-legR'), { autoAlpha: 0 });

  if (hasFinePointer) {
    window.addEventListener('pointermove', (e) => {
      if (ScrollTrigger.isInViewport(peek, 0.01)) trackEyes(svg.querySelector('.b-eyes'), svg, e.clientX, e.clientY, 7);
    }, { passive: true });
  }
  if (prefersReduced) return;

  gsap.set('.peek__bot', { yPercent: 70 });
  gsap.set('.peek__hand', { yPercent: 120, rotate: (i) => (i ? 18 : -18) });

  const word = $('[data-footer-word]');
  if (word && !word.dataset.split) {
    word.dataset.split = '1';
    const dot = word.querySelector('.dot');
    word.innerHTML = [...(word.textContent || '').trim()].map((ch) => `<span class="fl">${ch}</span>`).join('');
    if (dot) word.lastElementChild?.append(dot);
  }
  const letters = $$('.fl');
  gsap.set(letters, { yPercent: 110 });
  gsap.timeline({ scrollTrigger: { trigger: '.footer', start: 'top 70%' } })
    .to('.peek__hand', { yPercent: 0, rotate: 0, duration: 0.7, ease: 'back.out(2.2)', stagger: 0.08 })
    .to('.peek__bot', { yPercent: 0, duration: 1.1, ease: 'elastic.out(1, 0.55)' }, 0.25)
    .to(letters, { yPercent: 0, duration: 0.9, ease: 'back.out(1.8)', stagger: 0.06 }, 0.35);

  letters.forEach((fl) =>
    fl.addEventListener('pointerenter', () => gsap.fromTo(fl, { yPercent: 0 }, { yPercent: -18, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }))
  );
  gsap.to('.peek__bot', { y: -6, duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.5 });
}

export function initGuideBot(lenis) {
  initFooterPeek();

  let off = false;
  try { off = sessionStorage.getItem('sl-bot-off') === '1'; } catch {}
  if (off || matchMedia('(max-width: 700px)').matches) return;

  const bot = document.createElement('div');
  bot.className = 'bot';
  bot.innerHTML = `
    <i class="bot__shadow"></i>
    <button class="bot__btn" type="button" aria-label="Tarun's guide — tap to jump to the next section">${botSvg()}</button>
    <span class="bot__zzz" aria-hidden="true"><b>z</b><b>z</b><b>Z</b></span>
    <div class="bot__bubble" role="status" aria-live="polite">
      <b class="mono">Guide</b>
      <p></p>
      <div class="bot__row"><button class="bot__next mono" type="button">Next section ↓</button></div>
      <button class="bot__x" type="button" aria-label="Hide guide">×</button>
    </div>`;
  document.body.appendChild(bot);

  const btn = $('.bot__btn', bot);
  const svg = $('svg', bot);
  const bubble = $('.bot__bubble', bot);
  const msgEl = $('p', bubble);
  const shadow = $('.bot__shadow', bot);
  const eyes = svg.querySelector('.b-eyes');
  const flame = svg.querySelector('.b-flame');
  const armL = svg.querySelector('.b-armL');
  const armR = svg.querySelector('.b-armR');
  const legL = svg.querySelector('.b-legL');
  const legR = svg.querySelector('.b-legR');

  gsap.set(armL, { svgOrigin: '44 110' });
  gsap.set(armR, { svgOrigin: '96 110' });
  gsap.set(legL, { svgOrigin: '57 136' });
  gsap.set(legR, { svgOrigin: '83 136' });
  gsap.set(flame, { svgOrigin: '70 146', scaleY: 0, autoAlpha: 0 });
  bindBlinkAndOrb(svg);

  const width = () => btn.offsetWidth || 80;
  const height = () => width() * (BOT_H / 140);
  const state = {
    mode: 'floor', el: null, ox: 0, x: 24, y: innerHeight - 140,
    busy: false, idleAt: performance.now() + 3500, vel: 0,
    lastScroll: 0, lastAct: performance.now(), hidden: false, sleeping: false,
  };

  const validRect = (el) => {
    const r = el.getBoundingClientRect();
    return r.width < 40 || r.height < 8 || r.top < 96 || r.top > innerHeight - 60 || r.right < 10 || r.left > innerWidth - 10 || (el.offsetParent === null && getComputedStyle(el).position !== 'fixed') ? null : r;
  };

  const perchPos = (el, ox, sit = false) => {
    const w = width();
    const h = height();
    if (!el) return { x: gsap.utils.clamp(8, innerWidth - w - 8, state.x), y: innerHeight - h * STAND_RATIO - 54 };
    const r = el.getBoundingClientRect();
    return {
      x: gsap.utils.clamp(Math.max(6, r.left - w * 0.2), Math.min(innerWidth - w - 6, r.right - w * 0.8), r.left + ox),
      y: r.top - h * (sit ? SIT_RATIO : STAND_RATIO) + (sit ? 2 : 1),
    };
  };

  const wave = () => gsap.timeline().to(armR, { rotate: -120, duration: 0.25, ease: 'back.out(2)' }).to(armR, { rotate: -95, duration: 0.16, repeat: 5, yoyo: true, ease: 'sine.inOut' }).to(armR, { rotate: 0, duration: 0.3 });
  const setFlame = (on) => gsap.to(flame, { scaleY: on ? 1 : 0, autoAlpha: on ? 1 : 0, duration: 0.2 });

  const wake = () => {
    state.lastAct = performance.now();
    if (state.sleeping) {
      state.sleeping = false;
      bot.classList.remove('is-sleep');
      gsap.to(eyes, { scaleY: 1, duration: 0.2 });
      gsap.fromTo(btn, { y: 0 }, { y: -18, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' });
    }
  };

  let sitAnim = null;
  const setSit = (on) => {
    sitAnim?.kill();
    sitAnim = null;
    if (on) {
      gsap.to([legL, legR], { scaleY: 0.82, duration: 0.3 });
      sitAnim = gsap.timeline({ repeat: -1, yoyo: true }).to(legL, { rotate: -16, duration: 0.6, ease: 'sine.inOut' }).to(legR, { rotate: 16, duration: 0.6, ease: 'sine.inOut' }, 0.3);
    } else {
      gsap.to([legL, legR], { scaleY: 1, rotate: 0, duration: 0.25 });
    }
  };

  function jumpTo(el, opts = {}) {
    if (state.busy) return;
    if (state.mode === 'sit') setSit(false);
    const w = width();
    const r = el?.getBoundingClientRect();
    const ox = r ? gsap.utils.clamp(0, Math.max(0, r.width - w * 0.6), (r.width - w) * Math.random()) : 0;
    const start = { x: state.x, y: state.y };
    const dest = perchPos(el, ox, opts.sit);
    const dist = Math.hypot(dest.x - start.x, dest.y - start.y);
    const arc = opts.fall ? 10 : 60 + Math.min(240, dist * 0.3);
    const jet = !opts.fall && dist > 520;
    const dir = dest.x < start.x ? -1 : 1;
    state.busy = true;
    state.mode = 'jump';
    bot.classList.toggle('is-left', dir < 0);

    const p = { t: 0 };
    gsap.timeline({
      onComplete() {
        state.busy = false;
        state.el = el;
        state.ox = ox;
        state.mode = el ? (opts.sit ? 'sit' : 'stand') : 'floor';
        if (opts.sit) setSit(true);
        state.idleAt = performance.now() + gsap.utils.random(2400, 5200);
      },
    })
      .to(btn, { scaleY: 0.72, scaleX: 1.2, duration: 0.1, ease: 'power2.out', transformOrigin: '50% 95%' })
      .add(() => { gsap.to(armL, { rotate: 50, duration: 0.2 }); gsap.to(armR, { rotate: -50, duration: 0.2 }); if (jet) setFlame(true); })
      .to(p, {
        t: 1,
        duration: opts.fall ? 0.45 : 0.5 + Math.min(0.6, dist / 1500),
        ease: 'none',
        onStart: () => gsap.to(btn, { scaleY: 1.15, scaleX: 0.88, duration: 0.18, ease: 'power2.out' }),
        onUpdate() {
          const cur = perchPos(el, ox, opts.sit);
          state.x = start.x + (cur.x - start.x) * p.t;
          state.y = start.y + (cur.y - start.y) * (opts.fall ? p.t * p.t : p.t) - arc * 4 * p.t * (1 - p.t);
          gsap.set(btn, { rotation: dir * 10 * Math.sin(p.t * Math.PI) });
        },
      })
      .add(() => { setFlame(false); gsap.to([armL, armR], { rotate: 0, duration: 0.3 }); })
      .set(btn, { rotation: 0 })
      .to(btn, { scaleY: 0.7, scaleX: 1.25, duration: 0.09, ease: 'power2.out' })
      .to(btn, { scaleY: 1, scaleX: 1, duration: 0.6, ease: 'elastic.out(1, 0.35)' });
  }

  let typeTimer = null;
  let hideTimer = null;
  const say = (text, duration = 7) => {
    if (!text) return;
    clearInterval(typeTimer);
    hideTimer?.kill();
    gsap.fromTo(bubble, { autoAlpha: 0, scale: 0.6, y: 10 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(2.2)' });
    if (prefersReduced) {
      msgEl.textContent = text;
    } else {
      let i = 0;
      msgEl.textContent = '';
      typeTimer = setInterval(() => {
        msgEl.textContent = text.slice(0, ++i);
        if (i >= text.length) clearInterval(typeTimer);
      }, 17);
    }
    if (!state.busy && state.mode !== 'jump') wave();
    hideTimer = gsap.to(bubble, { autoAlpha: 0, scale: 0.8, duration: 0.3, delay: duration });
  };

  const sections = $$('[data-bot]');
  let activeSec = null;
  let candSec = null;
  let candAt = 0;

  const checkSections = () => {
    let best = null;
    let bestDist = Infinity;
    const mid = innerHeight * 0.38;
    for (const el of sections) {
      const r = el.getBoundingClientRect();
      if (r.bottom < 90 || r.top > innerHeight * 0.8 || r.width === 0) continue;
      const d = Math.abs(r.top - mid);
      if (d < bestDist) { bestDist = d; best = el; }
    }
    const now = performance.now();
    if (best === candSec) {
      if (best && best !== activeSec && now - candAt > 300) {
        activeSec = best;
        say(best.dataset.bot);
        wake();
        if (!state.busy && validRect(best) && !prefersReduced) jumpTo(best, { sit: Math.random() < 0.4 });
      }
    } else {
      candSec = best;
      candAt = now;
    }
  };

  const jumpNext = () => {
    const cur = lenis.scroll + 10;
    const next = sections.find((el) => el.getBoundingClientRect().top + lenis.scroll > cur + innerHeight * 0.45);
    if (next) lenis.scrollTo(next, { offset: -innerHeight * 0.3, duration: 1.5 });
    else lenis.scrollTo(document.body.scrollHeight, { duration: 1.8 });
    wake();
  };

  btn.addEventListener('click', () => {
    jumpNext();
    if (!prefersReduced) gsap.fromTo(btn, { rotation: 0 }, { rotation: 360, duration: 0.7, ease: 'back.out(1.4)' });
  });
  $('.bot__next', bot).addEventListener('click', jumpNext);
  bot.addEventListener('pointerenter', () => {
    wake();
    if (msgEl.textContent && gsap.getProperty(bubble, 'autoAlpha') === 0) say(msgEl.textContent, 4);
  });
  $('.bot__x', bot).addEventListener('click', (e) => {
    e.stopPropagation();
    try { sessionStorage.setItem('sl-bot-off', '1'); } catch {}
    gsap.to(bot, { y: '+=200', autoAlpha: 0, duration: 0.6, ease: 'back.in(2)', onComplete: () => bot.remove() });
  });

  let waved = false;
  window.addEventListener('pointermove', (e) => {
    trackEyes(eyes, svg, e.clientX, e.clientY);
    const d = Math.hypot(e.clientX - (state.x + width() / 2), e.clientY - (state.y + height() / 2));
    if (d < 130 && !waved) { waved = true; wake(); if (!state.busy) wave(); }
    if (d > 200) waved = false;
  }, { passive: true });
  lenis.on('scroll', ({ velocity }) => { state.vel = Math.abs(velocity); state.lastScroll = performance.now(); wake(); });

  const footer = $('.footer');
  if (footer) {
    ScrollTrigger.create({
      trigger: footer,
      start: 'top 75%',
      onEnter: () => { state.hidden = true; gsap.to(bot, { autoAlpha: 0, scale: 0.4, duration: 0.5, ease: 'back.in(2)' }); },
      onLeaveBack: () => { state.hidden = false; gsap.to(bot, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }); },
    });
  }

  gsap.set(bot, { x: state.x, y: state.y, autoAlpha: 0 });
  gsap.to(bot, { autoAlpha: 1, duration: 0.6, delay: prefersReduced ? 0 : 2.2 });
  gsap.delayedCall(prefersReduced ? 0 : 2.6, () => {
    if (!activeSec) say(document.body.dataset.botHello || "Hi! I'm Tarun's guide.");
  });

  let frameCount = 0;
  gsap.ticker.add(() => {
    if (state.hidden || !bot.isConnected) return;
    const now = performance.now();
    if (++frameCount % 6 === 0) checkSections();

    if (!prefersReduced && (state.mode === 'stand' || state.mode === 'sit') && !state.busy) {
      if (!state.el || !validRect(state.el)) {
        if (state.vel > 1.5) { state.el = null; jumpTo(null, { fall: true }); }
        else {
          const candidates = $$(PERCH_SEL).filter((el) => el !== state.el && validRect(el));
          if (candidates.length) jumpTo(candidates[0]);
          else jumpTo(null, { fall: true });
        }
      }
    }
    if (!state.sleeping && !state.busy && now - state.lastAct > 16000 && state.mode !== 'jump') {
      state.sleeping = true;
      bot.classList.add('is-sleep');
      if (state.mode === 'stand') { state.mode = 'sit'; setSit(true); }
      gsap.to(eyes, { scaleY: 0.12, duration: 0.4 });
    }
    if (state.mode !== 'jump') {
      const p = state.mode === 'floor' ? perchPos(null, 0) : perchPos(state.el, state.ox, state.mode === 'sit');
      state.x = p.x;
      state.y = p.y;
    }
    gsap.set(bot, { x: state.x, y: state.y });
    gsap.set(shadow, { opacity: state.mode === 'jump' ? 0.1 : 0.32, scaleX: state.mode === 'jump' ? 0.5 : 1 });
    bot.classList.toggle('is-flip', state.x > innerWidth * 0.55);
    bot.classList.toggle('is-below', state.y < 190);
  });
}
