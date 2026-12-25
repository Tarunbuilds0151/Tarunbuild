import {
  SITE_CONFIG,
  NAV_LINKS,
  HERO_DATA,
  BRAND_MARQUEE,
  FORGE_DATA,
  SERVICES_DATA,
  STACK_DATA,
  WORK_DATA,
  STATS_DATA,
  ABOUT_DATA,
  SPOTLIGHT_DATA,
  PROCESS_DATA,
  TESTIMONIALS_DATA,
  FAQ_DATA,
  CTA_DATA,
  FOOTER_DATA,
  waUrl,
  gmailUrl,
} from '../data/siteData.js';
import { renderPhoneMockup, renderBrowserMockup } from './mockups.js';

const ARROW_NE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>`;
const ARROW_E = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

function renderStoreIcon(kind) {
  if (kind === 'play') {
    return `<svg viewBox="0 0 24 24"><defs><linearGradient id="gp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38d6ff"/><stop offset=".45" stop-color="#7bd35b"/><stop offset=".75" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff4d6d"/></linearGradient></defs><path d="M5 2.8 18.6 12 5 21.2c-.6.4-1.3 0-1.3-.7V3.5c0-.7.7-1.1 1.3-.7z" fill="url(#gp)"/></svg>`;
  }
  if (kind === 'apple') {
    return `<svg viewBox="0 0 24 24"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3l6.5 3.6L12 11.5 5.5 7.9 12 4.3z" fill="#0e0d0c"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24"><path d="M7 18a5 5 0 0 1-.6-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z" fill="#3048ff"/><path d="m9.5 13 2 2 3.5-4" fill="none" stroke="#c8ff2e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function renderLogoItem(item) {
  if (item.style === 'serif') {
    return `<span class="logo logo--word">${item.name}</span>`;
  }
  const extra = item.style === 'tracked' ? 'logo--tracked' : item.style === 'caps' ? 'logo--caps' : item.style === 'mono' ? 'logo--mono' : '';
  return `<span class="logo ${extra}"><span class="logo__mark" style="--dot:${item.dot}">${item.name[0]}</span>${item.name}</span>`;
}

function renderCaseVisual(c) {
  if (c.layout === 'browser-2phones') {
    return `
      <div class="case__visual">
        <div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span>${c.browserUrl}</span></div>${renderBrowserMockup(c.browserTheme)}</div>
        <div class="phone phone--a">${renderPhoneMockup(c.phones[0])}</div>
        <div class="phone phone--b">${renderPhoneMockup(c.phones[1])}</div>
      </div>`;
  }
  if (c.layout === '2phones') {
    return `
      <div class="case__visual case__visual--phones">
        <div class="phone phone--c">${renderPhoneMockup(c.phones[0])}</div>
        <div class="phone phone--d">${renderPhoneMockup(c.phones[1])}</div>
      </div>`;
  }
  if (c.layout === '2browsers') {
    return `
      <div class="case__visual case__visual--stack">
        <div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span>${c.browsers[0].url}</span></div>${renderBrowserMockup(c.browsers[0].theme)}</div>
        <div class="browser browser--sm"><div class="browser__bar"><i></i><i></i><i></i><span>${c.browsers[1].url}</span></div>${renderBrowserMockup(c.browsers[1].theme)}</div>
      </div>`;
  }
  return `
    <div class="case__visual case__visual--phones">
      <div class="phone phone--c">${renderPhoneMockup(c.phones[0])}</div>
      ${c.stat ? `<div class="stat-card"><b>${c.stat.value}${c.stat.suffix ? `<small>${c.stat.suffix}</small>` : ''}</b><span>${c.stat.label}</span></div>` : ''}
    </div>`;
}

export function renderApp(root) {
  root.innerHTML = `
  <header class="nav" data-nav>
    <a href="#top" class="nav__logo" aria-label="${SITE_CONFIG.brandTitle} home">${SITE_CONFIG.brand}<span class="dot"></span></a>
    <nav class="nav__links" aria-label="Primary">
      ${NAV_LINKS.map((l) => `
        <a href="${l.href}" class="${l.className || ''}" ${l.external ? 'target="_blank" rel="noopener"' : ''} ${l.openBrief ? 'data-open-brief' : ''}>${l.label}${l.badge ? `<em>${l.badge}</em>` : ''}</a>
      `).join('')}
    </nav>
    <div class="nav__right">
      <span class="nav__status mono"><i class="live"></i>${SITE_CONFIG.location} · <span data-clock>--:--</span></span>
      <a href="#contact" class="btn btn--dark btn--sm magnetic" data-open-brief><span>Let's talk</span>${ARROW_NE}</a>
      <button class="nav__burger" aria-label="Open menu" aria-expanded="false" data-burger><i></i><i></i></button>
    </div>
  </header>

  <div class="menu" data-menu aria-hidden="true">
    <nav class="menu__links" aria-label="Mobile">
      <a href="#top">Home</a>
      ${NAV_LINKS.map((l) => `
        <a href="${l.href}" class="${l.badge ? 'menu__fm' : ''}" ${l.external ? 'target="_blank" rel="noopener"' : ''} ${l.openBrief ? 'data-open-brief' : ''}>${l.label}${l.badge ? `<em>${l.badge}</em>` : ''}</a>
      `).join('')}
    </nav>
    <div class="menu__foot mono">
      <a href="${gmailUrl()}" target="_blank" rel="noopener">${SITE_CONFIG.email}</a>
      <a href="${SITE_CONFIG.github}" target="_blank" rel="noopener">GitHub ↗</a>
    </div>
  </div>

  <main id="main">
    <!-- ============ HERO ============ -->
    <section class="hero" id="top" data-hero>
      <div class="hero__grid" aria-hidden="true"></div>
      <div class="dz dz--hero" data-doodles="eyes,spark,code,heart,bolt,cursor" aria-hidden="true"></div>
      <div class="hero__glow hero__glow--ice" aria-hidden="true"></div>
      <div class="hero__glow hero__glow--fire" aria-hidden="true"></div>

      <div class="hero__top">
        <p class="eyebrow mono reveal-up"><span class="pill-dot"></span>${HERO_DATA.eyebrow}</p>
        <ul class="hero__proof reveal-up" aria-label="Highlights">
          ${HERO_DATA.proof.map((p) => `<li><b><span class="cnt" data-count="${p.count}"><span class="sr-only">${p.count}</span></span>${p.suffix}</b><span>${p.label}</span></li>`).join('')}
        </ul>
      </div>

      <div class="hero__stage" data-stage>
        <figure class="hero__photo" data-photo>
          <img class="hero__img" src="${HERO_DATA.imageBase}" alt="${HERO_DATA.imageAlt}" width="1216" height="1024" fetchpriority="high" />
          <canvas class="hero__gl" data-gl aria-hidden="true"></canvas>
        </figure>
        ${HERO_DATA.tags.map((t) => `
          <div class="tag tag--${t.side}" data-tag="${t.side}">
            <span class="tag__icon"><img src="${t.avatar}" alt="" width="120" height="160" /></span>
            <span><b>${t.name}</b><small>${t.role}</small></span>
          </div>
        `).join('')}
      </div>

      <h1 class="hero__title" data-hero-title aria-label="Build digital craft with Tarun">
        <span class="line">${HERO_DATA.titleLine1.map((w) => `<span class="w ${w.cls}">${w.text}</span>`).join(' ')}</span>
        <span class="line"><span class="w">${HERO_DATA.titleLine2Prefix}</span> <span class="w brand">${HERO_DATA.titleBrand}<span class="dot"></span></span></span>
      </h1>

      <div class="hero__foot">
        <p class="hero__sub reveal-up">${HERO_DATA.subHtml}</p>
        <div class="hero__ctas reveal-up">
          <a href="${HERO_DATA.primaryCta.href}" class="btn btn--primary magnetic" ${HERO_DATA.primaryCta.external ? 'target="_blank" rel="noopener"' : 'data-open-brief'} data-cursor="${HERO_DATA.primaryCta.cursor}"><span>${HERO_DATA.primaryCta.label}</span>${ARROW_E}</a>
          <a href="${HERO_DATA.secondaryCta.href}" class="btn btn--ghost magnetic"><span>${HERO_DATA.secondaryCta.label}</span></a>
        </div>
      </div>

      <div class="hero__scroll mono" aria-hidden="true"><span>Scroll</span><i></i></div>
    </section>

    <!-- ============ MARQUEE ============ -->
    <section class="logos" aria-label="${BRAND_MARQUEE.label}">
      <p class="logos__label mono">${BRAND_MARQUEE.label}</p>
      <div class="marquee" data-marquee>
        <div class="marquee__track">
          ${BRAND_MARQUEE.items.map(renderLogoItem).join('')}
        </div>
      </div>
    </section>

    <!-- ============ FORGE STORY ============ -->
    <section class="story" data-story aria-label="How I take an idea live">
      <div class="story__pin" data-story-pin>
        <p class="story__kick mono" data-story-kick>${FORGE_DATA.kicker}</p>
        <div class="story__line" aria-hidden="true">
          <span class="story__w story__w--l" data-story-l>${FORGE_DATA.leftWord}</span>
          <span class="story__gap"></span>
          <span class="story__w story__w--r" data-story-r>${FORGE_DATA.rightPrefix} <span class="serif">${FORGE_DATA.rightSerif}</span></span>
        </div>
        <h2 class="sr-only">From idea to shipped: discovery, wireframe, UI, Expo APK build and publish.</h2>
        <div class="story__media forge" data-story-media>
          <div class="forge__glow" aria-hidden="true"></div>
          <div class="forge__grid" aria-hidden="true"></div>
          <ol class="forge__steps" data-forge-steps>
            ${FORGE_DATA.steps.map((s) => `<li><span class="mono">${s.num}</span><b>${s.title}</b><small>${s.desc}</small></li>`).join('')}
          </ol>
          <div class="forge__stage" data-forge-stage>
            <div class="forge__device" data-forge-phone>
              <div class="forge__phone">
                <div class="forge__screen">
                  <img class="fl-sketch" src="${FORGE_DATA.images.sketch}" alt="Hand-drawn app sketch" width="540" height="960" />
                  <img class="fl-wire" src="${FORGE_DATA.images.wire}" alt="Mobile app wireframe" width="540" height="960" />
                  <img class="fl-ui" src="${FORGE_DATA.images.ui}" alt="Final designed app UI" width="540" height="960" />
                  <i class="forge__scan" data-forge-scan aria-hidden="true"></i>
                </div>
              </div>
              <div class="forge__notes" data-notes-wire aria-hidden="true">
                ${FORGE_DATA.wireNotes.map((t, i) => `<span style="--y:${[12, 30, 62][i]}%">${t}</span>`).join('')}
              </div>
              <div class="forge__notes" data-notes-ui aria-hidden="true">
                <span class="sw" style="--y:16%">${FORGE_DATA.uiSwatches.map((c) => `<i style="--c:${c}"></i>`).join('')}</span>
                ${FORGE_DATA.uiNotes.map((n) => `<span style="--y:${n.y}">${n.boldPrefix ? `<b>${n.boldPrefix}</b> ` : ''}${n.text}</span>`).join('')}
              </div>
              <div class="forge__push" data-forge-push aria-hidden="true">
                <span class="forge__app">${FORGE_DATA.push.app}</span>
                <span><b>${FORGE_DATA.push.title}</b><small>${FORGE_DATA.push.meta}</small></span>
              </div>
              <div class="forge__stores" data-forge-stores aria-hidden="true">
                ${FORGE_DATA.stores.map((st) => `<span>${renderStoreIcon(st.kind)}<em><small>${st.sub}</small>${st.label}</em></span>`).join('')}
              </div>
            </div>
            <div class="forge__code" data-forge-code aria-hidden="true">
              <div class="forge__bar"><i></i><i></i><i></i><span class="mono">${FORGE_DATA.codeFile}</span><b class="mono" data-build-status>building…</b></div>
              <pre>${FORGE_DATA.codeLines.map((l) => `<span class="cl">${l}</span>`).join('\n')}</pre>
            </div>
          </div>
          <div class="dz" data-doodles="spark,star,plus,spark,heart,bolt" aria-hidden="true"></div>
          <div class="forge__progress" aria-hidden="true"><i data-forge-bar></i></div>
        </div>
      </div>
    </section>

    <!-- ============ SKILLS / SERVICES ============ -->
    <section class="svc" id="services" data-svc aria-label="My skills">
      <div class="svc__pin" data-svc-pin>
        <div class="svc__side">
          <div class="dz" data-doodles="code,cursor,spark,eyes" aria-hidden="true"></div>
          <p class="mono kicker">${SERVICES_DATA.kicker}</p>
          <h2 class="svc__h" data-bot="${SERVICES_DATA.botHint}">${SERVICES_DATA.titlePrefix} <span class="hl">${SERVICES_DATA.titleHighlight}</span></h2>
          <ol class="svc__list" data-svc-list>
            ${SERVICES_DATA.items.map((it, idx) => `<li class="${idx === 0 ? 'is-on' : ''}"><span class="mono">${it.num}</span>${it.label}</li>`).join('')}
          </ol>
          <div class="svc__progress"><i data-svc-bar></i></div>
        </div>
        <div class="svc__stage" data-svc-stage>
          <article class="scene scene--apps is-on">
            <div class="scene__vis">
              <div class="phone s-ph1">${renderPhoneMockup('nexus')}</div>
              <div class="phone s-ph2">${renderPhoneMockup('gym')}</div>
              <div class="phone s-ph3">${renderPhoneMockup('clinic')}</div>
            </div>
            <p class="scene__cap"><b>${SERVICES_DATA.items[0].captionLead}</b> ${SERVICES_DATA.items[0].captionBody}</p>
          </article>
          <article class="scene scene--saas">
            <div class="scene__vis">
              <div class="browser s-br"><div class="browser__bar"><i></i><i></i><i></i><span>expo.dev · svms-app</span></div>${renderBrowserMockup('pos')}</div>
              <div class="kpi s-k1"><small class="mono">Expo Builds</small><b data-ticker="14">14</b><i class="spark"></i></div>
              <div class="kpi s-k2"><small class="mono">APK Ready</small><b>✓</b></div>
            </div>
            <p class="scene__cap"><b>${SERVICES_DATA.items[1].captionLead}</b> ${SERVICES_DATA.items[1].captionBody}</p>
          </article>
          <article class="scene scene--ai">
            <div class="scene__vis">
              <div class="chat">
                <div class="chat__top"><span class="chat__av">GP</span><span><b>${SERVICES_DATA.chat.name}</b><small>${SERVICES_DATA.chat.status}</small></span></div>
                ${SERVICES_DATA.chat.messages.map((m) => `<p class="bub bub--${m.dir}">${m.text}</p>`).join('')}
                <p class="bub bub--typing"><i></i><i></i><i></i></p>
              </div>
            </div>
            <p class="scene__cap"><b>${SERVICES_DATA.items[2].captionLead}</b> ${SERVICES_DATA.items[2].captionBody}</p>
          </article>
          <article class="scene scene--ops">
            <div class="scene__vis">
              <div class="term">
                <div class="term__bar"><i></i><i></i><i></i><span>${SERVICES_DATA.terminal.title}</span></div>
                <pre class="term__body">${SERVICES_DATA.terminal.lines.map((l) => `<span class="ln">${l}</span>`).join('')}</pre>
              </div>
            </div>
            <p class="scene__cap"><b>${SERVICES_DATA.items[3].captionLead}</b> ${SERVICES_DATA.items[3].captionBody}</p>
          </article>
          <article class="scene scene--web">
            <div class="scene__vis">
              <div class="browser s-br2"><div class="browser__bar"><i></i><i></i><i></i><span>@tarun.web</span></div>${renderBrowserMockup('builder')}</div>
              <div class="browser s-br3"><div class="browser__bar"><i></i><i></i><i></i><span>mkmedia.netlify.app</span></div>${renderBrowserMockup('mk')}</div>
              <div class="kpi s-k3"><small class="mono">Consistency</small><b>100%</b></div>
            </div>
            <p class="scene__cap"><b>${SERVICES_DATA.items[4].captionLead}</b> ${SERVICES_DATA.items[4].captionBody}</p>
          </article>
          <article class="scene scene--games">
            <div class="scene__vis">
              <div class="browser s-br4"><div class="browser__bar"><i></i><i></i><i></i><span>Content &amp; Copy Showcase</span></div>${renderBrowserMockup('nile-web')}</div>
            </div>
            <p class="scene__cap"><b>${SERVICES_DATA.items[5].captionLead}</b> ${SERVICES_DATA.items[5].captionBody}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- ============ STACK WHEEL ============ -->
    <section class="wheel" data-wheel aria-label="My technology stack">
      <div class="wheel__pin" data-wheel-pin>
        <div class="wheel__copy">
          <div class="dz" data-doodles="code,spark,bolt,cursor" aria-hidden="true"></div>
          <p class="mono kicker">${STACK_DATA.kicker}</p>
          <h2 class="h2" data-bot="${STACK_DATA.botHint}">${STACK_DATA.titleLine1}<br /><span class="hl">${STACK_DATA.titleHighlight}</span></h2>
          <p class="sec-head__sub">${STACK_DATA.sub}</p>
          <div class="wheel__count mono"><b data-wheel-idx>01</b> / ${STACK_DATA.tools.length}</div>
        </div>
        <div class="wheel__drum" data-wheel-drum>
          <ul class="wheel__list" data-wheel-list>
            ${STACK_DATA.tools.map((t) => `<li style="--c:${t.color}"><i>${t.badge}</i>${t.name}</li>`).join('')}
          </ul>
        </div>
      </div>
    </section>

    <!-- ============ WORK (3D RING + HORIZONTAL TRACK) ============ -->
    <section class="work" id="work" data-work>
      <div class="ring" data-ring>
        <div class="ring__pin" data-ring-pin>
          <p class="mono kicker ring__kick">${WORK_DATA.ringKicker}</p>
          <h2 class="ring__title" data-bot="${WORK_DATA.ringBot}">
            <span class="sr-only">${WORK_DATA.ringCount}+ projects shipped.</span>
            <span class="ring__vis" aria-hidden="true">
              <span class="ring__num"><span class="odo" data-odo-ring></span><i>+</i></span>
              <span class="ring__sub">${WORK_DATA.ringSub} <span class="serif">${WORK_DATA.ringSerif}</span></span>
            </span>
          </h2>
          <div class="ring__stage" aria-hidden="true">
            <div class="ring__wheel" data-ring-wheel>
              ${WORK_DATA.ringItems.map((it) => `
                <figure class="rc ${it.kind === 'phone' ? 'rc--ph' : ''}" style="--accent:${it.accent}">
                  ${it.kind === 'phone' ? renderPhoneMockup(it.theme) : renderBrowserMockup(it.theme)}
                  <figcaption><b>${it.name}</b><span>${it.type}</span></figcaption>
                </figure>
              `).join('')}
            </div>
          </div>
          <p class="ring__cap mono" data-ring-cap><b data-ring-name>${WORK_DATA.ringItems[0].name}</b> · <span data-ring-type>${WORK_DATA.ringItems[0].type}</span></p>
        </div>
      </div>

      <div class="work__intro">
        <p class="mono kicker kicker--light">${WORK_DATA.introKicker}</p>
        <h2 class="h2 split" data-bot="${WORK_DATA.introBot}">${WORK_DATA.introTitle} <span class="hl">${WORK_DATA.introHighlight}</span></h2>
        <p class="work__lead">${WORK_DATA.introLead}</p>
        <div class="work__progress mono"><span data-work-idx>01</span> / ${String(WORK_DATA.cases.length).padStart(2, '0')} <i><b data-work-bar></b></i></div>
      </div>

      <div class="work__pin" data-work-pin>
        <div class="work__track" data-work-track>
          ${WORK_DATA.cases.map((c) => `
            <article class="case" style="--accent:${c.accent};--fg:${c.fg}">
              <div class="case__info">
                <span class="case__n mono">${c.num}</span>
                <span class="case__brand ${c.brandSerif ? 'case__brand--word' : ''}">${c.brand}</span>
                <p class="case__meta mono">${c.meta}</p>
                <h3 class="case__title">${c.title}</h3>
                <p class="case__desc">${c.desc}</p>
                <ul class="chips chips--dark">${c.chips.map((ch) => `<li>${ch}</li>`).join('')}</ul>
                <div class="case__links">
                  <a class="case__cta" href="${c.ctaHref}" ${c.ctaHref.startsWith('http') ? 'target="_blank" rel="noopener"' : 'data-open-brief'}>${c.ctaLabel} <span>↗</span></a>
                  <a class="case__study" href="${c.studyHref}" ${c.studyHref.startsWith('http') ? 'target="_blank" rel="noopener"' : 'data-open-brief'}>${c.studyLabel} <span>↗</span></a>
                </div>
              </div>
              ${renderCaseVisual(c)}
            </article>
          `).join('')}

          <article class="case case--end">
            <div class="end">
              <p class="mono kicker kicker--light">${WORK_DATA.endCard.kicker}</p>
              <h3 class="end__title">${WORK_DATA.endCard.titlePrefix} <span class="serif">${WORK_DATA.endCard.titleSerif}</span></h3>
              <a href="#contact" data-open-brief class="btn btn--primary btn--lg magnetic"><span>${WORK_DATA.endCard.ctaLabel}</span>${ARROW_E}</a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ============ STATS ODOMETER ============ -->
    <section class="stats stats--odo" aria-label="Tarun Kumar in numbers">
      <div class="stats__sweep" aria-hidden="true"></div>
      ${STATS_DATA.map((s) => `
        <div class="stat">
          <b>
            <span class="sr-only">${s.prefix}${s.value}${s.suffix} ${s.small}</span>
            <span class="stat__v" aria-hidden="true">${s.prefix}<span class="odo" data-odo="${s.value}"></span>${s.suffix ? `<i>${s.suffix}</i>` : ''}${s.small ? `<small>${s.small}</small>` : ''}</span>
          </b>
          <p>${s.label}</p>
        </div>
      `).join('')}
    </section>

    <!-- ============ ABOUT ME ============ -->
    <section class="about" id="about" data-about>
      <div class="dz" data-doodles="heart,eyes,star,spark,chat,heart" aria-hidden="true"></div>
      <div class="sec-head sec-head--center">
        <p class="mono kicker">${ABOUT_DATA.kicker}</p>
        <h2 class="h2 split" data-bot="${ABOUT_DATA.botHint}">${ABOUT_DATA.titlePrefix} <span class="hl">${ABOUT_DATA.titleHighlight}</span></h2>
      </div>
      <div class="pduo">
        ${ABOUT_DATA.people.map((p) => `
          <a class="pcard pcard--${p.variant}" href="${p.href}" ${p.external ? 'target="_blank" rel="noopener"' : ''} data-cursor="${p.cursor}">
            <figure class="pcard__media"><img src="${p.image}" alt="${p.alt}" loading="lazy" width="900" height="1200" /></figure>
            <div class="pcard__cap">
              <span class="pcard__el mono" aria-hidden="true">${p.num}</span>
              <h3>${p.name}</h3>
              <p class="roles mono" data-roles="${p.roles.join('|')}"><span>${p.roles[0]}</span></p>
            </div>
          </a>
        `).join('')}
      </div>
      <p class="about__more"><a href="${ABOUT_DATA.moreHref}" target="_blank" rel="noopener" class="link-arrow">${ABOUT_DATA.moreLabel} <span>→</span></a></p>
    </section>

    <!-- ============ GITHUB SPOTLIGHT ============ -->
    <section class="spotlight" id="spotlight" data-spotlight>
      <div class="spotlight__inner">
        <div class="spotlight__copy">
          <p class="mono kicker kicker--light">${SPOTLIGHT_DATA.kicker}</p>
          <div class="spotlight__logo-txt"><i>⌘</i>GitHub</div>
          <h2 class="h2 h2--light split" data-bot="${SPOTLIGHT_DATA.botHint}">${SPOTLIGHT_DATA.titlePrefix} <span class="serif">${SPOTLIGHT_DATA.titleSerif}</span></h2>
          <p class="spotlight__lead">${SPOTLIGHT_DATA.lead}</p>
          <ul class="spotlight__feats">
            ${SPOTLIGHT_DATA.features.map((f) => `<li><span>→</span>${f}</li>`).join('')}
          </ul>
          <div class="spotlight__ctas">
            <a href="${SPOTLIGHT_DATA.primaryCta.href}" target="_blank" rel="noopener" class="btn btn--light magnetic"><span>${SPOTLIGHT_DATA.primaryCta.label}</span>${ARROW_NE}</a>
            <a href="${SPOTLIGHT_DATA.secondaryCta.href}" target="_blank" rel="noopener" class="btn btn--ghost-light magnetic"><span>${SPOTLIGHT_DATA.secondaryCta.label}</span></a>
          </div>
          <p class="spotlight__note mono">${SPOTLIGHT_DATA.note}</p>
        </div>
        <div class="spotlight__screens" data-spotlight-screens>
          ${SPOTLIGHT_DATA.screens.map((sc) => `
            <div class="browser browser--dark ${sc.cls}">
              <div class="browser__bar"><i></i><i></i><i></i><span>${sc.url}</span></div>
              ${renderBrowserMockup(sc.theme)}
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- ============ PROCESS FLOW REEL ============ -->
    <section class="flow" id="process" data-flow aria-label="How I work">
      <div class="flow__intro">
        <p class="mono kicker">${PROCESS_DATA.kicker}</p>
        <h2 class="h2 flow__h" data-bot="${PROCESS_DATA.botHint}">${PROCESS_DATA.titlePrefix} <span class="hl">${PROCESS_DATA.titleHighlight}</span> ${PROCESS_DATA.titleSuffix}</h2>
      </div>
      <div class="flow__pin" data-flow-pin>
        <div class="flow__track" data-flow-track>
          ${PROCESS_DATA.steps.map((s) => `
            <article class="fp ${s.mod}">
              <span class="fp__n">${s.num}</span>
              <div class="fp__vis" aria-hidden="true">${s.svg}</div>
              <h3 class="flow__word">${s.title}</h3>
              <p>${s.desc}</p>
              <span class="fp__t mono">${s.tag}</span>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- ============ HIGHLIGHTS MARQUEE ============ -->
    <section class="voices" aria-label="Project highlights">
      <div class="dz" data-doodles="heart,star,heart,chat,spark" aria-hidden="true"></div>
      <div class="sec-head sec-head--center">
        <p class="mono kicker">${TESTIMONIALS_DATA.kicker}</p>
        <h2 class="h2 split">${TESTIMONIALS_DATA.titlePrefix} <span class="serif">${TESTIMONIALS_DATA.titleSerif}</span></h2>
      </div>
      <div class="tmarquee" data-tmarquee>
        <div class="tmarquee__row">
          ${TESTIMONIALS_DATA.items.map((q) => `
            <figure class="quote">
              <blockquote>${q.quote}</blockquote>
              <figcaption>
                <span class="quote__av" style="background:${q.color}">${q.initials}</span>
                <span><b>${q.name}</b><small>${q.role}</small></span>
                <em class="mono">live</em>
              </figcaption>
            </figure>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- ============ FAQ ============ -->
    <section class="faq" id="faq">
      <div class="faq__head">
        <p class="mono kicker">${FAQ_DATA.kicker}</p>
        <h2 class="h2 split" data-bot="${FAQ_DATA.botHint}">${FAQ_DATA.titlePrefix} <span class="serif">${FAQ_DATA.titleSerif}</span></h2>
        <p class="sec-head__sub">${FAQ_DATA.subHtml}</p>
      </div>
      <div class="faq__list">
        ${FAQ_DATA.items.map((f) => `
          <details class="qa">
            <summary>${f.q}<i></i></summary>
            <div class="qa__a"><p>${f.aHtml}</p></div>
          </details>
        `).join('')}
      </div>
    </section>

    <!-- ============ CTA BAND ============ -->
    <section class="cta cta--band" id="contact" data-cta>
      <canvas class="cta__fx" data-cta-fx aria-hidden="true"></canvas>
      <div class="dz" data-doodles="eyes,spark,heart,code,star,bolt,chat,plus" aria-hidden="true"></div>
      <div class="cta__inner--band">
        <p class="mono kicker kicker--light">${CTA_DATA.kicker}</p>
        <h2 class="cta__title split" data-bot="${CTA_DATA.botHint}">${CTA_DATA.titlePrefix} <span class="serif">${CTA_DATA.titleSerif}</span> <span class="grad">${CTA_DATA.titleGrad}</span></h2>
        <div class="cta__row">
          <a href="#contact" class="btn btn--light btn--lg magnetic" data-cursor="Let's talk" data-open-brief><span>${CTA_DATA.primaryLabel}</span>${ARROW_E}</a>
          <a href="${CTA_DATA.waHref}" target="_blank" rel="noopener" class="btn btn--ghost-light btn--lg magnetic"><span>${CTA_DATA.waLabel}</span></a>
          <a href="${CTA_DATA.gmailHref}" target="_blank" rel="noopener" class="btn btn--ghost-light btn--lg magnetic"><span>${CTA_DATA.gmailLabel}</span></a>
        </div>
        <ul class="cta__facts mono">${CTA_DATA.facts.map((f) => `<li>${f}</li>`).join('')}</ul>
      </div>
    </section>
  </main>

  <!-- ============ FOOTER ============ -->
  <footer class="footer">
    <div class="peek" data-peek aria-hidden="true"></div>
    <div class="footer__panel">
      <div class="footer__lead">
        <p class="footer__tag">${FOOTER_DATA.taglineLine1}<br /><span class="serif">${FOOTER_DATA.taglineSerif}</span></p>
        <a href="#contact" class="btn btn--lime magnetic" data-open-brief><span>${FOOTER_DATA.ctaLabel}</span>${ARROW_NE}</a>
      </div>
      <div class="footer__cols">
        ${FOOTER_DATA.columns.map((col) => `
          <div>
            ${col.groups.map((g) => `
              <p class="mono kicker ${g.extraClass || ''}">${g.heading}</p>
              ${g.links.map((l) => `<a href="${l.href}" ${l.external ? 'target="_blank" rel="noopener"' : ''} ${l.openBrief ? 'data-open-brief' : ''}>${l.label}</a>`).join('')}
              ${g.showClock ? `<span class="mono footer__time">${SITE_CONFIG.location} · <span data-clock>--:--</span> IST</span>` : ''}
            `).join('')}
          </div>
        `).join('')}
      </div>
      <div class="footer__word" data-footer-word aria-hidden="true">${SITE_CONFIG.brand}<span class="dot"></span></div>
      <div class="footer__base mono">
        <span>${SITE_CONFIG.copyright}</span>
        <span class="footer__legal">${FOOTER_DATA.legal.map((l) => `<a href="${l.href}" ${l.external ? 'target="_blank" rel="noopener"' : ''}>${l.label}</a>`).join('')}</span>
        <a href="#top" data-top>Back to top ↑</a>
      </div>
    </div>
  </footer>

  <a href="#contact" class="mcta" data-mcta data-open-brief>Start a chat <span>→</span></a>
  `;
}
