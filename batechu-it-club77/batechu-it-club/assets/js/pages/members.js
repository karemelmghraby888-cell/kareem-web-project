/* pages/members.js — logic for members.html only */
(function () {
  'use strict';
  const BA = window.BA, { $, $$, D, esc } = BA;
  const { IC, isPast, seatsLeft, upcoming, hue, fmtLong, eventCard, avatar, memberCard, newsCard, projectCard, emptyState, chipGroup, RX, makeValidator, req, L, T, img, Store } = BA.ui;

  function members() {
    const f = { q: '', g: 'all' };
    const grp = chipGroup($('#memGroups'), ['all', 'board', 'tech', 'creative'], (k) => (k === 'all' ? L('Everyone', 'الجميع') : BA.label(k)), (k) => { f.g = k; draw(); });
    const draw = () => {
      const list = D.members.filter((m) => (f.g === 'all' || m.group === f.g)
        && (!f.q || (m.name.en + m.name.ar + m.role.en + m.role.ar + m.skills.map((s) => s[0]).join(' ')).toLowerCase().includes(f.q)));
      $('#memCount').textContent = `${BA.num(list.length)} ${L('members', 'عضو')}`;
      $('#memGrid').innerHTML = list.length ? list.map(memberCard).join('') : emptyState(L('No member found.', 'لا يوجد أعضاء مطابقين.'));
      BA.refresh();
    };
    $('#memSearch').addEventListener('input', BA.debounce((e) => { f.q = e.target.value.trim().toLowerCase(); draw(); }, 120));
    document.addEventListener('langchange', () => { grp.render(); draw(); });
    if (D.members.length < 2) { const t = $('#memSearch').closest('.toolbar'); if (t) t.hidden = true; $('#memCount').hidden = true; }
    draw();
  }

  BA.ready(function () { members(); BA.pageReady = true; });
})();
