/* pages/home.js — logic for home.html only */
(function () {
  'use strict';
  const BA = window.BA, { $, $$, D, esc } = BA;
  const { IC, isPast, seatsLeft, upcoming, hue, fmtLong, eventCard, avatar, memberCard, newsCard, projectCard, emptyState, chipGroup, RX, makeValidator, req, L, T, img, Store } = BA.ui;

  function home() {
    /* typed headline */
    const el = $('#typed');
    const words = { en: ['Web', 'Networks', 'Security', 'AI', 'Design'], ar: ['الويب', 'الشبكات', 'الأمن', 'الذكاء الاصطناعي', 'التصميم'] };
    let token = 0;
    function type() {
      const my = ++token, list = words[BA.state.lang];
      if (BA.RM) { el.textContent = list[0]; return; }
      let wi = 0, ci = 0, del = false;
      (function step() {
        if (my !== token) return;
        const w = list[wi % list.length];
        el.textContent = w.slice(0, ci);
        if (!del && ci === w.length) { del = true; return setTimeout(step, 1500); }
        if (del && ci === 0) { del = false; wi++; }
        ci += del ? -1 : 1;
        setTimeout(step, del ? 45 : 95);
      })();
    }
    document.addEventListener('langchange', type); type();

    /* next event + countdown */
    BA.render(() => {
      const e = upcoming()[0], box = $('#nextEvent');
      if (!e) { box.hidden = true; return; }
      box.innerHTML = `<div class="ne-top"><span class="live-dot"></span><b>${L('Next event', 'الفعالية القادمة')}</b></div>
        <h3>${esc(T(e.title))}</h3>
        <p class="meta">${IC.cal}<span>${fmtLong(e.date)}</span></p>
        <p class="meta">${IC.pin}<span>${esc(T(e.loc))}</span></p>
        <div class="countdown" id="homeCd"></div>
        <div class="card-actions"><a class="btn btn-primary btn-sm" href="registration.html?event=${e.id}">${L('Reserve my seat', 'احجز مقعدي')}</a>
        <a class="btn btn-ghost btn-sm" href="event-details.html?id=${e.id}">${L('Details', 'التفاصيل')}</a></div>`;
      BA.countdown($('#homeCd'), e.date);
    });

    BA.render(() => {
      $('#homeEvents').innerHTML = upcoming().slice(0, 3).map(eventCard).join('');
      $('#homeNews').innerHTML = [...D.news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map(newsCard).join('');
      $('#homeTeam').innerHTML = D.members.filter((m) => m.group === 'board').map(memberCard).join('');
      BA.refresh();
    });
    $('#techTrack').innerHTML = D.tech.map((t) => `<span class="tech-chip">${esc(t)}</span>`).join('');
    BA.refresh();
  }

  BA.ready(function () { home(); BA.pageReady = true; });
})();
