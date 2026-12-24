/* pages/contact.js — logic for contact.html only */
(function () {
  'use strict';
  const BA = window.BA, { $, $$, D, esc } = BA;
  const { IC, isPast, seatsLeft, upcoming, hue, fmtLong, eventCard, avatar, memberCard, newsCard, projectCard, emptyState, chipGroup, RX, makeValidator, req, L, T, img, Store } = BA.ui;

  function contact() {
    const form = $('#contactForm');
    const v = makeValidator(form, {
      name: [req('Please enter your name', 'من فضلك أدخل اسمك'), [(x) => x.length >= 3, 'Name is too short', 'الاسم قصير جدًا']],
      email: [req('Email is required', 'البريد الإلكتروني مطلوب'), [(x) => RX.email.test(x), 'Enter a valid email address', 'أدخل بريدًا إلكترونيًا صحيحًا']],
      subject: [req('Choose a subject', 'اختر الموضوع')],
      message: [req('Write a short message', 'اكتب رسالة قصيرة'), [(x) => x.length >= 10, 'Message must be at least 10 characters', 'الرسالة 10 أحرف على الأقل']],
    });
    const counter = $('#msgCount'), msg = form.elements.message;
    msg.addEventListener('input', () => { counter.textContent = `${msg.value.length} / 500`; });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!v.all()) { BA.toast(L('Please fix the highlighted fields', 'من فضلك صحّح الحقول المظللة'), 'err'); return; }
      const btn = $('button[type=submit]', form); btn.disabled = true; btn.classList.add('loading');
      await Store.add('messages', { name: form.elements.name.value.trim(), email: form.elements.email.value.trim(), subject: form.elements.subject.value, message: msg.value.trim() });
      btn.disabled = false; btn.classList.remove('loading');
      form.hidden = true; $('#contactDone').hidden = false; BA.confetti();
    });
    $('#contactAgain').addEventListener('click', () => { form.reset(); v.reset(); counter.textContent = '0 / 500'; form.hidden = false; $('#contactDone').hidden = true; });
    BA.render(() => {
      $('#faq').innerHTML = D.faqs.map((x, i) => `<details class="faq-item reveal" style="--d:${i * 0.05}s"><summary>${esc(T(x.q))}</summary><p>${esc(T(x.a))}</p></details>`).join('');
      BA.refresh();
    });
  }

  BA.ready(function () { contact(); BA.pageReady = true; });
})();
