/* ─── Ghost Studio pages ───────────────────────────────────────
   Builds the menu, footer and page content from data.js.
   ──────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  const U = window.GS_UI;
  const SITE = window.GS_SITE;
  const NAV = window.GS_NAV;
  const WEB = window.GS_WEB;
  const SOCIAL = window.GS_SOCIAL;
  const ALL = WEB.concat(SOCIAL);
  const { esc, each, folder, ICON } = U;
  const page = document.body.dataset.page;

  /* ── Navigation ── */
  function renderNav() {
    const el = document.getElementById('nav');
    el.innerHTML = `
      <div class="nav__inner wrap">
        <a href="index.html" class="nav__logo" aria-label="Ghost Studio, home">
          <span class="logo">${U.ghostMark(26)}<span class="logo__word">Ghost Studio</span></span>
        </a>
        <nav class="nav__links" aria-label="Main">${each(NAV, (n) => `<a href="${n.to}" class="nav__link">${esc(n.label)}</a>`)}</nav>
        <a class="btn btn--ink nav__cta" href="mailto:${SITE.email}">Start a project</a>
        <button class="nav__toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">${ICON.menu}</button>
      </div>
      <div id="mobile-menu" class="nav__sheet" hidden>
        <nav aria-label="Mobile">${each(NAV, (n) => `<a href="${n.to}" class="nav__sheet-link">${esc(n.label)}</a>`)}</nav>
        <div class="nav__sheet-foot"><a href="mailto:${SITE.email}" class="link-line">${esc(SITE.email)}</a><span>${esc(SITE.booking)}</span></div>
      </div>`;

    const toggle = el.querySelector('.nav__toggle');
    const sheet = el.querySelector('.nav__sheet');
    const setOpen = (open) => {
      el.classList.toggle('is-open', open);
      sheet.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      toggle.innerHTML = open ? ICON.close : ICON.menu;
      document.body.style.overflow = open ? 'hidden' : '';
    };
    toggle.addEventListener('click', () => setOpen(sheet.hidden));
    sheet.addEventListener('click', (e) => e.target.closest('a') && setOpen(false));
    window.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false));

    let last = window.scrollY;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      el.classList.toggle('is-scrolled', y > 8);
      if (y > 240 && y > last + 4) el.classList.add('is-hidden');
      if (y < last - 4) el.classList.remove('is-hidden');
      last = y;
    }, { passive: true });
  }


  /* ── Contact: a white handset with a curly cord ── */
  function curlyCord(p0, p1, p2, p3, loops = 26, r = 13) {
    // points along a cubic curve, then a loop around each point (a trochoid) to make the coils
    const N = loops * 14;
    const B = (t, a, b, c, d) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;
    const D = (t, a, b, c, d) => 3 * (1 - t) ** 2 * (b - a) + 6 * (1 - t) * t * (c - b) + 3 * t * t * (d - c);
    let d = '';
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const x = B(t, p0[0], p1[0], p2[0], p3[0]);
      const y = B(t, p0[1], p1[1], p2[1], p3[1]);
      let tx = D(t, p0[0], p1[0], p2[0], p3[0]);
      let ty = D(t, p0[1], p1[1], p2[1], p3[1]);
      const len = Math.hypot(tx, ty) || 1;
      tx /= len; ty /= len;
      const a = t * loops * Math.PI * 2;
      const fade = Math.min(1, t * 8, (1 - t) * 8); // straight ends
      const px = x + (Math.cos(a) * r * 0.75 * tx - Math.sin(a) * r * ty) * fade;
      const py = y + (Math.cos(a) * r * 0.75 * ty + Math.sin(a) * r * tx) * fade;
      d += (i ? ' L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1);
    }
    return d;
  }

  function phoneArt() {
    const cord = curlyCord([60, 262], [260, 470], [470, -30], [1060, 30], 32, 12);
    return `
      <svg class="call__art" viewBox="0 0 1000 420" preserveAspectRatio="xMinYMin meet" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="hsGloss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f1ede6"/><stop offset="1" stop-color="#cfc8bd"/></linearGradient>
          <filter id="hsShadow" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="16" stdDeviation="14" flood-color="#000" flood-opacity=".45"/></filter>
        </defs>
        <path class="call__cord" d="${cord}" fill="none" stroke="#f3efe8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <g filter="url(#hsShadow)" transform="translate(40 120) rotate(-24 150 90)">
          <!-- bar -->
          <path d="M40 70 C 90 10, 210 10, 260 70" fill="none" stroke="url(#hsGloss)" stroke-width="44" stroke-linecap="round"/>
          <!-- ear cup -->
          <g transform="translate(14 64) rotate(-36)"><rect x="-38" y="-24" width="84" height="70" rx="30" fill="url(#hsGloss)"/>
            <g fill="#bdb6aa">${[[-8, 6], [6, 0], [20, 6], [0, 18], [14, 18], [-2, -6], [12, -10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g></g>
          <!-- mouth cup -->
          <g transform="translate(286 64) rotate(36)"><rect x="-46" y="-24" width="84" height="70" rx="30" fill="url(#hsGloss)"/></g>
        </g>
      </svg>`;
  }

  /* ── Footer ── */
  // Contact: ready-to-send messages spilling out of an open folder.
  // Each note is a real mailto link with the message pre-filled.
  const NOTES = [
    { text: 'We need a website that actually brings in clients.', topic: 'Business website', x: -150, r: -4 },
    { text: 'Our online store looks fine, but it doesn’t sell.', topic: 'E-commerce', x: 130, r: 3 },
    { text: 'Guests should be able to book us without calling.', topic: 'Booking platform', x: -40, r: -2 },
    { text: 'Can you plan and design our Instagram feed for the launch?', topic: 'Social media design', x: 160, r: 4 },
    { text: 'I have an idea. I just don’t know where to start.', topic: 'Something new', x: -110, r: -3 },
  ];
  const SQUIGGLES = [
    { d: 'M10 40 C 10 10, 50 10, 40 34 C 32 52, 4 40, 20 22 C 34 6, 62 18, 56 44', x: '8%', y: '14%', r: -10, w: 64 },
    { d: 'M4 20 Q 14 4 24 20 T 44 20 T 64 20', x: '86%', y: '8%', r: 12, w: 70 },
    { d: 'M30 6 C 6 6, 6 40, 30 40 C 50 40, 50 18, 32 18 C 20 18, 20 30, 30 30', x: '90%', y: '38%', r: 20, w: 46 },
    { d: 'M4 20 Q 14 4 24 20 T 44 20', x: '4%', y: '46%', r: -18, w: 48 },
    { d: 'M10 40 C 10 10, 50 10, 40 34 C 32 52, 4 40, 20 22', x: '12%', y: '74%', r: 30, w: 44 },
    { d: 'M4 20 Q 14 4 24 20 T 44 20 T 64 20', x: '84%', y: '70%', r: -8, w: 60 },
  ];
  const mailto = (subject, body) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  // The contact block (notes spilling out of a folder). Used in the home stack, and in the footer elsewhere.
  function contactHTML() {
    const notes = each(NOTES, (n, i) => `
      <li class="cnote" style="--x:${n.x}px; --r:${n.r}deg; --i:${i}">
        <a class="cnote__card" href="${mailto(`Ghost Studio — ${n.topic}`, `${n.text}\n\n`)}" aria-label="Email Ghost Studio: ${esc(n.text)}">
          <span class="cnote__text">${esc(n.text)}</span>
          <span class="cnote__meta"><span>— ${esc(n.topic)}</span><span class="cnote__send">Send ${ICON.arrowUpRight}</span></span>
        </a>
      </li>`);
    const squiggles = each(SQUIGGLES, (s) => `<svg class="contact__squiggle" style="left:${s.x}; top:${s.y}; width:${s.w}px; --r:${s.r}deg" viewBox="0 0 70 50" aria-hidden="true" focusable="false"><path d="${s.d}" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
    return `
      <section class="contact" id="contact" aria-labelledby="contact-title">
        <header class="contact__head">
          <span class="contact__kicker">Contact</span>
          <h2 id="contact-title" class="contact__title display">How can we help you</h2>
          <p class="contact__lede">Pick a note and it opens in your email, ready to send. Or simply write your own.</p>
        </header>
        <div class="contact__pile">
          ${squiggles}
          <ul class="contact__notes">${notes}</ul>
          <div class="cfold">
            <span class="cfold__back" aria-hidden="true"></span>
            <div class="cfold__front">
              <span class="cfold__logo">${U.ghostMark(54, 'cfold__mark')}<span class="cfold__word">Ghost Studio<sup>®</sup></span></span>
              <a class="cfold__mail" href="mailto:${SITE.email}">${esc(SITE.email)}</a>
              <p class="cfold__booking"><i aria-hidden="true"></i>${esc(SITE.booking)}</p>
            </div>
          </div>
        </div>
      </section>`;
  }

  function renderFooter() {
    const el = document.getElementById('footer');
    const legal = `<div class="footer__legal"><span>© ${new Date().getFullYear()} Ghost Studio</span><span>${esc(SITE.tagline)}</span></div>`;
    if (page === 'home') {
      // On the home page the contact folder sits in the opening stack; the footer is just the legal line.
      el.innerHTML = `<div class="wrap footer__bare">${legal}</div>`;
      return;
    }
    el.innerHTML = `<div class="wrap"><div class="board">${folder({ tag: 'div', tone: 'paper', tab: 'Contact', tabAt: '8%', clipAt: '78%', cls: 'footer__folder', body: contactHTML() + legal })}</div></div>`;
  }

  /* ── Home page ── */
  const steps = [
    ['Listen', 'A first call and a short brief. We ask what success looks like and who it is for.'],
    ['Shape', 'Direction boards, then real pages. You see the work in a browser and on a phone from week two.'],
    ['Build', 'We design and develop in the same team, so nothing gets lost between Figma and code.'],
    ['Hand over', 'Templates, guidelines and training, so your team can keep going without us.'],
  ];
  const services = [
    ['Web', ['Websites & landing pages', 'E-commerce', 'Design systems', 'React & Framer development']],
    ['Social', ['Campaigns & launches', 'Feed & story systems', 'Carousels & ads', 'Social brand guidelines']],
  ];

  function folderHead(id, title, text, items) {
    return `<header class="folder__head">
      <h2 id="${id}" class="folder__title display">${title}</h2>
      <div class="folder__intro"><p>${text}</p><small>${items.join(', ')}</small></div>
    </header>`;
  }

  function renderHome() {
    // The opening stack is the studio's process, back to front.
    const drawers = [
      { label: 'Listen', to: '#studio', at: '8%', tone: 'paper', clip: '5%' },
      { label: 'Shape', to: '#web', at: '58%', tone: 'paper', clip: '52%' },
      { label: 'Build', to: '#web', at: '4%', tone: 'paper', clip: '2%' },
    ];

    const studio = `
      <div class="studio">
        <div class="studio__top">
          <div class="pile__list whosheet">
            <span class="pile__clip" aria-hidden="true"></span>
            <h2 id="studio-title" class="pile__h">Who are we?</h2>
            <div class="whosheet__body">
            <p class="whosheet__lead">A small team of designers and developers. We let the work do the talking — hence the ghost.</p>
            <p class="whosheet__sub">Websites and social media for brands that care how things look. One team, from first call to launch day.</p>
            <a href="#contact" class="btn whosheet__btn">Work with us</a>
            </div>
          </div>
        </div>
        <div class="pile">
          <div class="pile__stack" aria-hidden="false">
            <span class="pile__sheet pile__sheet--3" aria-hidden="true"></span>
            <span class="pile__sheet pile__sheet--2" aria-hidden="true"></span>
            <div class="pile__sheet pile__sheet--top offer">
              <span class="offer__band offer__band--top" aria-hidden="true"><span>Web</span><span>Design</span><span>Social</span></span>
              <ul class="offer__tags offer__tags--top" aria-label="What we offer">
                <li style="--r:-7deg">Websites</li><li style="--r:5deg">Landing pages</li><li style="--r:-3deg">E-commerce</li><li style="--r:7deg">Booking</li>
              </ul>
              <h3 class="offer__title">What can we do for <span>you?</span></h3>
              <ul class="offer__tags offer__tags--bottom" aria-label="And for social media">
                <li style="--r:4deg">Design systems</li><li style="--r:-6deg">Social media</li><li style="--r:3deg">Feed &amp; stories</li><li style="--r:-4deg">Ads</li>
              </ul>
              <span class="offer__band offer__band--bottom" aria-hidden="true"><span>Web</span><span>Design</span><span>Social</span></span>
            </div>
          </div>

          <div class="pile__list">
            <span class="pile__clip" aria-hidden="true"></span>
            <h3 class="pile__h">How a project runs</h3>
            <ol class="pile__steps">${each(steps, ([t, x], i) => `
              <li>
                <svg class="pile__tick" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 13 C 7 15, 8 17, 10 20 C 13 12, 16 8, 21 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                <div><b><span class="pile__n">${i + 1}.</span> ${t}</b><p>${x}</p></div>
              </li>`)}
            </ol>

          </div>
        </div>
      </div>`;

    const hero = `
      <section class="hero" aria-labelledby="hero-title">
        <div class="wrap">
          <h1 id="hero-title" class="hero__head">
            <span class="hero__kicker">This is how we</span>
            <span class="hero__big display">Build your brand</span>
          </h1>
          <div class="stack">
            ${each(drawers, (d, i) => `
              <div class="stack__item stack__item--back stack__item--drawer" style="--i:${i}">
                ${folder({ tag: 'div', tone: d.tone, tabAt: d.at, clipAt: d.clip,
                  tab: `<button type="button" class="stack__tab-link drawer-toggle" aria-expanded="false" aria-controls="panel-${d.label.toLowerCase()}">${d.label}<span class="contact-toggle__icon" aria-hidden="true"></span></button>`,
                  body: `<div id="panel-${d.label.toLowerCase()}" class="drawer-panel" hidden>${sectionPanel(i, studio)}</div>` })}
              </div>`)}
            <div class="stack__item stack__item--contact stack__item--drawer" style="--i:${drawers.length}">
              ${folder({ tag: 'div', tone: 'paper', tabAt: '60%', clipAt: '55%', cls: 'footer__folder stack__contact', tab: `<button type="button" class="stack__tab-link contact-toggle drawer-toggle" aria-expanded="false" aria-controls="contact-panel">Contact<span class="contact-toggle__icon" aria-hidden="true"></span></button>`, body: `<div id="contact-panel" class="contact-panel" hidden>${contactHTML()}</div>` })}
            </div>
            <div class="stack__item stack__item--front" style="--i:${drawers.length + 1}">
              ${folder({
                tag: 'div', tone: 'paper', tabAt: '30%', clipAt: '24%', tab: 'Hand over',
                body: `
                  <div class="claw-card">
                    <div class="claw-card__left">
                      <h2 class="claw-card__h"><span class="claw-card__accent">Shift</span> your ideas</h2>
                      <p class="claw-card__p">Don’t wait for the perfect moment. Bring the idea; we design it, build it and launch it with you.</p>
                    </div>
                    ${claw()}
                    <div class="claw-card__right">
                      <p class="claw-card__h">Into real <span class="claw-card__accent">growth</span></p>
                      <div class="claw-card__actions">
                        <a href="mailto:${SITE.email}" class="btn btn--cream">Start a project</a>
                        <a href="mailto:${SITE.email}" class="hero__mail">${esc(SITE.email)}</a>
                      </div>
                    </div>
                  </div>
                  ${keyPile()}`,
              })}
            </div>

          </div>
        </div>
      </section>`;

    document.getElementById('main').innerHTML = hero;
  }


  /* Listen = Studio, Shape = Web design, Build = Social media design */
  function sectionPanel(i, studio) {
    if (i === 0) return studioSection(studio).replace('class="folder ', 'class="folder dp-folder ');
    if (i === 1) return folder({ id: 'web', tone: 'linen', cls: 'dp-folder', labelledBy: 'web-title', body: basket() });
    return folder({ id: 'social', tone: 'moss', cls: 'dp-folder', labelledBy: 'social-title', body: noteBoard() });
  }

  /* ── Studio section: current version + three alternatives (?studio=a|b|c) ── */
  function studioSection(current) {
    const v = new URLSearchParams(location.search).get('studio') || document.body.dataset.studio || '';
    const steps4 = steps.map(([t, x], i) => ({ n: String(i + 1).padStart(2, '0'), t, x }));
    const about = 'Ghost Studio is a small team of designers and developers. We stay out of the way of the work and let it do the talking, which is why we called ourselves a ghost.';
    const tags = (list) => each(list, (s) => `<li>${s}</li>`);

    if (v === 'a') {
      const p = WEB[0];
      const body = `
        <div class="sva">
          <div class="sva__copy">
            <span class="sva__kicker">Studio — who are we?</span>
            <h2 id="studio-title" class="sva__title">From idea to <span>live website</span></h2>
            <svg class="sva__loop" viewBox="0 0 160 120" aria-hidden="true" focusable="false"><path d="M8 110 C 40 112, 70 96, 62 74 C 56 58, 30 62, 38 80 C 46 98, 92 92, 112 60 C 124 40, 132 26, 146 10 M130 8 L147 9 L144 26" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <p class="sva__about">${about}</p>
            <a href="#contact" class="btn sva__btn">Work with us</a>
          </div>
          <div class="sva__scene" aria-hidden="true">
            <span class="sva__spark sva__spark--1"></span><span class="sva__spark sva__spark--2"></span><span class="sva__spark sva__spark--3"></span>
            <span class="sva__cloche"><i class="sva__knob"></i></span>
            <span class="sva__laptop">
              <span class="sva__screen"><span class="sva__view">${U.siteScreen(p, 'desktop')}</span></span>
              <span class="sva__base"></span>
            </span>
            <span class="sva__platter"></span>
          </div>
          <ol class="sva__steps">${each(steps4, (s) => `<li><b>${s.n}</b><span>${s.t}</span><p>${s.x}</p></li>`)}</ol>
          <p class="sva__served">A simple, stress-free process — served from first call to launch day.</p>
        </div>`;
      return folder({ id: 'studio', tone: 'paper', labelledBy: 'studio-title', body });
    }

    if (v === 'b') {
      const body = `
        <div class="svb">
          <div class="svb__top">
            <h2 id="studio-title" class="svb__title">Who are <em>we?</em></h2>
            <p class="svb__about">${about}</p>
            <div class="svb__services">${each(services, ([t, list]) => `<div><b>${t}</b><ul>${tags(list)}</ul></div>`)}</div>
          </div>
          <ol class="svb__tickets">${each(steps4, (s, i) => `
            <li class="svb__ticket" style="--r:${[-3, 2, -1.5, 3][i]}deg">
              ${i === 1 ? '<span class="svb__clip" aria-hidden="true"></span>' : ''}
              <span class="svb__n">${s.n}</span>
              <b class="svb__t">${s.t}</b>
              <p class="svb__x">${s.x}</p>
            </li>`)}
          </ol>
          <a href="#contact" class="btn btn--cream svb__btn">Work with us</a>
        </div>`;
      return folder({ id: 'studio', tone: 'wine', labelledBy: 'studio-title', body });
    }

    if (v === 'c') {
      const body = `
        <div class="svc">
          <span class="svc__kicker">Studio</span>
          <h2 id="studio-title" class="svc__title">Things we handle on <em>every</em> single project, so <mark>you</mark> don’t have to.</h2>
          <ol class="svc__line">${each(steps4, (s) => `<li><i aria-hidden="true"></i><b>${s.n} ${s.t}</b><p>${s.x}</p></li>`)}</ol>
          <div class="svc__bottom">
            <div class="svc__about"><p>${about}</p><a href="#contact" class="btn svc__btn">Work with us</a></div>
            ${each(services, ([t, list]) => `<div class="svc__svc"><b>${t}</b><ul>${tags(list)}</ul></div>`)}
          </div>
        </div>`;
      return folder({ id: 'studio', tone: 'paper', labelledBy: 'studio-title', body });
    }

    return folder({ id: 'studio', tone: 'wine', labelledBy: 'studio-title', body: current });
  }

  /* ── Web design: a wire basket, one box per project ── */
  function basketPanel(p, i) {
    return `
      <span class="basket__n">${String(i + 1).padStart(2, '0')} / ${String(WEB.length).padStart(2, '0')}</span>
      <h3 class="basket__name">${esc(p.name)}</h3>
      <p class="basket__cat">${esc(p.category)}, ${esc(p.year)}</p>
      <p class="basket__text"><b>Brief:</b> ${esc(p.brief || '')}</p>
      <p class="basket__text">${esc(p.summary)}</p>
      <ul class="pcard__tags">${each(p.stack, (t) => `<li>${esc(t)}</li>`)}</ul>
      <a href="${U.projectUrl(p)}" class="pcard__btn">View project ${ICON.arrowUpRight}</a>`;
  }

  function basket() {
    // Glass project folders: previews peek out of the top, the whole folder links to the project.
    const sheet = (cls, inner, extra = '') => `<span class="ffold__sheet ${cls}"${extra}>${inner}</span>`;
    const card = (p, i) => {
      const n = String(i + 1).padStart(2, '0');
      const sw = each((p.palette || []).slice(0, 4), (c) => `<i style="background:${c}"></i>`);
      // Every project opens into two sub-folders (case study + live demo).
      if (true) {
        const subs = `
          <span class="ffold__subs" id="subs-${p.slug}">
            <a class="subfold subfold--case" href="${U.projectUrl(p)}">
              <span class="subfold__tab">01</span>
              <span class="subfold__body"><b>Case study</b><small>The brief, the build and the result</small><i aria-hidden="true">${ICON.arrowUpRight}</i></span>
            </a>
            <a class="subfold subfold--demo" href="demo.html?p=${encodeURIComponent(p.slug)}">
              <span class="subfold__tab">02</span>
              <span class="subfold__body"><b>Live demo</b><small>Click through the site, desktop &amp; mobile</small><i aria-hidden="true">${ICON.arrowUpRight}</i></span>
            </a>
          </span>`;
        return `
        <li class="ffold-item">
          <div class="ffold ffold--nest">
            <span class="ffold__back" aria-hidden="true"></span>
            <span class="ffold__sheets" aria-hidden="true">
              ${sheet('ffold__sheet--a', `<span class="ffold__screen">${p.shots ? `<img class="ffold__shot" src="assets/img/${p.slug}/${p.shots[0][0]}-sm.webp" alt="" loading="lazy">` : U.siteScreen(p, 'desktop')}</span>`)}
              ${sheet('ffold__sheet--b', `<span class="ffold__screen ffold__screen--m">${p.shotsMobile ? `<img class="ffold__shot" src="assets/img/${p.slug}/${p.shotsMobile}-sm.webp" alt="" loading="lazy">` : U.siteScreen(p, 'mobile')}</span>`)}
              ${sheet('ffold__sheet--c', `<span class="ffold__swatches">${sw}</span><span class="ffold__type">Aa</span>`)}
            </span>
            ${subs}
            <button type="button" class="ffold__front ffold__open" aria-expanded="false" aria-controls="subs-${p.slug}">
              <span class="ffold__kicker">Project ${n} · 2 folders inside</span>
              <span class="ffold__name">${esc(p.name)}</span>
              <span class="ffold__cat">${esc(p.category)}</span>
              <span class="ffold__go ffold__go--plus" aria-hidden="true"></span>
            </button>
          </div>
        </li>`;
      }
      return `
        <li class="ffold-item">
          <a class="ffold" href="${U.projectUrl(p)}" aria-label="Open project ${esc(p.name)}, ${esc(p.category)}">
            <span class="ffold__back" aria-hidden="true"></span>
            <span class="ffold__sheets" aria-hidden="true">
              ${sheet('ffold__sheet--a', `<span class="ffold__screen">${p.shots ? `<img class="ffold__shot" src="assets/img/${p.slug}/${p.shots[0][0]}-sm.webp" alt="" loading="lazy">` : U.siteScreen(p, 'desktop')}</span>`)}
              ${sheet('ffold__sheet--b', `<span class="ffold__screen ffold__screen--m">${p.shotsMobile ? `<img class="ffold__shot" src="assets/img/${p.slug}/${p.shotsMobile}-sm.webp" alt="" loading="lazy">` : U.siteScreen(p, 'mobile')}</span>`)}
              ${sheet('ffold__sheet--c', `<span class="ffold__swatches">${sw}</span><span class="ffold__type">Aa</span>`)}
            </span>
            <span class="ffold__front">
              <span class="ffold__kicker">Project ${n}</span>
              <span class="ffold__name">${esc(p.name)}</span>
              <span class="ffold__cat">${esc(p.category)}</span>
              <span class="ffold__go" aria-hidden="true">${ICON.arrowUpRight}</span>
            </span>
          </a>
        </li>`;
    };
    return `
      <div class="webfiles">
        <div class="webfiles__head">
          <h2 id="web-title" class="webbox__title">We build websites<br>— not just pages</h2>
          <p class="webbox__intro">Each project is designed and built in one team, from the brand to the code. Pick a folder to open the project.</p>
        </div>
        <ul class="ffold-grid">${each(WEB, card)}</ul>
      </div>`;
  }

  function setupBasket() {
    const root = document.querySelector('.webbox');
    if (!root) return;
    const panel = root.querySelector('.basket__panel');
    const cubes = [...root.querySelectorAll('.cube')];
    const select = (i) => {
      cubes.forEach((c, k) => {
        c.classList.toggle('is-on', k === i);
        c.setAttribute('aria-pressed', String(k === i));
      });
      panel.innerHTML = basketPanel(WEB[i], i);
    };
    cubes.forEach((c, i) => {
      c.addEventListener('click', () => select(i));
      c.addEventListener('mouseenter', () => select(i));
      c.addEventListener('focus', () => select(i));
    });
  }


  /* ── Hand over: puzzle, Ghost Studio is the missing piece ── */
  function puzzle() {
    // left block with a socket on its right edge, right block with a socket on its left edge,
    // middle piece with a tab on each side that fits them.
    const L = 'M0 40 H330 V95 C 330 95, 300 92, 300 120 C 300 148, 330 145, 330 145 V200 H0 Z';
    const R = 'M570 40 H900 V200 H570 V145 C 570 145, 600 148, 600 120 C 600 92, 570 95, 570 95 Z';
    const M = 'M330 40 H570 V95 C 570 95, 600 92, 600 120 C 600 148, 570 145, 570 145 V200 H330 V145 C 330 145, 300 148, 300 120 C 300 92, 330 95, 330 95 Z';
    // draw order: all side faces first, then all top faces, so nothing covers a top
    return `
      <div class="pz" aria-hidden="true">
        <svg viewBox="-10 0 920 250" focusable="false">
          <g class="pz__shadow">
            <path d="${L}" transform="translate(0 26)" class="pz__side"/>
            <path d="${R}" transform="translate(0 26)" class="pz__side"/>
          </g>
          <g class="pz__piece"><path d="${M}" transform="translate(0 26)" class="pz__side pz__side--piece"/></g>
          <path d="${L}" class="pz__top"/>
          <path d="${R}" class="pz__top"/>
          <text x="150" y="130" class="pz__label">Your brand</text>
          <text x="745" y="130" class="pz__label">Your growth</text>
          <g class="pz__piece">
            <path d="${M}" class="pz__top pz__top--piece"/>
            <text x="450" y="112" class="pz__label pz__label--piece">Ghost</text>
            <text x="450" y="150" class="pz__label pz__label--piece">Studio</text>
          </g>
        </svg>
      </div>`;
  }

  function setupPuzzle() {
    const el = document.querySelector('.pz');
    if (!el) return;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-in');
      return;
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { setTimeout(() => el.classList.add('is-in'), 450); io.disconnect(); }
    }), { threshold: 0.5 });
    io.observe(el);
  }


  /* ── Hand over: a claw lifting the Shift key out of a pile ── */
  function keycap({ w = 120, h = 92, label = '', top = '#2c2624', side = '#171312', ink = 'rgba(255,255,255,.55)', size = 18 }) {
    return `
      <rect x="0" y="10" width="${w}" height="${h}" rx="16" fill="${side}"/>
      <rect x="9" y="0" width="${w - 18}" height="${h - 16}" rx="13" fill="${top}"/>
      <rect x="9" y="0" width="${w - 18}" height="${(h - 16) / 2}" rx="13" fill="rgba(255,255,255,.07)"/>
      ${label ? `<text x="${w / 2}" y="${(h - 16) / 2 + size * 0.36}" text-anchor="middle" font-family="Archivo, Inter, sans-serif" font-weight="600" font-size="${size}" fill="${ink}">${label}</text>` : ''}`;
  }

  function claw() {
    return `
      <div class="claw" aria-hidden="true">
        <div class="claw__rig">
          <svg class="claw__arm" viewBox="0 0 300 360" focusable="false">
            <defs>
              <linearGradient id="clawMetal" x1="0" x2="1"><stop offset="0" stop-color="#6d6f70"/><stop offset=".45" stop-color="#e9e9e6"/><stop offset=".6" stop-color="#b9bab7"/><stop offset="1" stop-color="#5a5c5d"/></linearGradient>
              <linearGradient id="keyRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0453b"/><stop offset="1" stop-color="#b81f1c"/></linearGradient>
            </defs>
            <g class="claw__cable">
              <rect x="143" y="-400" width="14" height="470" fill="url(#clawMetal)"/>
              <path d="M161 -400 V60" stroke="#222" stroke-width="5" stroke-dasharray="7 5" fill="none"/>
            </g>
            <rect x="122" y="62" width="56" height="34" rx="6" fill="url(#clawMetal)"/>
            <rect x="112" y="96" width="76" height="28" rx="8" fill="url(#clawMetal)"/>
            <circle cx="150" cy="110" r="7" fill="#3a3b3c"/>
            <path d="M118 118 C 66 140, 44 196, 62 262" stroke="url(#clawMetal)" stroke-width="14" fill="none" stroke-linecap="round"/>
            <path d="M182 118 C 234 140, 256 196, 238 262" stroke="url(#clawMetal)" stroke-width="14" fill="none" stroke-linecap="round"/>
            <circle cx="58" cy="186" r="6" fill="#3a3b3c"/><circle cx="242" cy="186" r="6" fill="#3a3b3c"/>
            <g class="claw__keycap" transform="translate(150 262) rotate(-20) translate(-84 -64) scale(0.76)">
              <rect x="0" y="22" width="220" height="148" rx="26" fill="#8c1714"/>
              <rect x="16" y="0" width="188" height="130" rx="22" fill="url(#keyRed)"/>
              <rect x="16" y="0" width="188" height="56" rx="22" fill="rgba(255,255,255,.14)"/>
              <path d="M58 82 L80 58 L102 82 H90 V100 H70 V82 Z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
              <text x="148" y="94" text-anchor="middle" font-family="Archivo, Inter, sans-serif" font-weight="600" font-size="34" fill="#fff">Shift</text>
            </g>
            <!-- rubber pads gripping the key, drawn in front of it -->
            <path d="M60 258 L 80 284" stroke="#1d1d1d" stroke-width="18" stroke-linecap="round"/>
            <path d="M240 236 L 226 268" stroke="#1d1d1d" stroke-width="18" stroke-linecap="round"/>
          </svg>
        </div>
      </div>`;
  }

  function keyPile() {
    const labels = ['Esc', 'Tab', '', 'Alt', 'Ctrl', '', 'Fn', 'Enter', '⌘', '', 'Caps', 'Del', '', 'Home', 'Space', 'End', '', 'Opt', 'A', ''];
    let seed = 7;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    let keys = '';
    // three rough rows, back to front, so nearer keys overlap further ones
    [[30, 0.78], [80, 0.9], [130, 1]].forEach(([y, sc], row) => {
      for (let x = -60; x < 1060; x += 92 + rnd() * 40) {
        const r = (rnd() - 0.5) * 70;
        const dy = y + rnd() * 34;
        const w = 110 + rnd() * 40;
        const label = labels[Math.floor(rnd() * labels.length)];
        const shade = 34 + row * 6 + Math.floor(rnd() * 10);
        keys += `<g transform="translate(${x.toFixed(0)} ${dy.toFixed(0)}) rotate(${r.toFixed(1)} 60 46) scale(${sc})">${keycap({ w, label, top: `rgb(${shade},${shade - 4},${shade - 5})`, side: `rgb(${shade - 18},${shade - 21},${shade - 22})` })}</g>`;
      }
    });
    return `<div class="keypile" aria-hidden="true"><svg viewBox="0 -70 1000 260" preserveAspectRatio="xMidYMin slice" focusable="false">${keys}</svg></div>`;
  }


  /* ── Social media: a board of pinned notes ── */
  // Social identity example on the Build board: the real FORMA stories.
  function identityReel() {
    const p = SOCIAL.find((x) => x.layout === 'gallery');
    if (!p) return '';
    const img = (n) => `assets/img/forma/${n}-sm.webp`;
    return `
      <section class="idreel" aria-labelledby="idreel-title">
        <div class="idreel__head">
          <span class="idreel__kicker">Social identity · example</span>
          <h3 id="idreel-title" class="idreel__title">${esc(p.name)} <em>pilates studio</em></h3>
          <p class="idreel__text">${esc(p.summary)}</p>
          <a class="btn idreel__btn" href="${U.projectUrl(p)}">See the 10 stories ${ICON.arrowUpRight}</a>
        </div>
        <a class="idreel__strip" href="${U.projectUrl(p)}" aria-label="Open the ${esc(p.name)} case study">
          ${each(p.gallery, (n, i) => `<img src="${img(n)}" alt="" loading="lazy" width="360" height="640" style="--r:${[-4, 3, -2, 4, -3, 2, -4, 3, -2, 4][i]}deg">`)}
        </a>
      </section>`;
  }

  function noteBoard() {
    const services = ['Instagram grids', 'Stories', 'Carousels', 'Product ads', 'Campaign launches', 'Social identity', 'Content calendars', 'Story templates'];
    const pins = ['#b08a3e', '#1d1d1d', '#ece8df', '#b08a3e', '#1d1d1d', '#ece8df'];
    const tilt = [-4, 3, -2, 5, -3, 2, 4, -5, 1, -2, 3, -4];
    // weave the 4 campaigns between the 8 services
    const order = ['s0', 'p0', 's1', 's2', 'p1', 's3', 's4', 'p2', 'p4', 's6', 'p3', 's7'];
    const pin = (c) => `<svg class="pnote__pin" viewBox="0 0 20 26" aria-hidden="true" focusable="false"><ellipse cx="11" cy="23" rx="4" ry="1.6" fill="rgba(0,0,0,.3)"/><path d="M10 12 L11 23" stroke="#8d877c" stroke-width="1.6" stroke-linecap="round"/><circle cx="10" cy="8" r="7" fill="${c}"/><circle cx="7.6" cy="5.6" r="2.2" fill="rgba(255,255,255,.45)"/></svg>`;
    const notes = order.map((k, i) => {
      const style = `--tilt:${tilt[i]}deg`;
      if (k[0] === 's') {
        return `<li class="pnote pnote--service" style="${style}">${pin(pins[i % pins.length])}<span class="pnote__label">${services[+k[1]]}</span></li>`;
      }
      const boardProjects = SOCIAL.filter((x) => x.layout !== 'gallery').concat(SOCIAL.filter((x) => x.layout === 'gallery'));
      const p = boardProjects[+k[1]];
      return `<li class="pnote pnote--project" style="${style}">
        ${pin(pins[(i + 2) % pins.length])}
        <a href="${U.projectUrl(p)}" class="pnote__link">
          <span class="pnote__label">${esc(p.name)}</span>
          <span class="pnote__meta">${esc(p.client)}</span>
          <span class="pnote__cta">Case study ${ICON.arrowUpRight}</span>
        </a>
      </li>`;
    }).join('');
    return `
      <div class="board-wall">
        <header class="board-wall__head">
          <h2 id="social-title" class="board-wall__title"><span>What can we</span> <b>post for you?</b>
            <svg class="board-wall__swoosh" viewBox="0 0 300 22" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M4 16 C 80 4, 200 2, 296 10 C 210 8, 110 12, 30 20 Z" fill="currentColor"/></svg>
          </h2>
          <p class="board-wall__intro">Feeds planned as one composition, campaigns with a clear idea, and template systems your team can run every week. The cream notes are our latest campaigns.</p>
        </header>
        <ul class="board-wall__grid">${notes}</ul>
      </div>`;
  }

  /* ── Project page ── */
  function webShowcase(p) {
    const img = p.images || {};
    if (p.shots) {
      const src = (n, sm) => `assets/img/${p.slug}/${n}${sm ? '-sm' : ''}.webp`;
      return `<div class="detail__boards">
      <div class="board board--hero reveal"><div class="board__browser-xl">${U.browser(p, { image: img.desktop })}</div></div>
      <div class="board-pair">
        <div class="board board--long reveal"><div class="board__long">${U.browser(p, { image: img.full })}</div></div>
        <div class="board board--phones reveal"><div class="board__phones">${U.phone(p, { image: img.mobile })}</div></div>
      </div>
      <div class="board shots reveal"><ul class="shots__grid">${each(p.shots.slice(2), ([n, label]) => `
        <li><a class="shots__item" href="${src(n)}" target="_blank" rel="noopener"><img src="${src(n, true)}" alt="${esc(p.name)}: ${esc(label)}" loading="lazy"></a><span class="shots__label">${esc(label)}</span></li>`)}
      </ul></div>
    </div>`;
    }
    return `<div class="detail__boards">
      <div class="board board--hero reveal"><div class="board__browser-xl">${U.browser(p, { image: img.desktop })}</div></div>
      <div class="board-pair">
        <div class="board board--long reveal"><div class="board__long">${U.browser(p, { image: img.full, long: true })}</div></div>
        <div class="board board--phones reveal"><div class="board__phones">${U.phone(p, { image: img.mobile })}${U.phone(p, { scroll: 38 })}</div></div>
      </div>
      <div class="board board--three reveal"><div class="board__three">${U.phone(p, { scroll: 26 })}${U.phone(p)}${U.phone(p, { scroll: 50 })}</div></div>
    </div>`;
  }

  function socialShowcase(p) {
    const f = p.font;
    return `<div class="detail__boards">
      <div class="board sboard--${p.layout} reveal"><div class="sboard__stage">${U.composition(p)}</div></div>
      <div class="board-pair board-pair--social">
        <div class="board board--single reveal"><div class="board__single">${U.post(p.posts[2], 'portrait', f)}</div></div>
        <div class="board board--feed reveal"><div class="board__feed">${each(p.posts, (x) => U.post(x, 'square', f))}</div></div>
      </div>
      <div class="board board--stories reveal"><div class="board__stories">${each(p.stories, (s, i) => U.story(s, p.handle, i, p.stories.length, f))}</div></div>
      <div class="board board--carousel reveal"><div class="board__carousel">${U.carousel(p.carousel, f)}</div></div>
    </div>`;
  }

  /* Real story files (social identity projects) */
  function storyGallery(p) {
    const img = (n, sm) => `assets/img/forma/${n}${sm ? '-sm' : ''}.webp`;
    return `<div class="detail__boards">
      <div class="board sgal reveal" style="--stage:${p.stage}">
        <ul class="sgal__strip">${each(p.gallery, (n, i) => `
          <li class="sgal__item">
            <a href="${img(n)}" target="_blank" rel="noopener" class="sgal__phone" aria-label="Open story ${i + 1}: ${esc(p.galleryLabels[i])}">
              <img src="${img(n, true)}" srcset="${img(n, true)} 360w, ${img(n)} 720w" sizes="(max-width: 700px) 60vw, 240px" alt="${esc(p.name)} story ${i + 1}: ${esc(p.galleryLabels[i])}" loading="lazy" width="360" height="640">
            </a>
            <span class="sgal__label"><b>${String(i + 1).padStart(2, '0')}</b> ${esc(p.galleryLabels[i])}</span>
          </li>`)}
        </ul>
      </div>
    </div>`;
  }

  /* ── Live demo page: the project's site, full size, desktop or mobile ── */
  function renderDemo() {
    const slug = new URLSearchParams(location.search).get('p');
    const p = WEB.find((x) => x.slug === slug);
    if (!p) return renderNotFound();
    document.title = `${p.name} — Live demo · Ghost Studio`;
    document.getElementById('main').innerHTML = `
      <section class="demo wrap">
        <div class="demo__bar">
          <a class="demo__back" href="index.html#web">${ICON.arrowLeft} Back to the work</a>
          <div class="demo__id"><span class="demo__kicker">Live demo</span><h1 class="demo__name">${esc(p.name)}</h1><span class="demo__cat">${esc(p.category)}</span></div>
          <div class="demo__switch" role="group" aria-label="Preview size">
            <button type="button" class="demo__size is-on" data-size="desktop" aria-pressed="true">Desktop</button>
            <button type="button" class="demo__size" data-size="mobile" aria-pressed="false">Mobile</button>
          </div>
        </div>
        <div class="demo__stage" data-size="desktop">
          <div class="demo__frame demo__frame--desktop">
            <div class="demo__chrome"><i></i><i></i><i></i><span>${esc(p.screen.brand)}</span>${p.demo ? `<a class="demo__open" href="${p.demo}" target="_blank" rel="noopener">Open full screen ${ICON.arrowUpRight}</a>` : ''}</div>
            ${p.demo
              ? `<iframe class="demo__iframe" src="${p.demo}" title="${esc(p.name)} website, desktop" loading="lazy" sandbox="allow-scripts allow-forms allow-popups"></iframe>`
              : p.shots
                ? `<div class="demo__view demo__shots">${each(p.shots, ([n, label]) => `<figure><img src="assets/img/${p.slug}/${n}.webp" alt="${esc(p.name)}: ${esc(label)}" loading="lazy"><figcaption>${esc(label)}</figcaption></figure>`)}</div>`
                : `<div class="demo__view">${U.siteScreen(p, 'desktop', true)}</div>`}
          </div>
          <div class="demo__frame demo__frame--mobile">
            ${p.demo
              ? `<iframe class="demo__iframe" src="${p.demo}" title="${esc(p.name)} website, mobile" loading="lazy" sandbox="allow-scripts allow-forms allow-popups"></iframe>`
              : p.shotsMobile
                ? `<div class="demo__view demo__shots"><img src="assets/img/${p.slug}/${p.shotsMobile}.webp" alt="${esc(p.name)} on mobile" loading="lazy"></div>`
                : `<div class="demo__view">${U.siteScreen(p, 'mobile', true)}</div>`}
          </div>
        </div>
        <div class="demo__foot">
          <p>${p.demo ? 'This is the real website. Click through every page, then switch to mobile.' : p.shots ? 'Real screens of the website, page by page. Scroll inside the preview, then switch to mobile.' : 'This is what your clients will see. Scroll inside the preview, then switch to mobile.'}</p>
          <div class="demo__ctas">
            <a class="btn demo__case" href="${U.projectUrl(p)}">Read the case study</a>
            <a class="btn btn--ink demo__start" href="index.html#contact">Start a similar project ${ICON.arrowUpRight}</a>
          </div>
        </div>
      </section>`;
    document.querySelectorAll('.demo__size').forEach((b) => b.addEventListener('click', () => {
      document.querySelector('.demo__stage').dataset.size = b.dataset.size;
      document.querySelectorAll('.demo__size').forEach((x) => { const on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
    }));
  }

  function renderProject() {
    const slug = new URLSearchParams(location.search).get('p');
    const p = ALL.find((x) => x.slug === slug);
    if (!p) return renderNotFound();

    const i = ALL.indexOf(p);
    const next = ALL[(i + 1) % ALL.length];
    const isWeb = p.kind === 'web';
    document.title = `${p.name} — Ghost Studio`;

    const cover = `
      <div class="detail__head">
        <a href="index.html#${isWeb ? 'web' : 'social'}" class="detail__back">${ICON.arrowLeft} ${isWeb ? 'Web design &amp; development' : 'Social media design'}</a>
        <h1 class="detail__title display">${esc(p.name)}</h1>
        <div class="detail__intro">
          <p class="lede">${esc(p.summary)}</p>
          <dl class="detail__meta">
            <div><dt>Client</dt><dd>${esc(p.client)}</dd></div>
            <div><dt>Year</dt><dd>${esc(p.year)}</dd></div>
            <div><dt>Services</dt><dd>${esc(p.services.join(', '))}</dd></div>
            <div><dt>${isWeb ? 'Technology' : 'Platforms'}</dt><dd>${esc((isWeb ? p.stack : p.platforms).join(', '))}</dd></div>
          </dl>
          ${isWeb ? `<a class="btn btn--ink detail__live" href="demo.html?p=${encodeURIComponent(p.slug)}">Open the live demo ${ICON.arrowUpRight}</a>` : ''}
        </div>
      </div>`;

    const files = `
      ${isWeb ? webShowcase(p) : p.layout === 'gallery' ? storyGallery(p) : socialShowcase(p)}
      <section class="detail__story" aria-label="About the project">
        <h2 class="detail__story-h caption muted">The brief and the build</h2>
        <div class="detail__story-body">${p.brief ? `<p class="detail__brief">${esc(p.brief)}</p>` : ''}${each(p.description, (d) => `<p>${esc(d)}</p>`)}</div>
        ${p.outcomes ? `<ul class="detail__outcomes">${each(p.outcomes, (o) => `<li>${esc(o)}</li>`)}</ul>` : ''}
      </section>
      <section class="detail__system" aria-label="Colour and typography">
        <div class="detail__palette">${U.palette(p.palette)}</div>
        <div class="detail__type" style="background:${p.palette[0]};color:${p.palette[1]}">${U.specimen(p.typefaces)}</div>
      </section>`;

    document.getElementById('main').innerHTML = `
      <article class="detail">
        <div class="wrap detail__folders">
          ${folder({ tag: 'header', tone: 'blush', tab: esc(p.category), tabAt: '5%', clipAt: '88%', cls: 'detail__cover', body: cover })}
          ${folder({ tag: 'div', tone: 'linen', tab: 'Project files', tabAt: '42%', clipAt: '6%', body: files })}
        </div>
        <a href="${U.projectUrl(next)}" class="detail__next">
          <span class="wrap detail__next-inner"><span class="caption">Next project</span><span class="detail__next-name display">${esc(next.name)}</span></span>
        </a>
      </article>`;
  }

  function renderNotFound() {
    document.title = 'Not found — Ghost Studio';
    document.getElementById('main').innerHTML = `
      <section class="notfound wrap">
        ${U.ghostMark(96, 'notfound__ghost')}
        <h1 class="display notfound__title">Nothing here</h1>
        <p class="lede">This page has vanished, or it never existed. The work is still on the home page.</p>
        <a href="index.html" class="btn btn--ink">Go to the home page</a>
      </section>`;
  }

  /* ── Boards unveil once as they scroll into view ── */
  function setupReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach((el) => io.observe(el));
  }

  /* ── Size the pile headline so its widest line fills the sheet ── */
  function fitPile() {
    const title = document.querySelector('.pile__title');
    if (!title) return;
    const sheet = title.parentElement;
    const fit = () => {
      title.style.fontSize = '';
      const lines = [...title.querySelectorAll('.pile__line')];
      const avail = title.clientWidth;
      let size = parseFloat(getComputedStyle(title).fontSize);
      // natural width of each line: its words plus a small gap between them
      const minGap = size * 0.22;
      const widest = Math.max(...lines.map((l) => {
        const words = [...l.children];
        return words.reduce((sum, w) => sum + w.getBoundingClientRect().width, 0) + minGap * (words.length - 1);
      }));
      if (widest > 0) title.style.fontSize = Math.min(size * (avail / widest) * 0.96, sheet.clientWidth * 0.2) + 'px';
    };
    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    let t;
    window.addEventListener('resize', () => {
      clearTimeout(t);
      t = setTimeout(fit, 120);
    });
  }

  // Keep the "Who are we?" sheet the same height as "How a project runs".
  function matchStudioSheets() {
    const who = document.querySelector('#studio .whosheet');
    const list = document.querySelector('#studio .pile__list:not(.whosheet)');
    if (!who || !list) return;
    who.style.minHeight = '';
    if (window.innerWidth < 1100 || !list.offsetHeight) return;
    who.style.minHeight = list.offsetHeight + 'px';
  }
  window.addEventListener('resize', () => requestAnimationFrame(matchStudioSheets));

  renderNav();
  // Home: the drawers of the opening stack (Listen, Shape, Build, Contact) stay closed until their tab is clicked.
  // Only one is open at a time. Links to #contact open the Contact drawer.
  function setDrawer(panelId, open, scroll) {
    const panel = document.getElementById(panelId);
    if (!panel) return false;
    const item = panel.closest('.stack__item');
    if (open) {
      document.querySelectorAll('.stack__item--drawer.is-open').forEach((other) => {
        if (other === item) return;
        other.classList.remove('is-open');
        other.querySelectorAll('.drawer-panel, .contact-panel').forEach((p) => { p.hidden = true; });
        other.querySelectorAll('.drawer-toggle').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      });
    }
    panel.hidden = !open;
    item.classList.toggle('is-open', open);
    item.querySelectorAll('.drawer-toggle').forEach((b) => b.setAttribute('aria-expanded', String(open)));
    if (open) requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    if (open && scroll) item.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }
  const setContactOpen = (open, scroll) => setDrawer('contact-panel', open, scroll);
  const HASH_PANEL = { '#studio': 'panel-listen', '#web': 'panel-shape', '#social': 'panel-build', '#contact': 'contact-panel' };
  document.addEventListener('click', (e) => {
    const nest = e.target.closest('.ffold__open');
    if (nest) {
      const f = nest.closest('.ffold--nest');
      const open = !f.classList.contains('is-open');
      f.classList.toggle('is-open', open);
      nest.setAttribute('aria-expanded', String(open));
    }
  });
  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('.drawer-toggle');
    if (toggle) {
      setDrawer(toggle.getAttribute('aria-controls'), toggle.getAttribute('aria-expanded') !== 'true', false);
      return;
    }
    const link = e.target.closest('a[href*="#"]');
    if (!link) return;
    const id = HASH_PANEL[link.hash];
    if (id && link.pathname === location.pathname && setDrawer(id, true, true)) e.preventDefault();
  });
  if (HASH_PANEL[location.hash]) setTimeout(() => setDrawer(HASH_PANEL[location.hash], true, true), 50);

  if (page === 'home') renderHome();
  else if (page === 'project') renderProject();
  else if (page === 'demo') renderDemo();
  else renderNotFound();
  renderFooter();
  setupReveal();
  fitPile();
  setupBasket();
  setupPuzzle();

  // Jump to #section after the page has been built
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }
})();
