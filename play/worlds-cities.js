// Şehir dünyaları: Roma, Kyoto, Rio, Paris, Bavyera. worlds-extra.js'ten sonra yüklenir.
// Dünya sırası ve kilit zinciri dosyanın sonunda: dile göre Drakula'dan sonra o dilin şehri gelir.
(function () {
  'use strict';
  const SYM = window.SYM, WORLDS = window.WORLDS;
  const rot = (n, f) => Array.from({ length: n }, (_, i) => f(i * 360 / n)).join('');
  const ico = (sym, c, cls) => '<svg ' + (cls ? 'class="' + cls + '" ' : 'width="64" height="64" ') + 'viewBox="0 0 24 24">' + SYM[sym].replace(/CC/g, c) + '</svg>';
  const tw = (x, y, r, i) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" opacity=".8" style="animation:twk ' + (1.6 + i % 4) + 's ' + (i % 6) * .3 + 's infinite"/>';
  const LOCK = '<svg viewBox="0 0 24 24" style="width:22px"><rect x="5" y="10" width="14" height="10" rx="2" fill="#ffd27a"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#ffd27a" stroke-width="2.4" fill="none"/></svg>';
  const lidOf = (cls, sym, col) => (locked) => '<div class="lid ' + cls + (locked ? '' : ' open') + '" id="lid"><div class="em"><svg viewBox="0 0 24 24" style="width:30px">' + SYM[sym].replace(/CC/g, col) + '</svg>' + LOCK + '</div></div>';
  const cloud = (x, y, s, d, c) => '<g style="animation:drift ' + d + 's ease-in-out infinite"><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + (c || '#fff') + '" opacity=".92"><ellipse cx="0" cy="0" rx="34" ry="14"/><ellipse cx="-18" cy="-8" rx="18" ry="14"/><ellipse cx="10" cy="-14" rx="22" ry="18"/><ellipse cx="30" cy="-4" rx="16" ry="11"/></g></g>';
  const dim = (op) => '<rect id="dawnsky" width="400" height="700" fill="' + op + '" opacity="0" style="transition:opacity .6s;pointer-events:none"/>';
  const setDim = (frac, k) => { const ds = document.getElementById('dawnsky'); if (ds) ds.setAttribute('opacity', (frac * k).toFixed(2)); };
  const sunMove = (id, frac, dy) => { const s = document.getElementById(id); if (s) s.style.transform = 'translateY(' + (frac * dy) + 'px)'; };

  Object.assign(SYM, {
    // Roma
    pizza: '<path d="M12 21.5 3.2 5.2C8.6 2.4 15.4 2.4 20.8 5.2z" fill="CC"/><path d="M4.6 6.8C9.2 4.6 14.8 4.6 19.4 6.8" stroke="#ffd27a" stroke-width="2.2" fill="none"/><g fill="#fff" opacity=".85"><circle cx="10" cy="9.5" r="1.4"/><circle cx="14.4" cy="10.5" r="1.3"/><circle cx="12" cy="14.5" r="1.2"/></g><g fill="#2f8a3a"><ellipse cx="12.6" cy="8" rx="1" ry=".6"/><ellipse cx="10.8" cy="12.2" rx="1" ry=".6"/></g>',
    espresso: '<path d="M5 9h12v5.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z" fill="CC"/><path d="M17 10.5h1.5a2.5 2.5 0 0 1 0 5H16.6" stroke="CC" stroke-width="1.8" fill="none"/><ellipse cx="11" cy="21" rx="8.5" ry="1.6" fill="CC"/><ellipse cx="11" cy="9.3" rx="5.4" ry="1.1" fill="#fff" opacity=".45"/><path d="M9 6.5c-.6-1.2.6-1.8 0-3M12.6 6.5c-.6-1.2.6-1.8 0-3" stroke="#fff" stroke-width="1.2" fill="none" opacity=".7" stroke-linecap="round"/>',
    gelato: '<path d="M7.4 11.2h9.2L12 22z" fill="#d9a066"/><path d="M8.6 13.2 15 13.2M9.6 16 14.4 16" stroke="#9a6a2a" stroke-width=".9"/><circle cx="12" cy="8.2" r="5" fill="CC"/><circle cx="8.4" cy="10.6" r="2.6" fill="CC"/><circle cx="15.6" cy="10.6" r="2.6" fill="CC"/><circle cx="10.3" cy="6.4" r="1.3" fill="#fff" opacity=".5"/><circle cx="12" cy="2.6" r="1.4" fill="#e0283c"/>',
    lemon: '<path d="M3.2 12.5C3.2 7.8 7.4 4.6 12 4.6s8.8 3.2 8.8 7.9-4.2 7.4-8.8 7.4-8.8-2.7-8.8-7.4z" fill="CC"/><path d="M2 12.5 3.6 11.3M22 12.5l-1.6 1.2" stroke="CC" stroke-width="2" stroke-linecap="round"/><path d="M12 4.6c1-2.2 3.4-3.2 5.8-2.6-1 2.2-3.4 3.2-5.8 2.6z" fill="#2f8a3a"/><ellipse cx="8.6" cy="10" rx="2" ry="1.2" fill="#fff" opacity=".5"/>',
    olive: '<path d="M12 21.5V9.5" stroke="#5a3a1a" stroke-width="1.6"/><path d="M12 11c-3.4-.4-6-2.6-6.6-5.6 3.4.2 6 2.4 6.6 5.6zM12 14.6c3.4-.4 6-2.6 6.6-5.6-3.4.2-6 2.4-6.6 5.6z" fill="#7aa84a"/><ellipse cx="8.2" cy="15.6" rx="3" ry="3.8" fill="CC"/><ellipse cx="15.8" cy="17.6" rx="2.8" ry="3.5" fill="CC"/><circle cx="7.4" cy="14.4" r=".9" fill="#fff" opacity=".6"/>',
    vespa: '<circle cx="6.2" cy="17.6" r="3.2" fill="none" stroke="CC" stroke-width="2.2"/><circle cx="18.2" cy="17.6" r="3.2" fill="none" stroke="CC" stroke-width="2.2"/><path d="M4.4 15.2c1-3 3.6-4.6 7-4.6h3.6l1.6 6.4h-6.8c-1.2-1.6-3-2.2-5.4-1.8zM15 10.6 13.6 4.2h2.6" fill="CC" stroke="CC" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.4 10.6c2.2.2 4 1.6 4.6 3.8" stroke="CC" stroke-width="2" fill="none"/><circle cx="13.8" cy="4.2" r="1.1" fill="#fff"/>',
    grape: '<path d="M12 5.4V2.4M12 4c1.4-1.6 3.8-1.6 5 .2-1.6 1-3.6.8-5-.2z" stroke="#2f8a3a" stroke-width="1.4" fill="#4fbf4a"/><g fill="CC"><circle cx="8.6" cy="8.4" r="2.6"/><circle cx="12" cy="8" r="2.6"/><circle cx="15.4" cy="8.4" r="2.6"/><circle cx="10.2" cy="12" r="2.6"/><circle cx="13.8" cy="12" r="2.6"/><circle cx="12" cy="15.6" r="2.6"/><circle cx="12" cy="19.2" r="2.3"/></g><g fill="#fff" opacity=".45"><circle cx="7.8" cy="7.6" r=".8"/><circle cx="11.2" cy="7.2" r=".8"/><circle cx="9.4" cy="11.2" r=".8"/></g>',
    // Kyoto
    sakura: '<g fill="CC">' + rot(5, (a) => '<path d="M12 12C9.6 9.2 9.8 5 12 3.2c.6.8 1.4 1 2 .4.9 3.2-.2 6.4-2 8.4z" transform="rotate(' + a + ' 12 12)"/>') + '</g><circle cx="12" cy="12" r="2" fill="#ffe27a"/><g fill="#e0285a">' + rot(5, (a) => '<circle cx="12" cy="9.2" r=".5" transform="rotate(' + (a + 36) + ' 12 12)"/>') + '</g>',
    koi: '<path d="M2.6 12c3-4.4 9.6-5.4 14.2-2.4l3.6-3v11l-3.6-3C12.2 17.4 5.6 16.4 2.6 12z" fill="CC"/><path d="M7.4 8.6c1.8 1 2.2 3 1.4 5M11.6 8.4c1.4 1.4 1.2 4.2-.2 6" stroke="#fff" stroke-width="2" fill="none" opacity=".85"/><circle cx="5.6" cy="11" r="1" fill="#1a1a2a"/>',
    daruma: '<path d="M12 2.6c5 0 8.4 4.2 8.4 9.4 0 5.6-3.8 9.4-8.4 9.4S3.6 17.6 3.6 12c0-5.2 3.4-9.4 8.4-9.4z" fill="CC"/><ellipse cx="12" cy="11" rx="5.2" ry="4.6" fill="#ffe8d6"/><circle cx="9.8" cy="10.4" r="1.5" fill="#1a1a2a"/><circle cx="14.2" cy="10.4" r="1.5" fill="#fff" stroke="#1a1a2a" stroke-width=".8"/><path d="M8 8c1-.6 2.4-.6 3 0M13 8c.6-.6 2-.6 3 0" stroke="#1a1a2a" stroke-width=".9" fill="none"/><path d="M8.4 17.2h7.2" stroke="#ffd27a" stroke-width="1.6" stroke-linecap="round"/>',
    matcha: '<path d="M3.4 9.4h17.2c-.4 6.4-4 10.4-8.6 10.4S3.8 15.8 3.4 9.4z" fill="CC"/><ellipse cx="12" cy="9.4" rx="8.6" ry="2" fill="#bff0a6"/><path d="M8 20.6h8" stroke="CC" stroke-width="2" stroke-linecap="round"/><path d="M9.6 6.2c-.6-1.2.6-1.8 0-3M13.4 6.2c-.6-1.2.6-1.8 0-3" stroke="#fff" stroke-width="1.1" fill="none" opacity=".7" stroke-linecap="round"/><path d="M6.4 13.6c2.4 1.2 8.8 1.2 11.2 0" stroke="#fff" stroke-width=".9" fill="none" opacity=".45"/>',
    uchiwa: '<path d="M12 13.4V22" stroke="#8a5a3a" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="8.4" r="6.8" fill="CC"/><circle cx="12" cy="8.4" r="6.8" fill="none" stroke="#fff" stroke-width="1" opacity=".6"/><path d="M8 7.4c1.4-1.8 3.6-1.8 4.6 0s3.2 1.8 4.4 0" stroke="#fff" stroke-width="1.4" fill="none"/><path d="M7.6 10.6c1.4-1.8 3.6-1.8 4.6 0s3.2 1.8 4.4 0" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7"/>',
    onigiri: '<path d="M12 2.8c2 0 9.2 11.6 9.2 14.4 0 2.6-2.6 3.6-9.2 3.6S2.8 19.8 2.8 17.2C2.8 14.4 10 2.8 12 2.8z" fill="CC"/><rect x="8.2" y="13.4" width="7.6" height="7.4" rx="1" fill="#1f3a2a"/><g fill="#d6dce6"><circle cx="9" cy="9" r=".6"/><circle cx="14.4" cy="8.4" r=".6"/><circle cx="17" cy="13.4" r=".6"/><circle cx="6.6" cy="13.2" r=".6"/></g>',
    crane: '<path d="M2.4 13.8 10.6 9 12 3.4l1.8 5.4 7.8-1.4-6 5.2 4.6 6.6-8.4-4.2-6.8 3z" fill="CC"/><path d="M12 3.4 12.2 14M10.6 9 15.4 12.6" stroke="#fff" stroke-width=".9" opacity=".55"/><path d="M2.4 13.8 1 12.4" stroke="CC" stroke-width="1.4" stroke-linecap="round"/>',
    // Rio
    feather: '<path d="M18.8 2.6C10.4 3.6 5.4 9.6 4.6 19.4 13.2 17.6 18.6 11.4 18.8 2.6z" fill="CC"/><path d="M4 21 17 4.4" stroke="#fff" stroke-width="1.1" opacity=".75"/><path d="M9.4 14.2 6.8 12.8M11.6 11.4 8.6 9.8M13.8 8.6l-2.4-1.4M10 14.6l3 .6M12.4 11.6l3 .6" stroke="#fff" stroke-width=".8" opacity=".55"/>',
    maraca: '<path d="M13.6 12.6 20.6 20.6" stroke="#8a5a3a" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="9.4" cy="8.6" rx="6.6" ry="6.4" fill="CC" transform="rotate(-40 9.4 8.6)"/><path d="M4.4 9.4c2.2 2.6 5.4 3.8 8.8 3.2M5.6 5.2c2.4 2.2 5.4 3.2 8.6 2.8" stroke="#fff" stroke-width="1.2" fill="none" opacity=".75"/><circle cx="7.2" cy="5.8" r="1.2" fill="#fff" opacity=".55"/>',
    parrot: '<path d="M14.4 3c-4.4 0-7.4 3.4-7.4 7.8 0 4.2 2.2 6.8 5.4 7.6l-2.6 3.4 4.4-1.4 1.6 1.6.6-4.6c2.2-1.6 3.4-4 3.4-6.8C19.8 6.2 17.6 3 14.4 3z" fill="CC"/><path d="M16.4 4.2c2.6.4 4.4 2.4 4.6 4.8-1.8-.8-3.4-.8-4.8 0z" fill="#ffd27a"/><circle cx="15.2" cy="7.4" r="1.2" fill="#1a1a2a"/><path d="M8.2 12.6c2-.4 4 .4 5.2 2.4M8.6 15.4c1.8-.2 3.4.6 4.2 2" stroke="#3d8bfd" stroke-width="1.6" fill="none"/>',
    coconut: '<circle cx="11.4" cy="13.6" r="8" fill="CC"/><ellipse cx="11.4" cy="9.4" rx="6.6" ry="2.6" fill="#f4efe6"/><path d="M14 9.2 18.6 2.2" stroke="#ff7ab6" stroke-width="1.6" stroke-linecap="round"/><path d="M17.6 4 20.4 2.6" stroke="#ff7ab6" stroke-width="1.6" stroke-linecap="round"/><path d="M5.2 6.2c1.6-2.4 4.4-2.8 6.2-1.2-2 .8-3.4 1.8-4.4 3.4z" fill="#4fbf4a"/><circle cx="8" cy="15.4" r="1.2" fill="#fff" opacity=".25"/>',
    drum: '<ellipse cx="12" cy="7" rx="8.6" ry="3.2" fill="#f4efe6"/><path d="M3.4 7v10c0 1.8 3.8 3.2 8.6 3.2s8.6-1.4 8.6-3.2V7c0 1.8-3.8 3.2-8.6 3.2S3.4 8.8 3.4 7z" fill="CC"/><path d="M3.6 9.4 7 18.6 10.4 10.2 13.8 19.4 17 10.2 20.4 17.6" stroke="#ffd27a" stroke-width="1.2" fill="none"/><path d="M15 2.6 18 6M9 2.6 6 6" stroke="#8a5a3a" stroke-width="1.6" stroke-linecap="round"/>',
    sunstar: '<g fill="CC">' + rot(8, (a) => '<path d="M12 1.6 13.6 6h-3.2z" transform="rotate(' + a + ' 12 12)"/>') + '</g><circle cx="12" cy="12" r="5.6" fill="CC"/><circle cx="10" cy="11" r=".9" fill="#7a3300"/><circle cx="14" cy="11" r=".9" fill="#7a3300"/><path d="M9.6 13.8c1.4 1.4 3.4 1.4 4.8 0" stroke="#7a3300" stroke-width="1" fill="none" stroke-linecap="round"/>',
    surfboard: '<path d="M16.8 2.2c3.4 1.6 4.4 5 2 9.4l-7.6 10.6c-1 1.2-2.4 1.2-3.4.4l-1.2-1c-1-.8-1.2-2.2-.2-3.4l8.2-10c1.4-1.8 1.8-3.8 2.2-6z" fill="CC"/><path d="M17.2 4.2 8.4 19.2" stroke="#fff" stroke-width="1.4" opacity=".7"/><path d="M14.2 8.2l2.4 1.8" stroke="#ffd27a" stroke-width="1.6"/>',
    // Paris
    croissant: '<path d="M2.6 15.6C3.4 9.4 7.4 5.8 12 5.8s8.6 3.6 9.4 9.8l-3.4.8-1.8-3.6-2 4.2H9.8l-2-4.2-1.8 3.6z" fill="CC"/><path d="M7.8 12.6 9.6 7.4M16.2 12.6 14.4 7.4M12 16.6V5.8" stroke="#9a5a12" stroke-width="1" fill="none" opacity=".7"/><ellipse cx="9.4" cy="8.6" rx="1.6" ry=".8" fill="#fff" opacity=".4"/>',
    macaron: '<path d="M3.6 9.6C3.6 6.6 7.4 4.6 12 4.6s8.4 2 8.4 5z" fill="CC"/><path d="M3.6 14.4c0 3 3.8 5 8.4 5s8.4-2 8.4-5z" fill="CC"/><rect x="3.4" y="10.2" width="17.2" height="3.6" rx="1.8" fill="#fff4e6"/><path d="M4 9.6h16M4 14.4h16" stroke="#fff" stroke-width="1" opacity=".5"/><ellipse cx="8.6" cy="6.8" rx="2" ry=".9" fill="#fff" opacity=".45"/>',
    beret: '<path d="M2.6 13.4c0-4.6 4.4-7.8 10-7.8s9.2 2.6 9.2 6.4c0 3-4.4 4.8-10 4.8S2.6 16.2 2.6 13.4z" fill="CC"/><path d="M12.4 5.8 13 2.6" stroke="CC" stroke-width="2" stroke-linecap="round"/><path d="M5 15.4c3.6 1.6 10.4 1.6 14.6-.6" stroke="#fff" stroke-width="1" fill="none" opacity=".5"/><ellipse cx="9" cy="9" rx="2.6" ry="1.2" fill="#fff" opacity=".35"/>',
    baguette: '<path d="M3.4 18.6C2 17.2 2.4 15.4 4.4 13.4l9-9c2-2 3.8-2.4 5.2-1 1.4 1.4 1 3.2-1 5.2l-9 9c-2 2-3.8 2.4-5.2 1z" fill="CC"/><path d="M8 12.6l1.6 2.6M11.2 9.4l1.6 2.6M14.4 6.2l1.6 2.6" stroke="#fff4e6" stroke-width="1.4" stroke-linecap="round"/>',
    perfume: '<rect x="10" y="2.4" width="4" height="3" rx=".8" fill="#ffd27a"/><rect x="11" y="5.2" width="2" height="2" fill="#ffd27a"/><path d="M6.4 9.6c0-1.6 1.2-2.6 2.6-2.6h6c1.4 0 2.6 1 2.6 2.6v9.2c0 1.6-1.2 2.8-2.8 2.8H9.2c-1.6 0-2.8-1.2-2.8-2.8z" fill="CC"/><path d="M8.6 10v8" stroke="#fff" stroke-width="1.4" opacity=".6" stroke-linecap="round"/><circle cx="14" cy="14.4" r="2" fill="#fff" opacity=".35"/>',
    bicycle: '<circle cx="5.6" cy="16" r="4" fill="none" stroke="CC" stroke-width="2"/><circle cx="18.4" cy="16" r="4" fill="none" stroke="CC" stroke-width="2"/><path d="M5.6 16 9.4 8.4h7l2 7.6M9.4 8.4 12 16h-6.4M16.4 8.4 12 16M8.4 6.4h3M15.4 5.6h2.6" stroke="CC" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 6h4v3h-4z" fill="#d9a066"/>',
    eiffel: '<path d="M12 1.6 12.8 6h.8l1 5.2h-1.2l2.4 7.4h1.4v2H14.4L13 16.6h-2l-1.4 3.6H6.8v-2h1.4l2.4-7.4H9.4l1-5.2h.8z" fill="CC"/><path d="M10.6 11.2h2.8M9.6 18.6c.8-2.4 3.8-2.4 4.8 0" stroke="#fff" stroke-width=".9" fill="none" opacity=".6"/>',
    // Bavyera
    pretzel: '<path d="M12 9.4C10.4 5.2 4.6 3.6 3.2 8c-1.6 4.8 3.6 10.2 8.8 11.4 5.2-1.2 10.4-6.6 8.8-11.4-1.4-4.4-7.2-2.8-8.8 1.4zM12 9.4 7.6 16.6M12 9.4l4.4 7.2" fill="none" stroke="CC" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><g fill="#fff"><circle cx="5.2" cy="8.4" r=".6"/><circle cx="18.8" cy="8.4" r=".6"/><circle cx="12" cy="18" r=".6"/><circle cx="8.4" cy="13" r=".5"/><circle cx="15.6" cy="13" r=".5"/></g>',
    gingerheart: '<path d="M12 21.2C5.2 16.6 2.4 12.8 2.4 8.8c0-3.2 2.4-5.4 5.2-5.4 1.8 0 3.4 1 4.4 2.4 1-1.4 2.6-2.4 4.4-2.4 2.8 0 5.2 2.2 5.2 5.4 0 4-2.8 7.8-9.6 12.4z" fill="CC"/><path d="M12 19.4C6.6 15.6 4.4 12.6 4.4 9.2c0-2.2 1.6-3.8 3.4-3.8 1.6 0 3 1 4.2 2.6 1.2-1.6 2.6-2.6 4.2-2.6 1.8 0 3.4 1.6 3.4 3.8 0 3.4-2.2 6.4-7.6 10.2z" fill="none" stroke="#fff" stroke-width="1.1" stroke-dasharray="1.4 1.2"/><path d="M8.6 11.6h6.8" stroke="#ffd27a" stroke-width="1.4" stroke-linecap="round"/>',
    cuckoo: '<path d="M12 2.2 2.6 9.6h18.8z" fill="CC"/><rect x="5" y="9.4" width="14" height="11" rx="1" fill="CC"/><circle cx="12" cy="14.6" r="4" fill="#f4efe6"/><path d="M12 12.4v2.4l1.6 1" stroke="#3a2a1a" stroke-width="1" fill="none" stroke-linecap="round"/><path d="M10.4 5.8h3.2v2.6h-3.2z" fill="#3a2a1a"/><circle cx="12" cy="7" r="1" fill="#ffd27a"/><path d="M9 20.4v1.8M15 20.4v1.8" stroke="CC" stroke-width="1.4"/>',
    edelweiss: '<g fill="CC">' + rot(8, (a) => '<path d="M12 12c-1-2.4-1.4-5.2 0-8.6 1.4 3.4 1 6.2 0 8.6z" transform="rotate(' + a + ' 12 12)"/>') + '</g><g fill="#f5c542"><circle cx="12" cy="12" r="1.4"/><circle cx="10.4" cy="11" r=".9"/><circle cx="13.6" cy="11" r=".9"/><circle cx="12" cy="13.8" r=".9"/></g>',
    alpinehat: '<path d="M2.4 16.6c2.4-1.2 4.4-1.6 6-1.8C8.6 10 9.8 6.6 12.2 6.6s3.6 3.4 3.8 8.2c1.6.2 3.6.6 6 1.8-5.6 1.8-14 1.8-19.6 0z" fill="CC"/><path d="M8.4 14.8c2.4-.6 5.2-.6 7.6 0" stroke="#e0283c" stroke-width="1.6" fill="none"/><path d="M15.6 13.4c1.4-3.4 3.4-6 5.4-7-1 2.6-2.2 5-4 7.4z" fill="#f4efe6"/>',
    cowbell: '<path d="M10 3.4h4v2.4h-4z" fill="#8a5a3a"/><path d="M7.4 6.4h9.2l2.4 12.2H5z" fill="CC"/><rect x="4.2" y="18" width="15.6" height="2.4" rx="1.2" fill="CC"/><circle cx="12" cy="21.4" r="1.4" fill="#8a5a3a"/><path d="M9.2 9.4 8 16.4" stroke="#fff" stroke-width="1.2" opacity=".6" stroke-linecap="round"/><path d="M5 4.4c2-1.6 4-2 5-1M19 4.4c-2-1.6-4-2-5-1" stroke="#e0283c" stroke-width="1.4" fill="none"/>',
    accordion: '<rect x="2.4" y="6.6" width="4.4" height="12.6" rx="1" fill="CC"/><rect x="17.2" y="6.6" width="4.4" height="12.6" rx="1" fill="CC"/><path d="M6.8 7.2l1.6 12 1.8-12 1.8 12 1.8-12 1.8 12 1.6-12" stroke="CC" stroke-width="1.6" fill="#fff4e6" stroke-linejoin="round"/><g fill="#fff"><circle cx="4.6" cy="9.4" r=".7"/><circle cx="4.6" cy="12" r=".7"/><circle cx="4.6" cy="14.6" r=".7"/><circle cx="19.4" cy="9.4" r=".7"/><circle cx="19.4" cy="12" r=".7"/><circle cx="19.4" cy="14.6" r=".7"/></g>',
  });

  /* ---------- Roma: sıcak ikindi, terrakota çatılar, Kolezyum ---------- */
  function romeScene() {
    let h = '<defs><linearGradient id="rsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ac4ef"/><stop offset=".45" stop-color="#bfe2f2"/><stop offset=".68" stop-color="#ffe2b0"/></linearGradient>'
      + '<radialGradient id="rsun"><stop offset=".45" stop-color="#fff6c8"/><stop offset=".65" stop-color="#ffd27a" stop-opacity=".5"/><stop offset="1" stop-color="#ffb35a" stop-opacity="0"/></radialGradient>'
      + '<linearGradient id="rcol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9c99a"/><stop offset="1" stop-color="#c9985e"/></linearGradient></defs>';
    h += '<rect width="400" height="700" fill="url(#rsk)"/>';
    h += '<g id="rsunG" style="transition:transform .6s"><circle cx="80" cy="150" r="70" fill="url(#rsun)"/><circle cx="80" cy="150" r="28" fill="#fff4c0"/></g>';
    h += cloud(260, 120, .9, 11) + cloud(330, 220, .6, 14) + cloud(150, 260, .55, 9);
    // uzak kubbe ve tepeler
    h += '<path d="M0 420 Q80 395 170 410 T400 400 V440 H0z" fill="#b9c9a8"/>';
    h += '<path d="M300 405a32 32 0 0 1 64 0z" fill="#9aa8b8"/><rect x="328" y="352" width="8" height="22" fill="#9aa8b8"/><path d="M332 340l4 14h-8z" fill="#9aa8b8"/><path d="M304 375a28 28 0 0 1 56 0" fill="#a8b6c4"/>';
    // selviler
    const cyp = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0-120C-12-90-14-30-11 0h22C14-30 12-90 0-120z" fill="#2f6a3a"/></g>';
    h += cyp(30, 470, 1) + cyp(56, 476, .8) + cyp(372, 470, .9);
    // Kolezyum
    h += '<path d="M70 470V350c40-22 220-22 260 0v120z" fill="url(#rcol)"/><path d="M250 470V338c30 4 60 8 80 12v120z" fill="#b8844e" opacity=".55"/>';
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) {
      const x = 84 + i * 26.5, y = 362 + r * 34;
      h += '<path d="M' + x + ' ' + (y + 26) + 'v-14a8 8 0 0 1 16 0v14z" fill="#5a3a2a" opacity="' + (.75 - r * .1) + '"/>';
    }
    h += '<path d="M70 350c40-22 220-22 260 0" stroke="#f4dcae" stroke-width="5" fill="none"/><path d="M70 384h260M70 418h260M70 452h260" stroke="#f4dcae" stroke-width="3" opacity=".7"/>';
    // terrakota çatılar
    const HC = ['#e9a06a', '#f2c27a', '#e48a5a', '#f0b57a', '#d9875a'];
    for (let i = 0; i < 9; i++) { const x = i * 46 - 6, hh = 34 + (i % 3) * 12; h += '<rect x="' + x + '" y="' + (500 - hh) + '" width="44" height="' + hh + '" fill="' + HC[i % 5] + '"/><path d="M' + (x - 3) + ' ' + (500 - hh) + 'l25 -12 25 12z" fill="#b8492a"/><rect x="' + (x + 10) + '" y="' + (508 - hh) + '" width="7" height="10" fill="#3a6a5a"/><rect x="' + (x + 26) + '" y="' + (508 - hh) + '" width="7" height="10" fill="#3a6a5a"/>'; }
    // meydan, çeşme, arnavut kaldırımı
    h += '<rect y="500" width="400" height="200" fill="#d9b889"/>';
    for (let r = 0; r < 8; r++) for (let i = 0; i < 14; i++) h += '<rect x="' + (i * 30 + (r % 2) * 15 - 10) + '" y="' + (510 + r * 24) + '" width="26" height="20" rx="5" fill="#c9a676" opacity=".7"/>';
    h += '<ellipse cx="200" cy="600" rx="110" ry="30" fill="#bfa27a"/><ellipse cx="200" cy="596" rx="96" ry="24" fill="#5fc4dc"/>';
    for (let k = 0; k < 5; k++) h += '<path d="M200 580q' + (k - 2) * 12 + ' -50 ' + (k - 2) * 24 + ' -8" stroke="#e8fbff" stroke-width="2" fill="none" opacity=".85" style="animation:twk ' + (1 + k * .2) + 's infinite"/>';
    h += '<rect x="194" y="560" width="12" height="36" fill="#e9d6b6"/><circle cx="200" cy="556" r="9" fill="#e9d6b6"/>';
    h += dim('#5a2a6a');
    return h;
  }
  function romeProgress(frac) { setDim(frac, .5); sunMove('rsunG', frac, 120); }

  /* ---------- Kyoto: pembe akşam, pagoda, torii, sakura ---------- */
  function kyotoScene() {
    let h = '<defs><linearGradient id="ksk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a5ab8"/><stop offset=".4" stop-color="#e48ab8"/><stop offset=".66" stop-color="#ffd3c4"/></linearGradient>'
      + '<linearGradient id="kpond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ab8d8"/><stop offset="1" stop-color="#3a6a98"/></linearGradient></defs>';
    h += '<rect width="400" height="700" fill="url(#ksk)"/>';
    for (let i = 0; i < 18; i++) h += tw((i * 89) % 400, (i * 31) % 160, i % 4 ? .8 : 1.3, i);
    h += '<g id="kmoonG" style="transition:transform .6s"><circle cx="300" cy="140" r="34" fill="#fff6e8"/><circle cx="300" cy="140" r="54" fill="#fff6e8" opacity=".18"/></g>';
    // uzak dağlar
    h += '<path d="M0 400 L70 330 L130 380 L210 300 L290 370 L350 330 L400 360 V430 H0z" fill="#8a6aa8" opacity=".7"/>';
    // pagoda
    const P = '#3a2440';
    let pg = '<g fill="' + P + '">';
    for (let i = 0; i < 5; i++) { const y = 420 - i * 34, w = 70 - i * 9; pg += '<rect x="' + (300 - w / 2 + 6) + '" y="' + (y - 18) + '" width="' + (w - 12) + '" height="18"/><path d="M' + (300 - w / 2 - 10) + ' ' + (y - 16) + 'q' + (w / 2 + 10) + ' -16 ' + (w + 20) + ' 0l-8 -8h' + (-(w + 4)) + 'z"/>'; }
    pg += '<rect x="298" y="226" width="4" height="40"/></g>';
    h += pg;
    // sakura ağaçları
    const tree = (x, y, s) => { let t = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0v-60M0-40l-24-24M0-48l20-22" stroke="#4a2a2a" stroke-width="7" fill="none" stroke-linecap="round"/>'; [[-30, -70, 30], [0, -86, 36], [28, -74, 30], [-10, -60, 26], [18, -56, 24]].forEach(([cx, cy, r]) => t += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffb0cc"/><circle cx="' + (cx - r * .3) + '" cy="' + (cy - r * .3) + '" r="' + (r * .55) + '" fill="#ffd0e0"/>'); return t + '</g>'; };
    h += tree(70, 480, 1.1) + tree(390, 470, .8);
    // torii kapısı
    h += '<g fill="#d63a2a"><rect x="150" y="380" width="10" height="100"/><rect x="230" y="380" width="10" height="100"/><path d="M130 372q65 -14 130 0l-4 -10q-61 -12 -122 0z"/><rect x="140" y="390" width="110" height="8"/></g><rect x="128" y="362" width="134" height="6" fill="#2a1a20"/>';
    // gölet ve köprü
    h += '<rect y="480" width="400" height="220" fill="#7aa86a"/><ellipse cx="200" cy="600" rx="190" ry="70" fill="url(#kpond)"/>';
    h += '<path d="M90 560q110 -50 220 0" stroke="#d63a2a" stroke-width="8" fill="none"/><path d="M110 548v14M150 530v18M200 523v18M250 530v18M290 548v14" stroke="#d63a2a" stroke-width="3"/>';
    [[150, 610, '#ff8a1e'], [250, 630, '#f4efe6'], [210, 590, '#ff8a1e']].forEach(([x, y, c], i) => h += '<g style="animation:drift ' + (5 + i) + 's ease-in-out infinite"><ellipse cx="' + x + '" cy="' + y + '" rx="12" ry="5" fill="' + c + '"/><path d="M' + (x + 10) + ' ' + y + 'l8 -5v10z" fill="' + c + '"/></g>');
    // taş fenerler
    [[40, 560], [360, 560]].forEach(([x, y]) => h += '<g fill="#9a9aa8"><rect x="' + (x - 4) + '" y="' + (y - 30) + '" width="8" height="30"/><rect x="' + (x - 12) + '" y="' + (y - 46) + '" width="24" height="16" rx="2"/><path d="M' + (x - 16) + ' ' + (y - 46) + 'l16 -12 16 12z"/></g><rect x="' + (x - 6) + '" y="' + (y - 43) + '" width="12" height="10" fill="#ffd27a" style="animation:twk 2.4s infinite"/>');
    // düşen yapraklar
    h += '<g id="petals">';
    for (let i = 0; i < 14; i++) h += '<ellipse cx="' + ((i * 61) % 400) + '" cy="' + (-20 - (i * 47) % 300) + '" rx="3" ry="2" fill="#ffc0d6" style="animation:fall ' + (6 + i % 5) + 's ' + (i * .6) + 's linear infinite"/>';
    h += '</g>';
    h += dim('#1a1440');
    return h;
  }
  function kyotoProgress(frac) { setDim(frac, .55); sunMove('kmoonG', frac, -40); }

  /* ---------- Rio: parlak gün, Şeker Somunu dağı, plaj, dalgalı kaldırım ---------- */
  function rioScene() {
    let h = '<defs><linearGradient id="osk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1ea8e8"/><stop offset=".5" stop-color="#7fd6f6"/><stop offset=".64" stop-color="#e8f8ff"/></linearGradient>'
      + '<linearGradient id="osea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1fc4c8"/><stop offset="1" stop-color="#0a7aa8"/></linearGradient></defs>';
    h += '<rect width="400" height="700" fill="url(#osk)"/>';
    h += '<g id="osunG" style="transition:transform .6s"><circle cx="330" cy="110" r="36" fill="#fff3a0"/><circle cx="330" cy="110" r="58" fill="#fff3a0" opacity=".25"/></g>';
    h += cloud(90, 120, .8, 10) + cloud(220, 190, .6, 13);
    // dağlar: Şeker Somunu ve yeşil tepeler
    h += '<path d="M0 420 Q40 360 90 380 T190 400 L400 410 V450 H0z" fill="#3f9a5a"/>';
    h += '<path d="M240 420c0-70 18-130 48-136 30 6 46 66 46 136z" fill="#4a7a5a"/><path d="M290 290c14 4 26 30 34 70" stroke="#6aa87a" stroke-width="6" fill="none" opacity=".6"/>';
    h += '<path d="M330 420c4-30 20-50 36-50s30 20 34 50z" fill="#4a7a5a"/>';
    h += '<path d="M290 288 L360 372" stroke="#3a3a4a" stroke-width="1.2"/><rect x="318" y="320" width="10" height="8" rx="2" fill="#e0283c" style="animation:bob 3s ease-in-out infinite"/>';
    // deniz ve plaj
    h += '<rect y="420" width="400" height="90" fill="url(#osea)"/>';
    for (let i = 0; i < 10; i++) h += '<path d="M' + ((i * 53) % 400) + ' ' + (436 + (i * 17) % 60) + 'q10 -5 20 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6" style="animation:drift ' + (4 + i % 3) + 's ease-in-out infinite"/>';
    h += '<path d="M0 500 Q200 480 400 500 V560 H0z" fill="#f6dca0"/>';
    // palmiyeler
    const palm = (x, y, s, f) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><path d="M0 0c4-40 0-80-10-110" stroke="#8a5a2a" stroke-width="7" fill="none" stroke-linecap="round"/>' + [[-60, -100], [-40, -140], [10, -140], [40, -112], [-20, -150]].map(([dx, dy]) => '<path d="M-10 -110Q' + ((dx - 10) / 2) + ' ' + (dy - 20) + ' ' + dx + ' ' + (dy + 20) + '" stroke="#2f9a4a" stroke-width="9" fill="none" stroke-linecap="round"/>').join('') + '<circle cx="-8" cy="-104" r="6" fill="#6a4a2a"/></g>';
    h += palm(40, 540, .9) + palm(370, 545, .8, true);
    // Copacabana kaldırımı
    h += '<rect y="555" width="400" height="145" fill="#f4efe6"/>';
    for (let i = 0; i < 6; i++) h += '<path d="M-20 ' + (570 + i * 24) + ' q25 -14 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" stroke="#1a1a2a" stroke-width="7" fill="none"/>';
    // konfeti
    const CC = ['#ff3fb0', '#ffd24a', '#3fe08a', '#3d8bfd', '#ff8a1e'];
    for (let i = 0; i < 18; i++) h += '<rect x="' + ((i * 71) % 400) + '" y="' + (-10 - (i * 43) % 300) + '" width="5" height="9" fill="' + CC[i % 5] + '" style="animation:fall ' + (5 + i % 4) + 's ' + (i * .5) + 's linear infinite"/>';
    h += dim('#2a1050');
    return h;
  }
  function rioProgress(frac) { setDim(frac, .5); sunMove('osunG', frac, 260); }

  /* ---------- Paris: alacakaranlık, kulenin silueti, Seine, sokak lambaları ---------- */
  function parisScene() {
    let h = '<defs><linearGradient id="psk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3a78"/><stop offset=".42" stop-color="#8a7ac8"/><stop offset=".62" stop-color="#ffb8a8"/><stop offset=".7" stop-color="#ffd8b0"/></linearGradient>'
      + '<linearGradient id="pseine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a8ac8"/><stop offset="1" stop-color="#2a3468"/></linearGradient></defs>';
    h += '<rect width="400" height="700" fill="url(#psk)"/>';
    for (let i = 0; i < 22; i++) h += tw((i * 83) % 400, (i * 29) % 200, i % 5 ? .8 : 1.4, i);
    h += '<g id="pmoonG" style="transition:transform .6s"><circle cx="90" cy="120" r="22" fill="#fff6e0"/></g>';
    // kule (gündüz/alacakaranlık silueti)
    const T = '#3a2f58';
    h += '<g fill="' + T + '"><path d="M196 150h8l3 60h6l7 90h-10l20 120h-22l-6-22h-4l-6 22h-22l20-120h-10l7-90h6z"/><rect x="198" y="132" width="4" height="20"/></g>';
    h += '<path d="M182 300h36M176 360h48" stroke="#5a4a80" stroke-width="4"/><path d="M188 420q12-40 24 0" fill="#6a5a90"/>';
    // Haussmann binaları
    const B = (x, w, hh, c) => { let b = '<rect x="' + x + '" y="' + (470 - hh) + '" width="' + w + '" height="' + hh + '" fill="' + c + '"/><path d="M' + x + ' ' + (470 - hh) + 'h' + w + 'l-6 -16h' + (-(w - 12)) + 'z" fill="#4a5a78"/>'; for (let r = 0; r < Math.floor(hh / 26); r++) for (let i = 0; i < Math.floor(w / 18); i++) b += '<rect x="' + (x + 6 + i * 18) + '" y="' + (476 - hh + r * 26) + '" width="8" height="14" fill="' + ((r + i) % 3 ? '#ffd27a' : '#5a6a90') + '" opacity=".9"/>'; return b; };
    h += B(0, 110, 120, '#e8d8c0') + B(110, 60, 90, '#dccab0') + B(240, 70, 100, '#e8d8c0') + B(310, 90, 130, '#dccab0');
    // Seine ve köprü
    h += '<rect y="470" width="400" height="90" fill="url(#pseine)"/>';
    h += '<path d="M0 480h400v10H0z" fill="#c9b898"/><path d="M20 490q40 40 80 0q40 40 80 0q40 40 80 0q40 40 80 0q40 40 80 0" fill="none" stroke="#c9b898" stroke-width="9"/>';
    for (let i = 0; i < 8; i++) h += '<rect x="' + (30 + i * 46) + '" y="' + (520 + (i % 3) * 10) + '" width="22" height="2" rx="1" fill="#ffd27a" opacity=".6" style="animation:drift ' + (3 + i % 3) + 's ease-in-out infinite"/>';
    // rıhtım, lambalar
    h += '<rect y="555" width="400" height="145" fill="#b8a888"/>';
    for (let r = 0; r < 6; r++) for (let i = 0; i < 14; i++) h += '<rect x="' + (i * 30 + (r % 2) * 15 - 10) + '" y="' + (562 + r * 24) + '" width="26" height="20" rx="4" fill="#a89878" opacity=".8"/>';
    [50, 200, 350].forEach((x, i) => h += '<rect x="' + (x - 2) + '" y="560" width="4" height="70" fill="#2a2a3a"/><path d="M' + (x - 9) + ' 560h18l-3 -14h-12z" fill="#2a2a3a"/><circle cx="' + x + '" cy="552" r="14" fill="#ffd27a" opacity=".35" style="animation:twk ' + (2 + i) + 's infinite"/>');
    h += dim('#0a0a30');
    return h;
  }
  function parisProgress(frac) { setDim(frac, .55); sunMove('pmoonG', frac, -30); }

  /* ---------- Bavyera: Alp çayırı, masal şatosu, ahşap evler ---------- */
  function bavariaScene() {
    let h = '<defs><linearGradient id="bsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a98e8"/><stop offset=".5" stop-color="#a8daf6"/><stop offset=".62" stop-color="#eef8ff"/></linearGradient></defs>';
    h += '<rect width="400" height="700" fill="url(#bsk)"/>';
    h += '<g id="bsunG" style="transition:transform .6s"><circle cx="70" cy="110" r="30" fill="#fff6b0"/><circle cx="70" cy="110" r="50" fill="#fff6b0" opacity=".25"/></g>';
    h += cloud(240, 100, .8, 12) + cloud(120, 200, .55, 9);
    // karlı Alpler
    h += '<path d="M0 380 L60 260 L110 320 L180 210 L250 300 L310 230 L400 330 V420 H0z" fill="#8a9ac8"/>';
    h += '<path d="M60 260 L76 292 L64 288 L54 300 L48 284zM180 210 L200 248 L186 242 L174 256 L164 238zM310 230 L328 262 L314 258 L302 270 L296 252z" fill="#fff"/>';
    // yeşil tepeler
    h += '<path d="M0 420 Q100 370 200 400 T400 390 V480 H0z" fill="#5ab84a"/><path d="M0 460 Q120 420 240 450 T400 440 V520 H0z" fill="#4aa83a"/>';
    // masal şatosu
    const C = '#f4efe6', R = '#4a6ab8';
    let c = '<g>';
    c += '<rect x="250" y="300" width="80" height="80" fill="' + C + '"/>';
    [[250, 270, 18, 60], [312, 280, 18, 50], [278, 230, 24, 80]].forEach(([x, y, w, hh]) => { c += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" fill="' + C + '"/><path d="M' + (x - 4) + ' ' + y + 'l' + (w / 2 + 4) + ' -' + (w * 1.6) + ' ' + (w / 2 + 4) + ' ' + (w * 1.6) + 'z" fill="' + R + '"/><rect x="' + (x + w / 2 - 2.5) + '" y="' + (y + 12) + '" width="5" height="9" rx="2.5" fill="#3a4a6a"/>'; });
    for (let i = 0; i < 4; i++) c += '<rect x="' + (258 + i * 18) + '" y="320" width="6" height="12" rx="3" fill="#3a4a6a"/>';
    c += '<path d="M282 380v-22a8 8 0 0 1 16 0v22z" fill="#6a4a2a"/></g>';
    h += c;
    // ahşap evler
    const house = (x, y, w, col) => '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="50" fill="' + col + '"/><path d="M' + (x - 8) + ' ' + y + 'l' + (w / 2 + 8) + ' -30 ' + (w / 2 + 8) + ' 30z" fill="#a84a2a"/><path d="M' + x + ' ' + (y + 18) + 'h' + w + 'M' + (x + w / 2) + ' ' + y + 'v50M' + x + ' ' + y + 'l' + w + ' 18" stroke="#6a3a1a" stroke-width="3"/><rect x="' + (x + 8) + '" y="' + (y + 24) + '" width="10" height="12" fill="#ffd27a"/><rect x="' + (x + w - 18) + '" y="' + (y + 24) + '" width="10" height="12" fill="#ffd27a"/><path d="M' + (x + 6) + ' ' + (y + 38) + 'h14M' + (x + w - 20) + ' ' + (y + 38) + 'h14" stroke="#e0283c" stroke-width="4"/></g>';
    h += house(30, 450, 70, '#f6ecd8') + house(140, 465, 60, '#f2e2c8');
    // çayır, çiçekler, inek çanı direği
    h += '<rect y="510" width="400" height="190" fill="#4aa83a"/>';
    for (let i = 0; i < 40; i++) h += '<circle cx="' + ((i * 37) % 400) + '" cy="' + (525 + (i * 23) % 160) + '" r="' + (2 + i % 2) + '" fill="' + ['#fff', '#ffd24a', '#ff7ab6'][i % 3] + '"/>';
    h += '<path d="M340 640V560" stroke="#6a3a1a" stroke-width="5"/><path d="M340 560l-3 -22h6z" fill="#e0283c"/>';
    [0, 1, 2, 3].forEach((k) => h += '<path d="M338 ' + (568 + k * 18) + 'q-20 6 -40 0" stroke="' + (k % 2 ? '#3d8bfd' : '#fff') + '" stroke-width="5" fill="none"/>');
    h += dim('#1a2a5a');
    return h;
  }
  function bavariaProgress(frac) { setDim(frac, .5); sunMove('bsunG', frac, 200); }

  const sparkle = (sym, c) => '<svg width="26" height="26" viewBox="0 0 24 24">' + SYM[sym].replace(/CC/g, c) + '</svg>';

  Object.assign(WORLDS, {
    rome: {
      id: 'rome', levels: () => window.LEVELS_ROME || [],
      tok: [['#e0283c', 'pizza', '#fff'], ['#8a5a3a', 'espresso', '#fff'], ['#ff7ab6', 'gelato', '#fff'], ['#f5c542', 'lemon', '#6a4a00'], ['#4fbf4a', 'olive', '#fff'], ['#2fa89a', 'vespa', '#fff'], ['#7b3fd1', 'grape', '#fff']],
      scene: romeScene, lid: lidOf('arch rome', 'lemon', '#ffd27a'), progress: romeProgress,
      particle: sparkle('lemon', '#ffd24a'),
      loseIcon: ico('cowbell', '#a8743a'), dawnIcon: ico('cowbell', '#ffd27a', 'sun'),
      music: ['rome', 'rome_rush'],
      vars: { '--accent': '#c8492a', '--rim': 'linear-gradient(#f6e6cc,#b8763a)', '--edge': 'rgba(255,250,240,.95)', '--glass': 'rgba(255,245,230,.25)', '--glow': '#fff1c0', '--bg': '#7ac4ef', '--mapbg': '#8a3a22', '--mapedge': '#ffc985', '--hid': '#b8643a', '--msg': '#fff', '--msgsh': '0 2px 4px rgba(90,30,10,.75)', '--bar': 'rgba(150,65,30,.5)', '--ctrl': 'rgba(130,55,25,.88)', '--btn': 'rgba(255,255,255,.18)', '--pillbg': 'rgba(140,60,25,.6)', '--titlesh': '0 3px 0 rgba(150,65,25,.65)' },
      icon: 'pizza', iconColor: '#e0283c',
    },
    kyoto: {
      id: 'kyoto', levels: () => window.LEVELS_KYOTO || [],
      tok: [['#ff9ec7', 'sakura', '#fff'], ['#ff8a1e', 'koi', '#fff'], ['#e0283c', 'daruma', '#fff'], ['#4fbf4a', 'matcha', '#fff'], ['#3d8bfd', 'uchiwa', '#fff'], ['#eef3f8', 'onigiri', '#3a4a5a'], ['#7b3fd1', 'crane', '#fff']],
      scene: kyotoScene, lid: lidOf('shrine', 'sakura', '#ffd0e0'), progress: kyotoProgress,
      particle: sparkle('sakura', '#ffb0cc'),
      loseIcon: ico('sakura', '#c87aa0'), dawnIcon: ico('sakura', '#ffd0e0', 'sun'),
      music: ['kyoto', 'kyoto_rush'],
      vars: { '--accent': '#d63a5a', '--rim': 'linear-gradient(#ffe0ea,#b85a7a)', '--edge': 'rgba(255,230,240,.85)', '--glass': 'rgba(255,220,235,.12)', '--glow': '#ffb0cc', '--bg': '#6a5ab8', '--mapbg': '#4a2a5a', '--mapedge': '#e48ab8', '--hid': '#6a3a6a', '--msg': '#fff', '--msgsh': '0 2px 4px rgba(40,10,40,.7)', '--bar': 'rgba(70,30,90,.55)', '--ctrl': 'rgba(60,25,80,.88)', '--btn': 'rgba(255,255,255,.16)', '--pillbg': 'rgba(70,30,90,.6)', '--titlesh': '0 3px 0 rgba(90,30,80,.6)' },
      icon: 'sakura', iconColor: '#e48ab8',
    },
    rio: {
      id: 'rio', levels: () => window.LEVELS_RIO || [],
      tok: [['#7b3fd1', 'feather', '#fff'], ['#ff8a1e', 'maraca', '#fff'], ['#4fbf4a', 'parrot', '#fff'], ['#8a5a3a', 'coconut', '#fff'], ['#e0283c', 'drum', '#fff'], ['#f5c542', 'sunstar', '#7a3300'], ['#3d8bfd', 'surfboard', '#fff']],
      scene: rioScene, lid: lidOf('chest', 'feather', '#ffd27a'), progress: rioProgress,
      particle: sparkle('sunstar', '#ffd24a'),
      loseIcon: ico('drum', '#a84a3a'), dawnIcon: ico('drum', '#ffe2a8', 'sun'),
      music: ['rio', 'rio_rush'],
      vars: { '--accent': '#1aa86a', '--rim': 'linear-gradient(#fff6d8,#e8a83a)', '--edge': 'rgba(255,255,255,.95)', '--glass': 'rgba(255,255,255,.26)', '--glow': '#fff3a0', '--bg': '#1ea8e8', '--mapbg': '#0a6a8a', '--mapedge': '#7fd6f6', '--hid': '#2a8aa8', '--msg': '#fff', '--msgsh': '0 2px 4px rgba(0,50,80,.7)', '--bar': 'rgba(10,100,150,.5)', '--ctrl': 'rgba(10,90,130,.85)', '--btn': 'rgba(255,255,255,.2)', '--pillbg': 'rgba(10,90,140,.6)', '--titlesh': '0 3px 0 rgba(10,80,120,.6)' },
      icon: 'parrot', iconColor: '#1aa86a',
    },
    paris: {
      id: 'paris', levels: () => window.LEVELS_PARIS || [],
      tok: [['#f5a623', 'croissant', '#7a3300'], ['#ff7ab6', 'macaron', '#fff'], ['#3d8bfd', 'beret', '#fff'], ['#d9a066', 'baguette', '#5a2e05'], ['#7b3fd1', 'perfume', '#fff'], ['#4fbf4a', 'bicycle', '#fff'], ['#9aa8bd', 'eiffel', '#26324a']],
      scene: parisScene, lid: lidOf('hatbox', 'eiffel', '#ffd27a'), progress: parisProgress,
      particle: sparkle('macaron', '#ff9ec7'),
      loseIcon: ico('eiffel', '#6a5a90'), dawnIcon: ico('eiffel', '#ffe2c8', 'sun'),
      music: ['paris', 'paris_rush'],
      vars: { '--accent': '#5a6ad8', '--rim': 'linear-gradient(#f0e8ff,#8a7ac8)', '--edge': 'rgba(240,235,255,.85)', '--glass': 'rgba(235,225,255,.12)', '--glow': '#ffd27a', '--bg': '#2a3a78', '--mapbg': '#2a2a5a', '--mapedge': '#8a7ac8', '--hid': '#4a4a80', '--msg': '#fff', '--msgsh': '0 2px 4px rgba(10,10,40,.7)', '--bar': 'rgba(30,30,80,.55)', '--ctrl': 'rgba(25,25,70,.88)', '--btn': 'rgba(255,255,255,.16)', '--pillbg': 'rgba(30,30,90,.6)', '--titlesh': '0 3px 0 rgba(30,20,80,.6)' },
      icon: 'eiffel', iconColor: '#5a6ad8',
    },
    bavaria: {
      id: 'bavaria', levels: () => window.LEVELS_BAVARIA || [],
      tok: [['#d9a066', 'pretzel', '#5a2e05'], ['#e0283c', 'gingerheart', '#fff'], ['#8a5a3a', 'cuckoo', '#fff'], ['#eef3f8', 'edelweiss', '#3a4a5a'], ['#4fbf4a', 'alpinehat', '#fff'], ['#f5c542', 'cowbell', '#6a4a00'], ['#3d8bfd', 'accordion', '#fff']],
      scene: bavariaScene, lid: lidOf('gate', 'edelweiss', '#f4efe6'), progress: bavariaProgress,
      particle: sparkle('edelweiss', '#ffffff'),
      loseIcon: ico('cuckoo', '#8a5a3a'), dawnIcon: ico('cuckoo', '#fff4e6', 'sun'),
      music: ['bavaria', 'bavaria_rush'],
      vars: { '--accent': '#2a6ad8', '--rim': 'linear-gradient(#ffffff,#a8c8e8)', '--edge': 'rgba(255,255,255,.95)', '--glass': 'rgba(255,255,255,.26)', '--glow': '#fff6b0', '--bg': '#3a98e8', '--mapbg': '#1a5a9a', '--mapedge': '#a8daf6', '--hid': '#3a7ab8', '--msg': '#fff', '--msgsh': '0 2px 4px rgba(10,40,80,.7)', '--bar': 'rgba(20,80,150,.5)', '--ctrl': 'rgba(20,70,130,.85)', '--btn': 'rgba(255,255,255,.2)', '--pillbg': 'rgba(20,70,140,.6)', '--titlesh': '0 3px 0 rgba(20,60,120,.6)' },
      icon: 'alpinehat', iconColor: '#2a6ad8',
    },
  });
  ['rome', 'kyoto', 'rio', 'paris', 'bavaria'].forEach((id) => { WORLDS[id].generic = true; });

  /* ---------- Dünya sırası ve kilit zinciri ---------- */
  // Drakula'dan sonra o dilin şehri; sonra diğerleri. Yılbaşı etkinlik dünyası zincirin dışında.
  const LOCAL = { tr: 'istanbul', es: 'andalusia', it: 'rome', ja: 'kyoto', pt: 'rio', fr: 'paris', de: 'bavaria' };
  const REST = ['istanbul', 'andalusia', 'rome', 'paris', 'kyoto', 'rio', 'bavaria', 'space'];
  function chainFor(lang) {
    const local = LOCAL[lang] || 'istanbul';
    return ['dracula', local].concat(REST.filter((id) => id !== local));
  }
  // Sıra ilk açılışta kaydedilir; telefonun dili sonradan değişse de oyuncunun yolu aynı kalır.
  function chain(save) {
    if (!save.order || !save.order.length) save.order = chainFor(window.LANG);
    const known = save.order.filter((id) => WORLDS[id] && id !== 'winter');
    chainFor(window.LANG).forEach((id) => { if (known.indexOf(id) < 0) known.push(id); });
    return known;
  }
  const PRICE = (pos) => 1500 + 500 * (pos - 1); // 2. dünya 1500, 3. 2000, ...
  const finished = (save, id) => { const p = save.w && save.w[id]; return !!(p && p.stars && p.stars[30]); };
  window.worldChain = chain;
  window.worldOrder = function (save) {
    const c = chain(save), ev = (window.eventActive && window.eventActive()) || save.debugEvent;
    return ev ? [c[0], 'winter'].concat(c.slice(1)) : c.concat(['winter']);
  };
  Object.keys(WORLDS).forEach((id) => {
    if (id === 'dracula' || id === 'winter') return;
    WORLDS[id].unlock = (save) => {
      if (save.owned && save.owned[id]) return { open: true };
      const c = chain(save), pos = c.indexOf(id);
      if (pos <= 0) return { open: true };
      const prev = c[pos - 1];
      if (finished(save, prev)) return { open: true };
      return { open: false, price: PRICE(pos), prev };
    };
  });
  window.WORLD_ORDER = chainFor(window.LANG).concat(['winter']);
})();
