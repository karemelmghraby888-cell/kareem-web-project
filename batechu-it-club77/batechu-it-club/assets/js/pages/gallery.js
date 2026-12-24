/* pages/gallery.js — logic for gallery.html only */
(function () {
  'use strict';
  const BA = window.BA, { $, $$, D, esc } = BA;
  const { IC, isPast, seatsLeft, upcoming, hue, fmtLong, eventCard, avatar, memberCard, newsCard, projectCard, emptyState, chipGroup, RX, makeValidator, req, L, T, img, Store } = BA.ui;

  function gallery() {
    const f = { cat: 'all' };
    let shown = [], idx = 0;
    const grp = chipGroup($('#galCats'), ['all', 'campus', 'buildings', 'people'], (k) => (k === 'all' ? L('All', 'الكل') : BA.label(k)), (k) => { f.cat = k; draw(); });
    const draw = () => {
      shown = D.gallery.filter((g) => f.cat === 'all' || g.cat === f.cat);
      $('#galGrid').innerHTML = shown.map((g, i) => `<figure class="g-item reveal spot" style="--d:${(i % 4) * 0.06}s"><button type="button" data-i="${i}" aria-label="${esc(T(g.cap))}"><img src="${img(g.src)}" alt="${esc(T(g.cap))}"><figcaption>${esc(T(g.cap))}</figcaption></button></figure>`).join('');
      BA.refresh();
    };
    const open = (i) => BA.ui.lightbox.open(shown.map((s) => ({ src: img(s.src), cap: T(s.cap) })), i);
    $('#galGrid').addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (b) open(+b.dataset.i); });
    document.addEventListener('langchange', () => { grp.render(); draw(); });
    draw();
  }

  BA.ready(function () { gallery(); BA.pageReady = true; });
})();
