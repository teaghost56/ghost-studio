/* ─── Ghost Studio UI ──────────────────────────────────────────
   Small functions that return HTML strings. Plain JavaScript,
   no build step: open index.html in any browser.
   ──────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  const esc = (v) =>
    String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const each = (arr, fn) => (arr || []).map(fn).join('');
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  let uid = 0;

  /* ── Art: drawn "photography" ── */
  function art(kind = 'orb', colors = ['#347C25', '#19351F', '#F7F7EF'], cls = '') {
    const [a, b, c] = colors;
    const id = 'art' + ++uid;
    return `<svg class="art ${cls}" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${a}" stop-opacity="0.55"/></linearGradient>
        <radialGradient id="${id}r" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stop-color="${c}" stop-opacity="0.9"/><stop offset="0.45" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>
        <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.18"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.12"/><stop offset="1" stop-color="#000" stop-opacity="0.22"/></linearGradient>
      </defs>${shapes(kind, a, b, c, id)}</svg>`;
  }

function shapes(kind, a, b, c, id) {
  switch (kind) {
    case 'bottle':
      return `
          <rect width="100" height="100" fill="url(#${id}g)" />
          <circle cx="70" cy="30" r="20" fill="${c}" opacity="0.7" />
          <ellipse cx="50" cy="90" rx="22" ry="3.5" fill="${b}" opacity="0.25" />
          <path d="M45 14h10v14c0 3 9 6 9 16v42a4 4 0 0 1-4 4H40a4 4 0 0 1-4-4V44c0-10 9-13 9-16z" fill="${b}" />
          <path d="M45 14h10v14c0 3 9 6 9 16v42a4 4 0 0 1-4 4H40a4 4 0 0 1-4-4V44c0-10 9-13 9-16z" fill="url(#${id}s)" />
          <rect x="44" y="9" width="12" height="7" rx="1.5" fill="${a}" />
          <rect x="39" y="52" width="22" height="20" rx="1" fill="${c}" />
          <rect x="43" y="57" width="14" height="1.6" fill="${b}" />
          <rect x="45" y="61" width="10" height="1" fill="${b}" opacity="0.6" />
          <rect x="45" y="64" width="10" height="1" fill="${b}" opacity="0.6" />
        `;
    case 'cup':
      return `
          <rect width="100" height="100" fill="${c}" />
          <circle cx="50" cy="56" r="36" fill="${a}" opacity="0.18" />
          <ellipse cx="50" cy="78" rx="30" ry="7" fill="${b}" opacity="0.9" />
          <ellipse cx="50" cy="76" rx="26" ry="5" fill="${c}" />
          <path d="M30 44h40v18c0 9-8 15-20 15s-20-6-20-15z" fill="${a}" />
          <path d="M70 48c9 0 9 12 0 12" fill="none" stroke="${a}" stroke-width="3.5" />
          <ellipse cx="50" cy="44" rx="20" ry="4" fill="${b}" />
          <path d="M42 36c-3-4 3-6 0-11M50 34c-3-4 3-6 0-11M58 36c-3-4 3-6 0-11" fill="none" stroke="${b}" stroke-width="1.4" stroke-linecap="round" opacity="0.55" />
        `;
    case 'bag':
      return `
          <rect width="100" height="100" fill="${c}" />
          <circle cx="50" cy="50" r="38" fill="${a}" opacity="0.22" />
          <path d="M30 22h40l4 64H26z" fill="${a}" />
          <path d="M30 22h40l-2 8H32z" fill="${b}" opacity="0.25" />
          <rect x="36" y="44" width="28" height="26" fill="${c}" />
          <rect x="40" y="49" width="20" height="3" fill="${b}" />
          <rect x="40" y="55" width="14" height="1.4" fill="${b}" opacity="0.6" />
          <rect x="40" y="58" width="16" height="1.4" fill="${b}" opacity="0.6" />
          <circle cx="50" cy="65" r="2" fill="${a}" />
        `;
    case 'jar':
      return `
          <rect width="100" height="100" fill="${c}" />
          <circle cx="62" cy="42" r="30" fill="${a}" opacity="0.5" />
          <ellipse cx="46" cy="86" rx="24" ry="3.5" fill="${b}" opacity="0.2" />
          <rect x="26" y="40" width="40" height="46" rx="8" fill="${a}" />
          <rect x="26" y="40" width="40" height="46" rx="8" fill="url(#${id}s)" />
          <rect x="29" y="30" width="34" height="12" rx="3" fill="${b}" />
          <rect x="34" y="56" width="24" height="2" fill="${b}" opacity="0.7" />
          <rect x="38" y="61" width="16" height="1.2" fill="${b}" opacity="0.45" />
          <rect x="70" y="56" width="12" height="30" rx="5" fill="${b}" opacity="0.85" />
          <rect x="72.5" y="50" width="7" height="7" rx="1.5" fill="${a}" />
        `;
    case 'arch':
      return `
          <rect width="100" height="100" fill="${c}" />
          <rect y="70" width="100" height="30" fill="${a}" opacity="0.55" />
          <path d="M22 100V46a28 28 0 0 1 56 0v54z" fill="${b}" />
          <path d="M32 100V50a18 18 0 0 1 36 0v50z" fill="url(#${id}g)" />
          <circle cx="58" cy="44" r="6" fill="${c}" opacity="0.85" />
          <rect x="0" y="70" width="22" height="0.6" fill="${b}" opacity="0.4" />
          <rect x="78" y="70" width="22" height="0.6" fill="${b}" opacity="0.4" />
        `;
    case 'chart':
      return `
          <rect width="100" height="100" fill="${c}" />
          ${[18, 30, 24, 42, 36, 54, 48, 66].map((h, i) => `
            <rect x="${10 + i * 10.4}" y="${86 - h}" width="6.4" height="${h}" rx="1.2" fill="${i === 7 ? a : b}" opacity="${i === 7 ? 1 : 0.55}" />`).join('')}
          <path d="M12 62 L22 54 L33 58 L43 42 L54 46 L64 30 L75 34 L86 16" fill="none" stroke="${a}" stroke-width="1.6" stroke-linejoin="round" />
          <circle cx="86" cy="16" r="2.6" fill="${a}" />
        `;
    case 'grid':
      return `
          <rect width="100" height="100" fill="${c}" />
          ${Array.from({ length: 81 }).map((_, i) => `
            <circle cx="${10 + (i % 9) * 10}" cy="${10 + Math.floor(i / 9) * 10}" r="0.7" fill="${b}" opacity="0.35" />`).join('')}
          <rect x="20" y="20" width="30" height="30" fill="${a}" />
          <rect x="50" y="50" width="30" height="30" fill="${b}" />
          <circle cx="65" cy="35" r="15" fill="none" stroke="${a}" stroke-width="1.4" />
          <path d="M20 80 L50 50" stroke="${b}" stroke-width="1.4" />
        `;
    case 'route':
      return `
          <rect width="100" height="100" fill="${c}" />
          ${[18, 36, 54, 72, 90].map((v) => `
            <g opacity="0.18">
              <rect x="${v}" y="0" width="0.6" height="100" fill="${a}" />
              <rect x="0" y="${v}" width="100" height="0.6" fill="${a}" />
            </g>`).join('')}
          <path d="M14 84 C 22 60, 40 74, 44 52 S 70 40, 64 24 S 80 14, 88 18" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round" />
          <circle cx="14" cy="84" r="4" fill="${b}" stroke="${a}" stroke-width="1.5" />
          <circle cx="88" cy="18" r="4" fill="${a}" />
        `;
    case 'leaf':
      return `
          <rect width="100" height="100" fill="${c}" />
          <path d="M8 88 C 34 66, 56 46, 94 14" fill="none" stroke="${b}" stroke-width="1.2" />
          ${[
            [24, 74, -40], [36, 64, 30], [46, 54, -35], [58, 44, 35], [68, 36, -30], [80, 26, 40],
          ].map(([x, y, r], i) => `
            <ellipse cx="${x}" cy="${y}" rx="12" ry="3.6" fill="${i % 2 ? a : b}" opacity="${i % 2 ? 0.9 : 0.75}" transform="rotate(${r} ${x} ${y})" />`).join('')}
          <circle cx="44" cy="66" r="4.5" fill="${a}" />
          <circle cx="62" cy="54" r="4" fill="${b}" />
          <circle cx="74" cy="44" r="3.6" fill="${a}" />
        `;
    case 'chateau':
      return `
          <rect width="100" height="100" fill="url(#${id}g)" />
          <circle cx="76" cy="26" r="9" fill="${c}" opacity="0.75" />
          
          <path d="M0 70 Q 30 60 55 66 T 100 62 V100 H0z" fill="${a}" opacity="0.55" />
          <path d="M0 80 Q 40 70 100 78 V100 H0z" fill="${b}" opacity="0.18" />
          ${[84, 89, 94].map((y) => `
            <path d="M0 ${y} Q 50 ${y - 6} 100 ${y}" fill="none" stroke="${b}" stroke-width="0.7" opacity="0.35" />`).join('')}
          
          <g fill="${b}">
            <rect x="34" y="48" width="32" height="20" />
            <path d="M32 48 L50 38 L68 48z" />
            <rect x="24" y="44" width="9" height="24" />
            <path d="M22.5 44 L28.5 32 L34.5 44z" />
            <rect x="67" y="44" width="9" height="24" />
            <path d="M65.5 44 L71.5 32 L77.5 44z" />
          </g>
          <g fill="${c}" opacity="0.85">
            ${[38, 45, 52, 59].map((x) => `
              <rect x="${x}" y="53" width="3" height="5" rx="1.5" />`).join('')}
            <rect x="47.5" y="60" width="5" height="8" rx="2.5" />
            <rect x="27" y="50" width="3" height="5" rx="1.5" />
            <rect x="70" y="50" width="3" height="5" rx="1.5" />
          </g>
        `;
    case 'bouquet':
      return `
          <rect width="100" height="100" fill="${c}" />
          <circle cx="50" cy="40" r="34" fill="${a}" opacity="0.16" />
          
          ${[[50, 38], [40, 34], [60, 34], [33, 46], [67, 46]].map(([x, y], i) => `
            <path d="M${x} ${y} L50 92" stroke="${b}" stroke-width="1.1" />`).join('')}
          
          <ellipse cx="36" cy="58" rx="9" ry="3" fill="${b}" transform="rotate(-35 36 58)" />
          <ellipse cx="64" cy="58" rx="9" ry="3" fill="${b}" transform="rotate(35 64 58)" />
          <ellipse cx="44" cy="66" rx="7" ry="2.4" fill="${b}" opacity="0.8" transform="rotate(-60 44 66)" />
          
          ${[[50, 34, 9], [38, 32, 7], [62, 32, 7], [31, 44, 6], [69, 44, 6], [50, 47, 6]].map(([x, y, r], i) => `
            <g>
              <circle cx="${x}" cy="${y}" r="${r}" fill="${a}" />
              <circle cx="${x - r * 0.3}" cy="${y - r * 0.25}" r="${r * 0.62}" fill="${c}" opacity="0.35" />
              <circle cx="${x}" cy="${y}" r="${r * 0.28}" fill="${a}" opacity="0.9" />
            </g>`).join('')}
          
          <path d="M34 62 L66 62 L56 90 L44 90z" fill="${a}" opacity="0.32" />
          <path d="M42 70 L58 70" stroke="${b}" stroke-width="1.4" opacity="0.6" />
        `;
    case 'orb':
    default:
      return `
          <rect width="100" height="100" fill="${c}" />
          <circle cx="56" cy="46" r="34" fill="url(#${id}r)" />
          <circle cx="26" cy="76" r="12" fill="${a}" opacity="0.7" />
          <ellipse cx="56" cy="88" rx="26" ry="3" fill="${b}" opacity="0.25" />
        `;
  }
}

  /* ── Mock website screens ── */
  function siteScreen(p, size = 'desktop', long = false) {
    const { theme: t, screen: s, art: ar, layout } = p;
    const mobile = size === 'mobile';
    const isPage = layout !== 'dashboard' && layout !== 'kit';
    const style = `--s-bg:${t.bg};--s-fg:${t.fg};--s-accent:${t.accent};--s-muted:${t.muted};--s-surface:${t.surface}`;
    return `<div class="site site--${layout} site--f-${t.font} site--${size}" style="${style}">
      ${siteNav(s, mobile)}
      ${hero(layout, s, ar, mobile)}
      ${isPage ? items(s, ar, layout) : ''}
      ${isPage && long ? longSections(s, ar) : ''}
    </div>`;
  }

  function siteNav(s, mobile) {
    return `<div class="site__nav"><span class="site__brand">${esc(s.brand)}</span>${
      mobile
        ? '<span class="site__burger" aria-hidden="true"><i></i><i></i></span>'
        : `<span class="site__links">${each(s.nav, (n) => `<span>${esc(n)}</span>`)}</span><span class="site__pill">${esc(s.cta.split(' ')[0])}</span>`
    }</div>`;
  }

  function hero(layout, s, ar, mobile) {
    if (layout === 'saas') {
      return `<div class="site__hero site__hero--center">
        <span class="site__tag">${esc(s.sub)}</span>
        <h3 class="site__h">${esc(s.headline)}</h3>
        <div class="site__btns"><span class="site__pill site__pill--solid">${esc(s.cta)}</span>${mobile ? '' : '<span class="site__pill">See how it works</span>'}</div>
        <div class="site__panel">
          <div class="site__panel-side">${each(s.items, (i) => `<span>${esc(i)}</span>`)}</div>
          <div class="site__panel-main">
            <div class="site__stats">${each(s.items, (i, k) => `<div class="site__stat"><small>${esc(i)}</small><b>${esc(s.prices[k])}</b></div>`)}</div>
            <div class="site__chart">${art('chart', [ar.colors[0], ar.colors[1], 'transparent'])}</div>
          </div>
        </div>
      </div>`;
    }
    if (layout === 'studio') {
      return `<div class="site__hero site__hero--studio">
        <h3 class="site__h">${esc(s.headline)}</h3>
        <div class="site__studio-row"><span class="site__sub">${esc(s.sub)}</span><span class="site__sub">${esc(s.cta)}</span></div>
        <div class="site__wide-img">${art(ar.kind, ar.colors)}</div>
      </div>`;
    }
    if (layout === 'bold') {
      return `<div class="site__hero site__hero--bold">
        <h3 class="site__h">${esc(s.headline)}</h3>
        <div class="site__bold-row"><span class="site__sub">${esc(s.sub)}</span><span class="site__sticker">${esc(s.cta)}</span></div>
        <div class="site__strip">${each(range(mobile ? 1 : 3), (i) => `<div class="site__strip-img">${art(i === 1 ? 'orb' : ar.kind, ar.colors)}</div>`)}</div>
        <div class="site__marquee"><span>${esc(s.items.join('   /   '))}</span></div>
      </div>`;
    }
    return `<div class="site__hero site__hero--split">
      <div class="site__hero-copy">
        <span class="site__tag">${esc(s.sub)}</span>
        <h3 class="site__h">${esc(s.headline)}</h3>
        <span class="site__pill site__pill--solid">${esc(s.cta)}</span>
      </div>
      <div class="site__hero-img">${art(ar.kind, ar.colors)}</div>
    </div>`;
  }

  function items(s, ar, layout) {
    const kinds = layout === 'studio' ? ['arch', 'arch', 'arch'] : [ar.kind, 'orb', ar.kind];
    if (ar.kind === 'chateau') kinds[0] = kinds[2] = 'arch';
    return `<div class="site__items site__items--${layout}">${each(s.items, (it, i) => `
      <div class="site__item">
        <div class="site__item-img">${art(kinds[i], i === 1 ? [ar.colors[1], ar.colors[0], ar.colors[2]] : ar.colors)}</div>
        <div class="site__item-meta"><span>${esc(it)}</span><span>${esc(s.prices[i])}</span></div>
      </div>`)}</div>`;
  }

  function longSections(s, ar) {
    return `
      <div class="site__features">${each(['Considered', 'Fast', 'Yours'], (f, i) => `
        <div class="site__feature"><b>${f}</b><span class="site__lines"><i></i><i></i><i style="width:${60 - i * 12}%"></i></span></div>`)}</div>
      <div class="site__quote"><span>“${esc(s.sub)}”</span></div>
      <div class="site__pair"><div>${art(ar.kind, ar.colors)}</div><div>${art('orb', [ar.colors[1], ar.colors[0], ar.colors[2]])}</div></div>
      <div class="site__cta"><span class="site__h site__h--sm">${esc(s.cta)}</span><span class="site__pill site__pill--solid">${esc(s.cta.split(' ')[0])}</span></div>
      <div class="site__footer"><span class="site__brand">${esc(s.brand)}</span><span class="site__links">${each(s.nav, (n) => `<span>${esc(n)}</span>`)}</span></div>`;
  }

  /* ── Device frames ── */
  function host(url) {
    try { return new URL(url).host; } catch (e) { return url || ''; }
  }

  function browser(p, { image, long = false } = {}) {
    return `<figure class="browser ${long ? 'browser--long' : ''}">
      <div class="browser__bar" aria-hidden="true"><span class="browser__dots"><i></i><i></i><i></i></span><span class="browser__url">${esc(host(p.liveUrl))}</span><span class="browser__spacer"></span></div>
      <div class="browser__view">${image ? `<img src="${esc(image)}" alt="${esc(p.name)} website" loading="lazy" decoding="async">` : siteScreen(p, 'desktop', long)}</div>
    </figure>`;
  }

  function phone(p, { image, bg, scroll = 0, inner, cls = '' } = {}) {
    const viewBg = bg || (p && p.theme && p.theme.bg) || '#fff';
    const content =
      inner ||
      (image
        ? `<img src="${esc(image)}" alt="${esc(p.name)} on mobile" loading="lazy" decoding="async">`
        : `<div${scroll ? ` style="transform:translateY(-${scroll}%)"` : ''}>${siteScreen(p, 'mobile', true)}</div>`);
    return `<figure class="phone ${cls}"><div class="phone__screen"><span class="phone__notch" aria-hidden="true"></span><div class="phone__view" style="background:${viewBg}">${content}</div></div></figure>`;
  }

  /* ── Social media pieces ── */
  function post(po, format = 'square', font = '', cls = '') {
    return `<div class="post post--${format} ${cls}" style="--p-bg:${po.bg};--p-fg:${po.fg || '#fff'}">
      <div class="post__in post__in--${po.t} ${font ? 'post--f-' + font : ''}">${po.image ? `<img src="${esc(po.image)}" alt="" loading="lazy">` : postBody(po, format)}</div>
    </div>`;
  }

  function postBody(po, format) {
    const small = po.small ? `<span class="post__small">${esc(po.small)}</span>` : '';
    switch (po.t) {
      case 'photo':
        return art(po.art && po.art.kind, po.art && po.art.colors) + (po.text ? `<span class="post__overlay">${esc(po.text)}</span>` : '');
      case 'product':
        return `<div class="post__product-img">${art(po.art && po.art.kind, po.art && po.art.colors)}</div><div class="post__product-bar"><span>${esc(po.text)}</span><span>${esc(po.small)}</span></div>`;
      case 'quote':
        return `<span class="post__mark" aria-hidden="true">“</span><p class="post__quote">${esc(po.text)}</p>${small}`;
      case 'offer':
        return `<span class="post__ring" aria-hidden="true"></span><p class="post__offer">${esc(po.text)}</p>${small}`;
      case 'pattern':
        return `<div class="post__pattern" aria-hidden="true">${'<i></i>'.repeat(16)}</div>`;
      case 'logo':
        return `<p class="post__logo">${esc(po.text)}</p>`;
      default:
        return `<p class="post__type ${format === 'story' ? 'post__type--story' : ''}">${esc(po.text)}</p>${small}`;
    }
  }

  function story(st, handle, index = 0, total = 3, font = '') {
    const inner = `<div class="story__in">
      <div class="story__bars" aria-hidden="true">${each(range(total), (i) => `<i class="${i < index ? 'is-done' : i === index ? 'is-now' : ''}"></i>`)}</div>
      <div class="story__head" style="color:${st.fg}"><span class="story__avatar" style="background:${st.fg}"></span><span>${esc(handle)}</span></div>
      ${post(st, 'story', font, 'story__post')}
      ${st.small ? `<span class="story__cta" style="background:${st.fg};color:${st.bg}">${esc(st.small)}</span>` : ''}
    </div>`;
    return phone(null, { bg: st.bg, inner, cls: 'story' });
  }

  function instagram(p, font) {
    const brand = p.posts.find((x) => x.t === 'logo') || p.posts[0];
    const inner = `<div class="ig__in">
      <div class="ig__top"><b>${esc(p.handle)}</b><span class="ig__icons" aria-hidden="true"><i></i><i></i></span></div>
      <div class="ig__profile">
        <span class="ig__avatar" style="background:${brand.bg};color:${brand.fg}">${esc(p.client.charAt(0))}</span>
        <div class="ig__counts"><span><b>${p.posts.length * 14}</b>posts</span><span><b>${(p.handle.length * 1.37).toFixed(1)}k</b>followers</span><span><b>${p.handle.length * 21}</b>following</span></div>
      </div>
      <div class="ig__bio"><b>${esc(p.client)}</b><span>${esc(p.bio)}</span></div>
      <div class="ig__highlights" aria-hidden="true">${each(p.palette, (c) => `<i style="background:${c}"></i>`)}</div>
      <div class="ig__grid">${each(p.posts, (x) => post(x, 'square', font))}</div>
    </div>`;
    return phone(null, { bg: '#ffffff', inner, cls: 'ig' });
  }

  function wave(n) {
    let d = 'M -20 96';
    for (let i = 0; i < n; i++) {
      const x = i * 100;
      d += ` C ${x + 30} ${i % 2 ? 30 : 118}, ${x + 70} ${i % 2 ? 118 : 30}, ${x + 100} 74`;
    }
    return d;
  }

  function carousel(c, font) {
    const n = c.slides.length;
    return `<div class="carousel" style="--c-bg:${c.bg};--c-fg:${c.fg};--c-accent:${c.accent};--n:${n}">${each(c.slides, (text, i) => `
      <div class="carousel__slide">
        <div class="carousel__art" style="left:${-i * 100}%;width:${n * 100}%" aria-hidden="true">
          <svg viewBox="0 0 ${n * 100} 125" preserveAspectRatio="none"><path d="${wave(n)}" fill="none" stroke="${c.accent}" stroke-width="22" stroke-linecap="round"/><circle cx="${n * 100 - 52}" cy="40" r="26" fill="${c.accent}"/></svg>
        </div>
        <div class="carousel__in ${font ? 'post--f-' + font : ''}"><span class="carousel__count">${i + 1}/${n}</span><p class="${i === 0 ? 'carousel__title' : 'carousel__text'}">${esc(text)}</p></div>
      </div>`)}</div>`;
  }

  function labelColor(hex) {
    const n = parseInt(hex.slice(1), 16);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.32 ? 'rgba(0,0,0,0.72)' : 'rgba(255,255,255,0.86)';
  }

  function palette(colors) {
    return `<ul class="palette">${each(colors, (c) => `<li style="background:${c};color:${labelColor(c)}"><span>${c.toUpperCase()}</span></li>`)}</ul>`;
  }

  function specimen(typefaces, color = '') {
    return `<div class="specimen"${color ? ` style="color:${color}"` : ''}><span class="specimen__aa ${/serif/i.test(typefaces[0]) ? 'is-serif' : ''}">Aa</span><ul>${each(typefaces, (t) => `<li>${esc(t)}</li>`)}</ul></div>`;
  }

  // Composed board for a social campaign
  function composition(p) {
    const f = p.font, P = p.posts, S = p.stories, h = p.handle;
    const sb = (cls, html) => `<div class="sb ${cls}">${html}</div>`;
    if (p.layout === 'feed')
      return sb('sb--ig', instagram(p, f)) + each(S, (s, i) => sb(`sb--story sb--story-${i}`, story(s, h, i, 3, f))) + sb('sb--palette', palette(p.palette));
    if (p.layout === 'carousel')
      return sb('sb--carousel', carousel(p.carousel, f)) + each([P[0], P[3], P[5]], (x, i) => sb(`sb--sq sb--sq-${i}`, post(x, 'square', f))) +
        sb('sb--story sb--story-0', story(S[0], h, 0, 3, f)) + sb('sb--type', specimen(p.typefaces, p.palette[3]));
    if (p.layout === 'ads')
      return sb('sb--hero', post(P[0], 'portrait', f)) + sb('sb--sq sb--sq-0', post(P[1], 'square', f)) + sb('sb--sq sb--sq-1', post(P[3], 'square', f)) +
        sb('sb--story sb--story-0', story(S[0], h, 0, 3, f)) + sb('sb--sq sb--sq-2', post(P[6], 'square', f)) + sb('sb--palette', palette(p.palette));
    return sb('sb--hero', post(P[0], 'portrait', f)) + sb('sb--grid', each(P.slice(1, 7), (x) => post(x, 'square', f))) +
      sb('sb--palette', palette(p.palette)) + sb('sb--story sb--story-0', story(S[1], h, 1, 3, f)) + sb('sb--type', specimen(p.typefaces, p.palette[1]));
  }

  /* ── Layout pieces ── */
  const ICON = {
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  };

  // Ghost Studio mark ("Layout Lines"): the Ghost Process ghost with three layout lines.
  // size = height in px. lines=false gives the ghost alone (icons, very small sizes).
  // Colours come from CSS variables: --logo-body, --logo-eye, --logo-l1, --logo-l2, --logo-l3.
  const ghostMark = (size = 26, cls = '', lines = true) => {
    const vb = lines ? '-52 -2 154 116' : '-2 -2 104 116';
    const w = Math.round(size * (lines ? 154 : 104) / 116);
    const bars = lines
      ? `<rect x="-50" y="30" width="44" height="9" rx="4.5" fill="var(--logo-l1, var(--ink))"/><rect x="-38" y="45" width="32" height="9" rx="4.5" fill="var(--logo-l2, var(--kraft-dark))"/><rect x="-26" y="60" width="20" height="9" rx="4.5" fill="var(--logo-l3, var(--leaf))"/>`
      : '';
    return `<svg class="${cls}" width="${w}" height="${size}" viewBox="${vb}" aria-hidden="true" focusable="false">${bars}<path d="M0,42 C0,18.8 18.8,0 42,0 L58,0 C81.2,0 100,18.8 100,42 L100,98 Q91.67,112 83.33,98 Q75,84 66.67,98 Q58.33,112 50,98 Q41.67,84 33.33,98 Q25,112 16.67,98 Q8.33,84 0,98 Z" fill="var(--logo-body, currentColor)"/><rect x="27" y="34" width="12" height="22" rx="6" fill="var(--logo-eye, var(--ink))"/><rect x="61" y="34" width="12" height="22" rx="6" fill="var(--logo-eye, var(--ink))"/></svg>`;
  };

  // A file folder: labelled tab on top, body holding the content.
  const CLIP = '<svg viewBox="0 0 24 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M8 18V46a6 6 0 0 0 12 0V12a9 9 0 0 0-18 0v38a11 11 0 0 0 22 0V22"/></svg>';

  function folder({ id = '', tab = '', tone = 'wine', tabAt = '6%', clipAt = '', tag = 'section', cls = '', labelledBy = '', body = '' }) {
    return `<${tag}${id ? ` id="${id}"` : ''} class="folder folder--${tone} ${cls}" style="--tab-at:${tabAt}${clipAt ? `;--clip-at:${clipAt}` : ''}"${labelledBy ? ` aria-labelledby="${labelledBy}"` : ''}>
      <span class="folder__paper" aria-hidden="true"></span>
      ${clipAt ? `<span class="folder__clip">${CLIP}</span>` : ''}
      ${tab ? `<span class="folder__tab"><i class="folder__sticker" aria-hidden="true"></i>${tab}</span>` : ''}
      <div class="folder__body">${body}</div>
    </${tag}>`;
  }

  function projectCard(p, index) {
    const n = String(index + 1).padStart(2, '0');
    const tags = p.kind === 'web' ? p.stack : p.platforms;
    return `<article class="pcard" aria-labelledby="${p.slug}-name">
      <span class="pcard__n" aria-hidden="true">${n}</span>
      <div class="pcard__body">
        <h3 id="${p.slug}-name" class="pcard__title">${esc(p.name)} — ${esc(p.category)}</h3>
        <p class="pcard__text">${p.brief ? `<b>Brief:</b> ${esc(p.brief)}<br>` : ''}${esc(p.summary)}</p>
        <ul class="pcard__tags" aria-label="${p.kind === 'web' ? 'Technology' : 'Platforms'}">${each(tags, (t) => `<li>${esc(t)}</li>`)}</ul>
      </div>
      <a href="${projectUrl(p)}" class="pcard__btn">View project ${ICON.arrowUpRight}</a>
    </article>`;
  }

  const projectUrl = (p) => `project.html?p=${encodeURIComponent(p.slug)}`;

  window.GS_UI = { esc, each, art, siteScreen, browser, phone, post, story, instagram, carousel, palette, specimen, composition, folder, projectCard, projectUrl, ghostMark, ICON };
})();
