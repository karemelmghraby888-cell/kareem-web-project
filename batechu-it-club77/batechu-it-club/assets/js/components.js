/* ==========================================================
   components.js — shared builders used by the page scripts:
   cards, avatars, filter chips, form-validation engine.
   Exposed as BA.ui
   ========================================================== */
(function () {
  'use strict';
  const BA = window.BA, { $, $$, D, esc } = BA;
  const Store = window.BAStore;
  const L = (en, ar) => (BA.state.lang === 'ar' ? ar : en);
  const T = BA.t;
  const img = (f) => 'assets/img/' + f;

  const IC = {
    pin: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    clock: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    cal: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    user: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/></svg>',
    arrow: '<svg class="i flip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    ext: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  };

  /* ---------- shared data helpers ---------- */
  const isPast = (e) => new Date(e.date) < new Date();
  const seatsLeft = (e) => Math.max(0, e.seats - e.taken - Store.list('registrations').filter((r) => r.eventId === e.id).length);
  const upcoming = () => D.events.filter((e) => !isPast(e)).sort((a, b) => new Date(a.date) - new Date(b.date));
  const hue = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
  const fmtLong = (iso) => BA.fmtDate(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  /* ---------- shared card builders ---------- */
  function eventCard(e, i = 0) {
    const d = new Date(e.date), left = seatsLeft(e), pct = Math.round(((e.seats - left) / e.seats) * 100);
    const mon = d.toLocaleDateString(BA.state.lang === 'ar' ? 'ar-EG' : 'en-GB', { month: 'short' });
    const url = 'event-details.html?id=' + e.id;
    return `<article class="card ev-card spot tilt reveal" style="--d:${(i % 3) * 0.08}s">
      <a class="ev-img" href="${url}" tabindex="-1" aria-hidden="true"><img src="${img(e.img)}" alt="" loading="lazy">
        <span class="date-badge"><b>${BA.num(d.getDate())}</b><small>${mon}</small></span>
        <span class="chip cat">${BA.label(e.cat)}</span>${isPast(e) ? `<span class="chip past">${L('Past', 'انتهت')}</span>` : ''}</a>
      <div class="ev-body">
        <h3><a href="${url}">${esc(T(e.title))}</a></h3>
        <p class="meta">${IC.pin}<span>${esc(T(e.loc))}</span></p>
        <p class="meta">${IC.clock}<span>${esc(e.time)}</span></p>
        <div class="seats"><div class="bar-track"><i style="width:${pct}%"></i></div>
          <small>${left ? `${BA.num(left)} ${L('seats left', 'مقعد متبقي')}` : L('Fully booked', 'اكتمل العدد')}</small></div>
        <div class="card-actions"><a class="btn btn-ghost btn-sm" href="${url}">${L('Details', 'التفاصيل')}</a>
          ${!isPast(e) && left ? `<a class="btn btn-primary btn-sm" href="registration.html?event=${e.id}">${L('Register', 'سجّل')}</a>` : ''}</div>
      </div></article>`;
  }
  function avatar(m, big) {
    const name = T(m.name);
    const ini = name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('');
    return `<div class="avatar ${big ? 'big' : ''}" style="--h:${hue(m.id)}">${m.img ? `<span class="ph" style="background:url(${img(m.img)}) ${m.pos || '50% 30%'} / ${m.zoom ? m.zoom * 100 + '% auto' : 'cover'} no-repeat"></span>` : `<span>${esc(ini)}</span>`}</div>`;
  }
  function memberCard(m, i = 0) {
    return `<a class="card mem-card spot tilt reveal" style="--d:${(i % 4) * 0.07}s" href="member-profile.html?id=${m.id}">
      ${avatar(m)}<h3>${esc(T(m.name))}</h3><p class="role">${esc(T(m.role))}</p>
      <div class="chips">${m.skills.slice(0, 2).map((s) => `<span class="chip">${esc(s[0])}</span>`).join('')}</div></a>`;
  }
  function newsCard(n, i = 0) {
    return `<article class="card news-card spot tilt reveal" style="--d:${(i % 3) * 0.08}s">
      <a class="news-img" href="article.html?id=${n.id}" tabindex="-1" aria-hidden="true"><img src="${img(n.img)}" alt="" style="object-position:${n.pos || '50% 50%'}" loading="lazy"></a>
      <div class="news-body"><div class="meta-row"><span class="chip cat">${BA.label(n.cat)}</span><time>${BA.fmtDate(n.date)}</time></div>
        <h3><a href="article.html?id=${n.id}">${esc(T(n.title))}</a></h3><p>${esc(T(n.excerpt))}</p>
        <a class="more" href="article.html?id=${n.id}">${L('Read more', 'اقرأ المزيد')} ${IC.arrow}</a></div></article>`;
  }
  function projectCard(p, i = 0) {
    return `<article class="card proj-card spot tilt reveal" id="${p.id}" style="--d:${(i % 3) * 0.08}s">
      <div class="proj-img"><img src="${img(p.img)}" alt="" style="object-position:${p.pos || '50% 50%'}" loading="lazy">${p.stamp ? `<span class="proj-stamp">${esc(T(p.stamp))}</span>` : ''}<span class="chip status ${p.status}">${BA.label(p.status)}</span></div>
      <div class="proj-body"><div class="meta-row"><span class="chip cat">${BA.label(p.cat)}</span><time>${BA.num(p.year).replace(/[,٬]/g, '')}</time></div>
        <h3>${esc(T(p.title))}</h3><p>${esc(T(p.desc))}</p>
        <div class="chips">${p.stack.slice(0, 3).map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
        <button class="btn btn-ghost btn-sm" data-open="${p.id}" type="button">${L('Project details', 'تفاصيل المشروع')}</button></div></article>`;
  }
  const emptyState = (msg) => `<div class="empty"><div class="empty-ico">⌕</div><p>${msg}</p></div>`;

  /* ---------- filter chip group ---------- */
  function chipGroup(el, keys, labelFn, onChange, initial) {
    let cur = initial || keys[0];
    const render = () => { el.innerHTML = keys.map((k) => `<button type="button" class="chip-btn ${k === cur ? 'on' : ''}" data-k="${k}">${esc(labelFn(k))}</button>`).join(''); };
    el.addEventListener('click', (e) => { const b = e.target.closest('.chip-btn'); if (!b) return; cur = b.dataset.k; render(); onChange(cur); });
    render();
    return { render, get: () => cur, set: (k) => { cur = k; render(); } };
  }

  /* ---------- form validation engine ---------- */
  const RX = {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^(\+20|0020|0)?1[0125]\d{8}$/,
    sid: /^\d{6,10}$/,
    name: /^[\p{L}][\p{L}\s.'-]{2,}$/u,
  };
  function makeValidator(form, rules) {
    const touched = new Set();
    function setState(input, msg) {
      const f = input.closest('.field'); if (!f) return;
      const err = $('.err', f);
      f.classList.toggle('invalid', !!msg);
      f.classList.toggle('valid', !msg && (input.type === 'checkbox' ? input.checked : input.value.trim() !== ''));
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg || '';
      if (msg) { f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); }
    }
    function check(input) {
      const rs = rules[input.name]; if (!rs) return true;
      const val = input.type === 'checkbox' ? input.checked : input.value.trim();
      for (const [fn, en, ar] of rs) if (!fn(val, form)) { setState(input, L(en, ar)); return false; }
      setState(input, ''); return true;
    }
    form.addEventListener('input', (e) => { if (e.target.name && touched.has(e.target.name)) check(e.target); });
    form.addEventListener('change', (e) => { if (e.target.name) { touched.add(e.target.name); check(e.target); } });
    form.addEventListener('focusout', (e) => { if (e.target.name && rules[e.target.name]) { touched.add(e.target.name); check(e.target); } });
    document.addEventListener('langchange', () => $$('.field.invalid [name]', form).forEach(check));
    return {
      all() {
        let first = null;
        Object.keys(rules).forEach((n) => { const inp = form.elements[n]; if (!inp) return; touched.add(n); if (!check(inp) && !first) first = inp; });
        if (first) first.focus();
        return !first;
      },
      reset() { touched.clear(); $$('.field', form).forEach((f) => f.classList.remove('invalid', 'valid')); },
    };
  }
  const req = (en, ar) => [(v) => (typeof v === 'boolean' ? v : v !== ''), en || 'This field is required', ar || 'هذا الحقل مطلوب'];



  /* ---------- shared lightbox (gallery, project photos) ---------- */
  const lightbox = (function () {
    let el, items = [], idx = 0;
    function build() {
      el = document.createElement('div');
      el.className = 'lightbox'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
      el.innerHTML = '<button type="button" class="lb-close" aria-label="Close">✕</button><button type="button" class="lb-nav prev" aria-label="Previous">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb-nav next" aria-label="Next">›</button><span class="lb-count"></span>';
      document.body.appendChild(el);
      el.addEventListener('click', (e) => {
        if (e.target === el || e.target.closest('.lb-close')) close();
        else if (e.target.closest('.prev')) show(idx + (BA.state.lang === 'ar' ? 1 : -1));
        else if (e.target.closest('.next')) show(idx + (BA.state.lang === 'ar' ? -1 : 1));
      });
      document.addEventListener('keydown', (e) => {
        if (!el.classList.contains('open')) return;
        const rtl = BA.state.lang === 'ar' ? -1 : 1;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') show(idx + rtl);
        if (e.key === 'ArrowLeft') show(idx - rtl);
      });
      let sx = 0;
      el.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
      el.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
    }
    function show(i) {
      idx = (i + items.length) % items.length;
      const g = items[idx], im = $('img', el), reveal = () => im.classList.add('in');
      im.classList.remove('in');
      im.onload = reveal; im.onerror = reveal;
      im.alt = g.cap || ''; im.src = g.src;
      if (im.complete) reveal();
      setTimeout(reveal, 400); // never leave the photo invisible
      $('figcaption', el).textContent = g.cap || '';
      $('.lb-count', el).textContent = items.length > 1 ? `${BA.num(idx + 1)} / ${BA.num(items.length)}` : '';
      el.classList.toggle('single', items.length < 2);
    }
    function close() { el.classList.remove('open'); document.body.classList.remove('no-scroll'); }
    return {
      open(list, i) { if (!el) build(); items = list; el.classList.add('open'); document.body.classList.add('no-scroll'); show(i || 0); },
      close,
    };
  })();

  BA.ui = { lightbox, IC, isPast, seatsLeft, upcoming, hue, fmtLong, eventCard, avatar, memberCard, newsCard, projectCard, emptyState, chipGroup, RX, makeValidator, req, L, T, img, Store };
})();
