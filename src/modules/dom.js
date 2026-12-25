export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export function observeOnce(el, cb, rootMargin = '0px 0px -12% 0px') {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        io.disconnect();
        cb();
      }
    }
  }, { rootMargin });
  io.observe(el);
}

/**
 * Lightweight word-mask splitter (replaces commercial SplitText cleanly).
 * Preserves nested accent spans like .serif, .hl, and .grad.
 */
export function splitWordsMasked(el) {
  const words = [];
  const walk = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent;
      if (!text.trim()) return;
      const frag = document.createDocumentFragment();
      const parts = text.split(/(\s+)/);
      for (const part of parts) {
        if (!part) continue;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const mask = document.createElement('span');
          mask.className = 'word-mask';
          const w = document.createElement('span');
          w.className = 'word';
          w.textContent = part;
          mask.appendChild(w);
          frag.appendChild(mask);
          words.push(w);
        }
      }
      node.replaceWith(frag);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(walk);
    }
  };
  Array.from(el.childNodes).forEach(walk);
  return words;
}

/**
 * Rolling odometer column builder for animated counter transitions.
 */
export function createOdometer(el, digits) {
  el.innerHTML = Array.from({ length: digits }, () =>
    `<span class="odo__col"><span class="odo__strip">${'01234567890'.split('').map((d) => `<i data-d="${d}"></i>`).join('')}</span></span>`
  ).join('');
  const cols = $$('.odo__col', el);
  const strips = $$('.odo__strip', el);
  return (value) => {
    const v = Math.max(0, value);
    strips.forEach((strip, i) => {
      const place = 10 ** (digits - 1 - i);
      let d = (v / place) % 10;
      if (place > 1) {
        const sub = (v / (place / 10)) % 10;
        d = Math.floor(d) + (sub > 9 ? sub - 9 : 0);
      }
      strip.style.transform = `translateY(${(-d / 11) * 100}%)`;
      cols[i].classList.toggle('is-lead', i < digits - 1 && v < place - 0.5);
    });
  };
}
