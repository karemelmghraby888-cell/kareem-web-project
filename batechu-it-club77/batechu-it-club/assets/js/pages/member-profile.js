/* pages/member-profile.js — logic for member-profile.html only */
(function () {
  'use strict';
  const BA = window.BA, { $, $$, D, esc } = BA;
  const { IC, isPast, seatsLeft, upcoming, hue, fmtLong, eventCard, avatar, memberCard, newsCard, projectCard, emptyState, chipGroup, RX, makeValidator, req, L, T, img, Store } = BA.ui;

  function memberProfile() {
    const m = D.members.find((x) => x.id === BA.param('id'));
    const others = m ? D.members.filter((x) => x.id !== m.id && x.group === m.group).slice(0, 4) : [];
    const root = $('#profile');
    if (!m) { root.innerHTML = `<div class="container section">${emptyState(L('Member not found.', 'العضو غير موجود.'))}<p class="center"><a class="btn btn-primary" href="members.html">${L('All members', 'كل الأعضاء')}</a></p></div>`; return; }
    BA.render(() => {
      document.title = T(m.name) + ' · BATechU IT Club';
      const projs = D.projects.filter((p) => p.team.includes(m.id));
      root.innerHTML = `
      <section class="page-hero"><div class="container"><nav class="crumbs"><a href="index.html">${L('Home', 'الرئيسية')}</a> / <a href="members.html">${L('Members', 'الأعضاء')}</a> / <span>${esc(T(m.name))}</span></nav></div></section>
      <section class="section pull-up"><div class="container profile-grid">
        <div class="card pad center profile-card reveal">${avatar(m, true)}<h1>${esc(T(m.name))}</h1><p class="role">${esc(T(m.role))}</p>
          <div class="chips center-chips"><span class="chip cat">${BA.label(m.group)}</span><span class="chip">${L('Level', 'المستوى')} ${BA.num(m.level)}</span></div>
          <div class="social"><a href="${m.links.github}" aria-label="GitHub">GH</a><a href="${m.links.linkedin}" aria-label="LinkedIn">in</a><a href="${m.links.email}" aria-label="Email">@</a></div></div>
        <div>
          <div class="card pad reveal"><h2>${L('About', 'نبذة')}</h2><p class="lead">${esc(T(m.bio))}</p></div>
          <div class="card pad reveal"><h2>${L('Skills', 'المهارات')}</h2>
            ${m.skills.map((s) => `<div class="skill"><div class="skill-head"><span>${esc(s[0])}</span><b>${BA.num(s[1])}%</b></div><div class="bar-track"><i class="bar" data-w="${s[1]}"></i></div></div>`).join('')}</div>
          ${projs.length ? `<div class="card pad reveal"><h2>${L('Projects', 'المشاريع')}</h2><ul class="plain">${projs.map((p) => `<li><a href="projects.html#${p.id}">${esc(T(p.title))}</a> <span class="chip">${BA.label(p.cat)}</span></li>`).join('')}</ul></div>` : ''}
        </div>
      </div></section>
      ${others.length ? `      <section class="section alt"><div class="container"><h2 class="sec-title">${L('Meet more of the team', 'تعرّف على باقي الفريق')}</h2>
        <div class="grid g4">${others.map(memberCard).join('')}</div></div></section>` : ''}`;
      BA.refresh();
    });
  }

  BA.ready(function () { memberProfile(); BA.pageReady = true; });
})();
