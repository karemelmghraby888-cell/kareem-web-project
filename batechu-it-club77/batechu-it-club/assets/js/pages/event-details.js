/* pages/event-details.js — logic for event-details.html only */
(function () {
  'use strict';
  const BA = window.BA, { $, $$, D, esc } = BA;
  const { IC, isPast, seatsLeft, upcoming, hue, fmtLong, eventCard, avatar, memberCard, newsCard, projectCard, emptyState, chipGroup, RX, makeValidator, req, L, T, img, Store } = BA.ui;

  function eventDetails() {
    const e = D.events.find((x) => x.id === BA.param('id'));
    const root = $('#evDetail');
    if (!e) { root.innerHTML = `<div class="container section">${emptyState(L('Event not found.', 'لم يتم العثور على الفعالية.'))}<p class="center"><a class="btn btn-primary" href="events.html">${L('All events', 'كل الفعاليات')}</a></p></div>`; return; }
    BA.render(() => {
      document.title = T(e.title) + ' · BATechU IT Club';
      const left = seatsLeft(e), pct = Math.round(((e.seats - left) / e.seats) * 100), past = isPast(e);
      root.innerHTML = `
      <section class="page-hero detail-hero" style="--hero:url('../img/${e.img}')">
        <div class="container"><nav class="crumbs"><a href="index.html">${L('Home', 'الرئيسية')}</a> / <a href="events.html">${L('Events', 'الفعاليات')}</a> / <span>${esc(T(e.title))}</span></nav>
          <span class="chip cat">${BA.label(e.cat)}</span><h1>${esc(T(e.title))}</h1>
          <p class="meta big">${IC.cal}<span>${fmtLong(e.date)}</span> &nbsp; ${IC.pin}<span>${esc(T(e.loc))}</span></p></div>
      </section>
      <section class="section"><div class="container detail-grid">
        <div>
          <div class="card pad reveal"><h2>${L('About this event', 'عن الفعالية')}</h2><p class="lead">${esc(T(e.desc))}</p></div>
          <div class="card pad reveal"><h2>${L('Agenda', 'الجدول')}</h2><ul class="agenda">${e.agenda.map((a) => `<li><b>${esc(a.t)}</b><span>${esc(T(a))}</span></li>`).join('')}</ul></div>
        </div>
        <aside class="side">
          <div class="card pad sticky reveal">
            ${past ? `<p class="notice">${L('This event has ended.', 'انتهت هذه الفعالية.')}</p>` : `<div class="countdown" id="evCd"></div>`}
            <ul class="facts">
              <li>${IC.clock}<span>${esc(e.time)}</span></li>
              <li>${IC.pin}<span>${esc(T(e.loc))}</span></li>
              <li>${IC.user}<span>${L('Speaker', 'المتحدث')}: ${esc(T(e.speaker))}</span></li>
            </ul>
            <div class="seats"><div class="bar-track"><i style="width:${pct}%"></i></div><small>${left ? `${BA.num(left)} / ${BA.num(e.seats)} ${L('seats left', 'مقعد متبقي')}` : L('Fully booked', 'اكتمل العدد')}</small></div>
            <div class="stack">
              ${!past && left ? `<a class="btn btn-primary" href="registration.html?event=${e.id}">${L('Register now', 'سجّل الآن')}</a>` : ''}
              <button class="btn btn-ghost" id="addCal" type="button">${L('Add to calendar (.ics)', 'أضف للتقويم (.ics)')}</button>
              <button class="btn btn-ghost" id="shareBtn" type="button">${L('Copy link', 'انسخ الرابط')}</button>
            </div>
          </div>
        </aside>
      </div></section>
      <section class="section alt"><div class="container"><h2 class="sec-title">${L('More events', 'فعاليات أخرى')}</h2>
        <div class="grid g3">${D.events.filter((x) => x.id !== e.id && !isPast(x)).slice(0, 3).map(eventCard).join('')}</div></div></section>`;
      if (!past) BA.countdown($('#evCd'), e.date);
      $('#addCal').onclick = () => { BA.downloadICS(e); BA.toast(L('Calendar file downloaded', 'تم تنزيل ملف التقويم')); };
      $('#shareBtn').onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(() => BA.toast(L('Link copied', 'تم نسخ الرابط')), () => BA.toast(location.href)); };
      BA.refresh();
    });
  }

  BA.ready(function () { eventDetails(); BA.pageReady = true; });
})();
