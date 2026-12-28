// Dünya tanımları: nesneler, sahne, kilitli kutu, efekt, müzik, renkler.
// Yeni dünya eklemek: SYM'e simgeler, WORLDS'e bir giriş, i18n.js'e
// "<id>_..." metinleri, tools/gen.py ile bölümler, music.js'e parçalar.
(function () {
  'use strict';

  const SYM = {
    // Drakula
    drop: '<path d="M12 2.5S5 10.5 5 15a7 7 0 0 0 14 0c0-4.5-7-12.5-7-12.5z" fill="CC"/><ellipse cx="9.5" cy="14" rx="1.6" ry="2.6" fill="#fff" opacity=".5"/>',
    bat: '<path d="M12 8.5c-.6-1.6-1.4-2-1.8-1.2C8.4 5.6 4.6 5 1.5 8c2 .2 3.4 1.4 3.8 3.6 1-.8 2.3-.8 3 .4.8-.7 1.8-.6 2.4.6h2.6c.6-1.2 1.6-1.3 2.4-.6.7-1.2 2-1.2 3-.4.4-2.2 1.8-3.4 3.8-3.6-3.1-3-6.9-2.4-8.7-.7-.4-.8-1.2-.4-1.8 1.2z" fill="CC"/><circle cx="11" cy="10" r=".7" fill="#fff"/><circle cx="13" cy="10" r=".7" fill="#fff"/>',
    skull: '<path d="M12 3a8 8 0 0 0-8 8c0 2.6 1.3 4.3 3 5.4V20h10v-3.6c1.7-1.1 3-2.8 3-5.4a8 8 0 0 0-8-8z" fill="CC"/><circle cx="9" cy="11.5" r="2" fill="#fff" opacity=".9"/><circle cx="15" cy="11.5" r="2" fill="#fff" opacity=".9"/><path d="M10 20v-2M12 20v-2M14 20v-2" stroke="#fff" stroke-width="1.2" opacity=".9"/>',
    moon: '<path d="M15.5 3.5a8.5 8.5 0 1 0 5 15 7 7 0 1 1-5-15z" fill="CC"/>',
    candle: '<rect x="8.5" y="9" width="7" height="11" rx="1.2" fill="CC"/><path d="M12 2.5c2.2 3 2.6 4.6 0 6.5-2.6-1.9-2.2-3.5 0-6.5z" fill="CC"/><rect x="6" y="19.5" width="12" height="2.2" rx="1.1" fill="CC"/><path d="M10 11v6" stroke="#fff" stroke-width="1" opacity=".5"/>',
    ghost: '<path d="M12 3a7 7 0 0 0-7 7v10.5l2.4-1.7 2.3 1.7 2.3-1.7 2.3 1.7 2.3-1.7 2.4 1.7V10a7 7 0 0 0-7-7z" fill="CC"/><ellipse cx="9.5" cy="10.5" rx="1.4" ry="1.9" fill="#fff"/><ellipse cx="14.5" cy="10.5" rx="1.4" ry="1.9" fill="#fff"/>',
    rose: '<path d="M12 21v-7" stroke="CC" stroke-width="2" stroke-linecap="round"/><path d="M12 17c-2.5-.2-4-1.4-4.5-3 2 .1 3.6.9 4.5 3z" fill="CC"/><path d="M12 3.5c3 0 5.5 2.2 5.5 5.2 0 2.8-2.4 4.8-5.5 4.8s-5.5-2-5.5-4.8C6.5 5.7 9 3.5 12 3.5z" fill="CC"/><path d="M9.2 7.5c1.2-1.4 4.4-1.4 5.6 0M8.8 10c1.6 1.2 4.8 1.2 6.4 0" stroke="#fff" stroke-width="1.1" fill="none" opacity=".7"/>',
    star: '<path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" fill="CC"/>',
    // Yılbaşı
    ornament: '<circle cx="12" cy="14" r="7" fill="CC"/><rect x="10" y="4.8" width="4" height="3" rx=".6" fill="CC"/><path d="M12 4.8V2.6" stroke="CC" stroke-width="1.3"/><path d="M6.4 13.2c3.2 1.6 8 1.6 11.2 0" stroke="#fff" stroke-width="1.3" fill="none" opacity=".65"/><circle cx="9.5" cy="11.5" r="1.1" fill="#fff" opacity=".7"/>',
    flake: '<g stroke="CC" stroke-width="2" stroke-linecap="round" fill="none"><path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6"/><path d="M9.6 4.4 12 6.6l2.4-2.2M9.6 19.6 12 17.4l2.4 2.2M4.6 10.4l2.9-.7-.9-3M19.4 13.6l-2.9.7.9 3M4.6 13.6l2.9.7-.9 3M19.4 10.4l-2.9-.7.9-3"/></g>',
    tree: '<path d="M12 2.5 6.2 10H9l-4 5.6h4L5.2 21h13.6L15 15.6h4L15 10h2.8z" fill="CC"/><rect x="10.8" y="19.6" width="2.4" height="2.6" fill="CC"/><circle cx="10" cy="12.5" r=".9" fill="#fff"/><circle cx="14" cy="16.8" r=".9" fill="#fff"/><circle cx="13" cy="8.6" r=".8" fill="#fff"/>',
    snowman: '<circle cx="12" cy="16.2" r="5.4" fill="CC"/><circle cx="12" cy="7.6" r="3.9" fill="CC"/><circle cx="10.7" cy="7" r=".7" fill="#fff"/><circle cx="13.3" cy="7" r=".7" fill="#fff"/><path d="M12 8.3l2.4.6-2.4.5z" fill="#ff8a3d"/><circle cx="12" cy="14.6" r=".7" fill="#fff"/><circle cx="12" cy="17" r=".7" fill="#fff"/>',
    gift: '<rect x="4" y="9.5" width="16" height="11.5" rx="1.5" fill="CC"/><rect x="3" y="7" width="18" height="4" rx="1" fill="CC"/><path d="M12 7v14" stroke="#fff" stroke-width="2"/><path d="M3 9h18" stroke="#fff" stroke-width="1" opacity=".5"/><path d="M12 7c-1.6-3-5.4-3.4-5.4-1.4S10.4 7 12 7c1.6 0 5.4.6 5.4-1.4S13.6 4 12 7z" fill="CC" stroke="#fff" stroke-width="1"/>',
    candy: '<path d="M15.2 21V8.6a3.6 3.6 0 0 0-7.2 0" stroke="CC" stroke-width="3.8" fill="none" stroke-linecap="round"/><path d="M13.4 11.6l3.6-1.5M13.4 15.4l3.6-1.5M13.4 19.2l3.6-1.5M8.4 6.8l2-2.6" stroke="#e0283c" stroke-width="1.6"/>',
  };

  const BATP = 'M0 0c-3-5-6-6-7-3-6-5-14-5-21 4 6 0 10 3 11 9 3-2 7-2 9 1 2-2 5-2 7 1h2c2-3 5-3 7-1 2-3 6-3 9-1 1-6 5-9 11-9-7-9-15-9-21-4-1-3-4-2-7 3z';
  const FLAKE = '<svg width="26" height="26" viewBox="0 0 24 24">' + SYM.flake.replace(/CC/g, '#fff') + '</svg>';

  /* ---------- Drakula ---------- */
  function draculaScene() {
    let h = '<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12061a"/><stop offset=".6" stop-color="#3c0f2c"/><stop offset="1" stop-color="#5b1430"/></linearGradient><linearGradient id="dg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff9a4a"/><stop offset=".5" stop-color="#ff6a5a" stop-opacity=".6"/><stop offset="1" stop-color="#ff6a5a" stop-opacity="0"/></linearGradient><radialGradient id="mg"><stop offset=".55" stop-color="#ffd9c9"/><stop offset=".62" stop-color="#ff7a6a" stop-opacity=".55"/><stop offset="1" stop-color="#ff3a4a" stop-opacity="0"/></radialGradient></defs>';
    h += '<rect width="400" height="700" fill="url(#sk)"/><rect id="dawnsky" width="400" height="700" fill="url(#dg)" opacity="0" style="transition:opacity .6s"/>';
    for (let i = 0; i < 34; i++) h += '<circle cx="' + ((i * 97) % 400) + '" cy="' + ((i * 53) % 320) + '" r="' + (i % 4 ? 1 : 1.6) + '" fill="#fff" opacity=".7" style="animation:twk ' + (2 + i % 3) + 's ' + (i % 5) * .4 + 's infinite"/>';
    h += '<g id="moon" style="transition:transform .6s"><circle cx="300" cy="200" r="120" fill="url(#mg)"/><circle cx="300" cy="200" r="62" fill="#ffe4d6"/><circle cx="282" cy="186" r="10" fill="#f3c6b4"/><circle cx="318" cy="218" r="7" fill="#f3c6b4"/></g>';
    h += '<path d="M0 560 L0 470 L30 470 L30 430 L18 430 L40 380 L62 430 L50 430 L50 470 L90 470 L90 400 L80 400 L108 330 L136 400 L126 400 L126 470 L160 470 L160 440 L170 440 L170 450 L180 450 L180 440 L190 440 L190 450 L200 450 L200 440 L210 440 L210 470 L240 470 L240 370 L228 370 L262 280 L296 370 L284 370 L284 470 L320 470 L320 420 L310 420 L335 360 L360 420 L350 420 L350 470 L400 470 L400 560Z" fill="#0d0510"/>';
    [[107, 420], [107, 445], [262, 330], [262, 360], [262, 400], [336, 440], [40, 445]].forEach(([x, y]) => h += '<rect x="' + (x - 4) + '" y="' + y + '" width="8" height="12" rx="4" fill="#ffb347" opacity=".9" style="animation:twk 3s ' + (x % 7) * .3 + 's infinite"/>');
    h += '<rect y="555" width="400" height="145" fill="#0d0510"/>';
    for (let i = 0; i < 3; i++) h += '<ellipse cx="' + (80 + i * 140) + '" cy="' + (560 + i * 14) + '" rx="140" ry="22" fill="#fff" opacity=".07" style="animation:drift ' + (7 + i * 2) + 's ease-in-out infinite"/>';
    [[60, 170, .8], [150, 120, .55], [205, 190, .7], [30, 300, .45]].forEach(([x, y, sc], i) => h += '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')"><g style="animation:bob ' + (2 + i * .4) + 's ease-in-out infinite"><path d="' + BATP + '" fill="#08030a" style="transform-origin:0 0;animation:flap .35s ' + i * .1 + 's infinite"/></g></g>');
    return h;
  }
  function draculaLid(locked) {
    return '<div class="lid' + (locked ? '' : ' open') + '" id="lid"><div class="em"><svg viewBox="-30 -12 60 26"><path d="' + BATP + '" fill="#d9a066"/></svg><svg viewBox="0 0 24 24" style="width:22px"><rect x="5" y="10" width="14" height="10" rx="2" fill="#d9a066"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#d9a066" stroke-width="2.4" fill="none"/></svg></div></div>';
  }
  function draculaProgress(frac) {
    const ds = document.getElementById('dawnsky'); if (ds) ds.setAttribute('opacity', (frac * .75).toFixed(2));
    const mo = document.getElementById('moon'); if (mo) mo.style.transform = 'translateY(' + (frac * 150) + 'px)';
  }

  /* ---------- Yılbaşı ---------- */
  function winterScene() {
    let h = '<defs><linearGradient id="wsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071431"/><stop offset=".55" stop-color="#16346a"/><stop offset="1" stop-color="#3a64a0"/></linearGradient>'
      + '<linearGradient id="aur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3cf2b0" stop-opacity="0"/><stop offset=".5" stop-color="#3cf2b0" stop-opacity=".35"/><stop offset="1" stop-color="#7a7cff" stop-opacity="0"/></linearGradient>'
      + '<radialGradient id="fw" cx=".5" cy=".35"><stop offset="0" stop-color="#ffd27a" stop-opacity=".8"/><stop offset=".5" stop-color="#ff6aa8" stop-opacity=".35"/><stop offset="1" stop-color="#ff6aa8" stop-opacity="0"/></radialGradient></defs>';
    h += '<rect width="400" height="700" fill="url(#wsk)"/>';
    h += '<path d="M-20 150 C80 90 160 200 260 120 S420 140 440 90 L440 150 C360 210 250 170 160 230 S20 200 -20 220Z" fill="url(#aur)" style="animation:drift 9s ease-in-out infinite"/>';
    for (let i = 0; i < 40; i++) h += '<circle cx="' + ((i * 89) % 400) + '" cy="' + ((i * 47) % 300) + '" r="' + (i % 5 ? .9 : 1.6) + '" fill="#fff" opacity=".8" style="animation:twk ' + (1.6 + i % 4) + 's ' + (i % 6) * .3 + 's infinite"/>';
    h += '<rect id="dawnsky" width="400" height="700" fill="url(#fw)" opacity="0" style="transition:opacity .6s"/>';
    h += '<path d="M330 150a34 34 0 1 0 22 60 28 28 0 1 1-22-60z" fill="#f6f1d8"/>';
    // saat kulesi: akrep ve yelkovan ilerledikçe gece yarısına yaklaşır
    h += '<g><rect x="176" y="250" width="48" height="300" fill="#0e2446"/><path d="M168 252 200 196 232 252z" fill="#0e2446"/><path d="M168 252 200 196 232 252z" fill="#fff" opacity=".85" clip-path="inset(0 0 70% 0)"/>'
      + '<circle cx="200" cy="292" r="19" fill="#fff4c8" stroke="#c9a34a" stroke-width="3"/>'
      + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => '<rect x="199.2" y="276" width="1.6" height="3.5" fill="#6a4a10" transform="rotate(' + i * 30 + ' 200 292)"/>').join('')
      + '<rect x="198.8" y="281" width="2.4" height="12" rx="1" fill="#3a2a10" transform="rotate(-30 200 292)"/>'
      + '<g id="clockhand" style="transform-origin:200px 292px;transition:transform .6s"><rect x="199.3" y="277" width="1.4" height="16" rx=".7" fill="#b0203c"/></g><circle cx="200" cy="292" r="2" fill="#3a2a10"/></g>';
    h += '<path d="M0 520 Q100 470 200 505 T400 490 V700 H0z" fill="#cfe1f4"/>';
    // evler
    [[30, 470, 70], [300, 465, 80]].forEach(([x, y, w]) => {
      h += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="55" fill="#2b2148"/><path d="M' + (x - 8) + ' ' + y + ' L' + (x + w / 2) + ' ' + (y - 34) + ' L' + (x + w + 8) + ' ' + y + 'z" fill="#eef5ff"/>'
        + '<rect x="' + (x + 12) + '" y="' + (y + 16) + '" width="16" height="16" rx="2" fill="#ffc861" style="animation:twk 4s infinite"/><rect x="' + (x + w - 28) + '" y="' + (y + 16) + '" width="16" height="16" rx="2" fill="#ffc861"/>';
    });
    // çamlar
    [[120, 500, 1], [262, 495, .85], [360, 520, .7], [15, 540, .75]].forEach(([x, y, s]) => {
      h += '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0-90 L-26-40 H-12 L-34 0 H34 L12-40 H26z" fill="#12402f"/><path d="M0-90 L-12-66 H12z M-26-40 L-18-46 H18 L26-40 H12 L8-48 H-8 L-12-40z" fill="#fff" opacity=".9"/><rect x="-4" y="0" width="8" height="10" fill="#4a2d16"/></g>';
    });
    h += '<path d="M0 560 Q120 520 240 555 T400 545 V700 H0z" fill="#e8f1fb"/>';
    // ışık zinciri
    h += '<path d="M0 60 Q100 100 200 62 T400 70" stroke="#2b3a5a" stroke-width="1.5" fill="none"/>';
    ['#ff5a5a', '#ffd84a', '#5ad1ff', '#7cff8a', '#ff8ae0'].forEach((c, i) => { for (let j = 0; j < 4; j++) { const x = 20 + (i + j * 5) * 19; const y = 62 + Math.sin(x / 63.6) * 18 + 8; h += '<circle cx="' + x + '" cy="' + y.toFixed(1) + '" r="4" fill="' + c + '" style="animation:twk ' + (1.2 + (i + j) % 3 * .4) + 's ' + (j * .2) + 's infinite"/>'; } });
    // kar yağışı
    for (let i = 0; i < 44; i++) h += '<circle cx="' + ((i * 61) % 400) + '" cy="-10" r="' + (1.2 + (i % 3)) + '" fill="#fff" opacity=".85" style="animation:fall ' + (6 + (i % 5) * 1.5) + 's linear ' + (-(i * 0.37) % 9).toFixed(2) + 's infinite"/>';
    return h;
  }
  function winterLid(locked) {
    return '<div class="lid gift' + (locked ? '' : ' open') + '" id="lid"><div class="em"><svg viewBox="0 0 24 24" style="width:34px"><path d="M12 9c-2-3.5-7-4-7-1.5S10 9 12 9c2 0 7 1 7-1.5S14 5.5 12 9z" fill="#ffd27a" stroke="#a6790f" stroke-width=".8"/></svg><svg viewBox="0 0 24 24" style="width:22px"><rect x="5" y="10" width="14" height="10" rx="2" fill="#ffd27a"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#ffd27a" stroke-width="2.4" fill="none"/></svg></div></div>';
  }
  function winterProgress(frac) {
    const ds = document.getElementById('dawnsky'); if (ds) ds.setAttribute('opacity', (frac * .8).toFixed(2));
    const hand = document.getElementById('clockhand'); if (hand) hand.style.transform = 'rotate(' + (-150 + frac * 150) + 'deg)';
  }
  function eventActive(now) {
    const d = now || new Date(), m = d.getMonth() + 1, day = d.getDate();
    return (m === 12 && day >= 15) || (m === 1 && day <= 7);
  }

  const WORLDS = {
    dracula: {
      id: 'dracula',
      levels: () => window.LEVELS_DRACULA || [],
      tok: [['#e0283c', 'drop', '#fff'], ['#7b3fd1', 'bat', '#fff'], ['#4fbf4a', 'skull', '#123d12'], ['#efe6d6', 'moon', '#7a1020'], ['#f5a623', 'candle', '#5a2e05'], ['#3d8bfd', 'ghost', '#0b2a66'], ['#ff5fa2', 'rose', '#fff']],
      scene: draculaScene, lid: draculaLid, progress: draculaProgress,
      particle: '<svg width="44" height="22" viewBox="-30 -12 60 24"><path d="' + BATP + '" fill="#12060f" style="transform-origin:0 0;animation:flap .25s infinite"/></svg>',
      loseIcon: '<svg viewBox="0 0 24 24" width="64" height="64"><circle cx="12" cy="12" r="5" fill="#ffb347"/><g stroke="#ffb347" stroke-width="2" stroke-linecap="round"><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></g></svg>',
      music: ['dracula', 'dracula_dark'],
      dawnIcon: '<svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#ffb347"/><g stroke="#ffb347" stroke-width="2" stroke-linecap="round"><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></g></svg>',
      vars: { '--accent': '#b0203c', '--rim': 'linear-gradient(#c49a62,#6b4423)', '--edge': 'rgba(255,200,220,.55)', '--glass': 'rgba(255,220,235,.07)', '--glow': '#ff5a6e', '--bg': '#0b040d', '--mapbg': '#2a0f22', '--mapedge': '#6b2a4a', '--hid': '#3a1830', '--msg': '#fff', '--msgsh': '0 2px 4px rgba(0,0,0,.6)' },
      icon: 'bat', iconColor: '#7b3fd1',
      unlock: () => ({ open: true }),
    },
    winter: {
      id: 'winter',
      levels: () => window.LEVELS_WINTER || [],
      tok: [['#e0283c', 'ornament', '#fff'], ['#f5b72e', 'star', '#7a4a00'], ['#3d8bfd', 'flake', '#fff'], ['#2fa84f', 'tree', '#fff'], ['#eef3f8', 'snowman', '#2a4a6a'], ['#7b3fd1', 'gift', '#fff'], ['#ff5fa2', 'candy', '#fff']],
      scene: winterScene, lid: winterLid, progress: winterProgress,
      particle: FLAKE,
      loseIcon: '<svg viewBox="0 0 24 24" width="64" height="64"><circle cx="12" cy="12" r="9" fill="#fff4c8" stroke="#c9a34a" stroke-width="1.6"/><path d="M12 12V5.5M12 12l3.5 2" stroke="#b0203c" stroke-width="1.8" stroke-linecap="round"/></svg>',
      music: ['winter', 'winter_rush'],
      dawnIcon: '<svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#fff4c8" stroke="#c9a34a" stroke-width="1.6"/><path d="M12 12V5.5M12 12l3.5 2" stroke="#c8213a" stroke-width="1.8" stroke-linecap="round"/></svg>',
      vars: { '--accent': '#c8213a', '--rim': 'linear-gradient(#ffffff,#cfe3f5)', '--edge': 'rgba(210,235,255,.75)', '--glass': 'rgba(220,240,255,.10)', '--glow': '#ffd27a', '--bg': '#071431', '--mapbg': '#0f2a52', '--mapedge': '#3a64a0', '--hid': '#20406e', '--msg': '#14305e', '--msgsh': 'none' },
      icon: 'tree', iconColor: '#2fa84f',
      event: true,
      price: 1500,
      // Etkinlikte ücretsiz; Drakula bitince ücretsiz; yoksa altınla
      unlock: (save) => {
        if (save.owned && save.owned.winter) return { open: true };
        if (eventActive() || save.debugEvent) return { open: true, event: true };
        const d = save.w && save.w.dracula;
        if (d && d.stars && d.stars[30]) return { open: true };
        return { open: false, price: 1500 };
      },
    },
  };

  window.SYM = SYM;
  window.WORLDS = WORLDS;
  window.WORLD_ORDER = ['dracula', 'winter'];
  window.eventActive = eventActive;
})();
