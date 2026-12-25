import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $$, hasFinePointer, prefersReduced } from './dom.js';

const INK = '#0e0d0c';
const STROKE = 'stroke="#0e0d0c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"';

const DOODLE_SVGS = {
  eyes: `<svg viewBox="0 0 84 44"><ellipse cx="22" cy="22" rx="18" ry="19" fill="#fff" ${STROKE}/><ellipse cx="62" cy="22" rx="18" ry="19" fill="#fff" ${STROKE}/><g class="pup"><circle cx="22" cy="24" r="8" fill="${INK}"/><circle cx="62" cy="24" r="8" fill="${INK}"/><circle cx="25" cy="21" r="2.4" fill="#fff"/><circle cx="65" cy="21" r="2.4" fill="#fff"/></g></svg>`,
  heart: `<svg viewBox="0 0 48 44"><path d="M24 40C8 29 3 20 4 13 5 6 11 3 16 3c4 0 7 2 8 5 1-3 4-5 8-5 5 0 11 3 12 10 1 7-4 16-20 27z" fill="#ff5cc8" ${STROKE}/></svg>`,
  spark: `<svg viewBox="0 0 48 48"><path d="M24 3c2 12 6 17 21 21-15 4-19 9-21 21-2-12-6-17-21-21 15-4 19-9 21-21z" fill="#c8ff2e" ${STROKE}/></svg>`,
  star: `<svg viewBox="0 0 50 48"><path d="M25 3l6 14 15 1-12 10 4 15-13-8-13 8 4-15L4 18l15-1z" fill="#ffd23f" ${STROKE}/></svg>`,
  bolt: `<svg viewBox="0 0 40 56"><path d="M24 3 5 31h13l-4 22 21-30H22z" fill="#ffd23f" ${STROKE}/></svg>`,
  code: `<svg viewBox="0 0 64 54"><path d="M8 4h48a6 6 0 0 1 6 6v26a6 6 0 0 1-6 6H26l-12 9v-9H8a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6z" fill="#fff" ${STROKE}/><path d="M22 16l-7 7 7 7M42 16l7 7-7 7M35 13l-6 20" fill="none" ${STROKE}/></svg>`,
  cursor: `<svg viewBox="0 0 40 46"><path d="M5 3l30 18-13 3 8 15-6 3-8-15-11 9z" fill="#fff" ${STROKE}/></svg>`,
  plus: `<svg viewBox="0 0 40 40"><path d="M20 4v32M4 20h32" fill="none" ${STROKE} stroke-width="5"/></svg>`,
  chat: `<svg viewBox="0 0 60 50"><path d="M30 4c15 0 26 8 26 19S45 42 30 42c-4 0-8-1-11-2L6 46l4-10c-4-4-6-8-6-13C4 12 15 4 30 4z" fill="#c8ff2e" ${STROKE}/><circle cx="20" cy="23" r="3" fill="${INK}"/><circle cx="30" cy="23" r="3" fill="${INK}"/><circle cx="40" cy="23" r="3" fill="${INK}"/></svg>`,
};

const DOODLE_SIZES = { eyes: 74, heart: 40, spark: 42, star: 42, bolt: 30, code: 56, cursor: 30, plus: 26, chat: 52 };

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function initDoodles() {
  const pupils = [];
  $$('[data-doodles]').forEach((zone, idx) => {
    const names = zone.dataset.doodles.split(',').map((s) => s.trim()).filter((s) => DOODLE_SVGS[s]);
    const rand = seededRandom(97 + idx * 131);
    const items = [];

    names.forEach((name, i) => {
      const left = (i + idx) % 2 === 0 ? 2.5 + rand() * 6 : 91.5 + rand() * 6;
      const top = 10 + (Math.floor(i / 2) / Math.max(1, Math.ceil(names.length / 2) - 1 || 1)) * 78 + rand() * 6;
      const size = DOODLE_SIZES[name] * (0.85 + rand() * 0.45);
      const node = document.createElement('i');
      node.className = `dd dd--${name}`;
      node.innerHTML = DOODLE_SVGS[name];
      node.style.cssText = `left:${left.toFixed(1)}%;top:${Math.min(92, top).toFixed(1)}%;width:${(size * 0.85).toFixed(0)}px;--r:${(rand() * 40 - 20).toFixed(0)}deg`;
      zone.appendChild(node);
      items.push(node);
      const pup = node.querySelector('.pup');
      if (pup) pupils.push(pup);
    });

    if (prefersReduced) return;

    gsap.set(items, { scale: 0, rotate: (i) => Number(items[i].style.getPropertyValue('--r').replace('deg', '')) });
    ScrollTrigger.create({
      trigger: zone.parentElement,
      start: 'top 80%',
      once: true,
      onEnter: () => gsap.to(items, { scale: 1, duration: 0.8, ease: 'back.out(2.6)', stagger: { each: 0.07, from: 'random' } }),
    });

    const floats = items.map((el) =>
      gsap.to(el, { y: `+=${8 + rand() * 12}`, rotate: `+=${rand() * 16 - 8}`, duration: 2.2 + rand() * 2, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: rand(), paused: true })
    );
    new IntersectionObserver(([entry]) => {
      floats.forEach((t) => (entry.isIntersecting ? t.play() : t.pause()));
    }).observe(zone.parentElement);

    gsap.fromTo(zone, { yPercent: -6 }, {
      yPercent: 6,
      ease: 'none',
      scrollTrigger: { trigger: zone.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  if (pupils.length && hasFinePointer && !prefersReduced) {
    window.addEventListener('pointermove', (e) => {
      pupils.forEach((pup) => {
        const svg = pup.ownerSVGElement;
        if (!svg) return;
        const r = svg.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const angle = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
        gsap.to(pup, { x: Math.cos(angle) * 6, y: Math.sin(angle) * 5, duration: 0.3, ease: 'power3', overwrite: true });
      });
    }, { passive: true });
  }
}
