/* pages/article.js — logic for article.html only */
(function () {
  'use strict';
  const BA = window.BA, { $, $$, D, esc } = BA;
  const { IC, isPast, seatsLeft, upcoming, hue, fmtLong, eventCard, avatar, memberCard, newsCard, projectCard, emptyState, chipGroup, RX, makeValidator, req, L, T, img, Store } = BA.ui;

  function article() {
    const n = D.news.find((x) => x.id === BA.param('id'));
    const root = $('#article');
    if (!n) { root.innerHTML = `<div class="container section">${emptyState(L('Article not found.', 'الخبر غير موجود.'))}<p class="center"><a class="btn btn-primary" href="news.html">${L('All news', 'كل الأخبار')}</a></p></div>`; return; }
    BA.render(() => {
      document.title = T(n.title) + ' · BATechU IT Club';
      root.innerHTML = `
      <section class="page-hero"><div class="container narrow"><nav class="crumbs"><a href="index.html">${L('Home', 'الرئيسية')}</a> / <a href="news.html">${L('News', 'الأخبار')}</a></nav>
        <div class="meta-row"><span class="chip cat">${BA.label(n.cat)}</span><time>${BA.fmtDate(n.date)}</time></div><h1>${esc(T(n.title))}</h1></div></section>
      <section class="section pull-up"><div class="container narrow">
        <figure class="art-fig reveal ${n.id === 'signbridge-press' ? 'tall' : ''}"><img src="${img(n.img)}" alt="" style="object-position:${n.pos}"></figure>
        <div class="prose reveal">${T(n.body).map((p) => `<p>${esc(p)}</p>`).join('')}
          ${n.link ? `<p><a class="btn btn-ghost" href="${n.link}" target="_blank" rel="noopener">${L('Read the original report', 'اقرأ التقرير الأصلي')} ${IC.ext}</a></p>` : ''}</div>
        <div class="share reveal"><button class="btn btn-ghost btn-sm" id="shareArt" type="button">${L('Copy link', 'انسخ الرابط')}</button></div>
      </div></section>
      <section class="section alt"><div class="container"><h2 class="sec-title">${L('More news', 'المزيد من الأخبار')}</h2>
        <div class="grid g3">${D.news.filter((x) => x.id !== n.id).slice(0, 3).map(newsCard).join('')}</div></div></section>`;
      $('#shareArt').onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(() => BA.toast(L('Link copied', 'تم نسخ الرابط')), () => BA.toast(location.href)); };
      BA.refresh();
    });
  }

  BA.ready(function () { article(); BA.pageReady = true; });
})();
