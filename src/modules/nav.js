import gsap from 'gsap';
import { $, $$ } from './dom.js';
import { SITE_CONFIG } from '../data/siteData.js';

export function initNav(lenis) {
  const nav = $('[data-nav]');
  const burger = $('[data-burger]');
  const menu = $('[data-menu]');
  const cursor = $('.cursor');
  const root = document.documentElement;
  const darkSel = '.spotlight, .cta, .footer__panel';

  const closeMenu = () => {
    if (!root.classList.contains('menu-open')) return;
    root.classList.remove('menu-open');
    burger?.setAttribute('aria-expanded', 'false');
    menu?.setAttribute('aria-hidden', 'true');
    lenis.start();
  };

  const updateDark = () => {
    nav?.classList.toggle('on-dark', $$(darkSel).some((el) => {
      const r = el.getBoundingClientRect();
      return r.top <= 46 && r.bottom >= 46;
    }));
  };

  $$(darkSel).forEach((el) => {
    el.addEventListener('pointerenter', () => cursor?.classList.add('on-dark'));
    el.addEventListener('pointerleave', () => cursor?.classList.remove('on-dark'));
  });

  let lastY = 0;
  lenis.on('scroll', ({ scroll }) => {
    nav?.classList.toggle('is-scrolled', scroll > 40);
    updateDark();
    nav?.classList.toggle('is-hidden', scroll > lastY && scroll > 600 && !root.classList.contains('menu-open'));
    lastY = scroll;
  });

  burger?.addEventListener('click', () => {
    const open = root.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', String(open));
    menu?.setAttribute('aria-hidden', String(!open));
    if (open) {
      lenis.stop();
      gsap.from('.menu__links a', { yPercent: 100, autoAlpha: 0, stagger: 0.05, duration: 0.8, ease: 'expo.out', delay: 0.15 });
    } else {
      lenis.start();
    }
  });

  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (link.hasAttribute('data-open-brief')) return;
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = href === '#top' ? document.body : document.querySelector(href);
      if (target) {
        e.preventDefault();
        closeMenu();
        lenis.start();
        lenis.scrollTo(target, { offset: href === '#top' ? 0 : -20, duration: 1.3 });
      }
    });
  });

  const clocks = $$('[data-clock]');
  const updateClock = () => {
    const str = new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: SITE_CONFIG.timezone,
    }).format(new Date());
    clocks.forEach((el) => { el.textContent = str; });
  };
  updateClock();
  setInterval(updateClock, 20000);

  return { closeMenu };
}
