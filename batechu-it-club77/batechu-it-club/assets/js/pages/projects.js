/* pages/projects.js — logic for projects.html only */
(function () {
  'use strict';
  const BA = window.BA, { $, $$, D, esc } = BA;
  const { IC, isPast, seatsLeft, upcoming, hue, fmtLong, eventCard, avatar, memberCard, newsCard, projectCard, emptyState, chipGroup, RX, makeValidator, req, L, T, img, Store } = BA.ui;

  function projects() {
    const f = { cat: 'all' }, dlg = $('#projDlg');
    const grp = chipGroup($('#projCats'), ['all', 'ai', 'web', 'network', 'security'], (k) => (k === 'all' ? L('All', 'الكل') : BA.label(k)), (k) => { f.cat = k; draw(); });
    const draw = () => {
      const list = D.projects.filter((p) => f.cat === 'all' || p.cat === f.cat);
      $('#projGrid').innerHTML = list.length ? list.map(projectCard).join('') : emptyState(L('No projects in this category yet.', 'لا توجد مشاريع في هذا التصنيف بعد.'));
      BA.refresh();
    };

    /* ---------- featured: SignBridge showcase ---------- */
    function featured() {
      const p = D.projects.find((x) => x.id === 'signbridge'); const box = $('#signFeature'); if (!p || !box) return;
      const list = () => p.photos.map((ph) => ({ src: img(ph.src), cap: T(ph.cap) }));
      box.innerHTML = `<div class="container">
        <div class="sf-grid">
          <figure class="sf-photo reveal"><img src="${img(p.photos[0].src)}" alt="${esc(T(p.photos[0].cap))}" data-pi="0"><span class="proj-stamp">${esc(T(p.stamp))}</span></figure>
          <div class="sf-text reveal" style="--d:.1s">
            <span class="eyebrow">${L('Featured project', 'المشروع المميز')}</span>
            <h2>SignBridge</h2>
            <p class="lead">${L('A smart portable system that breaks the communication barrier between deaf and mute people and everyone else — in real time, with no human interpreter.', 'نظام ذكي ومحمول بيكسر حاجز التواصل بين الصم والبكم وباقي أفراد المجتمع — في الوقت الفعلي ومن غير مترجم بشري.')}</p>
            <div class="sf-steps">
              <div class="card pad spot"><b>1</b><h4>${L('Sign → Voice', 'الإشارة ← صوت')}</h4><p>${L('The camera reads Arabic sign language with MediaPipe hand tracking, and the system speaks the words out loud.', 'الكاميرا بتقرأ لغة الإشارة العربية بتتبّع اليد من MediaPipe، والنظام بينطق الكلمات بصوت مسموع.')}</p></div>
              <div class="card pad spot"><b>2</b><h4>${L('Voice → Text', 'الصوت ← نص')}</h4><p>${L('A microphone listens to the conversation and shows it as clean text on the touchscreen for the deaf person.', 'ميكروفون بيسمع الحوار وبيعرضه كنص واضح على الشاشة اللمس للشخص الأصم.')}</p></div>
              <div class="card pad spot"><b>3</b><h4>${L('Two-way, in real time', 'اتجاهين وفي لحظتها')}</h4><p>${L('Low-latency audio caching keeps the dialogue smooth, and the whole system is embedded in one small portable box.', 'تخزين الصوت منخفض التأخير بيخلّي الحوار سلس، والنظام كله مدمج في صندوق صغير محمول.')}</p></div>
            </div>
            <div class="chips">${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
          </div>
        </div>
        <div class="sf-media">
          <figure class="sf-video reveal"><video controls playsinline preload="metadata" poster="${img(p.videoPoster)}" src="${p.video}"></video><figcaption>${L('The device working', 'الجهاز أثناء التشغيل')}</figcaption></figure>
          <div class="sf-thumbs reveal" style="--d:.08s">${p.photos.map((ph, i) => `<button type="button" data-pi="${i}" aria-label="${esc(T(ph.cap))}"><img src="${img(ph.src)}" alt="${esc(T(ph.cap))}"></button>`).join('')}</div>
        </div></div>`;
      box.onclick = (e) => { const t = e.target.closest('[data-pi]'); if (t) BA.ui.lightbox.open(list(), +t.dataset.pi); };
      BA.refresh();
    }
    function open(id) {
      const p = D.projects.find((x) => x.id === id); if (!p) return;
      $('#projDlgBody').innerHTML = `<div class="dlg-photo"><img class="dlg-img" src="${img(p.img)}" alt="" style="object-position:${p.pos}">${p.stamp ? `<span class="proj-stamp">${esc(T(p.stamp))}</span>` : ''}</div>
        <div class="pad"><div class="meta-row"><span class="chip cat">${BA.label(p.cat)}</span><span class="chip status ${p.status}">${BA.label(p.status)}</span></div>
        <h2>${esc(T(p.title))}</h2><p class="lead">${esc(T(p.desc))}</p>
        <h4>${L('Tech stack', 'التقنيات')}</h4><div class="chips">${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
        ${p.team.length ? `<h4>${L('Team', 'الفريق')}</h4>` : ''}<div class="team-row">${p.team.map((id2) => { const m = D.members.find((x) => x.id === id2); return m ? `<a class="team-mini" href="member-profile.html?id=${m.id}">${avatar(m)}<span>${esc(T(m.name))}</span></a>` : ''; }).join('')}</div></div>`;
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
      history.replaceState(null, '', '#' + id);
    }
    $('#projGrid').addEventListener('click', (e) => {
      const ph = e.target.closest('.proj-img img');
      if (ph) { const pr = D.projects.find((x) => x.id === ph.closest('.proj-card').id); BA.ui.lightbox.open([{ src: ph.src, cap: pr ? T(pr.title) + (pr.stamp ? ' · ' + T(pr.stamp) : '') : '' }], 0); return; } const b = e.target.closest('[data-open]'); if (b) open(b.dataset.open); });
    $('#projClose').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => history.replaceState(null, '', location.pathname));
    document.addEventListener('langchange', () => { grp.render(); draw(); if (dlg.open) open((location.hash || '').slice(1)); });
    draw(); featured();
    document.addEventListener('langchange', featured);
    if (location.hash) { const id = location.hash.slice(1); const el = document.getElementById(id); if (el) setTimeout(() => { el.scrollIntoView({ block: 'center' }); el.classList.add('flash'); }, 300); }
  }

  BA.ready(function () { projects(); BA.pageReady = true; });
})();
