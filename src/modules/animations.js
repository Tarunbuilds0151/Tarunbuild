import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, prefersReduced, observeOnce, splitWordsMasked, createOdometer } from './dom.js';
import { initHeroGl } from './heroGl.js';
import { HERO_DATA } from '../data/siteData.js';

function startMarquee(track, speed) {
  if (!track) return;
  Array.from(track.children).forEach((child) => track.appendChild(child.cloneNode(true)));
  const half = () => track.scrollWidth / 2;
  const tween = gsap.to(track, {
    x: () => -half(),
    duration: () => half() / speed,
    ease: 'none',
    repeat: -1,
    modifiers: { x: gsap.utils.unitize((x) => parseFloat(x) % half()) },
  });
  track.addEventListener('mouseenter', () => gsap.to(tween, { timeScale: 0.2, duration: 0.6 }));
  track.addEventListener('mouseleave', () => gsap.to(tween, { timeScale: 1, duration: 0.6 }));
  if (prefersReduced) tween.pause();
  ScrollTrigger.create({
    onUpdate: (self) => {
      const boost = Math.min(Math.abs(self.getVelocity()) / 800, 3);
      gsap.to(tween, { timeScale: 1 + boost, duration: 0.3, overwrite: true });
      gsap.to(tween, { timeScale: 1, duration: 1, delay: 0.3 });
    },
  });
}

function animateCounters(els) {
  els.forEach((el) => {
    const end = Number(el.dataset.count);
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end,
      duration: prefersReduced ? 0 : 1.8,
      ease: 'power3.out',
      onUpdate: () => el.style.setProperty('--n', String(Math.round(obj.v))),
      onComplete: () => el.style.setProperty('--n', String(end)),
    });
  });
}

