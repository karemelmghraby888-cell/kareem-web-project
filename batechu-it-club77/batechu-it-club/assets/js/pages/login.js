/* pages/login.js — logic for login.html only */
(function () {
  'use strict';
  const BA = window.BA, { $, $$, D, esc } = BA;
  const { IC, isPast, seatsLeft, upcoming, hue, fmtLong, eventCard, avatar, memberCard, newsCard, projectCard, emptyState, chipGroup, RX, makeValidator, req, L, T, img, Store } = BA.ui;

  function login() {
    const panels = { in: $('#formIn'), up: $('#formUp') };
    const tabs = $$('#authTabs button');
    const setTab = (k) => { tabs.forEach((t) => t.classList.toggle('on', t.dataset.tab === k)); Object.entries(panels).forEach(([n, p]) => { p.hidden = n !== k; }); };
    $('#authTabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setTab(b.dataset.tab); });
    $$('[data-toggle-pw]').forEach((b) => b.addEventListener('click', () => { const i = b.parentElement.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; b.classList.toggle('on', i.type === 'text'); }));

    const vIn = makeValidator(panels.in, {
      email: [req('Email is required', 'البريد الإلكتروني مطلوب'), [(x) => RX.email.test(x), 'Enter a valid email address', 'أدخل بريدًا إلكترونيًا صحيحًا']],
      password: [req('Password is required', 'كلمة المرور مطلوبة')],
    });
    const vUp = makeValidator(panels.up, {
      name: [req('Please enter your name', 'من فضلك أدخل اسمك'), [(x) => RX.name.test(x), 'Use letters only', 'استخدم حروفًا فقط']],
      email: [req('Email is required', 'البريد الإلكتروني مطلوب'), [(x) => RX.email.test(x), 'Enter a valid email address', 'أدخل بريدًا إلكترونيًا صحيحًا']],
      password: [req('Choose a password', 'اختر كلمة مرور'), [(x) => x.length >= 8, 'At least 8 characters', '8 أحرف على الأقل'], [(x) => /\d/.test(x) && /[A-Za-z\u0600-\u06FF]/.test(x), 'Use letters and numbers', 'استخدم حروفًا وأرقامًا']],
      confirm: [req('Repeat your password', 'أعد كتابة كلمة المرور'), [(x, f) => x === f.elements.password.value, 'Passwords do not match', 'كلمتا المرور غير متطابقتين']],
    });
    /* password strength meter */
    const meter = $('#pwMeter'), mlabel = $('#pwLabel');
    panels.up.elements.password.addEventListener('input', (e) => {
      const p = e.target.value; let s = 0;
      if (p.length >= 8) s++; if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++; if (/\d/.test(p)) s++; if (/[^\w\s]/.test(p) || p.length >= 14) s++;
      meter.dataset.s = p ? s : 0;
      mlabel.textContent = p ? [L('Weak', 'ضعيفة'), L('Weak', 'ضعيفة'), L('Fair', 'متوسطة'), L('Good', 'جيدة'), L('Strong', 'قوية')][s] : '';
    });

    const account = $('#account');
    const renderAccount = () => {
      const s = Store.auth.current();
      account.hidden = !s; $('#authCard').hidden = !!s;
      if (s) {
        $('#accName').textContent = s.name; $('#accEmail').textContent = s.email; $('#accAvatar').textContent = s.name.trim().charAt(0).toUpperCase();
        $('#accRegs').textContent = BA.num(Store.list('registrations').length);
      }
      BA.renderUser();
    };
    const errBox = (box, m) => { box.textContent = m || ''; box.hidden = !m; };
    panels.in.addEventListener('submit', async (e) => {
      e.preventDefault(); errBox($('#errIn'), '');
      if (!vIn.all()) return;
      const r = await Store.auth.signIn(panels.in.elements.email.value, panels.in.elements.password.value);
      if (!r.ok) return errBox($('#errIn'), L('Wrong email or password.', 'البريد أو كلمة المرور غير صحيحة.'));
      BA.toast(L('Welcome back, ', 'أهلًا بعودتك يا ') + r.user.name); renderAccount();
    });
    panels.up.addEventListener('submit', async (e) => {
      e.preventDefault(); errBox($('#errUp'), '');
      if (!vUp.all()) return;
      const r = await Store.auth.signUp(panels.up.elements.name.value.trim(), panels.up.elements.email.value, panels.up.elements.password.value);
      if (!r.ok) return errBox($('#errUp'), r.code === 'exists' ? L('This email already has an account.', 'هذا البريد لديه حساب بالفعل.') : L('Could not create the account. Try again.', 'تعذّر إنشاء الحساب. حاول مرة أخرى.'));
      BA.toast(L('Account created. Welcome!', 'تم إنشاء الحساب. أهلًا بك!')); BA.confetti(); renderAccount();
    });
    $('#logout').addEventListener('click', async () => { await Store.auth.signOut(); BA.toast(L('Signed out', 'تم تسجيل الخروج')); renderAccount(); setTab('in'); });
    $('#fbNote').hidden = !Store.firebaseEnabled();
    renderAccount(); setTab('in');
  }

  BA.ready(function () { login(); BA.pageReady = true; });
})();
