import gsap from 'gsap';
import { $, prefersReduced } from './dom.js';

export function startVeilProgress() {
  const veil = $('[data-veil]');
  if (!veil) return { finish: () => Promise.resolve() };
  const pct = $('[data-veil-pct]', veil);
  const core = $('[data-veil-core]', veil);
  const iconw = $('[data-veil-iconw]', veil);
  const logs = Array.from(veil.querySelectorAll('[data-veil-log] li'));
  const isWarm = document.documentElement.classList.contains('warm');
  let n = isWarm ? 64 : 0;
  let done = false;

  const update = (val) => {
    veil.style.setProperty('--p', String(val));
    if (pct) pct.textContent = String(Math.round(val));
    logs.forEach((li) => li.classList.toggle('on', val >= Number(li.dataset.at)));
  };

  if (prefersReduced) {
    veil.remove();
    return { finish: () => Promise.resolve() };
  }

  const tick = () => {
    if (done) return;
    n += (96 - n) * (isWarm ? 0.09 : 0.055);
    update(n);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  try { sessionStorage.setItem('sl-v', '1'); } catch {}

  return {
    finish(delay = 0) {
      if (done) return Promise.resolve();
      done = true;
      window.__vdone = true;
      return new Promise((resolve) => {
        const obj = { v: n };
        const main = $('#main');
        const tl = gsap.timeline({
          delay,
          onComplete: () => gsap.set(veil, { autoAlpha: 0, clipPath: 'none', display: 'none' }),
        });
        tl.to(obj, { v: 100, duration: 0.32, ease: 'power2.out', onUpdate: () => update(obj.v) });
        if (iconw) tl.fromTo(iconw, { scale: 1 }, { scale: 1.25, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' }, 0.25);
        tl.to(core, { y: -30, autoAlpha: 0, duration: 0.32, ease: 'power2.in' }, 0.42);
        tl.fromTo(
          veil,
          { clipPath: 'inset(0% 0% 0% 0% round 0% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 100% 0% round 0% 0% 50% 50%)', duration: 0.72, ease: 'expo.inOut' },
          0.52
        );
        if (main) tl.fromTo(main, { y: 60 }, { y: 0, duration: 0.95, ease: 'expo.out', clearProps: 'transform' }, 0.65);
        tl.add(() => resolve(), 0.7);
      });
    },
  };
}
