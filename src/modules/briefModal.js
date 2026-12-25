import gsap from 'gsap';
import { BRIEF_STEPS, SITE_CONFIG, waUrl, gmailUrl } from '../data/siteData.js';
import { $, $$, prefersReduced } from './dom.js';
import { botSvg } from './guideBot.js';
import { bindCursorTargets } from './cursor.js';

export function initBriefModal(lenis) {
  const modal = document.createElement('div');
  modal.className = 'bm';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Start a project');
  modal.hidden = true;
  modal.innerHTML = `
    <div class="bm__scrim" data-bm-close></div>
    <div class="bm__panel">
      <aside class="bm__side">
        <div class="bm__brand">${SITE_CONFIG.brand}<span class="dot"></span></div>
        <div class="bm__bot">${botSvg()}</div>
        <div class="bm__say" aria-live="polite"><b class="mono">Guide</b><p></p></div>
        <ol class="bm__steps mono">${BRIEF_STEPS.map((s, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${s.label}</li>`).join('')}</ol>
      </aside>
      <section class="bm__main">
        <button class="bm__x" type="button" data-bm-close aria-label="Close">×</button>
        <div class="bm__bar"><i></i></div>
        <div class="bm__stage" data-bm-stage></div>
        <div class="bm__nav">
          <button class="bm__back mono" type="button" data-bm-back>← Back</button>
          <button class="btn btn--primary bm__next" type="button" data-bm-next><span>Next</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
        </div>
      </section>
    </div>`;
  document.body.appendChild(modal);

  const stage = $('[data-bm-stage]', modal);
  const sayEl = $('.bm__say p', modal);
  const botEl = $('.bm__bot svg', modal);
  const nextBtn = $('[data-bm-next]', modal);
  const backBtn = $('[data-bm-back]', modal);
  const bar = $('.bm__bar i', modal);
  const stepItems = $$('.bm__steps li', modal);

  const form = { type: [], stage: '', budget: 'Not sure yet', time: '', name: '', contact: '', idea: '' };
  let idx = 0;
  let typeTimer = null;
  let prevFocus = null;

  const botSay = (msg) => {
    clearInterval(typeTimer);
    if (prefersReduced) { sayEl.textContent = msg; return; }
    let i = 0;
    sayEl.textContent = '';
    typeTimer = setInterval(() => {
      sayEl.textContent = msg.slice(0, ++i);
      if (i >= msg.length) clearInterval(typeTimer);
    }, 15);
    gsap.fromTo(botEl, { y: 0, rotate: 0 }, { y: -10, rotate: -4, duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut' });
    const armR = botEl.querySelector('.b-armR');
    if (armR) gsap.fromTo(armR, { rotate: 0 }, { rotate: -110, svgOrigin: '96 110', duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' });
  };

  const renderOpts = (step) => (step.opts || []).map((o) => {
    const active = step.multi ? form[step.key].includes(o.v) : form[step.key] === o.v;
    return `<button type="button" class="bm__opt${active ? ' is-on' : ''}" data-v="${o.v}" aria-pressed="${active}">
      ${o.emoji ? `<span class="bm__emoji">${o.emoji}</span>` : ''}
      <b>${o.v}</b>${o.hint ? `<small>${o.hint}</small>` : ''}
      <i class="bm__tick" aria-hidden="true">✓</i>
    </button>`;
  }).join('');

  const buildSummary = () => [
    `Hi Tarun! I'm ${form.name}.`,
    form.type.length ? `I'm interested in: ${form.type.join(', ')}.` : '',
    form.stage ? `Stage: ${form.stage}.` : '',
    form.budget ? `Budget: ${form.budget}.` : '',
    form.time ? `Timeline: ${form.time}.` : '',
    form.idea ? `The idea: ${form.idea}` : '',
    form.contact ? `Reach me at: ${form.contact}` : '',
  ].filter(Boolean).join('\n');

  const send = (channel) => {
    const body = buildSummary();
    if (channel === 'wa') window.open(waUrl(body), '_blank', 'noopener');
    else window.open(gmailUrl(`Project brief from ${form.name}`, body), '_blank', 'noopener');
    botSay('Sent! I will reply to you personally soon. 🎉');
    if (!prefersReduced) {
      const burst = document.createElement('div');
      burst.className = 'bm__burst';
      const colors = ['#c8ff2e', '#3048ff', '#ff5cc8', '#ffd23f', '#38d6ff'];
      burst.innerHTML = Array.from({ length: 18 }, (_, i) => `<i style="--c:${colors[i % colors.length]}"></i>`).join('');
      $('.bm__main', modal).appendChild(burst);
      gsap.fromTo($$('i', burst), { x: 0, y: 0, scale: 0 }, {
        x: () => gsap.utils.random(-260, 260),
        y: () => gsap.utils.random(-220, 60),
        scale: () => gsap.utils.random(0.6, 1.4),
        rotate: () => gsap.utils.random(-180, 180),
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.01,
        onComplete: () => burst.remove(),
      });
    }
  };

  const renderStep = (dir = 1) => {
    const step = BRIEF_STEPS[idx];
    let body = '';
    if (step.kind === 'range') {
      const pos = Math.max(0, step.opts.findIndex((o) => o.v === form.budget));
      body = `<div class="bm__range">
        <output class="bm__val" data-val>${step.opts[pos].v}</output>
        <input type="range" min="0" max="${step.opts.length - 1}" step="1" value="${pos}" aria-label="Budget" data-range />
        <div class="bm__ticks mono">${step.opts.map((o) => `<span>${o.v.replace(' yet', '')}</span>`).join('')}</div>
      </div>`;
    } else if (step.kind === 'form') {
      body = `<div class="bm__form">
        <label class="bm__field"><span class="mono">Your name *</span><input name="name" autocomplete="name" value="${form.name}" placeholder="Aarav Verma" /></label>
        <label class="bm__field"><span class="mono">Email or WhatsApp (optional)</span><input name="contact" autocomplete="email" value="${form.contact}" placeholder="you@example.com" /></label>
        <label class="bm__field"><span class="mono">The idea in one line (optional)</span><textarea name="idea" rows="2" placeholder="An Expo mobile app or modern website for my project…">${form.idea}</textarea></label>
        <p class="bm__err mono" data-err role="alert"></p>
      </div>`;
    } else if (step.kind === 'review') {
      body = `<div class="bm__review">
        <ul class="bm__chips">${[...form.type, form.stage, form.budget, form.time].filter(Boolean).map((c) => `<li>${c}</li>`).join('')}</ul>
        <p class="bm__who"><b>${form.name || 'You'}</b>${form.contact ? ` · ${form.contact}` : ''}</p>
        ${form.idea ? `<blockquote>“${form.idea}”</blockquote>` : ''}
        <div class="bm__send">
          <button type="button" class="btn btn--primary btn--lg" data-send="wa"><span>Send on WhatsApp</span><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
          <button type="button" class="btn btn--ghost btn--lg" data-send="mail"><span>Write it in Gmail</span></button>
        </div>
        <p class="mono bm__fine">Direct message to Tarun Kumar — no spam, no middlemen.</p>
      </div>`;
    } else {
      body = `<div class="bm__opts${step.opts?.[0]?.emoji ? ' bm__opts--grid' : ''}">${renderOpts(step)}</div>`;
    }

    stage.innerHTML = `<p class="mono bm__k">Step ${idx + 1} of ${BRIEF_STEPS.length}</p><h2 class="bm__q">${step.q}</h2>${body}`;
    stepItems.forEach((li, i) => {
      li.classList.toggle('is-on', i === idx);
      li.classList.toggle('is-done', i < idx);
    });
    gsap.to(bar, { scaleX: (idx + 1) / BRIEF_STEPS.length, duration: 0.6, ease: 'expo.out' });
    backBtn.style.visibility = idx === 0 ? 'hidden' : 'visible';
    nextBtn.style.display = step.kind === 'review' ? 'none' : '';

    if (!prefersReduced) {
      gsap.from(stage.children, { x: 40 * dir, autoAlpha: 0, duration: 0.5, ease: 'expo.out', stagger: 0.05 });
    }
    botSay(step.bot);
    bindCursorTargets(stage);

    $$('.bm__opt', stage).forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.v;
        const opt = step.opts.find((o) => o.v === val);
        if (step.multi) {
          const list = form[step.key];
          const found = list.indexOf(val);
          if (found >= 0) list.splice(found, 1);
          else list.push(val);
          btn.classList.toggle('is-on', found < 0);
          btn.setAttribute('aria-pressed', String(found < 0));
          if (found < 0 && opt?.say) botSay(opt.say);
        } else {
          form[step.key] = val;
          $$('.bm__opt', stage).forEach((b) => {
            b.classList.toggle('is-on', b === btn);
            b.setAttribute('aria-pressed', String(b === btn));
          });
          if (opt?.say) botSay(opt.say);
          gsap.delayedCall(prefersReduced ? 0 : 0.45, go, [1]);
        }
      });
    });

    const range = $('[data-range]', stage);
    if (range) {
      const updateFill = () => {
        const pct = (Number(range.value) / (step.opts.length - 1)) * 100;
        range.style.setProperty('--fill', `${pct}%`);
      };
      updateFill();
      range.addEventListener('input', () => {
        const label = step.opts[Number(range.value)].v;
        form.budget = label;
        const out = $('[data-val]', stage);
        out.textContent = label;
        updateFill();
      });
    }
    $$('[data-send]', stage).forEach((b) => b.addEventListener('click', () => send(b.dataset.send)));
  };

  const go = (delta) => {
    const step = BRIEF_STEPS[idx];
    if (step.kind === 'form') {
      $$('input[name], textarea[name]', stage).forEach((inp) => { form[inp.name] = inp.value.trim(); });
      if (delta > 0 && !form.name) {
        $('[data-err]', stage).textContent = 'Add your name so I know who to reply to.';
        botSay('I need a name to pass on — first name is fine!');
        $('input[name=name]', stage)?.focus();
        return;
      }
    }
    if (delta > 0 && step.key === 'type' && !form.type.length) {
      botSay('Pick at least one — or tap "Not sure yet".');
      return;
    }
    idx = Math.max(0, Math.min(BRIEF_STEPS.length - 1, idx + delta));
    renderStep(delta);
  };

  const open = () => {
    if (!modal.hidden) return;
    prevFocus = document.activeElement;
    modal.hidden = false;
    document.documentElement.classList.add('bm-open');
    lenis.stop();
    idx = 0;
    renderStep(1);
    if (!prefersReduced) {
      gsap.fromTo($('.bm__scrim', modal), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 });
      gsap.fromTo($('.bm__panel', modal), { clipPath: 'inset(100% 0% 0% 0% round 28px)', y: 40 }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', y: 0, duration: 0.75, ease: 'expo.out' });
    }
  };

  const close = () => {
    if (modal.hidden) return;
    const finish = () => {
      modal.hidden = true;
      document.documentElement.classList.remove('bm-open');
      lenis.start();
      prevFocus?.focus?.();
    };
    if (prefersReduced) return finish();
    gsap.to($('.bm__panel', modal), { clipPath: 'inset(0% 0% 100% 0% round 28px)', duration: 0.45, ease: 'expo.in' });
    gsap.to($('.bm__scrim', modal), { autoAlpha: 0, duration: 0.4, onComplete: finish });
  };

  nextBtn.addEventListener('click', () => go(1));
  backBtn.addEventListener('click', () => go(-1));
  $$('[data-bm-close]', modal).forEach((el) => el.addEventListener('click', close));
  modal.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest?.('[data-open-brief]');
    if (trigger) { e.preventDefault(); e.stopPropagation(); open(); }
  }, true);
}
