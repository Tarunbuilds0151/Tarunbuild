import { $, prefersReduced } from './dom.js';

function makeSprite(color, size) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, color);
  g.addColorStop(0.45, color.replace(/[\d.]+\)$/, '0.35)'));
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return c;
}

export function initCtaFx() {
  const canvas = $('[data-cta-fx]');
  if (!canvas || prefersReduced) return;
  const ctx = canvas.getContext('2d');
  const fireSprite = makeSprite('rgba(255,110,30,0.9)', 64);
  const iceSprite = makeSprite('rgba(120,210,255,0.85)', 64);
  let w = 0;
  let h = 0;
  let visible = false;
  const particles = [];
  const pointer = { x: -10000, y: -10000 };

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width;
    h = r.height;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(canvas);

  canvas.parentElement.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
  });
  canvas.parentElement.addEventListener('pointerleave', () => { pointer.x = -10000; pointer.y = -10000; });

  const spawn = (ice) => ice
    ? { ice, x: Math.random() * w * 0.55, y: -10, vx: 0.15 + Math.random() * 0.4, vy: 0.35 + Math.random() * 0.7, life: 0, max: 500 + Math.random() * 400, s: 1.5 + Math.random() * 3.5, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.02 }
    : { ice, x: w * 0.45 + Math.random() * w * 0.55, y: h + 10, vx: -(0.1 + Math.random() * 0.5), vy: -(0.6 + Math.random() * 1.4), life: 0, max: 260 + Math.random() * 300, s: 1 + Math.random() * 3, r: 0, vr: 0 };

  const count = Math.min(140, Math.round(window.innerWidth / 10));
  let last = performance.now();

  const frame = (now) => {
    requestAnimationFrame(frame);
    if (!visible) { last = now; return; }
    const dt = Math.min((now - last) / 16.67, 3);
    last = now;
    while (particles.length < count) particles.push(spawn(particles.length % 2 === 0));

    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      const t = now * 0.001;
      if (p.ice) {
        p.vx += Math.sin(t + p.y * 0.01) * 0.004;
      } else {
        p.vx += Math.sin(t * 3 + p.x * 0.02) * 0.02;
        p.vy -= 0.004 * dt;
      }
      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < 22000) {
        const push = (1 - d2 / 22000) * 0.6;
        const d = Math.sqrt(d2 + 1);
        p.vx += (dx / d) * push;
        p.vy += (dy / d) * push;
      }
      p.vx *= 0.985;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += p.vr * dt;
      const lifeRatio = p.life / p.max;
      if (lifeRatio >= 1 || p.y > h + 20 || p.y < -30 || p.x < -30 || p.x > w + 30) {
        particles[i] = spawn(p.ice);
        continue;
      }
      const fade = Math.sin(Math.min(lifeRatio, 1) * Math.PI);
      ctx.globalAlpha = fade * (p.ice ? 0.75 : 0.9);
      const sz = p.s * (p.ice ? 6 : 7);
      ctx.drawImage(p.ice ? iceSprite : fireSprite, p.x - sz / 2, p.y - sz / 2, sz, sz);
      if (p.ice && p.s > 3.2) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.strokeStyle = 'rgba(190,235,255,0.6)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI) / 3;
          ctx.moveTo(Math.cos(a) * -p.s * 1.6, Math.sin(a) * -p.s * 1.6);
          ctx.lineTo(Math.cos(a) * p.s * 1.6, Math.sin(a) * p.s * 1.6);
        }
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  };
  requestAnimationFrame(frame);
}
