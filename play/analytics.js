// Analitik: Firebase Analytics'e olay gönderir. Eklenti yoksa (tarayıcı, test) sessizce hiçbir şey yapmaz.
// Olay adları GA4'ün önerdiği oyun olaylarına uyar: level_start, level_end, spend_virtual_currency, unlock_achievement.
(function () {
  'use strict';
  const plug = () => (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.FirebaseAnalytics) || null;
  const clean = (p) => { const o = {}; Object.keys(p || {}).forEach((k) => { const v = p[k]; if (v !== undefined && v !== null) o[k] = typeof v === 'boolean' ? (v ? 1 : 0) : v; }); return o; };
  function ev(name, params) {
    try {
      const fa = plug(), p = clean(params);
      if (window.ADS_CONFIG && window.ADS_CONFIG.test) console.log('[track]', name, p);
      if (fa) fa.logEvent({ name, params: p }).catch(() => {});
    } catch (e) { /* analitik oyunu asla bozmamalı */ }
  }
  function setUser(props) {
    try { const fa = plug(); if (!fa) return; Object.keys(props).forEach((k) => fa.setUserProperty({ key: k, value: String(props[k]) }).catch(() => {})); } catch (e) {}
  }
  window.Track = { ev, setUser };
})();
