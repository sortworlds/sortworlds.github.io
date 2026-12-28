// Ek dünyalar: İstanbul, Endülüs sarayı, Uzay. worlds.js'ten sonra yüklenir.
(function () {
  'use strict';
  const SYM = window.SYM, WORLDS = window.WORLDS;
  const rot = (n, f) => Array.from({ length: n }, (_, i) => f(i * 360 / n)).join('');

  Object.assign(SYM, {
    // İstanbul
    tulip: '<path d="M12 21.5v-8" stroke="CC" stroke-width="2" stroke-linecap="round"/><path d="M12 18.5c-2.2-.2-3.8-1.5-4.2-3.2 2.1 0 3.6 1 4.2 3.2z" fill="CC"/><path d="M6.4 4.8c1.6 1 2.7 2.4 3.2 3.8L12 2.8l2.4 5.8c.5-1.4 1.6-2.8 3.2-3.8.7 4.8-.8 8.4-5.6 8.9-4.8-.5-6.3-4.1-5.6-8.9z" fill="CC"/><path d="M12 6v6.5" stroke="#fff" stroke-width="1" opacity=".45"/>',
    tea: '<path d="M7.2 3.5h9.6c0 3.2-2.3 4.8-2.3 7.8s2.6 4.7 2.1 8.2H7.4c-.5-3.5 2.1-5.2 2.1-8.2S7.2 6.7 7.2 3.5z" fill="CC"/><path d="M8.6 7.5h6.8" stroke="#fff" stroke-width="1" opacity=".55"/><ellipse cx="12" cy="20.6" rx="7.5" ry="1.6" fill="CC"/><path d="M10.2 12.5c.2 2-.6 3.4-1.4 5" stroke="#fff" stroke-width="1" opacity=".5" fill="none"/>',
    nazar: '<circle cx="12" cy="12" r="9.3" fill="CC"/><circle cx="12" cy="12" r="6" fill="#fff"/><circle cx="12" cy="12" r="3.8" fill="#5ab4ff"/><circle cx="12" cy="12" r="1.9" fill="#0b1a3a"/><circle cx="10.6" cy="10.6" r=".7" fill="#fff"/>',
    simit: '<circle cx="12" cy="12" r="6.6" fill="none" stroke="CC" stroke-width="5"/><g fill="#fff" opacity=".85">' + rot(10, (a) => '<ellipse cx="12" cy="4.2" rx=".55" ry=".9" transform="rotate(' + (a + 8) + ' 12 12)"/>') + rot(7, (a) => '<ellipse cx="12" cy="7.6" rx=".5" ry=".8" transform="rotate(' + (a + 25) + ' 12 12)"/>') + '</g>',
    gull: '<path d="M1.5 9.5c3.2-2.2 6.6-1.8 9.2 1.4L12 12.6l1.3-1.7c2.6-3.2 6-3.6 9.2-1.4-3.6 0-5.9 1.7-8 4.9L12 17l-2.5-2.6c-2.1-3.2-4.4-4.9-8-4.9z" fill="CC"/><path d="M12 13.5l1.6.9-1.6.4z" fill="#ffb347"/>',
    lokum: '<path d="M3.5 8.8 12 4.6l8.5 4.2v8.4L12 21.4l-8.5-4.2z" fill="CC"/><path d="M3.5 8.8 12 13l8.5-4.2M12 13v8.4" stroke="#fff" stroke-width="1" opacity=".55" fill="none"/><g fill="#fff" opacity=".9"><circle cx="8" cy="8.5" r=".7"/><circle cx="12" cy="7" r=".7"/><circle cx="15.5" cy="8.8" r=".7"/><circle cx="11" cy="9.8" r=".6"/><circle cx="6.5" cy="14" r=".6"/><circle cx="17" cy="15" r=".6"/></g>',
    lamp: '<path d="M12 1.8v3" stroke="CC" stroke-width="1.5"/><path d="M8.2 5.2h7.6l-1 2.2H9.2z" fill="CC"/><path d="M12 7.6c-4.2 1-6.3 4-6.3 7.1 0 3 2.7 4.3 6.3 4.3s6.3-1.3 6.3-4.3c0-3.1-2.1-6.1-6.3-7.1z" fill="CC"/><path d="M10 19.6h4l-.8 2.4h-2.4z" fill="CC"/><g fill="#fff" opacity=".8"><circle cx="8.8" cy="14.2" r="1"/><circle cx="12" cy="12.2" r="1"/><circle cx="15.2" cy="14.2" r="1"/><circle cx="12" cy="16.4" r="1"/></g>',
    ferry: '<path d="M2 14h20l-2.6 4.6H4.6z" fill="CC"/><rect x="5.5" y="9.5" width="12" height="4.5" rx="1" fill="CC"/><rect x="9" y="6" width="5" height="3.5" fill="CC"/><path d="M10 6V3.8h3" stroke="CC" stroke-width="1.2" fill="none"/><g fill="#fff" opacity=".8"><rect x="7" y="11" width="1.8" height="1.6"/><rect x="10" y="11" width="1.8" height="1.6"/><rect x="13" y="11" width="1.8" height="1.6"/></g>',
    // Endülüs
    pomegranate: '<path d="M9.4 4.6 10.3 2l1.7 1.6L13.7 2l.9 2.6z" fill="CC"/><circle cx="12" cy="13.3" r="8.3" fill="CC"/><g fill="#c01a34"><circle cx="9" cy="11" r="1.1"/><circle cx="12" cy="10" r="1.1"/><circle cx="15" cy="11.3" r="1.1"/><circle cx="10.4" cy="14" r="1.1"/><circle cx="13.6" cy="14.2" r="1.1"/><circle cx="12" cy="17" r="1.1"/></g>',
    orange: '<circle cx="12" cy="13.6" r="7.8" fill="CC"/><path d="M12 5.8c.5-2.6 2.6-3.9 5.2-3.6-.5 2.6-2.6 3.9-5.2 3.6z" fill="#2f8a3a"/><circle cx="9.3" cy="11" r="1.6" fill="#fff" opacity=".5"/><g fill="#fff" opacity=".35"><circle cx="14" cy="15" r=".5"/><circle cx="11" cy="16.5" r=".5"/><circle cx="15.5" cy="11.5" r=".5"/></g>',
    lantern: '<path d="M12 1.8v2.4" stroke="CC" stroke-width="1.5"/><path d="M8.8 4.2h6.4l1.1 2.2H7.7z" fill="CC"/><path d="M7.8 6.6h8.4c1.6 3.2 1.6 8.2 0 11.4H7.8c-1.6-3.2-1.6-8.2 0-11.4z" fill="CC"/><path d="M8.8 18h6.4l-1.1 2.4H9.9z" fill="CC"/><path d="M12 7.6v9.4M9.3 9l5.4 6.6M14.7 9l-5.4 6.6" stroke="#fff" stroke-width="1" opacity=".6"/>',
    tile: '<path d="M12 1.8l2.7 4.4 4.8-1.4-1.3 4.8L22.2 12l-4 2.4 1.3 4.8-4.8-1.4L12 22.2l-2.7-4.4-4.8 1.4 1.3-4.8L1.8 12l4-2.4-1.3-4.8 4.8 1.4z" fill="CC"/><path d="M12 6.5l1.6 3.9 3.9 1.6-3.9 1.6-1.6 3.9-1.6-3.9-3.9-1.6 3.9-1.6z" fill="#fff" opacity=".75"/>',
    guitar: '<path d="M13.2 10.8 20.3 3.7" stroke="CC" stroke-width="2.2" stroke-linecap="round"/><path d="M19 1.9l3.1 3.1-1.6 1.6-3.1-3.1z" fill="CC"/><path d="M12.3 8.1c-1.7-.5-3.4.2-4.1 1.7-.5 1.1-.1 2-1 2.7-.8.6-2.3.5-3.5 1.7-2 2-1.5 5.4.6 7.5s5.5 2.6 7.5.6c1.2-1.2 1.1-2.7 1.7-3.5.7-.9 1.6-.5 2.7-1 1.5-.7 2.2-2.4 1.7-4.1z" fill="CC"/><circle cx="9.6" cy="14.4" r="1.8" fill="#fff" opacity=".75"/><path d="M6.5 17.5l2 2" stroke="#fff" stroke-width="1.2" opacity=".6"/>',
    fan: '<path d="M12 20.2 3 9.2C5.6 6 8.8 4.6 12 4.6s6.4 1.4 9 4.6z" fill="CC"/><path d="M12 20.2 6.2 6.9M12 20.2 9.1 5.2M12 20.2l2.9-15M12 20.2l5.8-13.3" stroke="#fff" stroke-width=".9" opacity=".6"/><path d="M3.8 9.8c2.5-2.6 5.3-3.8 8.2-3.8s5.7 1.2 8.2 3.8" stroke="#fff" stroke-width="1" fill="none" opacity=".5"/><circle cx="12" cy="19.8" r="1.5" fill="CC"/>',
    jasmine: '<g fill="CC">' + rot(5, (a) => '<ellipse cx="12" cy="6.6" rx="3" ry="4.8" transform="rotate(' + a + ' 12 12)"/>') + '</g><circle cx="12" cy="12" r="2.4" fill="#ffd27a"/>',
    // Uzay
    planet: '<circle cx="12" cy="12" r="6.2" fill="CC"/><path d="M7 10.2c3-1 7-1 10 0" stroke="#fff" stroke-width="1" opacity=".45" fill="none"/><ellipse cx="12" cy="12" rx="10.6" ry="3.4" fill="none" stroke="CC" stroke-width="1.7" transform="rotate(-20 12 12)"/>',
    rocket: '<path d="M12 2.2c3 2.3 4.6 5.8 4.6 9.8v4.2H7.4V12c0-4 1.6-7.5 4.6-9.8z" fill="CC"/><path d="M7.4 11.8 4.3 16v3.2l3.1-1.6zM16.6 11.8l3.1 4.2v3.2l-3.1-1.6z" fill="CC"/><circle cx="12" cy="9.4" r="2.1" fill="#fff" opacity=".85"/><path d="M10 17.2h4l-2 4.6z" fill="#ffb347"/>',
    alien: '<path d="M12 2.8c-4.6 0-8.2 3.3-8.2 7.7 0 4.6 4.1 10.7 8.2 10.7s8.2-6.1 8.2-10.7c0-4.4-3.6-7.7-8.2-7.7z" fill="CC"/><path d="M6.3 10.8c2.3-.2 4.2 1.1 4.4 3.2-2.3.2-4.2-1.1-4.4-3.2zM17.7 10.8c-2.3-.2-4.2 1.1-4.4 3.2 2.3.2 4.2-1.1 4.4-3.2z" fill="#0b0b1a"/><path d="M10.5 17.6h3" stroke="#0b0b1a" stroke-width="1" stroke-linecap="round"/>',
    robot: '<path d="M12 7V4.2" stroke="CC" stroke-width="1.6"/><circle cx="12" cy="3.4" r="1.5" fill="CC"/><rect x="5" y="7" width="14" height="11" rx="2.6" fill="CC"/><circle cx="9" cy="12" r="1.9" fill="#fff"/><circle cx="15" cy="12" r="1.9" fill="#fff"/><path d="M9.2 15.6h5.6" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/><rect x="2.8" y="10" width="2.2" height="4.2" rx="1.1" fill="CC"/><rect x="19" y="10" width="2.2" height="4.2" rx="1.1" fill="CC"/><rect x="8" y="18" width="8" height="3.2" rx="1.2" fill="CC"/>',
    ufo: '<path d="M7 13.2c0-3.3 2.2-5.8 5-5.8s5 2.5 5 5.8z" fill="#fff" opacity=".6"/><ellipse cx="12" cy="14" rx="10.2" ry="3.7" fill="CC"/><g fill="#fff"><circle cx="6.8" cy="14.2" r="1"/><circle cx="12" cy="15.1" r="1"/><circle cx="17.2" cy="14.2" r="1"/></g><path d="M8.8 18.4 7.2 21.8M15.2 18.4l1.6 3.4" stroke="CC" stroke-width="1.5" stroke-linecap="round"/>',
    satellite: '<rect x="9" y="9" width="6" height="6" rx="1.2" fill="CC"/><rect x="1.4" y="9.8" width="6.2" height="4.4" rx=".6" fill="CC"/><rect x="16.4" y="9.8" width="6.2" height="4.4" rx=".6" fill="CC"/><path d="M7.6 12H9M15 12h1.4M12 9V5.6" stroke="CC" stroke-width="1.4"/><path d="M9.4 3.6a3.6 3.6 0 0 1 5.2 0" stroke="CC" stroke-width="1.4" fill="none"/><path d="M4.5 9.8v4.4M19.5 9.8v4.4" stroke="#fff" stroke-width=".9" opacity=".5"/>',
    comet: '<path d="M13.2 11.4 2.8 21.2M12.2 8.6 3.6 13.6M15.6 12.6l-4.8 8" stroke="CC" stroke-width="2.2" stroke-linecap="round" opacity=".65"/><circle cx="16.2" cy="7.8" r="4.8" fill="CC"/><circle cx="14.8" cy="6.4" r="1.4" fill="#fff" opacity=".7"/>',
    sunset: '<path d="M5.5 15.5a6.5 6.5 0 0 1 13 0z" fill="CC"/><path d="M2 15.5h20M5 19h14M8 22h8" stroke="CC" stroke-width="1.8" stroke-linecap="round"/><path d="M12 2.5v3M4.2 6.2l2 2M19.8 6.2l-2 2" stroke="CC" stroke-width="1.8" stroke-linecap="round"/>',
    o2: '<rect x="7.5" y="5" width="9" height="16.5" rx="4" fill="CC"/><rect x="10" y="2.4" width="4" height="3" rx="1" fill="CC"/><text x="12" y="16" font-size="5.6" font-weight="800" text-anchor="middle" fill="#fff" font-family="sans-serif">O₂</text>',
  });
  const ico = (sym, c, cls) => '<svg ' + (cls ? 'class="' + cls + '" ' : 'width="64" height="64" ') + 'viewBox="0 0 24 24">' + SYM[sym].replace(/CC/g, c) + '</svg>';
  const tw = (x, y, r, i) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" opacity=".8" style="animation:twk ' + (1.6 + i % 4) + 's ' + (i % 6) * .3 + 's infinite"/>';
  const GULLP = 'M-22 0c8-7 16-6 22 2 6-8 14-9 22-2-8 0-13 4-18 10l-4 3-4-3C-9 4-14 0-22 0z';

  /* ---------- İstanbul: gündüz, turkuaz Boğaz ---------- */
  function istanbulScene() {
    let h = '<defs><linearGradient id="isk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fb4ec"/><stop offset=".42" stop-color="#9adcf8"/><stop offset=".66" stop-color="#fff1d2"/></linearGradient>'
      + '<linearGradient id="isea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#36c2d3"/><stop offset=".35" stop-color="#1596b8"/><stop offset="1" stop-color="#0a5a88"/></linearGradient>'
      + '<radialGradient id="isun"><stop offset=".42" stop-color="#fff6b0"/><stop offset=".6" stop-color="#ffe066" stop-opacity=".6"/><stop offset="1" stop-color="#ffe066" stop-opacity="0"/></radialGradient></defs>';
    h += '<rect width="400" height="700" fill="url(#isk)"/>';
    h += '<g id="isunG" style="transition:transform .6s"><circle cx="318" cy="118" r="70" fill="url(#isun)"/><circle cx="318" cy="118" r="30" fill="#fff4a8"/></g>';
    const cloud = (x, y, s, d) => '<g style="animation:drift ' + d + 's ease-in-out infinite"><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="#fff" opacity=".92"><ellipse cx="0" cy="0" rx="34" ry="14"/><ellipse cx="-18" cy="-8" rx="18" ry="14"/><ellipse cx="10" cy="-14" rx="22" ry="18"/><ellipse cx="30" cy="-4" rx="16" ry="11"/></g></g>';
    h += cloud(70, 110, 1, 9) + cloud(230, 210, .8, 12) + cloud(110, 300, .6, 10) + cloud(360, 270, .55, 14);
    // Anadolu yakası, uzakta
    h += '<path d="M0 452 Q50 436 110 446 T230 440 T400 448 V476 H0z" fill="#a9bde0"/>';
    for (let i = 0; i < 18; i++) h += '<rect x="' + (8 + i * 22) + '" y="' + (440 + (i % 3) * 3) + '" width="12" height="' + (10 + (i % 4) * 3) + '" fill="#bccbe6"/>';
    // renkli ahşap evler (tepeye doğru)
    const HC = ['#f39a8a', '#f7d36b', '#9fd9b0', '#f7b267', '#c7a6e6', '#8fd0f0', '#f48fb1'];
    for (let i = 0; i < 7; i++) { const x = 222 + i * 12, hh = 22 + (i % 3) * 6; h += '<rect x="' + x + '" y="' + (476 - hh) + '" width="12" height="' + hh + '" fill="' + HC[i] + '"/><path d="M' + (x - 1) + ' ' + (476 - hh) + 'l7 -6 7 6z" fill="#c2463a"/><rect x="' + (x + 3) + '" y="' + (482 - hh) + '" width="4" height="5" fill="#fff" opacity=".8"/>'; }
    // cami: taş gövde, kurşun kubbeler
    const ST = '#f1e3c6', DM = '#7e93bb', SH = '#d9c6a2';
    let m = '<rect x="58" y="430" width="128" height="46" fill="' + ST + '"/><rect x="58" y="462" width="128" height="14" fill="' + SH + '"/>';
    for (let i = 0; i < 9; i++) m += '<path d="M' + (66 + i * 13.5) + ' 458v-10a4 4 0 0 1 8 0v10z" fill="#c9a97a"/>';
    m += '<path d="M82 432a40 40 0 0 1 80 0z" fill="' + DM + '"/><path d="M86 428a36 36 0 0 1 30 -32" stroke="#fff" stroke-width="3" opacity=".35" fill="none"/><rect x="119" y="382" width="6" height="12" fill="#e8c25a"/><circle cx="122" cy="380" r="3" fill="#e8c25a"/>';
    m += '<path d="M60 440a22 22 0 0 1 44 0zM140 440a22 22 0 0 1 44 0z" fill="' + DM + '"/><path d="M48 452a12 12 0 0 1 24 0zM172 452a12 12 0 0 1 24 0z" fill="' + DM + '"/>';
    [[44, 318], [200, 318], [30, 360], [214, 360]].forEach(([x, y]) => {
      m += '<rect x="' + (x - 3.5) + '" y="' + y + '" width="7" height="' + (476 - y) + '" fill="#f6ecd8"/><rect x="' + (x + .5) + '" y="' + y + '" width="3" height="' + (476 - y) + '" fill="' + SH + '"/><path d="M' + (x - 3.5) + ' ' + y + 'L' + x + ' ' + (y - 26) + 'L' + (x + 3.5) + ' ' + y + 'z" fill="' + DM + '"/><rect x="' + (x - 6) + '" y="' + (y + 30) + '" width="12" height="3" rx="1" fill="' + SH + '"/><rect x="' + (x - 6) + '" y="' + (y + 70) + '" width="12" height="3" rx="1" fill="' + SH + '"/>';
    });
    // Galata kulesi
    m += '<rect x="304" y="372" width="34" height="104" fill="#e8d0a8"/><rect x="321" y="372" width="17" height="104" fill="#d6b98a"/><path d="M299 374 321 326 343 374z" fill="#6f84ad"/><rect x="300" y="370" width="42" height="5" fill="#c9a97a"/>';
    [[310, 386], [322, 386], [332, 386], [314, 412], [328, 412], [318, 440]].forEach(([x, y]) => m += '<rect x="' + x + '" y="' + y + '" width="4" height="8" rx="2" fill="#4a5a7a"/>');
    m += '<path d="M344 476v-20h14v-8h18v28zM380 476v-30h20v30z" fill="#f7d36b"/><path d="M343 456l8-7 8 7zM379 446l11-8 11 8z" fill="#c2463a"/>';
    h += m;
    // Boğaz
    h += '<rect y="476" width="400" height="224" fill="url(#isea)"/>';
    for (let i = 0; i < 14; i++) h += '<rect x="' + ((i * 67) % 380) + '" y="' + (488 + (i * 29) % 190) + '" width="' + (18 + (i % 3) * 8) + '" height="2" rx="1" fill="#fff" opacity=".55" style="animation:drift ' + (3 + i % 4) + 's ease-in-out infinite"/>';
    // vapur
    h += '<g id="ferry" style="transition:transform .8s ease"><g transform="translate(30 512)"><g style="animation:bob 3s ease-in-out infinite"><path d="M0 18h100l-10 15H8z" fill="#fff"/><path d="M2 22h96l-2 4H4z" fill="#d6243a"/><rect x="14" y="3" width="70" height="15" rx="2" fill="#fff"/>'
      + [0, 1, 2, 3, 4, 5, 6].map((i) => '<rect x="' + (18 + i * 9.5) + '" y="7" width="5.5" height="5.5" rx="1" fill="#2a5a8a"/>').join('')
      + '<rect x="42" y="-9" width="13" height="12" fill="#2a2a3a"/><rect x="42" y="-9" width="13" height="3" fill="#d6243a"/><circle cx="48" cy="-16" r="5" fill="#fff" opacity=".7" style="animation:twk 2s infinite"/></g></g></g>';
    // martılar (açık gökte görünsün diye koyu çizgili)
    [[70, 240, .7], [160, 180, .5], [250, 300, .6], [340, 220, .45]].forEach(([x, y, sc], i) => h += '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')"><g style="animation:bob ' + (2.4 + i * .5) + 's ease-in-out infinite"><path d="' + GULLP + '" fill="#fff" stroke="#55688c" stroke-width="2" style="transform-origin:0 0;animation:flap ' + (.6 + i * .1) + 's infinite"/></g></g>');
    // ön planda lale tarhı
    h += '<rect y="664" width="400" height="36" fill="#5aa84a"/>';
    for (let i = 0; i < 20; i++) h += '<g transform="translate(' + (10 + i * 20) + ' ' + (668 + (i % 2) * 6) + ') scale(.7)"><path d="M0 0v14" stroke="#2f7a2a" stroke-width="2"/><path d="M-5 -10c2 1 3 3 3.5 4L0 -12l1.5 6c.5-1 1.5-3 3.5-4 .6 5-1 8-5 8.5-4-.5-5.6-3.5-5-8.5z" fill="' + ['#e0283c', '#f7d36b', '#f48fb1', '#e0283c'][i % 4] + '"/></g>';
    h += '<rect id="dawnsky" width="400" height="700" fill="#1b2266" opacity="0" style="transition:opacity .6s;pointer-events:none"/>';
    return h;
  }
  function istanbulLid(locked) {
    return '<div class="lid chest' + (locked ? '' : ' open') + '" id="lid"><div class="em">' + ico('tulip', '#ffd27a', '') .replace('width="64" height="64" ', 'style="width:30px" ') + '<svg viewBox="0 0 24 24" style="width:22px"><rect x="5" y="10" width="14" height="10" rx="2" fill="#ffd27a"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#ffd27a" stroke-width="2.4" fill="none"/></svg></div></div>';
  }
  function istanbulProgress(frac) {
    const ds = document.getElementById('dawnsky'); if (ds) ds.setAttribute('opacity', (frac * .5).toFixed(2));
    const f = document.getElementById('ferry'); if (f) f.style.transform = 'translateX(' + (frac * 270) + 'px)';
    const sn = document.getElementById('isunG'); if (sn) sn.style.transform = 'translateY(' + (frac * 50) + 'px)';
  }

  /* ---------- Endülüs: altın ikindi, toprak rengi saray, mavi çiniler ---------- */
  function andalusiaScene() {
    let h = '<defs><linearGradient id="ask" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8f4a"/><stop offset=".4" stop-color="#ffbf72"/><stop offset=".62" stop-color="#ffe6b8"/></linearGradient>'
      + '<linearGradient id="awall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaa964"/><stop offset="1" stop-color="#cf8445"/></linearGradient>'
      + '<linearGradient id="ain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f4f6e"/><stop offset="1" stop-color="#1d7a9a"/></linearGradient>'
      + '<linearGradient id="apool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fd3e0"/><stop offset="1" stop-color="#1d8aa8"/></linearGradient>'
      + '<radialGradient id="asun"><stop offset=".45" stop-color="#fff3c0"/><stop offset=".62" stop-color="#ffd27a" stop-opacity=".6"/><stop offset="1" stop-color="#ffb35a" stop-opacity="0"/></radialGradient></defs>';
    h += '<rect width="400" height="700" fill="url(#ask)"/>';
    h += '<g id="asunG" style="transition:transform .6s"><circle cx="200" cy="300" r="110" fill="url(#asun)"/><circle cx="200" cy="300" r="46" fill="#fff0b8"/></g>';
    // kırlangıçlar
    [[80, 180], [120, 200], [300, 160], [330, 190]].forEach(([x, y], i) => h += '<path d="M' + x + ' ' + y + 'q6 -6 12 0q6 -6 12 0" stroke="#7a3a1a" stroke-width="2" fill="none" style="animation:bob ' + (2 + i * .4) + 's ease-in-out infinite"/>');
    // uzak tepeler
    h += '<path d="M0 400 Q80 360 160 384 T320 370 T400 380 V420 H0z" fill="#e7a472" opacity=".7"/>';
    // selviler
    const cyp = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0-150C-16-110-18-40-14 0h28C18-40 16-110 0-150z" fill="#2a6a3a"/><path d="M2-140C10-100 12-40 10 0h4C18-40 16-110 0-150z" fill="#1d4f2a"/></g>';
    h += cyp(24, 470, 1) + cyp(54, 478, .8) + cyp(376, 470, 1) + cyp(346, 478, .8);
    // kule
    h += '<rect x="70" y="326" width="58" height="154" fill="url(#awall)"/><rect x="104" y="326" width="24" height="154" fill="#c27a3f" opacity=".5"/>';
    for (let i = 0; i < 5; i++) h += '<rect x="' + (70 + i * 12.5) + '" y="314" width="8" height="13" fill="#eaa964"/>';
    h += '<path d="M89 398a10 10 0 0 1 20 0v20H89z" fill="url(#ain)"/>';
    // saray duvarı ve mavi çini bandı
    h += '<rect x="60" y="388" width="290" height="92" fill="url(#awall)"/>';
    for (let i = 0; i < 25; i++) h += '<path d="M' + (60 + i * 11.6) + ' 388l5.8-8 5.8 8z" fill="#eaa964"/>';
    h += '<rect x="60" y="394" width="290" height="10" fill="#1f7fa8"/>';
    for (let i = 0; i < 24; i++) h += '<path d="M' + (66 + i * 12) + ' 399l3-3 3 3-3 3z" fill="#fff" opacity=".85"/>';
    // at nalı kemerler: içi gölgeli mavi, beyaz sütunlar
    const arch = (cx, yb, r, fill) => '<path d="M' + (cx - r * .82) + ' ' + yb + 'V' + (yb - 30 + r * .57).toFixed(1) + 'A' + r + ' ' + r + ' 0 1 1 ' + (cx + r * .82) + ' ' + (yb - 30 + r * .57).toFixed(1) + 'V' + yb + 'z" fill="' + fill + '"/>';
    for (let i = 0; i < 6; i++) { h += arch(150 + i * 36, 480, 17, '#f6e6cc'); h += arch(150 + i * 36, 480, 14, 'url(#ain)'); }
    for (let i = 0; i < 7; i++) h += '<rect x="' + (130 + i * 36) + '" y="446" width="5" height="34" fill="#fff5e2"/>';
    // portakal ağaçları
    [[96, 486], [314, 486]].forEach(([x, y]) => { h += '<rect x="' + (x - 3) + '" y="' + (y - 20) + '" width="6" height="22" fill="#7a4a2a"/><circle cx="' + x + '" cy="' + (y - 34) + '" r="22" fill="#3f8a3a"/><circle cx="' + (x - 8) + '" cy="' + (y - 40) + '" r="12" fill="#55a84a"/>'; [[-10, -30], [8, -42], [12, -26], [-4, -46], [-14, -40], [2, -22]].forEach(([dx, dy]) => h += '<circle cx="' + (x + dx) + '" cy="' + (y + dy) + '" r="3.4" fill="#ff8a1e"/>'); });
    // avlu: pişmiş toprak zemin, havuz, yansıma
    h += '<rect y="480" width="400" height="220" fill="#c9693a"/>';
    for (let i = 0; i < 9; i++) h += '<path d="M0 ' + (500 + i * 24) + 'H400" stroke="#b25a30" stroke-width="2"/>';
    for (let i = 0; i < 12; i++) h += '<path d="M' + (i * 36) + ' 480V700" stroke="#b25a30" stroke-width="2"/>';
    h += '<rect x="40" y="504" width="320" height="118" rx="8" fill="#f6e6cc"/><rect x="48" y="510" width="304" height="106" rx="5" fill="url(#apool)"/>';
    h += '<g opacity=".3" transform="translate(0 1000) scale(1 -1)">';
    for (let i = 0; i < 6; i++) h += arch(150 + i * 36, 490, 14, '#f6e6cc');
    h += '</g>';
    for (let i = 0; i < 6; i++) h += '<rect x="' + (70 + i * 48) + '" y="' + (530 + (i % 2) * 40) + '" width="34" height="2" rx="1" fill="#fff" opacity=".6" style="animation:drift ' + (4 + i) + 's ease-in-out infinite"/>';
    [[120, 600], [280, 600]].forEach(([x, y]) => { for (let k = 0; k < 4; k++) h += '<path d="M' + x + ' ' + y + 'q' + (k - 1.5) * 8 + ' -34 ' + (k - 1.5) * 16 + ' -6" stroke="#fff" stroke-width="1.8" fill="none" opacity=".85" style="animation:twk ' + (1 + k * .2) + 's infinite"/>'; });
    // zellij şerit
    h += '<rect y="668" width="400" height="32" fill="#f6e6cc"/>';
    for (let i = 0; i < 16; i++) h += '<svg x="' + (i * 26 - 2) + '" y="672" width="24" height="24" viewBox="0 0 24 24">' + SYM.tile.replace(/CC/g, i % 2 ? '#1f7fa8' : '#2fa84f') + '</svg>';
    h += '<rect id="dawnsky" width="400" height="700" fill="#4a1a5a" opacity="0" style="transition:opacity .6s;pointer-events:none"/>';
    return h;
  }
  function andalusiaLid(locked) {
    return '<div class="lid arch' + (locked ? '' : ' open') + '" id="lid"><div class="em"><svg viewBox="0 0 24 24" style="width:30px">' + SYM.tile.replace(/CC/g, '#ffd27a') + '</svg><svg viewBox="0 0 24 24" style="width:22px"><rect x="5" y="10" width="14" height="10" rx="2" fill="#ffd27a"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#ffd27a" stroke-width="2.4" fill="none"/></svg></div></div>';
  }
  function andalusiaProgress(frac) {
    const ds = document.getElementById('dawnsky'); if (ds) ds.setAttribute('opacity', (frac * .5).toFixed(2));
    const sn = document.getElementById('asunG'); if (sn) sn.style.transform = 'translateY(' + (frac * 110) + 'px)';
  }

  /* ---------- Uzay: neon camgöbeği ve mor, ızgara zemin ---------- */
  function spaceScene() {
    let h = '<defs><linearGradient id="ssk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05021a"/><stop offset=".5" stop-color="#1a0a4e"/><stop offset=".74" stop-color="#5a1580"/><stop offset=".78" stop-color="#ff3fb0"/></linearGradient>'
      + '<radialGradient id="neb1"><stop offset="0" stop-color="#ff3fd0" stop-opacity=".55"/><stop offset="1" stop-color="#ff3fd0" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="neb2"><stop offset="0" stop-color="#2ff0ff" stop-opacity=".45"/><stop offset="1" stop-color="#2ff0ff" stop-opacity="0"/></radialGradient>'
      + '<linearGradient id="pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ff6ff"/><stop offset=".5" stop-color="#3a7bff"/><stop offset="1" stop-color="#3a1580"/></linearGradient>'
      + '<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0848"/><stop offset="1" stop-color="#0a0220"/></linearGradient>'
      + '<radialGradient id="alert"><stop offset=".3" stop-color="#ff2a3a" stop-opacity="0"/><stop offset="1" stop-color="#ff2a3a" stop-opacity=".85"/></radialGradient></defs>';
    h += '<rect width="400" height="700" fill="url(#ssk)"/>';
    h += '<ellipse cx="80" cy="230" rx="180" ry="100" fill="url(#neb1)" style="animation:drift 14s ease-in-out infinite"/><ellipse cx="310" cy="330" rx="170" ry="90" fill="url(#neb2)" style="animation:drift 11s ease-in-out infinite"/>';
    for (let i = 0; i < 70; i++) h += tw((i * 89 + (i % 7) * 13) % 400, (i * 53) % 520, i % 6 ? .8 : 1.6, i);
    for (let i = 0; i < 3; i++) h += '<g style="animation:shoot ' + (7 + i * 3) + 's ' + (i * 2.5) + 's linear infinite;opacity:0"><path d="M' + (330 + i * 30) + ' ' + (60 + i * 90) + 'l40 -24" stroke="#bff" stroke-width="2" stroke-linecap="round"/></g>';
    // neon halkalı gezegen
    h += '<g transform="translate(300 190)"><path d="M-112 22 A116 26 0 0 1 112 -22" fill="none" stroke="#ff5fd8" stroke-width="5" opacity=".55" transform="rotate(-14)"/><circle r="64" fill="url(#pl)"/><path d="M-58 -16c40 10 80 6 116 -10M-62 14c42 10 82 6 120 -8" stroke="#fff" stroke-width="3" opacity=".18" fill="none"/>'
      + '<path d="M-112 22 A116 26 0 0 0 112 -22" fill="none" stroke="#ff5fd8" stroke-width="5" transform="rotate(-14)" style="filter:drop-shadow(0 0 6px #ff5fd8)"/></g>';
    h += '<circle cx="70" cy="110" r="16" fill="#ffd2f4"/><circle cx="64" cy="105" r="4" fill="#e8a6d8"/><circle cx="75" cy="116" r="3" fill="#e8a6d8"/>';
    // ufuk parıltısı ve neon ızgara zemin
    h += '<rect y="506" width="400" height="194" fill="url(#floor)"/><rect y="503" width="400" height="4" fill="#ff5fd8" style="filter:drop-shadow(0 0 8px #ff3fd0)"/>';
    let g = '<g stroke="#2ff0ff" stroke-width="1.5" opacity=".75" style="filter:drop-shadow(0 0 3px #2ff0ff)">';
    for (let i = -10; i <= 10; i++) g += '<path d="M' + (200 + i * 14) + ' 506L' + (200 + i * 70) + ' 700"/>';
    [512, 522, 536, 556, 584, 622, 672].forEach((y) => g += '<path d="M0 ' + y + 'H400"/>');
    h += g + '</g>';
    // istasyon kubbesi
    h += '<path d="M138 506a48 48 0 0 1 96 0z" fill="#2ff0ff" opacity=".18" stroke="#2ff0ff" stroke-width="2" style="filter:drop-shadow(0 0 6px #2ff0ff)"/><rect x="236" y="460" width="4" height="46" fill="#bff"/><circle cx="238" cy="458" r="4" fill="#ff3fb0" style="animation:twk 1s infinite"/>';
    [[160, 494], [186, 484], [212, 494]].forEach(([x, y], i) => h += '<rect x="' + x + '" y="' + y + '" width="7" height="7" rx="2" fill="#ffe27a" style="animation:twk ' + (2 + i) + 's infinite"/>');
    h += '<g transform="translate(110 330)"><g style="animation:bob 4s ease-in-out infinite"><svg x="-22" y="-22" width="44" height="44" viewBox="0 0 24 24">' + SYM.satellite.replace(/CC/g, '#bff') + '</svg></g></g>';
    h += '<rect id="dawnsky" width="400" height="700" fill="url(#alert)" opacity="0" style="transition:opacity .6s;pointer-events:none"/>';
    return h;
  }
  function spaceLid(locked) {
    return '<div class="lid hatch' + (locked ? '' : ' open') + '" id="lid"><div class="em"><span class="port"></span><svg viewBox="0 0 24 24" style="width:22px"><rect x="5" y="10" width="14" height="10" rx="2" fill="#ffd27a"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#ffd27a" stroke-width="2.4" fill="none"/></svg></div></div>';
  }
  function spaceProgress(frac) {
    const ds = document.getElementById('dawnsky'); if (ds) ds.setAttribute('opacity', (frac * .7).toFixed(2));
  }

  const SPARK = '<svg width="26" height="26" viewBox="0 0 24 24">' + SYM.tile.replace(/CC/g, '#ffd27a') + '</svg>';
  const STARP = '<svg width="24" height="24" viewBox="0 0 24 24">' + SYM.star.replace(/CC/g, '#ffe27a') + '</svg>';
  const GULL = '<svg width="44" height="22" viewBox="-24 -10 48 24"><path d="' + GULLP + '" fill="#fff" style="transform-origin:0 0;animation:flap .3s infinite"/></svg>';
  const done = (save, id) => { const p = save.w && save.w[id]; return !!(p && p.stars && p.stars[30]); };
  const chain = (id, prev, price) => (save) => {
    if (save.owned && save.owned[id]) return { open: true };
    if (done(save, prev)) return { open: true };
    return { open: false, price, prev };
  };

  Object.assign(WORLDS, {
    istanbul: {
      id: 'istanbul',
      levels: () => window.LEVELS_ISTANBUL || [],
      tok: [['#e0283c', 'tulip', '#fff'], ['#f5a623', 'tea', '#7a2a00'], ['#3d8bfd', 'nazar', '#0b2a66'], ['#d9a066', 'simit', '#5a2e05'], ['#eef3f8', 'gull', '#3a4a5a'], ['#ff7ab6', 'lokum', '#fff'], ['#2fa89a', 'lamp', '#fff']],
      scene: istanbulScene, lid: istanbulLid, progress: istanbulProgress,
      particle: GULL,
      loseIcon: ico('ferry', '#c8213a'),
      dawnIcon: ico('ferry', '#f4efe6', 'sun'),
      music: ['istanbul', 'istanbul_rush'],
      vars: { '--accent': '#d6243a', '--rim': 'linear-gradient(#ffffff,#d8c49a)', '--edge': 'rgba(255,255,255,.95)', '--glass': 'rgba(255,255,255,.28)', '--glow': '#fff3b0', '--bg': '#3fb4ec', '--mapbg': '#0f6f96', '--mapedge': '#7fd3f7', '--hid': '#3a8fb5', '--msg': '#fff', '--msgsh': '0 2px 4px rgba(0,40,70,.7)', '--bar': 'rgba(10,95,150,.55)', '--ctrl': 'rgba(8,85,130,.85)', '--btn': 'rgba(255,255,255,.2)', '--pillbg': 'rgba(10,85,140,.6)', '--titlesh': '0 3px 0 rgba(10,75,125,.65)' },
      icon: 'tulip', iconColor: '#e0283c',
      unlock: chain('istanbul', 'dracula', 1500),
    },
    andalusia: {
      id: 'andalusia',
      levels: () => window.LEVELS_ANDALUSIA || [],
      tok: [['#e0283c', 'pomegranate', '#ffe3e8'], ['#ff8a1e', 'orange', '#7a3300'], ['#f5c542', 'lantern', '#6a3a00'], ['#1f9aa8', 'tile', '#fff'], ['#7b3fd1', 'guitar', '#fff'], ['#ff5fa2', 'fan', '#fff'], ['#2fa84f', 'jasmine', '#fff']],
      scene: andalusiaScene, lid: andalusiaLid, progress: andalusiaProgress,
      particle: SPARK,
      loseIcon: ico('sunset', '#e0703a'),
      dawnIcon: ico('sunset', '#ffd27a', 'sun'),
      music: ['andalusia', 'andalusia_rush'],
      vars: { '--accent': '#1f7fa8', '--rim': 'linear-gradient(#f6e6cc,#b8763a)', '--edge': 'rgba(255,250,240,.95)', '--glass': 'rgba(255,245,230,.25)', '--glow': '#fff1c0', '--bg': '#ff8f4a', '--mapbg': '#8a3f22', '--mapedge': '#ffc985', '--hid': '#b8643a', '--msg': '#fff', '--msgsh': '0 2px 4px rgba(90,30,10,.75)', '--bar': 'rgba(150,65,20,.5)', '--ctrl': 'rgba(130,55,22,.88)', '--btn': 'rgba(255,255,255,.18)', '--pillbg': 'rgba(140,60,20,.6)', '--titlesh': '0 3px 0 rgba(150,65,20,.65)' },
      icon: 'tile', iconColor: '#1f9aa8',
      unlock: chain('andalusia', 'istanbul', 2000),
    },
    space: {
      id: 'space',
      levels: () => window.LEVELS_SPACE || [],
      tok: [['#f5a623', 'planet', '#6a3a00'], ['#e0283c', 'rocket', '#fff'], ['#4fbf4a', 'alien', '#eaffea'], ['#9aa8bd', 'robot', '#26324a'], ['#7b3fd1', 'ufo', '#fff'], ['#3d8bfd', 'satellite', '#fff'], ['#2fd6d6', 'comet', '#0a3a4a']],
      scene: spaceScene, lid: spaceLid, progress: spaceProgress,
      particle: STARP,
      loseIcon: ico('o2', '#3d8bfd'),
      dawnIcon: ico('o2', '#8fd8ff', 'sun'),
      music: ['space', 'space_alarm'],
      vars: { '--accent': '#c03fd6', '--rim': 'linear-gradient(#c8ffff,#2aa8c0)', '--edge': '#5ff4ff', '--glass': 'rgba(80,240,255,.1)', '--glow': '#2ff0ff', '--bg': '#05021a', '--mapbg': '#140838', '--mapedge': '#2ff0ff', '--hid': '#2a2470', '--msg': '#bff', '--msgsh': '0 0 8px #2ff0ff', '--bar': 'rgba(30,8,80,.65)', '--ctrl': 'rgba(20,6,60,.9)', '--btn': 'rgba(120,240,255,.14)', '--pillbg': 'rgba(40,10,100,.65)', '--title': '#bffcff', '--titlesh': '0 0 14px #2ff0ff, 0 2px 0 #5a1580' },
      icon: 'rocket', iconColor: '#6a3fd1',
      unlock: chain('space', 'andalusia', 2500),
    },
  });
  WORLDS.winter.unlockPrev = 'dracula';
  window.WORLD_ORDER = ['dracula', 'winter', 'istanbul', 'andalusia', 'space'];
})();
