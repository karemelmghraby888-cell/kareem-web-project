/* pages/events.js — logic for events.html only */
(function () {
  'use strict';
  const BA = window.BA, { $, $$, D, esc } = BA;
  const { IC, isPast, seatsLeft, upcoming, hue, fmtLong, eventCard, avatar, memberCard, newsCard, projectCard, emptyState, chipGroup, RX, makeValidator, req, L, T, img, Store } = BA.ui;

  function events() {
    const f = { q: '', cat: 'all', tab: 'upcoming', sort: 'asc' };
    const cats = ['all', 'workshop', 'talk', 'competition', 'social'];
    const grp = chipGroup($('#evCats'), cats, (k) => (k === 'all' ? L('All', 'الكل') : BA.label(k)), (k) => { f.cat = k; draw(); });
    const draw = () => {
      let list = D.events.filter((e) => (f.tab === 'all' || (f.tab === 'past') === isPast(e)) && (f.cat === 'all' || e.cat === f.cat)
        && (!f.q || (e.title.en + e.title.ar + e.loc.en + e.loc.ar + e.speaker.en + e.speaker.ar + e.desc.en).toLowerCase().includes(f.q)));
      list.sort((a, b) => (f.sort === 'asc' ? 1 : -1) * (new Date(a.date) - new Date(b.date)));
      $('#evCount').textContent = `${BA.num(list.length)} ${L('events', 'فعالية')}`;
      $('#evGrid').innerHTML = list.length ? list.map(eventCard).join('') : emptyState(L('No events match your search.', 'لا توجد فعاليات مطابقة لبحثك.'));
      BA.refresh();
    };
    $('#evSearch').addEventListener('input', BA.debounce((e) => { f.q = e.target.value.trim().toLowerCase(); draw(); }, 120));
    $('#evSort').addEventListener('change', (e) => { f.sort = e.target.value; draw(); });
    $('#evTabs').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      f.tab = b.dataset.tab; $$('#evTabs button').forEach((x) => x.classList.toggle('on', x === b)); draw();
    });
    document.addEventListener('langchange', () => { grp.render(); draw(); });
    draw();
  }

  BA.ready(function () { events(); BA.pageReady = true; });
})();
