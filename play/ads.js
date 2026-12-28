// Sort Worlds reklam katmanı (AdMob, @capacitor-community/admob).
//
// iOS'ta gerçek AdMob reklamları; tarayıcıda sahte bir "test reklamı" ekranı
// gösterir, böylece oyun web'de de uçtan uca denenebilir.
//
//   Ads.init({ onPause, onResume })          uygulama açılışında bir kez
//   Ads.rewarded(placement, onReward, onNone) ödüllü reklam (oyuncu ister)
//   Ads.levelComplete(levelNumber)            bölüm bitti: sayaç
//   Ads.betweenLevels(levelNumber, next)      bölüm arası geçiş reklamı kuralı
//   Ads.privacyOptionsRequired / Ads.showPrivacyOptions()
(function () {
  'use strict';

  // Reklam birimleri platforma göre. Android birimleri ADS_CONFIG.android'den gelir (CI yazar);
  // yoksa Google'ın test birimleri kullanılır.
  const PLATFORM = (window.Capacitor && window.Capacitor.getPlatform && window.Capacitor.getPlatform()) || 'web';
  const UNITS = {
    ios: {
      rewarded: 'ca-app-pub-1342208146792046/3141255269',
      interstitial: 'ca-app-pub-1342208146792046/4676652038',
    },
    android: Object.assign({
      rewarded: 'ca-app-pub-3940256099942544/5224354917',
      interstitial: 'ca-app-pub-3940256099942544/1033173712',
    }, (window.ADS_CONFIG && window.ADS_CONFIG.android) || {}),
  };
  const UNIT = UNITS[PLATFORM] || UNITS.ios;

  // Geçiş reklamı kuralları
  const RULES = {
    firstLevel: 4,        // ilk geçiş reklamı en erken bu bölüm bitince
    everyLevels: 2,       // en az bu kadar bölümde bir
    minGapMs: 60_000,     // iki tam ekran reklam arasında en az
    afterRewardMs: 60_000 // ödüllü reklam izleyene bu süre geçiş reklamı yok
  };

  const cfg = window.ADS_CONFIG || { test: true };
  const Cap = window.Capacitor;
  const native = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform());
  const AdMob = native ? ((Cap.Plugins && Cap.Plugins.AdMob) || Cap.registerPlugin('AdMob')) : null;

  const st = {
    ready: false, canRequest: true, privacyRequired: false,
    rwLoaded: false, rwLoading: false, itLoaded: false, itLoading: false,
    showing: false, levelsSinceAd: 0, lastFullscreen: 0, lastRewarded: 0,
    hooks: { onPause() {}, onResume() {} },
    noInterstitials: false, // 'Reklamları kaldır' satın alındıysa
    pending: null, // { earned, onReward, onNone }
    itDone: null,
  };
  const opts = (id) => ({ adId: id, isTesting: !!cfg.test });
  const log = (...a) => { try { console.log('[ads]', ...a); } catch (e) {} };

  /* ---------- native ---------- */
  function loadRewarded() {
    if (!native || !st.ready || !st.canRequest || st.rwLoaded || st.rwLoading) return;
    st.rwLoading = true;
    AdMob.prepareRewardVideoAd(opts(UNIT.rewarded))
      .then(() => { st.rwLoaded = true; })
      .catch((e) => { log('rewarded load failed', e && e.message); setTimeout(loadRewarded, 30_000); })
      .finally(() => { st.rwLoading = false; });
  }
  function loadInterstitial() {
    if (!native || !st.ready || !st.canRequest || st.itLoaded || st.itLoading) return;
    st.itLoading = true;
    AdMob.prepareInterstitial(opts(UNIT.interstitial))
      .then(() => { st.itLoaded = true; })
      .catch((e) => { log('interstitial load failed', e && e.message); setTimeout(loadInterstitial, 30_000); })
      .finally(() => { st.itLoading = false; });
  }

  function finishRewarded() {
    const p = st.pending; st.pending = null; st.showing = false;
    st.hooks.onResume();
    if (!p) return;
    if (p.earned) { st.lastRewarded = st.lastFullscreen = Date.now(); p.onReward(); }
    else if (p.onNone) p.onNone('closed');
    loadRewarded();
  }
  function finishInterstitial() {
    const done = st.itDone; st.itDone = null; st.showing = false;
    st.hooks.onResume();
    loadInterstitial();
    if (done) done();
  }

  async function initNative() {
    try {
      let info = await AdMob.requestConsentInfo();
      if (info.isConsentFormAvailable && info.status === 'REQUIRED') {
        info = await AdMob.showConsentForm();
      }
      st.canRequest = info.canRequestAds !== false;
      st.privacyRequired = info.privacyOptionsRequirementStatus === 'REQUIRED';
    } catch (e) { log('consent', e && e.message); }
    if (PLATFORM === 'ios') try {
      const t = await AdMob.trackingAuthorizationStatus();
      if (t && t.status === 'notDetermined') await AdMob.requestTrackingAuthorization();
    } catch (e) { log('att', e && e.message); }
    try { await AdMob.initialize({ initializeForTesting: !!cfg.test }); } catch (e) { log('init', e && e.message); }

    AdMob.addListener('onRewardedVideoAdReward', () => { if (st.pending) st.pending.earned = true; });
    AdMob.addListener('onRewardedVideoAdDismissed', finishRewarded);
    AdMob.addListener('onRewardedVideoAdFailedToShow', finishRewarded);
    AdMob.addListener('interstitialAdDismissed', finishInterstitial);
    AdMob.addListener('interstitialAdFailedToShow', finishInterstitial);

    st.ready = true;
    loadRewarded(); loadInterstitial();
  }

  /* ---------- web: sahte reklam ---------- */
  function fakeAd(kind, onClose) {
    st.showing = true; st.hooks.onPause();
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:99;background:#111;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font:600 18px system-ui,sans-serif;text-align:center;padding:24px';
    const secs = kind === 'rewarded' ? 3 : 2;
    const T = window.tx || ((k) => k);
    wrap.innerHTML = '<div style="font-size:13px;opacity:.6">' + T('fakePreview') + '</div><div style="font-size:28px">' + T('fakeTitle') + '</div><div>' +
      (kind === 'rewarded' ? T('fakeRewarded') : T('fakeInter')) +
      '</div><button style="border:0;border-radius:12px;min-height:46px;padding:0 22px;font:700 16px system-ui;background:#444;color:#fff" disabled>' + secs + '</button>';
    document.body.appendChild(wrap);
    const btn = wrap.querySelector('button');
    let n = secs;
    const t = setInterval(() => {
      n--; if (n > 0) { btn.textContent = n; return; }
      clearInterval(t); btn.disabled = false; btn.textContent = T('close'); btn.style.background = '#b0203c';
    }, 1000);
    btn.onclick = () => { wrap.remove(); st.showing = false; st.lastFullscreen = Date.now(); st.hooks.onResume(); onClose(); };
  }

  /* ---------- public ---------- */
  const Ads = {
    get native() { return native; },
    get privacyOptionsRequired() { return st.privacyRequired; },
    get busy() { return st.showing; },

    init(hooks) {
      Object.assign(st.hooks, hooks || {});
      if (native) initNative(); else st.ready = true;
    },

    // onReward: reklam sonuna kadar izlendi. onNone(reason): 'unavailable' | 'closed'
    rewarded(placement, onReward, onNone) {
      if (st.showing) return;
      // Web sürümü: AdSense H5 onayına kadar reklam yok; oyun 'unavailable' ile günlük ücretsiz yardımcıya düşer.
      if (!native && window.WEB_BUILD) { if (onNone) onNone('unavailable'); return; }
      if (!native) { fakeAd('rewarded', () => { st.lastRewarded = Date.now(); onReward(); }); return; }
      if (!st.rwLoaded) { loadRewarded(); if (onNone) onNone('unavailable'); return; }
      st.rwLoaded = false; st.showing = true;
      st.pending = { earned: false, onReward, onNone };
      st.hooks.onPause();
      AdMob.showRewardVideoAd().catch((e) => { log('rewarded show', placement, e && e.message); if (st.pending) finishRewarded(); });
    },

    levelComplete() { st.levelsSinceAd++; },

    // Bölüm sonu "Sonraki bölüm": kurallar uygunsa geçiş reklamı, sonra next()
    betweenLevels(levelNumber, next) {
      const now = Date.now();
      const ok = !st.noInterstitials && levelNumber >= RULES.firstLevel &&
        st.levelsSinceAd >= RULES.everyLevels &&
        now - st.lastFullscreen >= RULES.minGapMs &&
        now - st.lastRewarded >= RULES.afterRewardMs &&
        !st.showing;
      if (!ok) { next(); return; }
      if (!native && window.WEB_BUILD) { next(); return; }
      if (!native) { st.levelsSinceAd = 0; fakeAd('interstitial', next); return; }
      if (!st.itLoaded) { loadInterstitial(); next(); return; }
      st.itLoaded = false; st.showing = true; st.levelsSinceAd = 0; st.lastFullscreen = now;
      st.itDone = next; st.hooks.onPause();
      AdMob.showInterstitial().catch((e) => { log('interstitial show', e && e.message); if (st.itDone) finishInterstitial(); });
    },

    setNoInterstitials(on) { st.noInterstitials = !!on; },

    showPrivacyOptions() {
      if (native) AdMob.showPrivacyOptionsForm().catch((e) => log('privacy', e && e.message));
    },
  };
  window.Ads = Ads;
})();
