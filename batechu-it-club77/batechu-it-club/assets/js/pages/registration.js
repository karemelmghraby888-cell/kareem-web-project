/* pages/registration.js — logic for registration.html only */
(function () {
  'use strict';
  const BA = window.BA, { $, $$, D, esc } = BA;
  const { IC, isPast, seatsLeft, upcoming, hue, fmtLong, eventCard, avatar, memberCard, newsCard, projectCard, emptyState, chipGroup, RX, makeValidator, req, L, T, img, Store } = BA.ui;

  function registration() {
    const form = $('#regForm'), sel = $('#regEvent');
    const fill = () => {
      const cur = sel.value || BA.param('event') || '';
      sel.innerHTML = `<option value="">${L('Choose an event…', 'اختر فعالية…')}</option>` +
        upcoming().map((e) => `<option value="${e.id}" ${seatsLeft(e) ? '' : 'disabled'}>${esc(T(e.title))} — ${BA.fmtDate(e.date)}${seatsLeft(e) ? '' : ' (' + L('full', 'مكتمل') + ')'}</option>`).join('');
      sel.value = cur;
      summary();
    };
    const summary = () => {
      const e = D.events.find((x) => x.id === sel.value), box = $('#regSummary');
      if (!e) { box.innerHTML = `<div class="reg-empty">${IC.cal}<p>${L('Pick an event to see its details here.', 'اختر فعالية لتظهر تفاصيلها هنا.')}</p></div>`; return; }
      const left = seatsLeft(e), pct = Math.round(((e.seats - left) / e.seats) * 100);
      box.innerHTML = `<img src="${img(e.img)}" alt=""><div class="pad"><span class="chip cat">${BA.label(e.cat)}</span><h3>${esc(T(e.title))}</h3>
        <p class="meta">${IC.cal}<span>${fmtLong(e.date)}</span></p><p class="meta">${IC.pin}<span>${esc(T(e.loc))}</span></p>
        <div class="seats"><div class="bar-track"><i style="width:${pct}%"></i></div><small>${BA.num(left)} ${L('seats left', 'مقعد متبقي')}</small></div></div>`;
    };
    sel.addEventListener('change', summary);

    const v = makeValidator(form, {
      event: [req('Please choose an event', 'من فضلك اختر فعالية')],
      fullName: [req('Please enter your full name', 'من فضلك أدخل اسمك الكامل'), [(x) => RX.name.test(x), 'Use letters only (at least 3 characters)', 'استخدم حروفًا فقط (3 أحرف على الأقل)']],
      studentId: [req('Student ID is required', 'الرقم الجامعي مطلوب'), [(x) => RX.sid.test(x), 'Student ID must be 6–10 digits', 'الرقم الجامعي من 6 إلى 10 أرقام']],
      email: [req('Email is required', 'البريد الإلكتروني مطلوب'), [(x) => RX.email.test(x), 'Enter a valid email address', 'أدخل بريدًا إلكترونيًا صحيحًا']],
      phone: [req('Phone number is required', 'رقم الهاتف مطلوب'), [(x) => RX.phone.test(x.replace(/[\s-]/g, '')), 'Enter a valid Egyptian mobile (e.g. 01012345678)', 'أدخل رقم موبايل مصري صحيح (مثال 01012345678)']],
      level: [req('Choose your level', 'اختر فرقتك')],
      dept: [req('Choose your department', 'اختر قسمك')],
      agree: [[(x) => x === true, 'You must accept the club rules', 'يجب الموافقة على قواعد النادي']],
    });

    const mine = () => {
      const regs = Store.list('registrations').slice().reverse(), box = $('#myRegs');
      $('#myRegsWrap').hidden = !regs.length;
      box.innerHTML = regs.map((r) => {
        const e = D.events.find((x) => x.id === r.eventId); if (!e) return '';
        return `<li class="reg-row"><div><b>${esc(T(e.title))}</b><small>${BA.fmtDate(e.date)} · ${esc(r.fullName)} · <code>${esc(r.id)}</code></small></div>
          <div class="row-actions"><button class="btn btn-ghost btn-sm" data-ticket="${r.id}" type="button">${L('Ticket', 'التذكرة')}</button><button class="btn btn-ghost btn-sm danger" data-cancel="${r.id}" type="button">${L('Cancel', 'إلغاء')}</button></div></li>`;
      }).join('');
    };

    function ticket(r) {
      const e = D.events.find((x) => x.id === r.eventId);
      $('#ticketBox').innerHTML = `<div class="ticket">
        <div class="t-main"><small>BATechU IT Club</small><h3>${esc(T(e.title))}</h3>
          <div class="t-grid"><div><small>${L('Name', 'الاسم')}</small><b>${esc(r.fullName)}</b></div><div><small>${L('Date', 'التاريخ')}</small><b>${BA.fmtDate(e.date)}</b></div>
          <div><small>${L('Place', 'المكان')}</small><b>${esc(T(e.loc))}</b></div><div><small>${L('Time', 'الوقت')}</small><b>${esc(e.time)}</b></div></div></div>
        <div class="t-stub"><div class="barcode">${BA.barcode(r.id)}</div><code>${esc(r.id)}</code></div></div>`;
      $('#addCalReg').onclick = () => BA.downloadICS(e);
    }
    function showSuccess(r, cloud) {
      form.hidden = true; $('#regSuccess').hidden = false; $('#regSide').hidden = true;
      $('#cloudNote').textContent = cloud ? L('Saved to the cloud (Firebase).', 'تم الحفظ على السحابة (Firebase).') : L('Saved on this device.', 'تم الحفظ على هذا الجهاز.');
      ticket(r); BA.confetti(); window.scrollTo({ top: 0, behavior: BA.RM ? 'auto' : 'smooth' });
    }

    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (!v.all()) { BA.toast(L('Please fix the highlighted fields', 'من فضلك صحّح الحقول المظللة'), 'err'); return; }
      const data = Object.fromEntries(new FormData(form).entries());
      const e = D.events.find((x) => x.id === data.event);
      if (!seatsLeft(e)) { BA.toast(L('Sorry, this event is full', 'عذرًا، اكتمل العدد'), 'err'); return; }
      if (Store.list('registrations').some((r) => r.eventId === data.event && r.email.toLowerCase() === data.email.toLowerCase())) { BA.toast(L('This email is already registered for the event', 'هذا البريد مسجّل بالفعل في الفعالية'), 'err'); return; }
      const btn = $('button[type=submit]', form); btn.disabled = true; btn.classList.add('loading');
      const { item, cloud } = await Store.add('registrations', {
        eventId: data.event, fullName: data.fullName.trim(), studentId: data.studentId, email: data.email.trim(), phone: data.phone,
        level: data.level, dept: data.dept, experience: data.experience, laptop: !!data.laptop, notes: (data.notes || '').trim(),
      });
      btn.disabled = false; btn.classList.remove('loading');
      showSuccess(item, cloud); mine(); fill();
    });
    $('#regAgain').addEventListener('click', () => { form.reset(); v.reset(); form.hidden = false; $('#regSuccess').hidden = true; $('#regSide').hidden = false; sel.value = ''; summary(); window.scrollTo({ top: 0 }); });
    $('#printTicket').addEventListener('click', () => window.print());
    $('#myRegs').addEventListener('click', async (e) => {
      const t = e.target.closest('[data-ticket]'), c = e.target.closest('[data-cancel]');
      if (t) { const r = Store.list('registrations').find((x) => x.id === t.dataset.ticket); if (r) { form.hidden = true; $('#regSuccess').hidden = false; $('#regSide').hidden = true; $('#cloudNote').textContent = ''; ticket(r); window.scrollTo({ top: 0 }); } }
      if (c) { await Store.remove('registrations', c.dataset.cancel); BA.toast(L('Registration cancelled', 'تم إلغاء التسجيل')); mine(); fill(); }
    });
    const s = Store.auth.current();
    if (s) { form.elements.fullName.value = s.name; form.elements.email.value = s.email; }
    document.addEventListener('langchange', () => { fill(); mine(); });
    fill(); mine();
  }

  BA.ready(function () { registration(); BA.pageReady = true; });
})();
