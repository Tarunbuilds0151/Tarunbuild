import gsap from 'gsap';
import { $, $$, hasFinePointer, prefersReduced } from './dom.js';

export function bindCursorTargets(root = document) {
  if (!hasFinePointer || prefersReduced) return;
  const cursor = $('.cursor');
  const label = $('.cursor__label');
  if (!cursor || !label) return;

  $$('a, button, summary, label, [data-cursor]', root).forEach((el) => {
    if (el._cur) return;
    el._cur = true;
    el.addEventListener('pointerenter', () => {
      const txt = el.dataset.cursor;
      if (txt) {
        label.textContent = txt;
        cursor.classList.add('is-label');
      } else {
        cursor.classList.add('is-hover');
      }
    });
    el.addEventListener('pointerleave', () => cursor.classList.remove('is-label', 'is-hover'));
  });

  $$('.magnetic', root).forEach((el) => {
    if (el._mag) return;
    el._mag = true;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

export function initCursor() {
  if (!hasFinePointer || prefersReduced) return;
  document.documentElement.classList.add('has-cursor');
  const dot = $('.cursor__dot');
  const ring = $('.cursor__ring');
  if (!dot || !ring) return;

  const dx = gsap.quickTo(dot, 'x', { duration: 0.08 });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });

  window.addEventListener('pointermove', (e) => {
    dx(e.clientX);
    dy(e.clientY);
    rx(e.clientX);
    ry(e.clientY);
  }, { passive: true });
  window.addEventListener('scroll', () => cursorClear(), { passive: true });
  document.addEventListener('pointerleave', () => cursorClear());

  function cursorClear() {
    const cur = $('.cursor');
    cur?.classList.remove('is-label', 'is-hover');
  }

  bindCursorTargets();
}
