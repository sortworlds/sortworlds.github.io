/* Çevrimiçi profil + haftalık sıralama.
 * Firebase web SDK'sı (www/vendor/firebase) sadece ilk ihtiyaç olduğunda yüklenir: oyunun açılışı yavaşlamaz.
 * Yapılandırma: www/online-config.js -> window.ONLINE_CONFIG = { apiKey, authDomain, projectId, appId }.
 * Yapılandırma yoksa Online.enabled=false olur ve arayüz hiç gösterilmez.
 * Tarayıcı testi için ?mock=1: sahte, bellekte çalışan bir sunucu kullanılır.
 *
 * Firestore yapısı (kurallar: firestore.rules):
 *   names/{kucukharfAd}            { uid }                                  ad benzersizliği
 *   players/{uid}                  { name, country, total, t }
 *   weeks/{haftaId}/scores/{uid}   { name, score, country, t }               haftaId = o haftanın pazartesisi (UTC) YYYYMMDD
 *   reports/{otomatik}             { target, name, by, t }
 */
(function () {
  const MOCK = /[?&]mock=1/.test(location.search) || window.ONLINE_MOCK;
  const CFG = window.ONLINE_CONFIG && window.ONLINE_CONFIG.apiKey ? window.ONLINE_CONFIG : null;

  // ---- hafta ----
  function weekStart(d) { const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())); const wd = (t.getUTCDay() + 6) % 7; t.setUTCDate(t.getUTCDate() - wd); return t; }
  function weekId(d) { const s = weekStart(d || new Date()); return s.getUTCFullYear() + String(s.getUTCMonth() + 1).padStart(2, '0') + String(s.getUTCDate()).padStart(2, '0'); }
  function msToReset(d) { const n = d || new Date(); const s = weekStart(n); s.setUTCDate(s.getUTCDate() + 7); return s - n; }

  // ---- ad kontrolü ----
  // Küçük, çok dilli bir engel listesi (kısaltılmış kökler). Asıl güvence "Bildir" + elle kaldırma.
  const BAD = ['fuck', 'shit', 'bitch', 'cunt', 'pussy', 'nigg', 'fagg', 'whore', 'slut', 'rape', 'nazi', 'hitler', 'porn', 'sex',
    'amk', 'amın', 'amina', 'orospu', 'oruspu', 'piç', 'sikiş', 'sikis', 'siktir', 'sikerim', 'sikik', 'yarrak', 'yarak', 'pezevenk', 'kahpe', 'ibne', 'gavat', 'kaltak', 'amcık', 'amcik',
    'puta', 'mierda', 'cabron', 'cabrón', 'coño', 'pendejo', 'joder', 'gilipollas', 'maricon', 'maricón', 'verga', 'caralho', 'porra', 'buceta', 'viado', 'foder',
    'scheiß', 'scheiss', 'fotze', 'hure', 'wichser', 'arschloch', 'schwuchtel', 'merde', 'putain', 'salope', 'connard', 'encul',
    'cazzo', 'stronzo', 'troia', 'vaffanculo', 'frocio', 'puttana', 'figa', 'ちんこ', 'まんこ', 'セックス', 'くそ', 'しね', '死ね', 'admin', 'moderator', 'sortworlds'];
  function norm(s) { return s.toLowerCase().replace(/[0@]/g, 'o').replace(/[1!|]/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/[5$]/g, 's').replace(/[._\-]/g, ''); }
  function checkName(raw) {
    const n = (raw || '').trim();
    if (n.length < 3 || n.length > 16) return 'errShort';
    if (!/^[\p{L}\p{N}_.\-]+$/u.test(n)) return 'errChars';
    const a = norm(n);
    if (BAD.some((w) => a.includes(norm(w)) || n.toLowerCase().includes(w))) return 'errBad';
    return null;
  }

  // ---- sahte sunucu (test) ----
  function mockBackend() {
    const names = {}, players = {}, weeks = {}, reports = [];
    const wk = weekId();
    weeks[wk] = {};
    ['Luna', 'Kenji', 'Mehmet_34', 'Sofia', 'Marco', 'Ana.Rio', 'Lukas', 'Chloé', 'Haruka', 'Emre', 'Lucas', 'Giulia'].forEach((n, i) => {
      const uid = 'bot' + i; names[n.toLowerCase()] = { uid }; players[uid] = { name: n, country: 'XX', total: 0 };
      weeks[wk][uid] = { name: n, score: 9000 - i * 650, country: 'XX' };
    });
    const uid = 'me_' + Math.random().toString(36).slice(2, 8);
    const delay = (v) => new Promise((r) => setTimeout(() => r(v), 120));
    return {
      uid,
      async nameFree(n) { return delay(!names[n.toLowerCase()]); },
      async create(name, country, total) { if (names[name.toLowerCase()]) throw Object.assign(new Error('taken'), { code: 'taken' }); names[name.toLowerCase()] = { uid }; players[uid] = { name, country, total }; return delay(true); },
      async setTotal(total) { if (players[uid]) players[uid].total = total; return delay(true); },
      async submit(w, name, score, country) { (weeks[w] = weeks[w] || {})[uid] = { name, score, country }; return delay(true); },
      async top(w, n) { const a = Object.entries(weeks[w] || {}).map(([id, d]) => Object.assign({ uid: id }, d)).sort((x, y) => y.score - x.score).slice(0, n); return delay(a); },
      async above(w, score) { return delay(Object.values(weeks[w] || {}).filter((d) => d.score > score).length); },
      async report(target, name) { reports.push({ target, name }); window.__reports = reports; return delay(true); },
      async remove(name, wks) { delete names[name.toLowerCase()]; delete players[uid]; (wks || []).forEach((w) => { if (weeks[w]) delete weeks[w][uid]; }); return delay(true); },
    };
  }

  // ---- Firebase ----
  let fb = null; // modüller + app bir kez kurulur; profil silinince sadece yeni anonim oturum açılır
  async function firebaseBackend() {
    const base = './vendor/firebase/';
    let stage = 'load';
    try {
      if (!fb) {
        const [A, U, F] = await Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')]);
        stage = 'init';
        const app = A.initializeApp(CFG);
        // initializeAuth + indexedDB: Capacitor WebView'de getAuth()'un popup/redirect hazırlığı takılabildiği için.
        const auth = U.initializeAuth(app, { persistence: [U.indexedDBLocalPersistence, U.inMemoryPersistence] });
        // WKWebView'de WebChannel akışı takılabiliyor: uzun yoklamayı zorla.
        const db = F.initializeFirestore(app, { experimentalForceLongPolling: true });
        fb = { A, U, F, auth, db };
      }
      const { A, U, F, auth, db } = fb;
      stage = 'auth';
      await withTimeout(auth.authStateReady(), 8000);
      if (!auth.currentUser) await withTimeout(U.signInAnonymously(auth), 10000);
      return fbApi(A, U, F, auth, db);
    } catch (e) { window.Online.lastErr = stage + ':' + ((e && (e.code || e.message)) || e); throw Object.assign(e || {}, { code: 'net', st: 1 }); }
  }
  function fbApi(A, U, F, auth, db) {
    const uid = auth.currentUser.uid;
    const ts = F.serverTimestamp;
    return {
      uid,
      async nameFree(n) { const s = await F.getDoc(F.doc(db, 'names', n.toLowerCase())); return !s.exists() || s.data().uid === uid; },
      async create(name, country, total) {
        await F.runTransaction(db, async (tr) => {
          const ref = F.doc(db, 'names', name.toLowerCase());
          const s = await tr.get(ref);
          if (s.exists() && s.data().uid !== uid) throw Object.assign(new Error('taken'), { code: 'taken' });
          tr.set(ref, { uid });
          tr.set(F.doc(db, 'players', uid), { name, country, total, t: ts() });
        });
      },
      async setTotal(total) { await F.updateDoc(F.doc(db, 'players', uid), { total, t: ts() }); },
      async submit(w, name, score, country) { await F.setDoc(F.doc(db, 'weeks', w, 'scores', uid), { name, score, country, t: ts() }); },
      async top(w, n) { const q = F.query(F.collection(db, 'weeks', w, 'scores'), F.orderBy('score', 'desc'), F.limit(n)); const s = await F.getDocs(q); return s.docs.map((d) => Object.assign({ uid: d.id }, d.data())); },
      async above(w, score) { const q = F.query(F.collection(db, 'weeks', w, 'scores'), F.where('score', '>', score)); const s = await F.getCountFromServer(q); return s.data().count; },
      async report(target, name) { await F.addDoc(F.collection(db, 'reports'), { target, name, by: uid, t: ts() }); },
      async remove(name, wks) {
        const b = F.writeBatch(db);
        (wks || []).forEach((w) => b.delete(F.doc(db, 'weeks', w, 'scores', uid)));
        b.delete(F.doc(db, 'players', uid));
        if (name) b.delete(F.doc(db, 'names', name.toLowerCase()));
        await b.commit();
        try { await U.deleteUser(auth.currentUser); } catch (e) { /* oturum eskiyse silinemeyebilir; veriler zaten silindi */ }
      },
    };
  }

  let be = null, beP = null;
  function resetBackend() { be = null; beP = null; }
  function backend() {
    if (be) return Promise.resolve(be);
    if (!beP) beP = (MOCK ? Promise.resolve(mockBackend()) : firebaseBackend()).then((b) => (be = b)).catch((e) => { beP = null; throw e; });
    return beP;
  }
  function withTimeout(p, ms) { return Promise.race([p, new Promise((_, r) => setTimeout(() => r(Object.assign(new Error('timeout'), { code: 'net' })), ms || 12000))]).catch((e) => { if (e && !e.st && e.code !== 'taken') window.Online.lastErr = 'db:' + (e.code === 'net' ? 'timeout' : (e.code || e.message)); throw e; }); }

  function country() { const l = (navigator.languages && navigator.languages[0]) || navigator.language || ''; const m = l.match(/[-_]([A-Za-z]{2})\b/); return m ? m[1].toUpperCase() : 'XX'; }

  window.Online = {
    enabled: !!(CFG || MOCK),
    weekId, msToReset, checkName, country,
    ready: () => withTimeout(backend()),
    nameFree: (n) => withTimeout(backend().then((b) => b.nameFree(n))),
    create: (n, total) => withTimeout(backend().then((b) => b.create(n, country(), total))),
    setTotal: (t) => withTimeout(backend().then((b) => b.setTotal(t))),
    submit: (w, n, s) => withTimeout(backend().then((b) => b.submit(w, n, s, country()))),
    top: (w, n) => withTimeout(backend().then((b) => b.top(w, n))),
    above: (w, s) => withTimeout(backend().then((b) => b.above(w, s))),
    report: (t, n) => withTimeout(backend().then((b) => b.report(t, n))),
    remove: (n, w) => withTimeout(backend().then((b) => b.remove(n, w)).then((r) => { resetBackend(); return r; }), 20000),
    uid: () => (be ? be.uid : null),
  };
})();
