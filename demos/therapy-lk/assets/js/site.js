/* THÉRAPY by Lina Khouili — site behaviour */
(() => {
  'use strict';
  const P = window.THERAPY_PRODUCTS || [];
  const byId = new Map(P.map(p => [p.id, p]));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isMobile = () => matchMedia('(max-width: 900px)').matches;
  let drawerOpen = false, lastFocus = null;

  if (!reduce && 'IntersectionObserver' in window) root.classList.add('motion');

  /* ---------- formatting ---------- */
  const money = v => v.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 }).replace(/\s/g, ' ').replace(/,/, ',') + ' DT';
  // Tunisian dinar: 3 decimals, comma separator ("69,000 DT")
  const priceHTML = p => p.price < p.regular
    ? `${money(p.price)}<s>${money(p.regular)}</s>`
    : money(p.price);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const CAT_FR = { Hair: 'Cheveux', Face: 'Visage', Body: 'Corps', Authentics: 'Authentics', Accessories: 'Accessoires' };
  const catLabel = p => p.cats.join(' · ');
  const discount = p => p.price < p.regular ? Math.round((1 - p.price / p.regular) * 100) : 0;
  const isPackContents = p => p.pack && p.short && p.short.split('\n').length > 1 && !/routine complète/i.test(p.short.split('\n')[0]);

  /* ---------- counts ---------- */
  const counts = {};
  P.forEach(p => p.cats.forEach(c => { counts[c] = (counts[c] || 0) + 1; }));
  $$('[data-count]').forEach(el => { el.textContent = counts[el.dataset.count] || ''; });
  $$('[data-count-long]').forEach(el => { const n = counts[el.dataset.countLong] || 0; el.textContent = `${n} produit${n > 1 ? 's' : ''}`; });

  /* ---------- product card ---------- */
  const cardHTML = (p, opts = {}) => {
    const tags = [];
    if (discount(p)) tags.push(`<span class="tag tag--sale">−${discount(p)}%</span>`);
    if (p.flags.includes('new')) tags.push('<span class="tag">Nouveau</span>');
    if (p.flags.includes('best')) tags.push('<span class="tag tag--light">Best seller</span>');
    return `<button class="card" data-product="${p.id}" role="listitem" ${opts.style ? `style="${opts.style}"` : ''}>
      <span class="card__img" data-view="Voir le soin">
        ${p.img ? `<img src="${p.img}" alt="${esc(p.name)}" loading="lazy" decoding="async" width="640" height="640">` : ''}
        <span class="card__tags">${tags.join('')}</span>
      </span>
      <span class="card__meta">
        <span class="card__cat">${esc(catLabel(p))}</span>
        <span class="card__name">${esc(p.name)}</span>
        <span class="price">${priceHTML(p)}</span>
      </span>
    </button>`;
  };

  /* ---------- rails ---------- */
  $$('[data-rail], [data-rail-ids]').forEach(rail => {
    let list;
    if (rail.dataset.railIds) list = rail.dataset.railIds.split(',').map(Number).map(id => byId.get(id)).filter(Boolean);
    else {
      list = P.filter(p => p.cats.includes(rail.dataset.rail));
      if (rail.dataset.excludePacks) list = list.filter(p => !p.pack);
      list.sort((a, b) => (b.flags.length - a.flags.length) || a.price - b.price);
    }
    $('.rail__track', rail).innerHTML = list.map(p => cardHTML(p)).join('');
  });

  /* ---------- must have ---------- */
  $$('[data-must]').forEach(ol => {
    const cat = ol.dataset.must;
    ol.innerHTML = P.filter(p => p.flags.includes('must') && p.cats.includes(cat) || (cat === 'Body' && p.flags.includes('must') && p.cats.includes('Authentics')))
      .map(p => `<li><button data-product="${p.id}">${p.img ? `<img src="${p.img}" alt="" loading="lazy" width="56" height="56">` : '<span></span>'}<span class="n">${esc(p.name)}</span><span class="price">${money(p.price)}</span></button></li>`).join('');
  });

  /* ---------- boutique ---------- */
  const FILTERS = [
    ['all', 'Tout', () => true],
    ['Hair', 'Hair', p => p.cats.includes('Hair')],
    ['Face', 'Face', p => p.cats.includes('Face')],
    ['Body', 'Body', p => p.cats.includes('Body')],
    ['Authentics', 'Authentics', p => p.cats.includes('Authentics')],
    ['Accessories', 'Accessories', p => p.cats.includes('Accessories')],
    ['Packs', 'Packs & duos', p => p.pack],
    ['new', 'Nouveautés', p => p.flags.includes('new')],
    ['sale', 'Offres', p => discount(p) > 0],
  ];
  const state = { f: 'all', q: '', sort: 'default' };
  const chips = $('#chips'), grid = $('#grid'), count = $('#count');
  chips.innerHTML = FILTERS.map(([k, label, fn]) => `<button class="chip" data-chip="${k}" aria-pressed="${k === 'all'}">${esc(label)}<sup>${P.filter(fn).length}</sup></button>`).join('');
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const renderGrid = (animate = true) => {
    const fn = FILTERS.find(f => f[0] === state.f)[2];
    const q = norm(state.q.trim());
    let list = P.filter(fn).filter(p => !q || norm(`${p.name} ${p.short} ${p.cats.join(' ')}`).includes(q));
    if (state.sort === 'asc') list.sort((a, b) => a.price - b.price);
    else if (state.sort === 'desc') list.sort((a, b) => b.price - a.price);
    else if (state.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
    grid.innerHTML = list.length ? list.map(p => cardHTML(p)).join('') : `<p class="grid__empty">Aucun soin ne correspond à « ${esc(state.q)} ». Essayez « masque », « sérum » ou « pack ».</p>`;
    count.textContent = `${list.length} soin${list.length > 1 ? 's' : ''}`;
    if (animate && !reduce) {
      const cards = $$('.card', grid);
      cards.forEach((c, i) => { if (i < 16) { c.classList.add('is-entering'); c.style.transitionDelay = `${i * 35}ms`; } });
      requestAnimationFrame(() => requestAnimationFrame(() => cards.forEach(c => c.classList.remove('is-entering'))));
    }
  };
  const setFilter = (k, animate = true) => {
    state.f = FILTERS.some(f => f[0] === k) ? k : 'all';
    $$('.chip', chips).forEach(c => c.setAttribute('aria-pressed', String(c.dataset.chip === state.f)));
    renderGrid(animate);
  };
  chips.addEventListener('click', e => { const c = e.target.closest('[data-chip]'); if (c) setFilter(c.dataset.chip); });
  let qT; $('#q').addEventListener('input', e => { clearTimeout(qT); qT = setTimeout(() => { state.q = e.target.value; renderGrid(); }, 140); });
  $('#sort').addEventListener('change', e => { state.sort = e.target.value; renderGrid(); });
  renderGrid(false);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  const navH = () => ($('#nav').getBoundingClientRect().height || 70);
  const scrollToEl = (el) => {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: el.id === 'top' ? 0 : -navH() + 1, duration: 1.6 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - (el.id === 'top' ? 0 : navH()), behavior: reduce ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const el = id ? document.getElementById(id) : null;
    if (!el) return;
    e.preventDefault();
    if (a.dataset.filter) setFilter(a.dataset.filter);
    if (a.hasAttribute('data-close')) toggleMenu(false);
    scrollToEl(el);
    try { history.replaceState(null, '', '#' + id); } catch (_) { /* sandboxed */ }
  });

  /* ---------- nav ---------- */
  const nav = $('#nav');
  let lastY = 0;
  const onScrollNav = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-solid', y > 40);
    const menuOpen = document.body.classList.contains('menu-open');
    nav.classList.toggle('is-hidden', !menuOpen && y > lastY && y > window.innerHeight * .9 && !drawerOpen);
    lastY = y;
  };
  addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  const burger = $('#burger');
  const toggleMenu = (open) => {
    const on = open ?? !document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', on);
    burger.setAttribute('aria-expanded', String(on));
    burger.setAttribute('aria-label', on ? 'Fermer le menu' : 'Ouvrir le menu');
    if (lenis) on ? lenis.stop() : lenis.start();
    if (on) nav.classList.remove('is-hidden');
  };
  burger.addEventListener('click', () => toggleMenu());

  // active link per chapter
  const sections = ['hair', 'face', 'body', 'authentics', 'accessories', 'must-have', 'boutique'].map(id => document.getElementById(id)).filter(Boolean);
  const navLinks = $$('[data-nav]');
  const activeIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) navLinks.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => activeIO.observe(s));

  /* ---------- split titles into words ---------- */
  $$('[data-split]').forEach(el => {
    let i = 0;
    const walk = node => {
      Array.from(node.childNodes).forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'w';
            const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
            w.appendChild(inner); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
    $$('.w', el).forEach(w => w.setAttribute('aria-hidden', 'true'));
  });

  /* ---------- reveals ---------- */
  const revealEls = $$('.reveal, .split, .wipe');
  if (root.classList.contains('motion')) {
    // a clip-path wipe starts fully clipped, which IntersectionObserver reports as
    // never visible, so wipes are observed through their unclipped parent
    const targetOf = new Map();
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { (targetOf.get(en.target) || []).forEach(t => t.classList.add('is-in')); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0 });
    revealEls.forEach(el => {
      const watch = el.classList.contains('wipe') ? el.parentElement : el;
      targetOf.set(watch, [...(targetOf.get(watch) || []), el]);
      io.observe(watch);
    });
    // safety net: never leave content hidden
    setTimeout(() => revealEls.forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-in'); }), 2600);
  } else revealEls.forEach(el => el.classList.add('is-in'));

  /* ---------- films: lazy load, play only in view, ambient light ---------- */
  const films = $$('[data-film-section]').map(sec => ({ sec, video: $('video', sec), canvas: $('canvas.ambient', sec), visible: false }));
  const loadVideo = v => { if (!v.src && v.dataset.src) { v.src = v.dataset.src; v.load(); } };
  films.forEach(f => {
    const v = f.video;
    v.muted = true; v.defaultMuted = true;
    v.addEventListener('playing', () => v.classList.add('is-playing'));
    v.addEventListener('loadeddata', () => { if (f.visible && v.paused) v.play().catch(() => {}); });
  });
  // hero loads immediately
  if (films[0]) loadVideo(films[0].video);
  const filmIO = new IntersectionObserver(entries => entries.forEach(en => {
    const f = films.find(x => x.sec === en.target);
    if (!f) return;
    f.visible = en.isIntersecting;
    if (en.isIntersecting) {
      loadVideo(f.video);
      if (!reduce || f === films[0]) f.video.play().catch(() => {});
    } else f.video.pause();
  }), { rootMargin: '25% 0px 25% 0px' });
  films.forEach(f => filmIO.observe(f.sec));
  // reduced motion: show the poster frame only (except a paused first frame)
  if (reduce) films.forEach(f => { f.video.removeAttribute('autoplay'); f.video.pause(); });

  // sample each visible film into a tiny canvas that is blurred into ambient light
  let frame = 0;
  const ambientTick = () => {
    frame++;
    if (frame % 4 === 0 && !isMobile()) {
      films.forEach(f => {
        if (!f.visible || !f.canvas || f.video.readyState < 2) return;
        const ctx = f.canvas.getContext('2d');
        try { ctx.drawImage(f.video, 0, 0, f.canvas.width, f.canvas.height); } catch (_) { /* not ready */ }
      });
    }
    requestAnimationFrame(ambientTick);
  };
  // posters seed the ambient light so it is never black while films load
  films.forEach(f => {
    if (!f.canvas) return;
    const img = new Image();
    img.onload = () => { try { f.canvas.getContext('2d').drawImage(img, 0, 0, f.canvas.width, f.canvas.height); } catch (_) {} };
    img.src = f.video.getAttribute('poster');
  });
  if (!reduce) requestAnimationFrame(ambientTick);

  /* ---------- parallax ---------- */
  const parallaxEls = $$('[data-parallax]');
  if (!reduce && parallaxEls.length) {
    const tick = () => {
      if (!isMobile()) {
        const vh = innerHeight;
        parallaxEls.forEach(el => {
          const r = el.parentElement.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const progress = (r.top + r.height / 2 - vh / 2) / vh; // -1..1
          el.style.transform = `translate3d(0, ${(-progress * parseFloat(el.dataset.parallax) * 100).toFixed(2)}px, 0)`;
        });
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- product drawer ---------- */
  const drawer = $('#drawer');
  const openProduct = id => {
    const p = byId.get(Number(id));
    if (!p) return;
    lastFocus = document.activeElement;
    $('#d-img').src = p.img || '';
    $('#d-img').alt = p.name;
    $('#d-cat').textContent = catLabel(p) + (p.flags.includes('new') ? ' · Nouveau' : '') + (p.flags.includes('best') ? ' · Best seller' : '');
    $('#d-name').textContent = p.name;
    $('#d-price').innerHTML = priceHTML(p) + (discount(p) ? ` <span class="tag tag--sale" style="vertical-align:middle">−${discount(p)}%</span>` : '');
    const contents = $('#d-contents'), short = $('#d-short');
    const lines = (p.short || '').split('\n').map(s => s.replace(/^[–-]\s*/, '').trim()).filter(Boolean);
    if (isPackContents(p)) {
      short.textContent = 'Ce coffret réunit :';
      contents.innerHTML = lines.map(l => `<li>${esc(l)}</li>`).join(''); contents.hidden = false;
    } else if (p.pack && lines.length > 1) {
      short.textContent = lines[0];
      contents.innerHTML = lines.slice(1).map(l => `<li>${esc(l)}</li>`).join(''); contents.hidden = false;
    } else {
      short.textContent = lines.join('\n') || 'Découvrez ce soin sur la boutique Thérapy.';
      contents.hidden = true; contents.innerHTML = '';
    }
    const acc = [];
    if (p.sec.utilisation) acc.push(`<details open><summary>Utilisation</summary><p>${esc(p.sec.utilisation)}</p></details>`);
    if (p.sec.composition) acc.push(`<details><summary>Composition</summary><p class="inci">${esc(p.sec.composition)}</p></details>`);
    if (p.sec.details) acc.push(`<details><summary>Détails</summary><p>${esc(p.sec.details)}</p></details>`);
    $('#d-acc').innerHTML = acc.join('');
    $('#d-buy').href = `https://therapybylk.com/?add-to-cart=${p.id}`;
    $('#d-buy').toggleAttribute('aria-disabled', !p.stock);
    $('#d-page').href = p.url;
    $('.drawer__body', drawer).scrollTop = 0;
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    drawerOpen = true;
    if (lenis) lenis.stop();
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('.drawer__close', drawer).focus({ preventScroll: true }), 50);
  };
  const closeProduct = () => {
    if (!drawerOpen) return;
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    drawerOpen = false;
    document.body.style.overflow = '';
    if (lenis) lenis.start();
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  document.addEventListener('click', e => {
    if (e.target.closest('[data-close-drawer]')) { closeProduct(); return; }
    const t = e.target.closest('[data-product]');
    if (t && !t.closest('#drawer')) openProduct(t.dataset.product);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeProduct(); toggleMenu(false); }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-product][role="button"]')) { e.preventDefault(); openProduct(e.target.dataset.product); }
    if (e.key === 'Tab' && drawerOpen) {
      const f = $$('button, a[href], summary', drawer).filter(el => el.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- copy phone ---------- */
  $$('[data-copy]').forEach(b => b.addEventListener('click', () => {
    const done = () => { b.textContent = 'Copié'; setTimeout(() => { b.textContent = 'Copier'; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, () => { selectText(b.previousElementSibling); });
    else selectText(b.previousElementSibling);
  }));
  const selectText = el => { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); };

  /* ---------- specialty index hover preview ---------- */
  if (finePointer && !reduce) {
    const peek = document.createElement('div'); peek.className = 'index__peek'; peek.innerHTML = '<img alt="">';
    document.body.appendChild(peek);
    const pimg = $('img', peek);
    let px = 0, py = 0, tx = 0, ty = 0, on = false;
    $$('[data-peek]').forEach(a => {
      a.addEventListener('mouseenter', () => { pimg.src = a.dataset.peek; peek.classList.add('is-on'); on = true; });
      a.addEventListener('mouseleave', () => { peek.classList.remove('is-on'); on = false; });
    });
    addEventListener('mousemove', e => { tx = e.clientX + 160; ty = e.clientY; }, { passive: true });
    const loop = () => { px += (tx - px) * .14; py += (ty - py) * .14; if (on) peek.style.left = px + 'px', peek.style.top = py + 'px'; requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }

  /* ---------- cursor ---------- */
  if (finePointer && !reduce) {
    const c = $('#cursor'), label = $('span', c);
    let x = -100, y = -100, cx = -100, cy = -100;
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; c.classList.add('is-on'); }, { passive: true });
    document.addEventListener('mouseleave', () => c.classList.remove('is-on'));
    document.addEventListener('mouseover', e => {
      const t = e.target.closest('.card, [data-cursor], .routine');
      c.classList.toggle('is-big', !!t);
      label.textContent = t ? (t.dataset.cursor || 'Voir') : '';
    });
    const loop = () => { cx += (x - cx) * .22; cy += (y - cy) * .22; c.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }

  /* ---------- preloader ---------- */
  const pre = $('#preloader');
  const finish = () => { pre.classList.add('is-done'); setTimeout(() => pre.remove(), 1300); };
  if (reduce) pre.remove();
  else {
    const t0 = performance.now();
    const go = () => setTimeout(finish, Math.max(0, 1150 - (performance.now() - t0)));
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
    setTimeout(finish, 2600); // never hold the page hostage
  }

  /* ---------- deep links ---------- */
  const initial = location.hash.slice(1);
  if (initial && document.getElementById(initial)) setTimeout(() => scrollToEl(document.getElementById(initial)), 300);
})();
