/* ==========================================================
   store.js — data layer
   - localStorage by default
   - Firebase Firestore + Auth automatically when
     window.FIREBASE_CONFIG is filled (see firebase-config.js)
   ========================================================== */
(function () {
  'use strict';
  const PREFIX = 'ba:';
  const read = (k, d) => { try { const v = localStorage.getItem(PREFIX + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch (e) { /* storage full / blocked */ } };

  /* ---------- Firebase loader (lazy) ---------- */
  let fbPromise = null;
  function loadFirebase() {
    const cfg = window.FIREBASE_CONFIG;
    if (!cfg) return Promise.resolve(null);
    if (fbPromise) return fbPromise;
    const base = 'https://www.gstatic.com/firebasejs/10.12.2/';
    const load = (f) => new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = base + f; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
    fbPromise = load('firebase-app-compat.js')
      .then(() => Promise.all([load('firebase-firestore-compat.js'), load('firebase-auth-compat.js')]))
      .then(() => {
        if (!window.firebase.apps.length) window.firebase.initializeApp(cfg);
        return { db: window.firebase.firestore(), auth: window.firebase.auth() };
      })
      .catch((e) => { console.warn('Firebase unavailable, using localStorage', e); return null; });
    return fbPromise;
  }

  /* ---------- Collections ---------- */
  const uid = () => Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();

  async function add(collection, doc) {
    const item = Object.assign({ id: uid(), createdAt: new Date().toISOString() }, doc);
    const list = read(collection, []);
    list.push(item);
    write(collection, list);
    let cloud = false;
    const fb = await loadFirebase();
    if (fb) {
      try { await fb.db.collection(collection).doc(item.id).set(item); cloud = true; }
      catch (e) { console.warn('Firestore write failed', e); }
    }
    return { item, cloud };
  }
  const list = (collection) => read(collection, []);
  async function remove(collection, id) {
    write(collection, read(collection, []).filter((x) => x.id !== id));
    const fb = await loadFirebase();
    if (fb) { try { await fb.db.collection(collection).doc(id).delete(); } catch (e) { /* ignore */ } }
  }

  /* ---------- Auth ---------- */
  async function hash(str) {
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 5381; for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    return 'x' + (h >>> 0).toString(16); // fallback for non-secure (http) pages
  }
  const auth = {
    current: () => read('session', null),
    async signUp(name, email, password) {
      email = email.trim().toLowerCase();
      const fb = await loadFirebase();
      if (fb) {
        try {
          const cred = await fb.auth.createUserWithEmailAndPassword(email, password);
          await cred.user.updateProfile({ displayName: name });
          const s = { name, email, cloud: true }; write('session', s); return { ok: true, user: s };
        } catch (e) { return { ok: false, code: e.code === 'auth/email-already-in-use' ? 'exists' : 'error', message: e.message }; }
      }
      const users = read('users', []);
      if (users.some((u) => u.email === email)) return { ok: false, code: 'exists' };
      users.push({ name, email, pass: await hash(password) });
      write('users', users);
      const s = { name, email }; write('session', s); return { ok: true, user: s };
    },
    async signIn(email, password) {
      email = email.trim().toLowerCase();
      const fb = await loadFirebase();
      if (fb) {
        try {
          const cred = await fb.auth.signInWithEmailAndPassword(email, password);
          const s = { name: cred.user.displayName || email.split('@')[0], email, cloud: true };
          write('session', s); return { ok: true, user: s };
        } catch (e) { return { ok: false, code: 'bad', message: e.message }; }
      }
      const u = read('users', []).find((x) => x.email === email);
      if (!u || u.pass !== (await hash(password))) return { ok: false, code: 'bad' };
      const s = { name: u.name, email }; write('session', s); return { ok: true, user: s };
    },
    async signOut() {
      const fb = await loadFirebase();
      if (fb) { try { await fb.auth.signOut(); } catch (e) { /* ignore */ } }
      localStorage.removeItem(PREFIX + 'session');
    },
  };

  window.BAStore = { read, write, add, list, remove, auth, uid, firebaseEnabled: () => !!window.FIREBASE_CONFIG };
})();
