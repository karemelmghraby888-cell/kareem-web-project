/* pages/about.js — logic for about.html only */
(function () {
  'use strict';
  const BA = window.BA, { $, $$, D, esc } = BA;
  const { IC, isPast, seatsLeft, upcoming, hue, fmtLong, eventCard, avatar, memberCard, newsCard, projectCard, emptyState, chipGroup, RX, makeValidator, req, L, T, img, Store } = BA.ui;

  function about() {
    BA.render(() => {
      $('#timeline').innerHTML = D.timeline.map((x, i) => `<li class="tl-item reveal" style="--d:${i * 0.06}s"><span class="tl-dot"></span><div class="card"><small>${T(x.d)}</small><p>${T(x)}</p></div></li>`).join('');
      $('#aboutBoard').innerHTML = D.members.filter((m) => m.group === 'board').map(memberCard).join('');
      BA.refresh();
    });
  }

  BA.ready(function () { about(); BA.pageReady = true; });
})();
