import gsap from 'gsap';
import { $$, prefersReduced } from './dom.js';

export function initPhoneFrames(root = document) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const dev = entry.target.querySelector('.phone__dev');
      if (!dev) return;
      if (entry.isIntersecting) {
        dev._float?.play();
      } else {
        dev._float?.pause();
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  $$('.phone, .rc--ph', root).forEach((el) => {
    if (el.querySelector('.phone__dev')) return;
    const content = Array.from(el.childNodes).filter((n) => !(n.nodeType === 1 && n.tagName === 'FIGCAPTION'));
    if (!content.length) return;
    const dev = document.createElement('span');
    dev.className = 'phone__dev';
    dev.innerHTML = `<i class="phone__btn phone__btn--a"></i><i class="phone__btn phone__btn--b"></i><i class="phone__btn phone__btn--c"></i><span class="phone__screen"></span>`;
    const screen = dev.querySelector('.phone__screen');
    content.forEach((n) => screen.appendChild(n));
    screen.insertAdjacentHTML('beforeend', `<i class="phone__island"></i><i class="phone__glare"></i>`);
    el.prepend(dev);

    if (!prefersReduced && !el.classList.contains('rc--ph')) {
      dev._float = gsap.to(dev, {
        yPercent: -1.6,
        duration: gsap.utils.random(2.4, 3.4),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        paused: true,
        delay: gsap.utils.random(0, 1),
      });
    }
    io.observe(el);
  });
}