export function initAnimations(lenis, veil) {
  // Split headlines with masked word reveal
  $$('.split').forEach((el) => {
    const words = splitWordsMasked(el);
    if (!prefersReduced) {
      gsap.from(words, {
        yPercent: 115,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.05,
        scrollTrigger: { trigger: el, start: 'top 88%' },
      });
    }
  });

  // Hero & WebGL
  const hero = $('[data-hero]');
  const stage = $('[data-stage]');
  const tags = { ice: $('[data-tag=ice]'), fire: $('[data-tag=fire]') };
  const cursor = $('.cursor');
  const title = $('[data-hero-title]');
  const titleWords = $$('.w', title);

  const glPromise = initHeroGl({
    canvas: $('[data-gl]'),
    stage,
    srcs: { base: HERO_DATA.imageBase, fx: HERO_DATA.imageFx, depth: HERO_DATA.imageDepth },
    reduced: prefersReduced,
    onHeat: (heat) => {
      gsap.to(document.documentElement, { '--heat': heat, duration: 0.6, overwrite: true });
      tags.ice?.classList.toggle('is-hot', heat < -0.3);
      tags.fire?.classList.toggle('is-hot', heat > 0.3);
      cursor?.classList.toggle('is-ice', heat < -0.3);
      cursor?.classList.toggle('is-fire', heat > 0.3);
      if (heat !== 0) hero?.classList.add('is-touched');
    },
  }).then((gl) => {
    if (gl) document.body.classList.add('gl-ready');
    return gl;
  }).catch(() => null);

  $$('[data-count]').forEach((el) => el.style.setProperty('--n', prefersReduced ? el.dataset.count : '0'));

  const playHeroIntro = () => {
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .add(() => { glPromise.then((gl) => gl && gsap.to(gl.state, { intro: 1, duration: 1.5, ease: 'power2.out' })); })
      .fromTo(stage, { y: 70, scale: 0.94, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 1.6 }, 0)
      .to(titleWords, { yPercent: 0, duration: 1.3, stagger: 0.07 }, 0.22)
      .to(title, { '--ul': 1, duration: 1.1, ease: 'expo.inOut' }, 0.95)
      .to('.reveal-up', { y: 0, autoAlpha: 1, duration: 1.0, stagger: 0.08 }, 0.55)
      .to(tags.ice, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'back.out(1.6)' }, 0.95)
      .to(tags.fire, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'back.out(1.6)' }, 1.1)
      .add(() => { lenis.start(); animateCounters($$('[data-count]', hero)); }, 0.7);
  };

  if (prefersReduced) {
    $('[data-veil]')?.remove();
    glPromise.then((gl) => gl && (gl.state.intro = 1));
    lenis.start();
  } else {
    gsap.set(titleWords, { yPercent: 110 });
    gsap.set('.reveal-up', { y: 24, autoAlpha: 0 });
    gsap.set([tags.ice, tags.fire], { autoAlpha: 0, scale: 0.8 });
    gsap.set(title, { '--ul': 0 });
    Promise.race([glPromise, new Promise((r) => setTimeout(r, 1800))]).then(() => veil.finish(0).then(playHeroIntro));

    gsap.to(stage, { scale: 0.86, yPercent: 8, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to(title, { yPercent: -40, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to(['.hero__top', '.hero__foot'], { y: -80, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: hero, start: '10% top', end: '60% top', scrub: true } });
  }

  // Marquees
  startMarquee($('.marquee__track'), 60);
  startMarquee($('.tmarquee__row'), 40);

  // Forge Story pinned 5-stage device transformation
  const story = $('[data-story]');
  if (story) {
    const pin = $('[data-story-pin]', story);
    const media = $('[data-story-media]', story);
    const gap = $('.story__gap', story);
    const steps = $$('[data-forge-steps] li', story);
    const codeLines = $$('.cl', media);
    const buildStatus = $('[data-build-status]', media);
    const setStep = (idx) => steps.forEach((li, i) => { li.classList.toggle('is-on', i === idx); li.classList.toggle('is-done', i < idx); });

    const getGapInset = () => {
      const p = pin.getBoundingClientRect();
      const g = gap.getBoundingClientRect();
      return `inset(${g.top - p.top}px ${p.right - g.right}px ${p.bottom - g.bottom}px ${g.left - p.left}px round ${g.height / 2}px)`;
    };

    if (prefersReduced) {
      gsap.set(media, { clipPath: 'inset(0px 0px 0px 0px round 0px)' });
      setStep(4);
    } else {
      gsap.set(media, { clipPath: getGapInset });
      gsap.set('.fl-wire, .fl-ui', { clipPath: 'inset(0% 0% 100% 0%)' });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: pin, start: 'top top', end: '+=430%', pin: true, scrub: 1, invalidateOnRefresh: true },
        onUpdate: () => {
          const t = tl.time();
          setStep(t < 2.3 ? 0 : t < 3.4 ? 1 : t < 4.6 ? 2 : t < 5.9 ? 3 : 4);
          const live = t > 5.9;
          buildStatus.textContent = live ? 'live ✓' : 'building…';
          buildStatus.classList.toggle('is-live', live);
          gsap.set('[data-forge-bar]', { scaleX: tl.progress() });
        },
      });
      tl.to('[data-story-l]', { xPercent: -60, autoAlpha: 0, ease: 'power2.in', duration: 1 }, 0.15)
        .to('[data-story-r]', { xPercent: 60, autoAlpha: 0, ease: 'power2.in', duration: 1 }, 0.15)
        .to('[data-story-kick]', { autoAlpha: 0, y: -20, duration: 0.4 }, 0)
        .to(media, { clipPath: 'inset(0px 0px 0px 0px round 0px)', ease: 'power2.inOut', duration: 1.3 }, 0.1)
        .from('[data-forge-phone]', { rotateX: 62, rotateZ: -16, y: 260, scale: 0.72, autoAlpha: 0, duration: 1.2, ease: 'power3.out' }, 0.7)
        .from('[data-forge-steps]', { x: -80, autoAlpha: 0, duration: 0.6 }, 1)
        .fromTo('[data-forge-scan]', { top: '0%', autoAlpha: 1 }, { top: '100%', duration: 1, ease: 'none' }, 2.3)
        .to('.fl-wire', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'none' }, 2.3)
        .fromTo('[data-forge-scan]', { top: '0%' }, { top: '100%', duration: 1, ease: 'none' }, 3.4)
        .to('.fl-ui', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'none' }, 3.4)
        .set('[data-forge-scan]', { autoAlpha: 0 }, 4.45)
        .from('[data-notes-wire] span', { autoAlpha: 0, scale: 0.6, x: (i) => (i % 2 ? -24 : 24), stagger: 0.14, duration: 0.3, ease: 'back.out(2.2)' }, 2.45)
        .to('[data-notes-wire] span', { autoAlpha: 0, y: -10, duration: 0.2, stagger: 0.04 }, 3.3)
        .from('[data-notes-ui] span', { autoAlpha: 0, scale: 0.6, x: (i) => (i % 2 ? -24 : 24), stagger: 0.14, duration: 0.3, ease: 'back.out(2.2)' }, 3.55)
        .to('[data-notes-ui] span', { autoAlpha: 0, y: -10, duration: 0.2, stagger: 0.04 }, 4.5)
        .to('[data-forge-phone]', { xPercent: 42, rotateY: -16, duration: 0.8, ease: 'power2.inOut' }, 4.6)
        .from('[data-forge-code]', { xPercent: -30, rotateY: 22, autoAlpha: 0, duration: 0.7, ease: 'back.out(1.4)' }, 4.7)
        .from(codeLines, { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.14, ease: 'steps(12)', stagger: 0.14 }, 4.95)
        .to('[data-forge-code]', { autoAlpha: 0, xPercent: -20, duration: 0.5 }, 5.9)
        .to('[data-forge-phone]', { xPercent: 0, rotateY: 0, scale: 1.05, duration: 0.7, ease: 'back.out(1.6)' }, 5.9)
        .from('[data-forge-push]', { yPercent: -180, autoAlpha: 0, duration: 0.5, ease: 'back.out(2)' }, 6.3)
        .from('[data-forge-stores] span', { y: 40, autoAlpha: 0, scale: 0.7, stagger: 0.1, duration: 0.45, ease: 'back.out(2.4)' }, 6.5)
        .to({}, { duration: 0.7 });
    }
  }

  // Services pinned 6-scene switcher
  const svc = $('[data-svc]');
  if (svc) {
    const scenes = $$('.scene', svc);
    const items = $$('[data-svc-list] li', svc);
    let current = 0;

    const enterScene = (scene) => {
      gsap.fromTo($$('.phone, .browser, .kpi, .chat, .term', scene), { y: 50, autoAlpha: 0, rotate: (i) => (i % 2 ? 3 : -3) }, { y: 0, autoAlpha: 1, rotate: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08 });
      gsap.fromTo($$('.bub', scene), { y: 18, autoAlpha: 0, scale: 0.9 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(2)', stagger: 0.35, delay: 0.25 });
      gsap.fromTo($$('.term__body .ln', scene), { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.25, stagger: 0.22, delay: 0.25 });
      $$('[data-ticker]', scene).forEach((el) => {
        const obj = { v: 0 };
        gsap.to(obj, { v: Number(el.dataset.ticker), duration: 1.5, ease: 'power3.out', onUpdate: () => (el.textContent = String(Math.round(obj.v))) });
      });
      gsap.fromTo($('.scene__cap', scene), { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'expo.out', delay: 0.1 });
    };

    const showScene = (nextIdx) => {
      if (nextIdx === current) return;
      const prev = scenes[current];
      const next = scenes[nextIdx];
      gsap.to(prev, { autoAlpha: 0, y: nextIdx > current ? -40 : 40, scale: 0.97, duration: 0.45, ease: 'power2.in', onComplete: () => prev.classList.remove('is-on') });
      next.classList.add('is-on');
      gsap.fromTo(next, { autoAlpha: 0, y: nextIdx > current ? 40 : -40, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.65, ease: 'expo.out', delay: 0.16 });
      enterScene(next);
      items.forEach((li, i) => li.classList.toggle('is-on', i === nextIdx));
      current = nextIdx;
    };

    scenes.forEach((sc, i) => gsap.set(sc, { autoAlpha: i === 0 ? 1 : 0 }));
    const st = ScrollTrigger.create({
      trigger: '[data-svc-pin]',
      start: 'top top',
      end: () => `+=${(scenes.length - 1) * innerHeight * 0.75}`,
      pin: true,
      scrub: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        gsap.set('[data-svc-bar]', { scaleY: self.progress });
        showScene(Math.min(scenes.length - 1, Math.round(self.progress * (scenes.length - 1))));
      },
      onEnter: () => enterScene(scenes[0]),
    });
    items.forEach((li, i) => li.addEventListener('click', () => lenis.scrollTo(st.start + (st.end - st.start) * (i / (scenes.length - 1)), { duration: 1.1 })));
  }

  // Stack 3D Drum Wheel
  const wheel = $('[data-wheel]');
  if (wheel) {
    const items = $$('[data-wheel-list] li', wheel);
    const idxEl = $('[data-wheel-idx]', wheel);
    const n = items.length;
    let pos = 0;
    let active = -1;
    const render = () => {
      items.forEach((el, i) => {
        const diff = i - pos;
        const abs = Math.abs(diff);
        const angle = Math.max(-80, Math.min(80, diff * 17));
        gsap.set(el, {
          y: diff * 64 * Math.cos((angle * Math.PI) / 360),
          rotateX: -angle,
          z: -abs * 18,
          autoAlpha: Math.max(0, 1 - abs * 0.19),
          scale: 1 - Math.min(abs, 4) * 0.04,
        });
      });
      const r = Math.round(pos);
      if (r !== active) {
        active = r;
        items.forEach((el, i) => el.classList.toggle('is-on', i === r));
        idxEl.textContent = String(r + 1).padStart(2, '0');
      }
    };
    render();
    if (!prefersReduced) {
      const obj = { p: 0 };
      gsap.to(obj, {
        p: 1,
        ease: 'none',
        onUpdate: () => { pos = obj.p * (n - 1); render(); },
        scrollTrigger: { trigger: '[data-wheel-pin]', start: 'top top', end: () => `+=${n * 70}`, pin: true, scrub: 0.6, anticipatePin: 1 },
      });
    }
  }

  // 3D Product Ring
  const ring = $('[data-ring]');
  if (ring) {
    const wheelEl = $('[data-ring-wheel]', ring);
    const cards = $$('.rc', ring);
    const n = cards.length;
    const step = 360 / n;
    const nameEl = $('[data-ring-name]', ring);
    const typeEl = $('[data-ring-type]', ring);
    const radius = () => Math.min(640, Math.max(240, innerWidth * 0.4));
    const place = () => cards.forEach((c, i) => { c.style.transform = `translate(-50%, -50%) rotateY(${i * step}deg) translateZ(${radius()}px)`; });
    place();
    window.addEventListener('resize', place);
    const setOdo = createOdometer($('[data-odo-ring]', ring), 3);
    setOdo(0);

    let front = -1;
    const rotateRing = (deg) => {
      wheelEl.style.transform = `translateZ(${-radius()}px) rotateY(${deg}deg)`;
      const f = ((Math.round(-deg / step) % n) + n) % n;
      if (f !== front) {
        front = f;
        cards.forEach((c, i) => c.classList.toggle('is-front', i === f));
        nameEl.textContent = $('b', cards[f]).textContent;
        typeEl.textContent = $('figcaption span', cards[f]).textContent;
        if (!prefersReduced) gsap.fromTo('[data-ring-cap]', { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.35, ease: 'back.out(2)', overwrite: true });
      }
    };
    rotateRing(0);

    if (prefersReduced) {
      setOdo(150);
    } else {
      const obj = { p: 0 };
      gsap.to(obj, {
        p: 1,
        ease: 'none',
        scrollTrigger: { trigger: '[data-ring-pin]', start: 'top top', end: '+=240%', pin: true, scrub: 1 },
        onUpdate: () => rotateRing(-obj.p * 360 * 1.2),
      });
      gsap.from('.ring__title', { yPercent: 30, autoAlpha: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: ring, start: 'top 70%' } });
      observeOnce(ring, () => {
        const num = { v: 0 };
        gsap.to(num, { v: 150, duration: 2.5, ease: 'power2.inOut', onUpdate: () => setOdo(num.v), onComplete: () => setOdo(150) });
      }, '0px 0px -30% 0px');
    }
  }

  // Horizontal Case Studies track
  const workTrack = $('[data-work-track]');
  if (workTrack) {
    const workPin = $('[data-work-pin]');
    const idxEl = $('[data-work-idx]');
    const bar = $('[data-work-bar]');
    const cards = $$('.case', workTrack);
    const maxDist = () => Math.max(0, workTrack.scrollWidth - innerWidth);
    const hTween = gsap.to(workTrack, {
      x: () => -maxDist(),
      ease: 'none',
      scrollTrigger: {
        trigger: workPin,
        start: 'top top',
        end: () => `+=${maxDist()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          gsap.set(bar, { scaleX: self.progress });
          idxEl.textContent = String(Math.min(7, Math.round(self.progress * (cards.length - 1)) + 1)).padStart(2, '0');
        },
      },
    });
    if (!prefersReduced) {
      cards.forEach((card) => {
        $$('.phone, .browser, .stat-card', card).forEach((dev, i) => {
          gsap.fromTo(dev, { x: 40 + i * 24, rotate: i % 2 ? 3 : -2 }, {
            x: -18 - i * 8,
            rotate: 0,
            ease: 'none',
            scrollTrigger: { trigger: card, containerAnimation: hTween, start: 'left right', end: 'right left', scrub: true },
          });
        });
      });
    }
  }

  // Stats Odometers
  $$('[data-odo]').forEach((el) => {
    const target = Number(el.dataset.odo);
    const set = createOdometer(el, String(target).length);
    set(0);
    if (prefersReduced) set(target);
    else observeOnce(el, () => {
      const obj = { v: 0 };
      gsap.to(obj, { v: target, duration: 2.3, ease: 'power2.inOut', onUpdate: () => set(obj.v), onComplete: () => set(target) });
    });
  });
  if (!prefersReduced) {
    gsap.fromTo('.stats__sweep', { xPercent: -60 }, { xPercent: 60, ease: 'none', scrollTrigger: { trigger: '.stats', start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  // About reveal + parallax + role cycler
  $$('.pcard').forEach((card, i) => {
    const media = $('.pcard__media', card);
    if (!prefersReduced) {
      gsap.fromTo(media, { clipPath: 'inset(100% 0% 0% 0% round 26px)' }, { clipPath: 'inset(0% 0% 0% 0% round 26px)', duration: 1.5, ease: 'expo.inOut', delay: i * 0.15, scrollTrigger: { trigger: '.pduo', start: 'top 75%' } });
      gsap.fromTo($('img', media), { yPercent: 0 }, { yPercent: -7, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from($$('.pcard__cap > *', card), { y: 30, autoAlpha: 0, stagger: 0.08, duration: 1, ease: 'expo.out', delay: 0.55 + i * 0.15, scrollTrigger: { trigger: '.pduo', start: 'top 75%' } });
    }
  });
  $$('[data-roles]').forEach((el) => {
    const roles = el.dataset.roles.split('|');
    if (roles.length < 2 || prefersReduced) return;
    let i = 0;
    const span = $('span', el);
    const cycle = () => {
      i = (i + 1) % roles.length;
      gsap.timeline().to(span, { yPercent: -110, duration: 0.45, ease: 'power3.in' }).add(() => { span.textContent = roles[i]; }).fromTo(span, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'expo.out' });
    };
    ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        if (self.isActive) el._t ??= setInterval(cycle, 2200);
        else { clearInterval(el._t); el._t = null; }
      },
    });
  });

  // GitHub spotlight 3D screen stack
  if (!prefersReduced) {
    gsap.timeline({ scrollTrigger: { trigger: '[data-spotlight]', start: 'top 75%', end: 'center center', scrub: 1 } })
      .from('.spotlight__screens .s1', { rotateY: -28, rotateX: 12, x: 80, y: 60, autoAlpha: 0 }, 0)
      .from('.spotlight__screens .s2', { rotateY: -28, rotateX: 12, x: 160, y: 120, autoAlpha: 0 }, 0.1)
      .from('.spotlight__screens .s3', { rotateY: -28, rotateX: 12, x: 240, y: 180, autoAlpha: 0 }, 0.2);
  }

  // Process horizontal film reel
  const flow = $('[data-flow]');
  if (flow && !prefersReduced) {
    const track = $('[data-flow-track]', flow);
    const panels = $$('.fp', flow);
    const maxDist = () => Math.max(0, track.scrollWidth - innerWidth);
    const fTween = gsap.to(track, {
      x: () => -maxDist(),
      ease: 'none',
      scrollTrigger: { trigger: '[data-flow-pin]', start: 'top top', end: () => `+=${maxDist()}`, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    panels.forEach((fp) => {
      const cfg = (s, e) => ({ trigger: fp, containerAnimation: fTween, start: s, end: e, scrub: true });
      gsap.from($('.flow__word', fp), { yPercent: 110, rotate: -5, ease: 'none', scrollTrigger: cfg('left 95%', 'left 40%') });
      gsap.fromTo($('.fp__n', fp), { xPercent: 40 }, { xPercent: -40, ease: 'none', scrollTrigger: cfg('left right', 'right left') });
      gsap.from($('.fp__vis', fp), { rotate: 14, scale: 0.55, autoAlpha: 0, ease: 'none', scrollTrigger: cfg('left 90%', 'left 35%') });
      gsap.from($$('p, .fp__t', fp), { y: 40, autoAlpha: 0, ease: 'none', scrollTrigger: cfg('left 80%', 'left 40%') });
    });

    // Idle SVG loops
    gsap.to('.v-lens', { x: 70, y: -24, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.from('.v-notes rect', { scale: 0, transformOrigin: '50% 50%', stagger: 0.15, duration: 0.6, ease: 'back.out(2.4)', repeat: -1, repeatDelay: 2.4 });
    const draw = $('.v-draw');
    if (draw) {
      const len = draw.getTotalLength();
      gsap.fromTo(draw, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2.4, ease: 'power1.inOut', repeat: -1, repeatDelay: 0.8 });
    }
    gsap.to('.v-pen', { x: -120, y: 20, rotate: -10, duration: 1.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.v-bars rect', { scaleX: 0.25, transformOrigin: '0 50%', stagger: 0.2, duration: 0.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.v-rocket', { y: -16, duration: 0.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.v-fire', { scaleY: 1.35, transformOrigin: '50% 0%', duration: 0.14, repeat: -1, yoyo: true });
  }

  // Smooth FAQ accordion
  $$('.qa').forEach((qa) => {
    const sum = $('summary', qa);
    const body = $('.qa__a', qa);
    sum.addEventListener('click', (e) => {
      e.preventDefault();
      if (qa.open) {
        gsap.to(body, { height: 0, duration: 0.45, ease: 'power3.inOut', onComplete: () => { qa.open = false; gsap.set(body, { clearProps: 'height' }); ScrollTrigger.refresh(); } });
      } else {
        qa.open = true;
        gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: 0.55, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
      }
    });
  });
  gsap.from('.faq .qa', { y: 30, autoAlpha: 0, stagger: 0.07, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.faq__list', start: 'top 85%' } });

  // CTA stagger & mobile sticky CTA
  gsap.from('.cta__row > *, .cta__facts li', { y: 36, autoAlpha: 0, stagger: 0.08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.cta', start: 'top 75%' } });
  const mcta = $('[data-mcta]');
  const cta = $('.cta');
  if (mcta && cta) {
    ScrollTrigger.create({
      trigger: document.body,
      start: '600 top',
      endTrigger: cta,
      end: 'top bottom',
      onToggle: (self) => mcta.classList.toggle('is-on', self.isActive),
    });
  }

  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}
