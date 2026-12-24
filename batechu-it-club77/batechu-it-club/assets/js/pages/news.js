/* pages/news.js — logic for news.html only */
(function () {
  'use strict';
  const BA = window.BA, { $, $$, D, esc } = BA;
  const { IC, isPast, seatsLeft, upcoming, hue, fmtLong, eventCard, avatar, memberCard, newsCard, projectCard, emptyState, chipGroup, RX, makeValidator, req, L, T, img, Store } = BA.ui;

  function news() {
    const f = { q: '', cat: 'all' };
    const grp = chipGroup($('#newsCats'), ['all', 'club', 'achievement', 'event', 'tips'], (k) => (k === 'all' ? L('All', 'الكل') : BA.label(k)), (k) => { f.cat = k; draw(); });
    const draw = () => {
      const list = [...D.news].sort((a, b) => b.date.localeCompare(a.date)).filter((n) => (f.cat === 'all' || n.cat === f.cat) && (!f.q || (n.title.en + n.title.ar + n.excerpt.en + n.excerpt.ar).toLowerCase().includes(f.q)));
      const feat = !f.q && f.cat === 'all' ? list[0] : null;
      $('#newsFeatured').innerHTML = feat ? `<article class="card feat spot reveal"><a class="feat-img" href="article.html?id=${feat.id}"><img src="${img(feat.img)}" alt="" style="object-position:${feat.pos}"></a>
        <div class="feat-body"><div class="meta-row"><span class="chip cat">${BA.label(feat.cat)}</span><time>${BA.fmtDate(feat.date)}</time></div><h2>${esc(T(feat.title))}</h2><p class="lead">${esc(T(feat.excerpt))}</p>
        <a class="btn btn-primary" href="article.html?id=${feat.id}">${L('Read the story', 'اقرأ الخبر')}</a></div></article>` : '';
      const rest = feat ? list.slice(1) : list;
      $('#newsGrid').innerHTML = rest.length || feat ? rest.map(newsCard).join('') : emptyState(L('No articles found.', 'لا توجد أخبار.'));
      BA.refresh();
    };
    $('#newsSearch').addEventListener('input', BA.debounce((e) => { f.q = e.target.value.trim().toLowerCase(); draw(); }, 120));
    document.addEventListener('langchange', () => { grp.render(); draw(); });
    draw();
  }

  BA.ready(function () { news(); BA.pageReady = true; });
})();
