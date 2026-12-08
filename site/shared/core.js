/* =====================================================================
   Wedding invitation engine, shared by all four invitations.

   Each invitation folder has:
     config.js  - the words, date, time, venue and contacts
     theme.css  - the colours and fonts
   You should not need to change this file.
   ===================================================================== */
(function () {
  'use strict';

  const C = window.INVITATION;
  if (!C) { console.error('config.js did not load'); return; }
  document.documentElement.classList.add('js');

  /* ---------- helpers ---------- */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const enc = encodeURIComponent;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tidy = (s, max) => String(s || '').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
  const pad2 = n => String(n).padStart(2, '0');
  const ordinal = n => n + ((n % 100 >= 11 && n % 100 <= 13) ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'));

  function h(tag, props, ...kids) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') node.className = v;
      else if (k === 'html') node.innerHTML = v; // only ever our own static SVG
      else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false || kid === '') continue;
      node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
    }
    return node;
  }

  /* ---------- guest from the link: ?to=Khan+Family&seats=4 ---------- */
  const params = new URLSearchParams(location.search);
  const guest = tidy(params.get('to'), 60);
  const seatsN = parseInt(params.get('seats'), 10);
  const seats = Number.isFinite(seatsN) && seatsN > 0 && seatsN < 100 ? seatsN : 0;
  const cleanUrl = location.href.split(/[?#]/)[0];

  /* ---------- time (everything is shown in Pakistan time) ---------- */
  const TZ = C.timeZone || 'Asia/Karachi';
  const OFFSET = C.utcOffset || '+05:00';
  const hasTime = Boolean(C.time);
  const start = new Date(`${C.date}T${C.time || '00:00'}:00${OFFSET}`);
  let end;
  if (!hasTime) end = new Date(start.getTime() + 864e5);
  else if (!C.endTime) end = new Date(start.getTime() + 3 * 36e5);
  else {
    end = new Date(`${C.date}T${C.endTime}:00${OFFSET}`);
    if (end <= start) end = new Date(end.getTime() + 864e5);
  }
  const dp = {};
  new Intl.DateTimeFormat('en-GB', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    .formatToParts(start).forEach(p => { dp[p.type] = p.value; });
  const dayNum = Number(dp.day);
  const dateLong = `${dp.weekday}, ${ordinal(dayNum)} ${dp.month} ${dp.year}`;
  const dateShort = `${dp.weekday}, ${ordinal(dayNum)} ${dp.month}`;
  const timeIn = (d, tz, withDay) => new Intl.DateTimeFormat('en-GB', {
    timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true, ...(withDay ? { weekday: 'long' } : {}),
  }).format(d).replace(/\s?([ap])\.?\s?m\.?/i, (m, a) => ` ${a.toLowerCase()}m`).replace(',', '');

  const one = C.couple.one, two = C.couple.two;
  const shortNames = (C.couple.short || [one, two]).join(' & ');

  /* ---------- phone numbers ---------- */
  const waDigits = p => {
    let d = String(p).replace(/\D/g, '');
    if (d.startsWith('00')) d = d.slice(2);
    else if (d.startsWith('0')) d = '92' + d.slice(1);
    return d;
  };
  const telHref = p => 'tel:+' + waDigits(p);
  const waHref = (p, text) => `https://wa.me/${waDigits(p)}${text ? `?text=${enc(text)}` : ''}`;

  /* ---------- icons ---------- */
  const ICON = {
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M7.5 14h1.5M11.25 14h1.5M15 14h1.5M7.5 17.5h1.5M11.25 17.5h1.5"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.2z"/><path fill="currentColor" d="M9.1 7.6c.2 0 .5 0 .6.4l.8 1.9c.1.2 0 .4-.1.6l-.6.7c.6 1.2 1.6 2.2 2.9 2.8l.7-.8c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.3.3.6-.2 1-1 1.8-2.1 1.8-3.2-.1-6.6-3.4-6.7-6.6 0-1.1.6-1.9 1.7-2.2z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>',
    replay: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 3.5v5h5"/></svg>',
    musicOn: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
    musicOff: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path d="M3 3l18 18"/></svg>',
  };
  const icon = name => h('span', { class: 'icon', html: ICON[name] });

  /* ---------- ornaments (drawn in SVG, coloured by the theme) ---------- */
  let uid = 0;
  const ORN = {
    divider: () => `<svg viewBox="0 0 240 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M4 12H92M148 12H236"/><path d="M92 12c6 0 8-6 14-6 5 0 5 6 1 6M92 12c6 0 8 6 14 6 5 0 5-6 1-6M148 12c-6 0-8-6-14-6-5 0-5 6-1 6M148 12c-6 0-8 6-14 6-5 0-5-6-1-6"/></g><g fill="currentColor"><path d="M120 3l7 9-7 9-7-9z"/><circle cx="3" cy="12" r="1.7"/><circle cx="237" cy="12" r="1.7"/></g></svg>`,

    scroll: () => `<svg viewBox="0 0 120 120" aria-hidden="true" class="orn-scroll"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.4"><path pathLength="1" d="M10 72C10 36 36 10 72 10"/><path pathLength="1" d="M19 64c2-23 22-43 45-45"/><path pathLength="1" d="M32 46c-7-10 3-21 13-15 6 4 2 14-4 12-4-1-3-6 0-6"/><path pathLength="1" d="M72 10c14 0 21 6 33 2 8-3 10 6 4 8-4 1-6-3-3-4"/><path pathLength="1" d="M10 72c0 14 6 21 2 33-3 8 6 10 8 4 1-4-3-6-4-3"/></g><g fill="currentColor" class="orn-fill"><path d="M48 15c7-11 18-11 23-5-9 0-15 2-23 5z"/><path d="M15 48c-11 7-11 18-5 23 0-9 2-15 5-23z"/><path d="M80 17c6 6 14 6 18 0-6-2-12-2-18 0z"/><path d="M17 80c6 6 6 14 0 18-2-6-2-12 0-18z"/><circle cx="25" cy="25" r="3.4"/><circle cx="58" cy="27" r="1.9"/><circle cx="27" cy="58" r="1.9"/></g></svg>`,

    rose(x, y, r, tone) {
      return `<g transform="translate(${x} ${y}) scale(${(r / 20).toFixed(3)})" class="rose rose--${tone}">
        <circle r="20" class="rose__base"/>
        <path class="rose__petal" d="M-17 4C-19-11-6-20 9-17 3-12-8-8-10 6z"/>
        <path class="rose__petal" d="M17-3C19 11 6 20-9 17-3 12 8 8 10-6z"/>
        <circle r="10.5" class="rose__heart"/>
        <g class="rose__line" fill="none" stroke-width="1.3" stroke-linecap="round">
          <path d="M-15-2C-14-12-2-16 6-13"/><path d="M15 2C14 12 2 16-6 13"/>
          <path d="M-7 1C-7-6 0-8 5-5"/><path d="M7-1C7 5 1 7-3 5"/>
          <path d="M-2-1c1-2 4-2 4 1 0 1.5-2 1.5-2.5.5"/>
        </g></g>`;
    },
    leaf(x, y, a, s) {
      return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path class="leaf" d="M0 0C8-10 24-10 34 0 24 7 8 7 0 0z"/><path class="leaf__vein" d="M2 0H30" fill="none" stroke-width=".9"/></g>`;
    },
    roses() {
      const L = ORN.leaf, R = ORN.rose;
      const dots = [[128, 18], [138, 28], [147, 16], [121, 33], [152, 36], [114, 14], [18, 128], [28, 138], [16, 147], [33, 121], [36, 152], [14, 114], [76, 86], [86, 76], [70, 98], [98, 70]]
        .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 2.6 : 3.3}" class="bloom"/>`).join('');
      return `<svg viewBox="0 0 170 170" aria-hidden="true" class="roses">
        ${L(70, 46, -18, 1.25)}${L(46, 70, 108, 1.25)}${L(108, 20, 12, .9)}${L(20, 108, 78, .9)}${L(66, 68, 45, 1)}
        <g stroke-width=".6" class="bloom-stems" fill="none"><path d="M100 30Q120 22 140 22M30 100Q22 120 22 140"/></g>
        ${dots}
        ${R(100, 30, 16, 'b')}${R(30, 100, 16, 'b')}${R(50, 50, 27, 'a')}
      </svg>`;
    },

    lantern() {
      const id = ++uid;
      return `<svg class="lantern" viewBox="0 0 120 262" aria-hidden="true">
        <defs>
          <linearGradient id="lg${id}" x1="0" x2="1"><stop offset="0" stop-color="#6e5018"/><stop offset=".38" stop-color="#f3da92"/><stop offset=".62" stop-color="#c99a3c"/><stop offset="1" stop-color="#6e5018"/></linearGradient>
          <radialGradient id="lw${id}" cx=".5" cy=".62" r=".75"><stop offset="0" stop-color="#fff6cf"/><stop offset=".45" stop-color="#ffcb66"/><stop offset="1" stop-color="#b8670f"/></radialGradient>
          <pattern id="lp${id}" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="4" fill="none" stroke="#e9c878" stroke-width="1.4"/><path d="M0 0l12 12M12 0L0 12" stroke="#d2ad5c" stroke-width=".7"/></pattern>
        </defs>
        <g fill="none" stroke="url(#lg${id})" stroke-width="2.2"><path d="M60 0v26"/><circle cx="60" cy="31" r="5"/></g>
        <circle cx="60" cy="41" r="4.2" fill="url(#lg${id})"/>
        <path d="M37 72q23-42 46 0z" fill="url(#lg${id})"/>
        <rect x="29" y="70" width="62" height="9" rx="3" fill="url(#lg${id})"/>
        <path class="lantern__glass" d="M36 79h48l6 16v80l-6 16H36l-6-16V95z"/>
        <path class="lantern__light" d="M36 79h48l6 16v80l-6 16H36l-6-16V95z" fill="url(#lw${id})"/>
        <rect x="53" y="150" width="14" height="30" rx="2" fill="#fbf3df"/>
        <path class="lantern__flame" d="M60 122c7 10 7 19 0 24-7-5-7-14 0-24z" fill="#ffd257"/>
        <path d="M36 79h48l6 16v80l-6 16H36l-6-16V95z" fill="url(#lp${id})" stroke="url(#lg${id})" stroke-width="3"/>
        <path d="M30 95h60M30 175h60" stroke="url(#lg${id})" stroke-width="2.5"/>
        <rect x="31" y="191" width="58" height="8" rx="2" fill="url(#lg${id})"/>
        <path d="M40 199h40l-13 22H53z" fill="url(#lg${id})"/>
        <circle cx="60" cy="229" r="6" fill="url(#lg${id})"/>
        <path d="M60 235l4 15-4 6-4-6z" fill="url(#lg${id})"/>
      </svg>`;
    },

    archOutline: () => `<svg viewBox="0 0 300 440" aria-hidden="true"><g fill="none" stroke="currentColor"><path stroke-width="2" d="M14 440V172c0-58 78-80 110-118 14-17 20-30 26-46 6 16 12 29 26 46 32 38 110 60 110 118v268"/><path stroke-width=".9" d="M26 440V176c0-52 72-72 104-108 11-13 16-24 20-36 4 12 9 23 20 36 32 36 104 56 104 108v264"/></g></svg>`,

    archTop: () => `<svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="currentColor" vector-effect="non-scaling-stroke"><path vector-effect="non-scaling-stroke" stroke-width="2" d="M0 120V96C0 64 118 54 166 27Q190 13 200 0q10 13 34 27c48 27 166 37 166 69v24"/><path vector-effect="non-scaling-stroke" stroke-width="1" d="M7 120V98C7 70 122 60 169 34q22-12 31-24 9 12 31 24c47 26 162 36 162 64v22"/></g></svg>`,

    cusp: () => `<svg viewBox="0 0 400 110" preserveAspectRatio="none" aria-hidden="true"><path class="cusp-fill" d="M0 110V70c0-24 30-30 58-30 26 0 34-18 62-18 26 0 36-14 58-14q14 0 22-8 8 8 22 8c22 0 32 14 58 14 28 0 36 18 62 18 28 0 58 6 58 30v40z"/><path fill="none" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke" d="M0 110V70c0-24 30-30 58-30 26 0 34-18 62-18 26 0 36-14 58-14q14 0 22-8 8 8 22 8c22 0 32 14 58 14 28 0 36 18 62 18 28 0 58 6 58 30v40"/></svg>`,
  };

  function monogram(cls) {
    const m = C.monogram;
    if (!m) return null;
    const leaves = Array.from({ length: 30 }, (_, i) => {
      const a = (i * 360 / 30).toFixed(1);
      return `<ellipse cx="50" cy="7" rx="1.5" ry="3.4" transform="rotate(${a} 50 50) rotate(${i % 2 ? 30 : -30} 50 7)"/>`;
    }).join('');
    return h('div', {
      class: `monogram ${cls || ''}`, role: 'img', 'aria-label': `${m[0]} and ${m[1]}`,
      html: `<svg viewBox="0 0 100 100" aria-hidden="true" class="monogram__ring">
        <circle cx="50" cy="50" r="37" fill="none" stroke="currentColor" stroke-width="1.4"/>
        <circle cx="50" cy="50" r="33.5" fill="none" stroke="currentColor" stroke-width=".7" stroke-dasharray=".8 2.4"/>
        <g fill="currentColor">${leaves}<path d="M50 .5l3.4 4.6L50 9.7l-3.4-4.6zM50 90.3l3.4 4.6-3.4 4.6-3.4-4.6z"/></g>
      </svg><span class="monogram__letters" aria-hidden="true"><span class="monogram__a">${esc(m[0])}</span><span class="monogram__amp">&amp;</span><span class="monogram__b">${esc(m[1])}</span></span>`,
    });
  }

  const BISMILLAH = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';

  /* ---------- the invitation card itself ---------- */
  function dateLine(style) {
    const t = h('time', { datetime: hasTime ? start.toISOString() : C.date });
    if (style === 'pill') {
      t.className = 'date date--pill';
      t.append(icon('calendar'), `${dp.weekday}, ${pad2(dayNum)} ${dp.month} ${dp.year}${C.timeText ? ` · ${C.timeText}` : ''}`);
    } else if (style === 'split') {
      t.className = 'date date--split';
      t.append(
        h('span', { class: 'date__side' }, dp.weekday),
        h('span', { class: 'date__mid' }, h('b', {}, pad2(dayNum)), h('span', {}, dp.month), h('span', {}, dp.year)),
        h('span', { class: 'date__side' }, C.timeText || (hasTime ? timeIn(start, TZ) : '')),
      );
    } else {
      t.className = 'date date--line';
      t.append(h('span', { class: 'nowrap' }, dateLong));
      if (C.timeText) t.append(' ', h('span', { class: 'nowrap' }, C.timeText));
    }
    return t;
  }

  function venueLine(l) {
    const v = C.venue;
    if (l.style === 'pin') return h('p', { class: 'venue venue--pin' }, icon('pin'), v.name);
    if (l.style === 'labelled') {
      return h('div', { class: 'venue venue--labelled' },
        h('p', { class: 'caps' }, l.label || 'Venue'),
        h('p', { class: 'venue__name' }, v.name),
        v.nameLocal ? h('p', { class: 'venue__local', lang: 'ar', dir: 'rtl' }, v.nameLocal) : null);
    }
    return h('div', { class: 'venue venue--caps' },
      h('p', { class: 'venue__name' }, v.name),
      v.shortAddress ? h('p', { class: 'venue__address' }, v.shortAddress) : null);
  }

  function rsvpOnCard() {
    const R = C.rsvp;
    if (!R) return null;
    const cols = R.names.map(col => h('p', {}, col.map((n, i) => (i ? [h('br'), n] : n))));
    return h('div', { class: 'rsvp-card' },
      h('p', { class: 'rsvp-card__label' }, h('span', {}, 'R.S.V.P')),
      h('div', { class: 'rsvp-card__cols' }, cols[0], cols[1] ? h('span', { class: 'rsvp-card__sep', 'aria-hidden': 'true' }) : null, cols[1] || null),
      h('p', { class: 'rsvp-card__contact' }, 'Contact: ',
        R.contacts.map((c, i) => [i ? ' · ' : null, h('a', { href: telHref(c.phone) }, c.phone)])));
  }

  const LINE = {
    monogram: () => monogram('monogram--card'),
    bismillah: () => h('p', { class: 'bismillah', lang: 'ar', dir: 'rtl' }, BISMILLAH),
    arabic: l => h('p', { class: 'arabic', lang: 'ar', dir: 'rtl' }, l.text),
    verse: l => h('p', { class: 'verse' }, h('q', {}, l.text), ' — ', h('cite', {}, l.ref)),
    divider: l => h('div', { class: 'divider' + (l.small ? ' divider--small' : ''), 'aria-hidden': 'true', html: ORN.divider() }),
    greeting: () => (guest ? h('div', { class: 'greeting' },
      h('p', { class: 'greeting__name' }, `Dear ${guest}`),
      seats ? h('p', { class: 'greeting__seats' }, `This invitation is for ${seats} ${seats === 1 ? 'guest' : 'guests'}`) : null) : null),
    lead: l => h('p', { class: 'lead' }, l.text),
    hosts: l => h('p', { class: 'hosts' }, l.pre ? h('span', { class: 'hosts__pre' }, l.pre) : null, h('span', { class: 'hosts__name' }, l.text)),
    caps: l => h('p', { class: 'caps' + (l.lined ? ' caps--lined' : '') }, l.text),
    phrase: l => h('p', { class: 'phrase' }, l.text),
    title: l => h('h1', { class: 'event-title' }, l.text),
    names: (l, hasTitle) => h(hasTitle ? 'p' : 'h1', { class: 'names' },
      h('span', { class: 'names__one' }, one),
      h('span', { class: 'names__with' }, C.couple.joiner || 'with'),
      h('span', { class: 'names__two' }, two)),
    urdu: l => h('p', { class: 'urdu', lang: 'ur', dir: 'rtl' }, l.text),
    date: l => dateLine(l.style),
    venue: l => venueLine(l),
    rsvp: () => rsvpOnCard(),
    maps: l => h('p', { class: 'card__cta' },
      h('a', { class: 'btn btn--maps', href: C.venue.mapsUrl, target: '_blank', rel: 'noopener' }, icon('pin'), l.label || 'Open in Google Maps')),
  };

  function renderCard() {
    const o = C.ornaments || {};
    const wrap = h('div', { class: 'card-wrap' });
    const card = h('article', { class: 'card', 'aria-label': `${C.event} invitation` });
    card.append(h('div', { class: 'card__frame', 'aria-hidden': 'true' }));
    if (o.crown) card.append(h('div', { class: `card__crown card__crown--${o.crown}`, 'aria-hidden': 'true', html: ORN[o.crown]() }));
    (o.corners || []).forEach(pos => card.append(h('span', { class: `corner corner--${pos}`, 'aria-hidden': 'true', html: ORN[o.corner]() })));
    const body = h('div', { class: 'card__body' });
    const hasTitle = C.card.some(l => l.t === 'title');
    // Lines appear one after another, as if being written: --d is when each one starts.
    // Lines that are written by hand (names, Arabic, the title) get more time.
    const TAKES = { monogram: .75, bismillah: .75, arabic: .7, urdu: .7, names: 1.85, title: 1, greeting: 1, hosts: .45, divider: .25 };
    let t = .55;
    C.card.forEach(line => {
      const make = LINE[line.t];
      const node = make && make(line, hasTitle);
      if (!node) return;
      node.style.setProperty('--d', `${t.toFixed(2)}s`);
      t += TAKES[line.t] || .3;
      body.append(node);
    });
    body.style.setProperty('--end', `${t.toFixed(2)}s`);
    card.append(body);
    wrap.append(card);
    (o.outside || []).forEach(d => wrap.append(h('span', { class: `deco deco--${d.pos}`, 'aria-hidden': 'true', html: ORN[d.kind]() })));
    return wrap;
  }

  /* ---------- panels under the card ---------- */
  function panel(key, title, ...content) {
    return h('section', { class: `panel panel--${key} reveal`, 'aria-labelledby': `t-${key}` },
      h('div', { class: 'divider divider--panel', 'aria-hidden': 'true', html: ORN.divider() }),
      h('h2', { class: 'panel__title', id: `t-${key}` }, title),
      content);
  }

  function countdownPanel() {
    const units = hasTime ? [['d', 'Days'], ['h', 'Hours'], ['m', 'Minutes'], ['s', 'Seconds']] : [['d', 'Days to go']];
    const cells = {}, labels = {};
    const grid = h('div', { class: 'countdown' + (hasTime ? '' : ' countdown--days') },
      units.map(([k, label]) => h('div', { class: 'countdown__cell' },
        (cells[k] = h('span', { class: 'countdown__value' }, '–')),
        (labels[k] = h('span', { class: 'countdown__unit' }, label)))));
    const msg = h('p', { class: 'countdown__message', hidden: true });
    const messages = C.messages || {};

    function show(text) { grid.hidden = true; msg.hidden = false; msg.textContent = text; }
    // a number that changes flips over, like a station clock
    function set(el, v) {
      v = String(v);
      if (el.textContent === v) return;
      el.textContent = v;
      el.classList.remove('flip');
      void el.offsetWidth;
      el.classList.add('flip');
    }
    function tick() {
      const now = Date.now();
      if (now >= end.getTime()) { show(messages.after || `Alhamdulillah, the ${C.event} has taken place. Thank you for your duas.`); return false; }
      if (now >= start.getTime()) { show(messages.today || `The ${C.event} is today. We look forward to welcoming you.`); return true; }
      if (!hasTime) {
        const days = Math.ceil((start - now) / 864e5);
        set(cells.d, days);
        labels.d.textContent = days === 1 ? 'Day to go' : 'Days to go';
        return true;
      }
      let s = Math.floor((start - now) / 1000);
      const d = Math.floor(s / 86400); s -= d * 86400;
      const hh = Math.floor(s / 3600); s -= hh * 3600;
      const mm = Math.floor(s / 60); s -= mm * 60;
      set(cells.d, d); set(cells.h, pad2(hh)); set(cells.m, pad2(mm)); set(cells.s, pad2(s));
      labels.d.textContent = d === 1 ? 'Day' : 'Days';
      return true;
    }
    if (tick() !== false) {
      const id = setInterval(() => { if (tick() === false) clearInterval(id); }, 1000);
    }
    return panel('countdown', C.countdownTitle || `Until the ${C.event}`, grid, msg);
  }

  function venuePanel() {
    const v = C.venue;
    const q = v.mapQuery || `${v.name}, ${v.address}`;
    return panel('venue', 'Venue',
      h('p', { class: 'venue-panel__name' }, v.name),
      h('p', { class: 'venue-panel__address' }, v.address),
      h('div', { class: 'map' },
        h('iframe', { src: `https://www.google.com/maps?q=${enc(q)}&z=16&output=embed`, title: `Map showing ${v.name}`, loading: 'lazy', referrerpolicy: 'no-referrer-when-downgrade', allowfullscreen: true })),
      h('div', { class: 'actions' },
        h('a', { class: 'btn', href: v.mapsUrl, target: '_blank', rel: 'noopener' }, icon('pin'), 'Open in Google Maps')));
  }

  function calendarPanel() {
    const zstamp = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const [Y, M, D] = C.date.split('-').map(Number);
    const ymd = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10).replace(/-/g, '');
    const dayStart = ymd(Y, M, D), dayAfter = ymd(Y, M, D + 1);
    const title = `${C.event}: ${shortNames}`;
    const loc = `${C.venue.name}, ${C.venue.address}`;
    const details = `${C.event} of ${one} with ${two}.${C.timeText ? ` ${C.timeText}.` : ''}\n\nInvitation: ${cleanUrl}`;
    const gDates = hasTime ? `${zstamp(start)}/${zstamp(end)}` : `${dayStart}/${dayAfter}`;
    const gUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${enc(title)}&dates=${gDates}&details=${enc(details)}&location=${enc(loc)}&ctz=${enc(TZ)}`;
    const icsEsc = s => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${C.slug}-${dayStart}@wedding-invitation`,
      `DTSTAMP:${zstamp(new Date())}`,
      hasTime ? `DTSTART:${zstamp(start)}` : `DTSTART;VALUE=DATE:${dayStart}`,
      hasTime ? `DTEND:${zstamp(end)}` : `DTEND;VALUE=DATE:${dayAfter}`,
      `SUMMARY:${icsEsc(title)}`, `LOCATION:${icsEsc(loc)}`, `DESCRIPTION:${icsEsc(details)}`,
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', `DESCRIPTION:${icsEsc(title)}`, 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');

    const when = hasTime ? `${C.timeText || timeIn(start, TZ)} · Pakistan time` : (C.timeText || '');
    let localNote = null;
    try {
      const localTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const pkNow = timeIn(start, TZ, true), localNow = timeIn(start, localTZ, true);
      if (hasTime && localTZ && pkNow !== localNow) localNote = `That is ${localNow} where you are.`;
    } catch (e) { /* older browsers: skip the local-time hint */ }

    return panel('calendar', 'Save the date',
      h('p', { class: 'save__date' }, dateLong),
      when ? h('p', { class: 'save__time' }, when) : null,
      localNote ? h('p', { class: 'save__local' }, localNote) : null,
      h('div', { class: 'actions' },
        h('a', { class: 'btn', href: gUrl, target: '_blank', rel: 'noopener' }, icon('calendar'), 'Google Calendar'),
        h('a', { class: 'btn btn--quiet', href: 'data:text/calendar;charset=utf-8,' + enc(ics), download: `${C.slug}.ics` }, icon('calendar'), 'Apple or Outlook')));
  }

  function rsvpPanel() {
    const R = C.rsvp;
    const name = h('input', { id: 'rsvp-name', type: 'text', autocomplete: 'name', maxlength: '60', placeholder: 'e.g. Ahmed Khan and family' });
    name.value = guest;
    const yes = h('input', { type: 'radio', name: 'attend', value: 'yes', id: 'att-yes' });
    const no = h('input', { type: 'radio', name: 'attend', value: 'no', id: 'att-no' });
    yes.checked = true;
    const count = h('input', { id: 'rsvp-count', type: 'number', inputmode: 'numeric', min: '1', max: '30' });
    count.value = seats || 1;
    const clampCount = n => Math.min(30, Math.max(1, Number.isFinite(n) ? n : 1));
    const step = d => { count.value = clampCount((parseInt(count.value, 10) || 1) + d); };
    const countField = h('div', { class: 'field' },
      h('label', { for: 'rsvp-count' }, 'Guests, including you'),
      h('div', { class: 'stepper' },
        h('button', { type: 'button', class: 'stepper__btn', 'aria-label': 'One guest fewer', onclick: () => step(-1) }, '−'),
        count,
        h('button', { type: 'button', class: 'stepper__btn', 'aria-label': 'One guest more', onclick: () => step(1) }, '+')));
    const toRadios = R.contacts.map((c, i) => {
      const r = h('input', { type: 'radio', name: 'to', value: String(i), id: `to-${i}` });
      if (i === 0) r.checked = true;
      return h('label', { class: 'choice', for: `to-${i}` }, r, h('span', {}, c.label ? `${c.label} · ${c.phone}` : c.phone));
    });
    const err = h('p', { class: 'rsvp__error', role: 'alert' });
    const form = h('form', { class: 'rsvp', novalidate: true },
      h('div', { class: 'field' }, h('label', { for: 'rsvp-name' }, 'Your name'), name),
      h('fieldset', { class: 'field' }, h('legend', {}, 'Will you attend?'),
        h('div', { class: 'choices' },
          h('label', { class: 'choice', for: 'att-yes' }, yes, h('span', {}, 'Yes, in sha Allah')),
          h('label', { class: 'choice', for: 'att-no' }, no, h('span', {}, 'Sorry, we can’t')))),
      countField,
      R.contacts.length > 1 ? h('fieldset', { class: 'field' }, h('legend', {}, 'Send my reply to'), h('div', { class: 'choices' }, toRadios)) : null,
      err,
      h('button', { class: 'btn', type: 'submit' }, icon('whatsapp'), 'Send RSVP on WhatsApp'));

    const sync = () => { countField.hidden = no.checked; };
    yes.addEventListener('change', sync); no.addEventListener('change', sync);

    form.addEventListener('submit', e => {
      e.preventDefault();
      const who = tidy(name.value, 60);
      if (!who) { err.textContent = 'Write your name so the family knows who is replying.'; name.focus(); return; }
      err.textContent = '';
      const n = clampCount(parseInt(count.value, 10));
      const pick = form.querySelector('input[name="to"]:checked');
      const contact = R.contacts[pick ? Number(pick.value) : 0];
      const what = `the ${C.event} of ${one} and ${two} on ${dateShort}`;
      const msg = yes.checked
        ? (n === 1
          ? `Assalam o Alaikum! This is ${who}. In sha Allah, I will attend ${what}. JazakAllah khair for the invitation.`
          : `Assalam o Alaikum! This is ${who}. In sha Allah, we will attend ${what}, ${n} guests in all. JazakAllah khair for the invitation.`)
        : `Assalam o Alaikum! This is ${who}. JazakAllah khair for inviting us to ${what}. Regretfully, we won't be able to attend. Many duas for the couple.`;
      window.open(waHref(contact.phone, msg), '_blank', 'noopener');
    });

    const list = h('ul', { class: 'contacts' }, R.contacts.map(c => h('li', { class: 'contact' },
      h('span', { class: 'contact__phone' }, c.label ? h('span', { class: 'contact__label' }, c.label) : null, c.phone),
      h('span', { class: 'contact__actions' },
        h('a', { class: 'chip', href: telHref(c.phone) }, icon('phone'), 'Call'),
        h('a', { class: 'chip', href: waHref(c.phone), target: '_blank', rel: 'noopener' }, icon('whatsapp'), 'WhatsApp')))));

    return panel('rsvp', 'Kindly RSVP',
      h('p', { class: 'panel__intro' }, R.note || 'Let the family know if you can come. Your reply opens in WhatsApp, ready to send.'),
      form,
      h('p', { class: 'contacts__title' }, 'Or call the family'),
      list);
  }

  function closingPanel() {
    const c = C.closing || {};
    return panel('closing', c.title || 'With duas',
      c.arabic ? h('p', { class: 'arabic arabic--closing', lang: 'ar', dir: 'rtl' }, c.arabic) : null,
      c.translation ? h('p', { class: 'closing__translation' }, c.translation, c.ref ? [' ', h('cite', {}, `(${c.ref})`)] : null) : null,
      c.message ? h('p', { class: 'closing__message' }, c.message) : null,
      c.from ? h('p', { class: 'closing__sign' }, h('span', {}, c.signoff || 'With love,'), h('span', { class: 'closing__family' }, c.from)) : null,
      h('div', { class: 'actions' }, h('button', { class: 'btn btn--quiet', type: 'button', onclick: share }, icon('share'), 'Share this invitation')));
  }

  function printedPanel() {
    if (!C.cardImage) return null;
    const [w, ht] = C.cardSize || [];
    return panel('printed', 'The printed card',
      h('a', { class: 'printed', href: C.cardImage, target: '_blank', rel: 'noopener' },
        h('img', { src: C.cardImage, alt: `The printed ${C.event} invitation card`, loading: 'lazy', width: w, height: ht })),
      h('div', { class: 'actions' },
        h('a', { class: 'btn btn--quiet', href: C.cardImage, download: C.cardDownloadName || 'invitation-card.jpg' }, icon('download'), 'Save the card')));
  }

  function footer() {
    return h('footer', { class: 'foot' },
      h('p', {}, `${shortNames} · ${dayNum} ${dp.month} ${dp.year}`),
      C.intro && C.intro.type ? h('button', { class: 'foot__replay', type: 'button', onclick: replay }, icon('replay'), 'Watch the opening again') : null,
      C.music && C.music.src && C.music.credit
        ? h('p', { class: 'foot__credit' }, C.music.credit.url
          ? h('a', { href: C.music.credit.url, target: '_blank', rel: 'noopener' }, C.music.credit.text)
          : C.music.credit.text)
        : null);
  }

  /* ---------- share, toast, music ---------- */
  const toastEl = h('div', { class: 'toast', role: 'status', 'aria-live': 'polite' });
  let toastTimer;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  }
  async function share() {
    const data = { title: document.title, text: `You are invited to the ${C.event} of ${one} and ${two}.`, url: cleanUrl };
    if (navigator.share) { try { await navigator.share(data); } catch (e) { /* closed */ } return; }
    try { await navigator.clipboard.writeText(cleanUrl); toast('Link copied. Paste it in WhatsApp to share.'); }
    catch (e) { window.prompt('Copy this link to share the invitation:', cleanUrl); }
  }

  let audio = null, soundBtn = null, musicWanted = true, fadeTimer = 0;
  const musicVolume = C.music && C.music.volume != null ? C.music.volume : 0.5;
  function setSound(on) {
    if (!soundBtn) return;
    soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    soundBtn.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
    soundBtn.classList.toggle('is-playing', on);
    soundBtn.innerHTML = on ? ICON.musicOn : ICON.musicOff;
  }
  // fade the music in over a few seconds rather than starting it at full volume
  function fadeIn() {
    clearInterval(fadeTimer);
    audio.volume = 0;
    const step = musicVolume / 40;
    fadeTimer = setInterval(() => {
      audio.volume = Math.min(musicVolume, audio.volume + step);
      if (audio.volume >= musicVolume) clearInterval(fadeTimer);
    }, 75);
  }
  function startMusic() {
    if (!audio || !musicWanted || !audio.paused) return;
    audio.volume = 0;
    audio.play().then(() => { setSound(true); fadeIn(); }).catch(() => setSound(false));
  }
  if (C.music && C.music.src) {
    audio = new Audio(C.music.src);
    audio.loop = true;
    audio.preload = 'none';
    soundBtn = h('button', { class: 'sound', type: 'button' });
    setSound(false);
    soundBtn.addEventListener('click', () => {
      if (audio.paused) { musicWanted = true; startMusic(); } else { musicWanted = false; clearInterval(fadeTimer); audio.pause(); setSound(false); }
    });
    // pause while the guest is in another app or tab, carry on when they come back
    let pausedByHiding = false;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && !audio.paused) { pausedByHiding = true; clearInterval(fadeTimer); audio.pause(); }
      else if (!document.hidden && pausedByHiding) { pausedByHiding = false; startMusic(); }
    });
  }

  /* ---------- opening animations ---------- */
  const introGreeting = () => (guest ? h('p', { class: 'intro__greeting' }, `Dear ${guest}`) : null);

  const INTRO = {
    /* Barat: a curtain of jasmine and rose strings, like a sehra, that parts when tapped */
    curtain(root, done) {
      const strands = h('div', { class: 'curtain__strands', 'aria-hidden': 'true' });
      const n = Math.max(14, Math.min(40, Math.round(window.innerWidth / 25)));
      for (let i = 0; i < n; i++) {
        const x = (i + 0.5) / n;
        const dir = x < 0.5 ? -1 : 1;
        const s = h('span', { class: 'strand' });
        s.style.left = `${(x * 100).toFixed(2)}%`;
        s.style.setProperty('--len', `${(80 + Math.random() * 20).toFixed(1)}%`);
        s.style.setProperty('--dur', `${(3.2 + Math.random() * 2.6).toFixed(2)}s`);
        s.style.setProperty('--delay', `${(-Math.random() * 5).toFixed(2)}s`);
        s.style.setProperty('--jas', `${Math.round(Math.random() * 12)}px`);
        s.style.setProperty('--rose', `${Math.round(Math.random() * 148)}px`);
        s.style.setProperty('--dir', dir);
        s.style.setProperty('--far', ((dir < 0 ? x : 1 - x) * 100 + 14).toFixed(1));
        s.style.setProperty('--pd', `${(Math.abs(x - 0.5) * 0.6).toFixed(3)}s`); // centre strands move first
        strands.append(s);
      }
      const btn = h('button', { class: 'intro__cta', type: 'button' }, C.intro.hint);
      root.append(
        h('div', { class: 'curtain__backdrop', 'aria-hidden': 'true' }),
        strands,
        h('div', { class: 'curtain__valance', 'aria-hidden': 'true' }),
        h('div', { class: 'intro__center' },
          h('p', { class: 'intro__bismillah', lang: 'ar', dir: 'rtl' }, BISMILLAH),
          monogram('monogram--intro'),
          h('p', { class: 'intro__title' }, C.intro.title),
          h('p', { class: 'intro__names' }, shortNames),
          introGreeting(),
          btn));
      let opened = false;
      const go = () => {
        if (opened) return;
        opened = true;
        root.classList.add('is-opening');
        setTimeout(done, reduceMotion ? 50 : 1500);
      };
      root.addEventListener('click', go);
    },

    /* Nikah after Isha: light the lantern, its glow opens the invitation */
    lantern(root, done) {
      const btn = h('button', { class: 'lantern-btn', type: 'button', 'aria-label': C.intro.hint, html: ORN.lantern() });
      const glow = h('div', { class: 'lantern-glow', 'aria-hidden': 'true' });
      const stars = h('div', { class: 'stars', 'aria-hidden': 'true' });
      for (let i = 0; i < 34; i++) {
        const s = h('span');
        s.style.left = `${(Math.random() * 100).toFixed(1)}%`;
        s.style.top = `${(Math.random() * 55).toFixed(1)}%`;
        s.style.setProperty('--tw', `${(2 + Math.random() * 3).toFixed(2)}s`);
        s.style.setProperty('--twd', `${(-Math.random() * 4).toFixed(2)}s`);
        if (Math.random() > 0.75) s.className = 'big';
        stars.append(s);
      }
      stars.append(h('span', { class: 'shooting shooting--1' }), h('span', { class: 'shooting shooting--2' }));
      root.append(stars,
        h('div', { class: 'intro__center' },
          h('p', { class: 'intro__bismillah', lang: 'ar', dir: 'rtl' }, BISMILLAH),
          h('div', { class: 'lantern-stage' },
            h('div', { class: 'arch-outline', 'aria-hidden': 'true', html: ORN.archOutline() }),
            btn,
            h('p', { class: 'intro__title' }, C.intro.title),
            h('p', { class: 'intro__names' }, shortNames),
            introGreeting(),
            h('p', { class: 'intro__hint', 'aria-hidden': 'true' }, C.intro.hint))),
        glow);
      let lit = false;
      const light = () => {
        if (lit) return;
        lit = true;
        const r = btn.getBoundingClientRect();
        glow.style.left = `${r.left + r.width / 2}px`;
        glow.style.top = `${r.top + r.height * 0.6}px`;
        root.classList.add('is-lit');
        setTimeout(() => root.classList.add('is-washing'), reduceMotion ? 0 : 800);
        setTimeout(done, reduceMotion ? 50 : 2100);
      };
      root.addEventListener('click', light);
    },

    /* Walima: the ivory envelope with the gold seal */
    envelope(root, done) {
      const seal = h('button', { class: 'env__seal', type: 'button', 'aria-label': C.intro.hint }, monogram('monogram--seal'));
      const env = h('div', { class: 'env' },
        h('div', { class: 'env__back' }),
        h('div', { class: 'env__letter' },
          h('div', { class: 'env__letter-inner' },
            h('p', { class: 'env__letter-ar', lang: 'ar', dir: 'rtl' }, BISMILLAH),
            C.intro.letterTitle ? h('p', { class: 'env__letter-title', lang: 'ur', dir: 'rtl' }, C.intro.letterTitle) : null,
            h('p', { class: 'env__letter-names' }, shortNames))),
        h('div', { class: 'env__pocket', html: '<svg viewBox="0 0 142 100" preserveAspectRatio="none" aria-hidden="true"><path class="env__pocket-fill" d="M0 30L71 64 142 30V100H0z"/><path class="env__edge" d="M0 30L71 64 142 30" vector-effect="non-scaling-stroke"/><path class="env__fold" d="M0 100L58 58M142 100L84 58" vector-effect="non-scaling-stroke"/></svg>' }),
        h('div', { class: 'env__flap', html: '<svg viewBox="0 0 142 70" preserveAspectRatio="none" aria-hidden="true"><path class="env__flap-fill" d="M0 0h142v5c-14 12-24 16-34 24-8 6-16 10-24 20-6 8-10 14-13 21-3-7-7-13-13-21-8-10-16-14-24-20C24 21 14 17 0 5z"/><path class="env__edge" d="M0 5c14 12 24 16 34 24 8 6 16 10 24 20 6 8 10 14 13 21 3-7 7-13 13-21 8-10 16-14 24-20 10-8 20-12 34-24" vector-effect="non-scaling-stroke"/><path class="env__edge env__edge--inner" d="M8 6c13 10 22 14 30 21 8 6 15 10 22 19 5 7 8 12 11 17 3-5 6-10 11-17 7-9 14-13 22-19 8-7 17-11 30-21" vector-effect="non-scaling-stroke"/></svg>' }),
        seal);
      root.append(
        h('div', { class: 'intro__center' },
          h('p', { class: 'intro__eyebrow' }, C.intro.title),
          introGreeting(),
          h('div', { class: 'env-float' }, env),
          h('p', { class: 'intro__hint', 'aria-hidden': 'true' }, C.intro.hint)));
      let opened = false;
      const go = () => {
        if (opened) return;
        opened = true;
        root.classList.add('is-opening');
        setTimeout(() => root.classList.add('is-zooming'), reduceMotion ? 0 : 1750);
        setTimeout(done, reduceMotion ? 50 : 2350);
      };
      root.addEventListener('click', go);
    },

    /* Qanita's Nikkah: a misted mirror (Aarsi Mushaf) you wipe to see the names */
    mirror(root, done) {
      const canvas = h('canvas', { class: 'mirror__mist', 'aria-hidden': 'true' });
      const glass = h('div', { class: 'mirror__glass' },
        h('div', { class: 'mirror__reflection' },
          h('p', { class: 'mirror__names' }, h('span', {}, (C.couple.short || [])[0] || one), h('span', { class: 'mirror__amp' }, '&'), h('span', {}, (C.couple.short || [])[1] || two)),
          h('p', { class: 'mirror__event' }, `${C.event} · ${dayNum} ${dp.month} ${dp.year}`)),
        canvas,
        h('div', { class: 'mirror__shine', 'aria-hidden': 'true' }),
        h('span', { class: 'wipe-hand', 'aria-hidden': 'true' }));
      const openBtn = h('button', { class: 'intro__cta intro__cta--quiet', type: 'button' }, C.intro.button || 'Open the invitation');
      let frame;
      root.append(h('div', { class: 'intro__center' },
        h('p', { class: 'intro__bismillah', lang: 'ar', dir: 'rtl' }, BISMILLAH),
        introGreeting(),
        (frame = h('div', { class: 'mirror' }, monogram('monogram--crest'), glass)),
        h('p', { class: 'intro__hint', 'aria-hidden': 'true' }, C.intro.hint),
        openBtn));

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      let dpr = 1, w = 0, ht = 0, wiped = false, finished = false, last = null, checkAt = 0;
      function paintMist() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = Math.round(r.width * dpr); ht = Math.round(r.height * dpr);
        if (!w || !ht) return;
        canvas.width = w; canvas.height = ht;
        ctx.globalCompositeOperation = 'source-over';
        const g = ctx.createLinearGradient(0, 0, w, ht);
        g.addColorStop(0, 'rgba(236,242,239,0.97)');
        g.addColorStop(0.5, 'rgba(222,231,228,0.97)');
        g.addColorStop(1, 'rgba(238,243,240,0.97)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, ht);
        for (let i = 0; i < 900; i++) { // fine condensation
          ctx.fillStyle = `rgba(255,255,255,${(Math.random() * 0.5).toFixed(2)})`;
          ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * ht, Math.random() * 1.6 * dpr, 0, Math.PI * 2); ctx.fill();
        }
        for (let i = 0; i < 26; i++) { // a few droplets
          const x = Math.random() * w, y = Math.random() * ht, rr = (1.5 + Math.random() * 3) * dpr;
          ctx.fillStyle = 'rgba(160,178,174,0.35)'; ctx.beginPath(); ctx.arc(x, y + rr * 0.3, rr, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(x - rr * 0.3, y - rr * 0.3, rr * 0.4, 0, Math.PI * 2); ctx.fill();
        }
      }
      function stamp(x, y) {
        const rad = 30 * dpr;
        const g = ctx.createRadialGradient(x, y, rad * 0.35, x, y, rad);
        g.addColorStop(0, 'rgba(0,0,0,1)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
      }
      function wipeTo(x, y) {
        if (last) {
          const dx = x - last.x, dy = y - last.y, dist = Math.hypot(dx, dy), steps = Math.max(1, Math.ceil(dist / (8 * dpr)));
          for (let i = 1; i <= steps; i++) stamp(last.x + dx * i / steps, last.y + dy * i / steps);
        } else stamp(x, y);
        last = { x, y };
        const now = performance.now();
        if (now > checkAt) { checkAt = now + 200; if (clearedShare() > 0.42) finish(); }
      }
      function clearedShare() {
        const data = ctx.getImageData(0, 0, w, ht).data;
        let clear = 0, total = 0;
        const stepPx = 12 * dpr;
        for (let y = stepPx / 2; y < ht; y += stepPx) {
          for (let x = stepPx / 2; x < w; x += stepPx) {
            total++;
            if (data[((Math.floor(y) * w + Math.floor(x)) * 4) + 3] < 60) clear++;
          }
        }
        return total ? clear / total : 0;
      }
      const point = e => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr }; };
      let down = false;
      // the whole frame listens, so a wipe that starts on the gold rim still counts
      frame.addEventListener('pointerdown', e => {
        if (finished) return;
        e.preventDefault();
        down = true; wiped = true; last = null;
        root.classList.add('is-wiping');
        try { frame.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        const p = point(e); wipeTo(p.x, p.y);
      });
      frame.addEventListener('pointermove', e => {
        if (!down || finished) return;
        const p = point(e); wipeTo(p.x, p.y);
      });
      const up = () => { down = false; last = null; };
      frame.addEventListener('pointerup', up);
      frame.addEventListener('pointercancel', up);
      function finish() {
        if (finished) return;
        finished = true;
        root.classList.add('is-clear');
        setTimeout(done, reduceMotion ? 50 : 1500);
      }
      openBtn.addEventListener('click', finish);
      requestAnimationFrame(paintMist);
      window.addEventListener('resize', () => { if (!wiped && !finished) paintMist(); });
    },
  };

  function petalShower() {
    if (reduceMotion) return;
    const layer = h('div', { class: 'petals', 'aria-hidden': 'true' });
    for (let i = 0; i < 30; i++) {
      const p = h('span', { class: 'petal' });
      p.style.left = `${(Math.random() * 100).toFixed(1)}%`;
      p.style.setProperty('--dx', `${Math.round(Math.random() * 120 - 60)}px`);
      p.style.setProperty('--rot', `${Math.round(Math.random() * 540 - 270)}deg`);
      p.style.setProperty('--dur', `${(2.8 + Math.random() * 2).toFixed(2)}s`);
      p.style.setProperty('--delay', `${(Math.random() * 1.4).toFixed(2)}s`);
      p.style.setProperty('--size', `${Math.round(9 + Math.random() * 8)}px`);
      if (Math.random() > 0.6) p.classList.add('petal--white');
      layer.append(p);
    }
    document.body.append(layer);
    setTimeout(() => layer.remove(), 7000);
  }

  /* ---------- floating petals, sparkles, fireflies and gold dust ----------
     Set in config.js, for example:
       ambient: [{ kind: 'petal', n: 12, colors: [['#ef4d6a', '#9c0d2b']] },
                 { kind: 'sparkle', n: 14, colors: ['#ffffff'] }]
     kind is petal, sparkle, firefly or mote. n is how many on a phone screen. */
  function ambient() {
    const layers = C.ambient;
    if (reduceMotion || !Array.isArray(layers) || !layers.length) return;
    const canvas = h('canvas', { class: 'ambient', 'aria-hidden': 'true' });
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    document.body.append(canvas);

    const rnd = (a, b) => a + Math.random() * (b - a);
    const pick = a => a[Math.floor(Math.random() * a.length)];
    const rgb = hex => { const n = parseInt(hex.replace('#', ''), 16); return `${n >> 16 & 255},${n >> 8 & 255},${n & 255}`; };
    let W = 0, H = 0, dpr = 1;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    }
    size();
    window.addEventListener('resize', size);

    function spawn(p, first) {
      p.x = rnd(0, W);
      p.age = 0;
      if (p.kind === 'petal') {
        p.y = first ? rnd(-20, H) : -16;
        p.s = rnd(5.5, 10); p.vy = rnd(16, 34); p.amp = rnd(12, 30); p.f = rnd(.25, .55);
        p.rot = rnd(0, 6.3); p.vr = rnd(-1.1, 1.1); p.flip = rnd(1.1, 2.4); p.t = rnd(0, 20);
      } else if (p.kind === 'sparkle') {
        p.y = rnd(0, H); p.s = rnd(2.5, 5.5); p.vx = rnd(-4, 4); p.vy = rnd(-6, 3);
        p.life = rnd(1.4, 3.2); p.age = first ? rnd(0, p.life) : 0;
      } else if (p.kind === 'firefly') {
        p.y = rnd(0, H); p.s = rnd(1.3, 2.4); p.t = rnd(0, 50);
        p.ax = rnd(14, 36); p.ay = rnd(10, 24); p.fx = rnd(.12, .3); p.fy = rnd(.15, .35); p.pulse = rnd(.35, .8);
        p.vx = rnd(-5, 5); p.vy = rnd(-4, 2);
      } else { // mote: gold dust rising slowly
        p.y = first ? rnd(0, H) : H + 8; p.s = rnd(1, 2.2); p.vy = -rnd(9, 22); p.amp = rnd(5, 16); p.f = rnd(.3, .7); p.t = rnd(0, 20);
      }
      return p;
    }

    const scale = Math.min(1.7, Math.max(.75, (W * H) / (390 * 844)));
    const parts = [];
    layers.forEach(l => {
      const n = Math.round((l.n || 10) * scale);
      for (let i = 0; i < n; i++) {
        const c = pick(l.colors || ['#ffffff']);
        parts.push(spawn({ kind: l.kind, c: Array.isArray(c) ? c.map(rgb) : [rgb(c)] }, true));
      }
    });

    function draw(p, dt) {
      p.age += dt;
      if (p.kind === 'petal') {
        p.t += dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        if (p.y > H + 20) spawn(p, false);
        const x = p.x + Math.sin(p.t * p.f * 6.283) * p.amp, s = p.s;
        ctx.save();
        ctx.translate(x, p.y); ctx.rotate(p.rot);
        ctx.scale(.3 + .7 * Math.abs(Math.cos(p.t * p.flip)), 1); // tumbling
        const g = ctx.createLinearGradient(-s, -s, s, s);
        g.addColorStop(0, `rgba(${p.c[0]},.95)`);
        g.addColorStop(1, `rgba(${p.c[1] || p.c[0]},.95)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * .95, -s * .55, s * .75, s * .75, 0, s);
        ctx.bezierCurveTo(-s * .75, s * .75, -s * .95, -s * .55, 0, -s);
        ctx.fill();
        ctx.restore();
      } else if (p.kind === 'sparkle') {
        if (p.age > p.life) spawn(p, false);
        p.x += p.vx * dt; p.y += p.vy * dt;
        const a = Math.sin(Math.PI * p.age / p.life), s = p.s * (.55 + .45 * a), x = p.x, y = p.y;
        ctx.fillStyle = `rgba(${p.c[0]},${(a * .28).toFixed(3)})`;
        ctx.beginPath(); ctx.arc(x, y, s * 1.5, 0, 6.283); ctx.fill();
        ctx.fillStyle = `rgba(${p.c[0]},${(a * .95).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(x, y - s * 2);
        ctx.quadraticCurveTo(x, y, x + s, y); ctx.quadraticCurveTo(x, y, x, y + s * 2);
        ctx.quadraticCurveTo(x, y, x - s, y); ctx.quadraticCurveTo(x, y, x, y - s * 2);
        ctx.fill();
      } else if (p.kind === 'firefly') {
        p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < -40) p.x = W + 40; else if (p.x > W + 40) p.x = -40;
        if (p.y < -40) p.y = H + 40; else if (p.y > H + 40) p.y = -40;
        const x = p.x + Math.sin(p.t * p.fx * 6.283) * p.ax, y = p.y + Math.sin(p.t * p.fy * 6.283 + 1) * p.ay;
        const a = .25 + .75 * Math.pow(.5 + .5 * Math.sin(p.t * p.pulse * 6.283), 2), r = p.s * 5.5;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${p.c[0]},${(a * .9).toFixed(3)})`);
        g.addColorStop(.3, `rgba(${p.c[0]},${(a * .25).toFixed(3)})`);
        g.addColorStop(1, `rgba(${p.c[0]},0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
        ctx.fillStyle = `rgba(255,253,240,${a.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(x, y, p.s * .7, 0, 6.283); ctx.fill();
      } else {
        p.t += dt; p.y += p.vy * dt;
        if (p.y < -10) spawn(p, false);
        const x = p.x + Math.sin(p.t * p.f * 6.283) * p.amp;
        const a = .35 + .65 * Math.abs(Math.sin(p.t * 1.3));
        ctx.fillStyle = `rgba(${p.c[0]},${(a * .3).toFixed(3)})`;
        ctx.beginPath(); ctx.arc(x, p.y, p.s * 3, 0, 6.283); ctx.fill();
        ctx.fillStyle = `rgba(${p.c[0]},${a.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(x, p.y, p.s, 0, 6.283); ctx.fill();
      }
    }

    let raf = 0, last = 0;
    function frame(now) {
      raf = 0;
      const dt = Math.min(.05, last ? (now - last) / 1000 : .016);
      last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) draw(p, dt);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    }
    // stop drawing while the tab is in the background, to save the battery
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !raf) { last = 0; raf = requestAnimationFrame(frame); }
    });
    raf = requestAnimationFrame(frame);
  }

  /* ---------- putting it together ---------- */
  const main = document.getElementById('invite');
  let introBusy = false;

  function runIntro() {
    const type = C.intro && C.intro.type;
    if (!type || !INTRO[type]) { document.body.classList.add('is-open'); return; }
    introBusy = true;
    document.body.classList.remove('is-open');
    document.body.classList.add('has-intro');
    main.setAttribute('inert', '');
    main.setAttribute('aria-hidden', 'true');
    const root = h('div', { class: `intro intro--${type}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': `Open your ${C.event} invitation` });
    // Start the music on the guest's first tap: iPhones only allow sound to start inside a tap.
    if (audio) {
      const kick = () => startMusic();
      root.addEventListener('pointerup', kick, { once: true });
      root.addEventListener('click', kick, { once: true });
    }
    document.body.append(root);
    INTRO[type](root, () => finishIntro(root));
  }

  function finishIntro(root) {
    startMusic();
    window.scrollTo(0, 0);
    document.body.classList.add('is-open');
    main.removeAttribute('inert');
    main.removeAttribute('aria-hidden');
    root.classList.add('intro--leaving');
    if (C.intro.petals) petalShower();
    setTimeout(() => {
      root.remove();
      document.body.classList.remove('has-intro');
      introBusy = false;
    }, reduceMotion ? 0 : 950);
    const heading = main.querySelector('h1');
    if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }
  }

  function replay() {
    if (introBusy) return;
    window.scrollTo(0, 0);
    runIntro();
  }

  function setupReveal() {
    const items = main.querySelectorAll('.reveal');
    // the parts of each section come in one after another
    items.forEach(sec => Array.from(sec.children).forEach((c, i) => c.style.setProperty('--i', i)));
    if (reduceMotion || !('IntersectionObserver' in window)) { items.forEach(i => i.classList.add('is-in')); return; }
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach(i => io.observe(i));
  }

  main.append(...[
    renderCard(),
    countdownPanel(),
    venuePanel(),
    calendarPanel(),
    C.rsvp && C.rsvp.form !== false ? rsvpPanel() : null,
    closingPanel(),
    printedPanel(),
    footer(),
  ].filter(Boolean));
  document.body.append(toastEl);
  if (soundBtn) document.body.append(soundBtn);
  setupReveal();
  ambient();
  runIntro();
})();
