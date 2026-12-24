/* ==========================================================
   main.js — shared UI engine (runs on every page)
   Theme · Language/RTL · Header/Footer · Scroll effects ·
   Reveal · Counters · Tilt/Spotlight · Command palette ·
   Toasts · Confetti · Network canvas · Helpers
   ========================================================== */
(function () {
  'use strict';
  document.documentElement.classList.add('js'); // only set once scripts really run
  const LS = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const D = window.BA_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = window.matchMedia('(pointer: fine)').matches;
  const state = {
    lang: LS.get('ba-lang') || 'en',
    theme: LS.get('ba-theme') || 'dark',
  };

  const BA = (window.BA = { $, $$, D, state, RM });
  BA.ready = (fn) => (document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn) : fn());

  /* ---------- small helpers ---------- */
  BA.t = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? o[state.lang] || o.en : o);
  BA.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  BA.fmtDate = (iso, opts) =>
    new Date(iso).toLocaleDateString(state.lang === 'ar' ? 'ar-EG' : 'en-GB', opts || { day: 'numeric', month: 'short', year: 'numeric' });
  BA.num = (n) => Number(n).toLocaleString(state.lang === 'ar' ? 'ar-EG' : 'en-US');
  BA.label = (k) => BA.t(D.catLabels[k]) || k;
  BA.param = (k) => new URLSearchParams(location.search).get(k);
  BA.debounce = (fn, ms = 150) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  /* ---------- inline icons ---------- */
  const ICON = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  };
  BA.icon = ICON;

  /* ---------- navigation model ---------- */
  const NAV = [
    ['index.html', 'Home', 'الرئيسية', 'home'],
    ['about.html', 'About', 'عن النادي', 'about'],
    ['events.html', 'Events', 'الفعاليات', 'events'],
    ['members.html', 'Members', 'الأعضاء', 'members'],
    ['projects.html', 'Projects', 'المشاريع', 'projects'],
    ['news.html', 'News', 'الأخبار', 'news'],
    ['gallery.html', 'Gallery', 'المعرض', 'gallery'],
    ['contact.html', 'Contact', 'تواصل', 'contact'],
  ];
  const PARENT = { 'event-details': 'events', 'member-profile': 'members', article: 'news', registration: 'events' };

  /* ---------- i18n: swap [data-ar] text ---------- */
  const ATTRS = [['placeholder', 'Placeholder'], ['aria-label', 'Label'], ['alt', 'Alt'], ['title', 'Title']];
  BA.i18n = function (root = document) {
    const ar = state.lang === 'ar';
    $$('[data-ar]', root).forEach((el) => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = ar ? el.dataset.ar : el.dataset.en;
    });
    ATTRS.forEach(([attr, suf]) => {
      $$('[data-ar-' + attr.replace('aria-', '') + ']', root).forEach((el) => {
        const key = 'en' + suf;
        if (el.dataset[key] === undefined) el.dataset[key] = el.getAttribute(attr) || '';
        const arVal = el.getAttribute('data-ar-' + attr.replace('aria-', ''));
        el.setAttribute(attr, ar ? arVal : el.dataset[key]);
      });
    });
  };
  function applyLang() {
    const ar = state.lang === 'ar';
    document.documentElement.lang = state.lang;
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    const meta = $('meta[name="title-ar"]');
    if (!BA._titleEn) BA._titleEn = document.title;
    document.title = ar && meta ? meta.content : BA._titleEn;
    BA.i18n();
    const b = $('#btnLang span');
    if (b) b.textContent = ar ? 'EN' : 'عربي';
  }
  function setLang(l) {
    state.lang = l;
    LS.set('ba-lang', l);
    applyLang();
    document.dispatchEvent(new CustomEvent('langchange'));
    BA.refresh();
  }
  /* Run a page renderer now and whenever the language changes */
  BA.render = (fn) => { fn(); document.addEventListener('langchange', fn); };

  /* ---------- theme ---------- */
  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    const b = $('#btnTheme');
    if (b) b.innerHTML = state.theme === 'dark' ? ICON.sun : ICON.moon;
    const m = $('meta[name="theme-color"]');
    if (m) m.content = state.theme === 'dark' ? '#060a18' : '#f7f4ec';
    document.dispatchEvent(new CustomEvent('themechange'));
  }
  applyTheme(); // set early to avoid flash

  /* ---------- header & footer ---------- */
  /* header & footer are static HTML in every page; this only wires them up */
  function bindChrome() {
    $('#btnLang').addEventListener('click', () => setLang(state.lang === 'ar' ? 'en' : 'ar'));
    $('#btnTheme').addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; LS.set('ba-theme', state.theme); applyTheme(); });
    $('#btnPalette').addEventListener('click', openPalette);
    $('#toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }));
    const burger = $('#btnBurger');
    burger.addEventListener('click', () => {
      const open = document.body.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', open);
    });
    $$('#navLinks a').forEach((a) => a.addEventListener('click', () => document.body.classList.remove('nav-open')));
    BA.renderUser();
  }
  BA.renderUser = function () {
    const s = window.BAStore.auth.current();
    const b = $('#btnUser');
    if (!b) return;
    b.classList.toggle('logged', !!s);
    b.innerHTML = s ? `<span class="avatar-mini">${BA.esc(s.name.trim().charAt(0).toUpperCase())}</span>` : ICON.user;
  };

  /* ---------- scroll: progress bar, sticky nav, parallax ---------- */
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = $('#progress'); if (p) p.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    const n = $('#nav'); if (n) n.classList.toggle('scrolled', y > 16);
    const t = $('#toTop'); if (t) t.classList.toggle('show', y > 700);
    if (!RM) $$('[data-parallax]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > innerHeight + 100) return;
      const k = parseFloat(el.dataset.parallax) || 0.08;
      el.style.setProperty('--py', ((r.top + r.height / 2 - innerHeight / 2) * -k).toFixed(1) + 'px');
    });
  }
  let ticking = false;
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(() => { onScroll(); ticking = false; }); ticking = true; } }, { passive: true });

  /* ---------- reveal on scroll + counters + marquee ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      if (en.target.dataset.count !== undefined) runCounter(en.target);
      if (en.target.classList.contains('bar')) en.target.style.setProperty('--w', en.target.dataset.w + '%');
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;

  function runCounter(el) {
    const end = parseFloat(el.dataset.count), suffix = el.dataset.suffix || '';
    if (RM) { el.textContent = BA.num(end) + suffix; return; }
    const t0 = performance.now(), dur = 1600;
    (function step(now) {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = BA.num(Math.round(end * e)) + suffix;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  BA.refresh = function () {
    $$('.reveal:not(.in), [data-count]:not(.in), .bar:not(.in)').forEach((el) => {
      if (io) io.observe(el); else { el.classList.add('in'); if (el.dataset.count !== undefined) runCounter(el); }
    });
    $$('.marquee .track:not([data-dup])').forEach((t) => { t.dataset.dup = 1; t.innerHTML += t.innerHTML; });
    onScroll();
  };

  /* ---------- pointer effects (event delegation) ---------- */
  function initPointer() {
    if (!FINE || RM) return;
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    document.addEventListener('pointermove', (e) => {
      glow.style.transform = `translate(${e.clientX - 150}px, ${e.clientY - 150}px)`;
      glow.style.opacity = 1;
      const t = e.target.closest ? e.target : null;
      if (!t) return;
      const s = t.closest('.spot');
      if (s) { const r = s.getBoundingClientRect(); s.style.setProperty('--mx', e.clientX - r.left + 'px'); s.style.setProperty('--my', e.clientY - r.top + 'px'); }
      const tl = t.closest('.tilt');
      if (tl) { const r = tl.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; tl.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg'); tl.style.setProperty('--rx', (-y * 9).toFixed(2) + 'deg'); }
      const b = t.closest('.btn');
      if (b) { const r = b.getBoundingClientRect(); b.style.setProperty('--tx', ((e.clientX - r.left - r.width / 2) * 0.12).toFixed(1) + 'px'); b.style.setProperty('--ty', ((e.clientY - r.top - r.height / 2) * 0.2).toFixed(1) + 'px'); }
    }, { passive: true });
    document.addEventListener('pointerout', (e) => {
      const t = e.target.closest ? e.target : null; if (!t) return;
      const tl = t.closest('.tilt');
      if (tl && !tl.contains(e.relatedTarget)) { tl.style.setProperty('--rx', '0deg'); tl.style.setProperty('--ry', '0deg'); }
      const b = t.closest('.btn');
      if (b && !b.contains(e.relatedTarget)) { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); }
    });
    document.addEventListener('pointerleave', () => { glow.style.opacity = 0; });
  }

  /* ---------- page transitions ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || a.target || a.hasAttribute('download') || /^(https?:|mailto:|tel:)/.test(href)) return;
    if (RM) return;
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(() => { location.href = a.href; }, 180);
  });
  window.addEventListener('pageshow', (e) => { if (e.persisted) document.body.classList.remove('leaving'); });

  /* ---------- toast ---------- */
  BA.toast = function (msg, type = 'ok') {
    let box = $('#toasts');
    if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.className = 'toasts'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.textContent = msg;
    box.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 400); }, 3600);
  };

  /* ---------- confetti ---------- */
  BA.confetti = function () {
    if (RM) return;
    const c = document.createElement('canvas');
    c.className = 'confetti';
    document.body.appendChild(c);
    const ctx = c.getContext('2d');
    const W = (c.width = innerWidth), H = (c.height = innerHeight);
    const colors = ['#3b6cff', '#79a0ff', '#ffb627', '#e2583e', '#2dd4a3', '#ffffff'];
    const ps = Array.from({ length: 150 }, () => ({
      x: W / 2 + (Math.random() - 0.5) * 200, y: H * 0.35, vx: (Math.random() - 0.5) * 16, vy: Math.random() * -14 - 4,
      s: Math.random() * 7 + 4, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: colors[(Math.random() * colors.length) | 0],
    }));
    const t0 = performance.now();
    (function frame(now) {
      ctx.clearRect(0, 0, W, H);
      ps.forEach((p) => {
        p.vy += 0.38; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        ctx.globalAlpha = Math.max(0, 1 - (now - t0) / 3200);
        ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
      });
      if (now - t0 < 3200) requestAnimationFrame(frame); else c.remove();
    })(t0);
  };

  /* ---------- countdown ---------- */
  BA.countdown = function (el, iso) {
    const target = new Date(iso).getTime();
    el.innerHTML = ['d|Days|أيام', 'h|Hours|ساعات', 'm|Min|دقائق', 's|Sec|ثواني'].map((u) => {
      const [k, en, ar] = u.split('|');
      return `<div class="cd-box"><b data-u="${k}">00</b><small data-ar="${ar}">${en}</small></div>`;
    }).join('');
    BA.i18n(el);
    const set = (k, v) => { const n = el.querySelector(`[data-u="${k}"]`); if (n) n.textContent = String(v).padStart(2, '0'); };
    function tick() {
      let diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 864e5); diff -= d * 864e5;
      const h = Math.floor(diff / 36e5); diff -= h * 36e5;
      const m = Math.floor(diff / 6e4); diff -= m * 6e4;
      set('d', d); set('h', h); set('m', m); set('s', Math.floor(diff / 1000));
    }
    tick();
    const id = setInterval(() => { if (!document.body.contains(el)) return clearInterval(id); tick(); }, 1000);
  };

  /* ---------- .ics calendar file ---------- */
  BA.downloadICS = function (ev) {
    const s = new Date(ev.date), e = new Date(s.getTime() + 2 * 36e5);
    const f = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BATechU IT Club//EN', 'BEGIN:VEVENT', 'UID:' + ev.id + '@batechu-it-club', 'DTSTAMP:' + f(new Date()),
      'DTSTART:' + f(s), 'DTEND:' + f(e), 'SUMMARY:' + ev.title.en, 'LOCATION:' + ev.loc.en, 'DESCRIPTION:' + ev.desc.en.replace(/\n/g, ' '), 'END:VEVENT', 'END:VCALENDAR'];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' }));
    a.download = ev.id + '.ics';
    document.body.appendChild(a); a.click(); a.remove();
  };

  /* ---------- deterministic barcode (for tickets) ---------- */
  BA.barcode = function (seed) {
    let h = 2166136261; for (const ch of seed) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    let x = 0, bars = '';
    for (let i = 0; i < 46; i++) {
      h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
      const w = 1 + (h % 3), gap = 1 + ((h >> 3) % 2);
      bars += `<rect x="${x}" y="0" width="${w}" height="44"/>`; x += w + gap;
    }
    return `<svg viewBox="0 0 ${x} 44" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">${bars}</svg>`;
  };

  /* ---------- network canvas (hero background) ---------- */
  function netCanvas(cv) {
    const ctx = cv.getContext('2d');
    let w, h, pts = [], visible = true, col = ['#79a0ff', '#ffb627'];
    const mouse = { x: -9999, y: -9999 };
    const readColors = () => { const s = getComputedStyle(document.documentElement); col = [s.getPropertyValue('--blue-2').trim() || '#79a0ff', s.getPropertyValue('--gold').trim() || '#ffb627']; };
    function size() {
      const r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(95, (w * h) / 13000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45, r: Math.random() * 1.6 + 0.8, g: Math.random() < 0.12 }));
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = 1;
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 140) { p.x += (dx / d) * 1.2; p.y += (dy / d) * 1.2; }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) { ctx.strokeStyle = col[0]; ctx.globalAlpha = (1 - d / 130) * 0.35; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        ctx.globalAlpha = 0.9; ctx.fillStyle = a.g ? col[1] : col[0];
        ctx.beginPath(); ctx.arc(a.x, a.y, a.g ? a.r + 1 : a.r, 0, 6.283); ctx.fill();
      }
    }
    function loop() { if (visible) draw(); requestAnimationFrame(loop); }
    size(); readColors(); draw();
    window.addEventListener('resize', BA.debounce(size, 200));
    document.addEventListener('themechange', readColors);
    if (cv.parentElement) {
      cv.parentElement.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });
      cv.parentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
    }
    if ('IntersectionObserver' in window) new IntersectionObserver((en) => { visible = en[0].isIntersecting; }).observe(cv);
    if (!RM) loop();
  }

  /* ---------- command palette (Ctrl/Cmd + K) ---------- */
  let pal;
  function paletteItems() {
    const out = [];
    NAV.forEach(([href, en, ar]) => out.push({ k: state.lang === 'ar' ? 'صفحة' : 'Page', label: state.lang === 'ar' ? ar : en, sub: '', url: href }));
    out.push({ k: state.lang === 'ar' ? 'صفحة' : 'Page', label: state.lang === 'ar' ? 'التسجيل في فعالية' : 'Event registration', sub: '', url: 'registration.html' });
    out.push({ k: state.lang === 'ar' ? 'صفحة' : 'Page', label: state.lang === 'ar' ? 'تسجيل الدخول' : 'Sign in', sub: '', url: 'login.html' });
    D.events.forEach((e) => out.push({ k: state.lang === 'ar' ? 'فعالية' : 'Event', label: BA.t(e.title), sub: BA.fmtDate(e.date), url: 'event-details.html?id=' + e.id }));
    D.members.forEach((m) => out.push({ k: state.lang === 'ar' ? 'عضو' : 'Member', label: BA.t(m.name), sub: BA.t(m.role), url: 'member-profile.html?id=' + m.id }));
    D.news.forEach((n) => out.push({ k: state.lang === 'ar' ? 'خبر' : 'News', label: BA.t(n.title), sub: BA.fmtDate(n.date), url: 'article.html?id=' + n.id }));
    D.projects.forEach((p) => out.push({ k: state.lang === 'ar' ? 'مشروع' : 'Project', label: BA.t(p.title), sub: p.stack.slice(0, 2).join(' · '), url: 'projects.html#' + p.id }));
    return out;
  }
  function openPalette() {
    if (!pal) {
      pal = document.createElement('div');
      pal.className = 'palette';
      pal.innerHTML = '<div class="pal-box" role="dialog" aria-modal="true"><input class="pal-input" type="text" autocomplete="off"><div class="pal-list" role="listbox"></div><div class="pal-foot"><span>↑ ↓</span><span>Enter</span><span>Esc</span></div></div>';
      document.body.appendChild(pal);
      pal.addEventListener('click', (e) => { if (e.target === pal) closePalette(); });
      $('.pal-input', pal).addEventListener('input', renderPalette);
      $('.pal-input', pal).addEventListener('keydown', (e) => {
        const n = $$('.pal-item', pal);
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); pal._i = (pal._i + (e.key === 'ArrowDown' ? 1 : -1) + n.length) % n.length; mark(); }
        if (e.key === 'Enter' && n[pal._i]) { location.href = n[pal._i].getAttribute('href'); }
      });
      $('.pal-list', pal).addEventListener('pointermove', (e) => { const it = e.target.closest('.pal-item'); if (it) { pal._i = $$('.pal-item', pal).indexOf(it); mark(); } });
    }
    $('.pal-input', pal).placeholder = state.lang === 'ar' ? 'ابحث عن صفحة أو فعالية أو عضو…' : 'Search pages, events, members…';
    $('.pal-input', pal).value = '';
    pal.classList.add('open');
    renderPalette();
    setTimeout(() => $('.pal-input', pal).focus(), 30);
  }
  function mark() { $$('.pal-item', pal).forEach((el, i) => el.classList.toggle('sel', i === pal._i)); const s = $('.pal-item.sel', pal); if (s) s.scrollIntoView({ block: 'nearest' }); }
  function renderPalette() {
    const q = $('.pal-input', pal).value.trim().toLowerCase();
    const items = paletteItems().filter((i) => !q || (i.label + ' ' + i.sub + ' ' + i.k).toLowerCase().includes(q)).slice(0, 9);
    pal._i = 0;
    $('.pal-list', pal).innerHTML = items.length
      ? items.map((i) => `<a class="pal-item" href="${i.url}"><span class="pal-k">${BA.esc(i.k)}</span><span class="pal-l">${BA.esc(i.label)}</span><span class="pal-s">${BA.esc(i.sub)}</span></a>`).join('')
      : `<div class="pal-empty">${state.lang === 'ar' ? 'لا توجد نتائج' : 'No results'}</div>`;
    mark();
  }
  function closePalette() { if (pal) pal.classList.remove('open'); }
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal && pal.classList.contains('open') ? closePalette() : openPalette(); }
    if (e.key === 'Escape') { closePalette(); document.body.classList.remove('nav-open'); }
  });

  /* ---------- boot ---------- */
  BA.netCanvas = netCanvas;
  bindChrome();
  applyTheme();
  applyLang();
  initPointer();
  $$('canvas.net').forEach(netCanvas);
  BA.refresh();
  window.addEventListener('load', () => { document.body.classList.add('loaded'); onScroll(); });
  document.dispatchEvent(new CustomEvent('ba:ready'));
})();
