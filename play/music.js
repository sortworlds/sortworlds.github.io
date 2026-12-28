// Kodla üretilen arka plan müziği (Web Audio). Dosya yok, telif yok.
//
//   Music.play(trackName)   çalmaya başla (bir dokunuştan sonra çağrılmalı)
//   Music.stop()            yavaşça kıs ve durdur
//   Music.duck(true|false)  reklam ya da arka plan için geçici sustur
//   Music.wake()            iOS arka plandan dönünce ses motorunu uyandır
//   Music.renderWav(name, saniye) -> base64 WAV (önizleme için, çevrimdışı)
//
// Drakula: Re minör, 64 BPM, 16 ölçü (~60 sn) döngü. Kilise orgu akorları,
// döngü başında Bach'ın Re minör Tokata açılış motifi (kamu malı), klavsen
// arpejleri, uzak kilise çanı, rüzgâr ve hafif koro.
(function () {
  'use strict';

  const CH = { // org akorları (MIDI) ve bas
    Dm: { bass: 38, notes: [50, 53, 57] },
    Bb: { bass: 34, notes: [46, 50, 53] },
    Gm: { bass: 31, notes: [43, 46, 50] },
    A:  { bass: 33, notes: [45, 49, 52] },
    A7: { bass: 33, notes: [45, 49, 55] },
    F:  { bass: 41, notes: [45, 48, 53] },
    Eb: { bass: 39, notes: [46, 51, 55] },        // Napoliten (bII): uğursuz renk
    Cd7: { bass: 37, notes: [49, 52, 55, 58] },   // C# eksik yedili: Tokata akoru
    // Yılbaşı (Sol majör)
    G:  { bass: 43, notes: [55, 59, 62] },
    Em: { bass: 40, notes: [52, 55, 59] },
    C:  { bass: 36, notes: [52, 55, 60] },
    D:  { bass: 38, notes: [54, 57, 62] },
    Am: { bass: 45, notes: [52, 57, 60] },
    D7: { bass: 38, notes: [54, 57, 60] },
    // İstanbul (Re hicaz)
    Dh: { bass: 38, notes: [50, 54, 57] },
    Cm: { bass: 36, notes: [48, 51, 55] },
    // Endülüs (La minör, Mi frigyen dominant)
    E:  { bass: 40, notes: [52, 56, 59] },
    // Uzay
    Fm7: { bass: 41, notes: [57, 60, 64] },   // Fa majör 7 (F A C E)
    Em7: { bass: 40, notes: [55, 59, 62] },
    // Şehirler
    G7: { bass: 43, notes: [53, 59, 62] },
    E7: { bass: 40, notes: [52, 56, 62] },
    C7: { bass: 36, notes: [52, 55, 58] },
  };
  // Roma ezgisi (özgün), La minör tarantella, 6/8 (birim: sekizlik)
  const ROM = [
    ['Am', [[76, 1], [77, 1], [76, 1], [72, 1], [71, 1], [69, 1]]],
    ['E',  [[68, 1], [71, 1], [74, 1], [76, 3]]],
    ['Am', [[72, 1], [74, 1], [76, 1], [81, 2], [76, 1]]],
    ['E',  [[74, 1], [72, 1], [71, 1], [68, 3]]],
    ['Dm', [[74, 1], [77, 1], [81, 1], [77, 1], [74, 1], [72, 1]]],
    ['Am', [[71, 1], [72, 1], [76, 1], [72, 1], [69, 2]]],
    ['E',  [[68, 1], [71, 1], [74, 1], [72, 1], [71, 1], [68, 1]]],
    ['Am', [[69, 3], [0, 3]]],
  ];
  // Kyoto ezgisi (özgün), Re miyako-bushi: D Eb G A Bb
  const KYO = [
    ['Dm', [[74, 1], [75, 1], [79, 2]]],
    ['Gm', [[81, 1], [82, 1], [81, 1], [79, 1]]],
    ['Bb', [[75, 1.5], [74, .5], [70, 2]]],
    ['Dm', [[69, 1], [70, 1], [74, 2]]],
    ['Gm', [[79, 1], [81, 1], [82, 1], [86, 1]]],
    ['Bb', [[82, 2], [81, 1], [79, 1]]],
    ['Eb', [[75, 1], [79, 1], [75, 1], [74, 1]]],
    ['Dm', [[74, 4]]],
  ];
  // Rio ezgisi (özgün), Do majör, senkoplu samba
  const RIO = [
    ['C',  [[76, .5], [79, .5], [0, .5], [79, .5], [81, 1], [79, 1]]],
    ['Am', [[76, .5], [72, 1], [74, .5], [76, 2]]],
    ['Dm', [[77, .5], [81, .5], [0, .5], [81, .5], [84, 1], [81, 1]]],
    ['G7', [[79, .5], [77, 1], [76, .5], [74, 2]]],
    ['C',  [[72, .5], [76, .5], [79, .5], [84, 1], [83, .5], [81, 1]]],
    ['Am', [[79, 1], [76, .5], [72, .5], [76, 2]]],
    ['Dm', [[74, .5], [77, .5], [81, .5], [79, 1], [77, .5], [74, 1]]],
    ['G7', [[71, 1], [74, 1], [72, 2]]],
  ];
  // Paris ezgisi (özgün), La minör musette valsi, 3/4
  const PAR = [
    ['Am', [[76, 1], [81, 1], [80, 1]]], ['Am', [[81, 2], [76, 1]]],
    ['Dm', [[77, 1], [81, 1], [80, 1]]], ['Dm', [[81, 2], [77, 1]]],
    ['E7', [[76, 1], [74, 1], [71, 1]]], ['E7', [[68, 1], [71, 1], [74, 1]]],
    ['Am', [[72, 1], [71, 1], [69, 1]]], ['Am', [[76, 3]]],
    ['C',  [[79, 1], [84, 1], [83, 1]]], ['C', [[84, 2], [79, 1]]],
    ['Dm', [[77, 1], [81, 1], [79, 1]]], ['Dm', [[77, 2], [74, 1]]],
    ['E7', [[76, 1], [80, 1], [83, 1]]], ['E7', [[86, 1], [83, 1], [80, 1]]],
    ['Am', [[81, 1], [76, 1], [72, 1]]], ['Am', [[69, 2], [0, 1]]],
  ];
  // Bavyera ezgisi (özgün), Fa majör polka (birim: sekizlik)
  const BAV = [
    ['F',  [[72, 1], [77, 1], [81, 1], [77, 1]]],
    ['C7', [[79, 1], [76, 1], [72, 2]]],
    ['C7', [[70, 1], [72, 1], [76, 1], [79, 1]]],
    ['F',  [[77, 1], [81, 1], [77, 2]]],
    ['F',  [[84, 1], [81, 1], [77, 1], [81, 1]]],
    ['Bb', [[82, 1], [79, 1], [74, 2]]],
    ['C7', [[76, 1], [79, 1], [82, 1], [79, 1]]],
    ['F',  [[77, 2], [0, 2]]],
  ];
  const up = (mel, k) => mel.map(([m, d]) => [m ? m + k : 0, d]);
  // İstanbul ezgisi (özgün), Re hicaz: D Eb F# G A Bb C
  const IST = [
    ['Dh', [[74, .5], [75, .5], [78, 1], [79, 1], [81, 1]]],
    ['Gm', [[82, 1.5], [81, .5], [79, 1], [78, 1]]],
    ['Cm', [[79, 1], [75, 1], [78, .5], [79, .5], [78, 1]]],
    ['Dh', [[75, 1], [74, 3]]],
    ['Dh', [[81, .5], [82, .5], [84, 1], [82, 1], [81, 1]]],
    ['Gm', [[79, 1], [82, 1], [81, 1], [79, 1]]],
    ['Eb', [[78, 1], [79, .5], [78, .5], [75, 2]]],
    ['Dh', [[74, 2], [0, 2]]],
  ];
  // Endülüs ezgisi (özgün), Am G F E kadansı
  const AND = [
    ['Am', [[76, 1], [77, .5], [76, .5], [74, 1], [72, 1]]],
    ['G',  [[71, 1], [72, .5], [71, .5], [69, 2]]],
    ['F',  [[69, .5], [71, .5], [72, 1], [74, 1], [72, 1]]],
    ['E',  [[71, 1], [72, .5], [71, .5], [68, 2]]],
    ['Am', [[81, 1], [79, 1], [77, 1], [76, 1]]],
    ['G',  [[74, 1], [77, 1], [76, 1], [74, 1]]],
    ['F',  [[72, 1], [74, .5], [72, .5], [71, 1], [69, 1]]],
    ['E',  [[68, 1], [71, 1], [76, 2]]],
  ];
  // Uzay ezgisi (özgün)
  const SPC = [
    ['Fm7', [[76, 2], [79, 1], [81, 1]]], ['G', [[79, 2], [74, 2]]],
    ['Em7', [[76, 1], [74, 1], [71, 2]]], ['Am', [[72, 3], [0, 1]]],
    ['Fm7', [[81, 1], [79, 1], [76, 1], [79, 1]]], ['G', [[83, 2], [81, 1], [79, 1]]],
    ['Em7', [[76, 2], [79, 1], [74, 1]]], ['Am', [[76, 4]]],
  ];
  // Yılbaşı melodisi (özgün), 3/4 vals: [akor, melodi]
  const WINTER = [
    ['G', [[74, 1], [71, 1], [74, 1]]], ['Em', [[76, 1.5], [74, .5], [71, 1]]],
    ['C', [[72, 1], [76, 1], [79, 1]]], ['D', [[78, 2], [74, 1]]],
    ['G', [[79, 1], [78, 1], [76, 1]]], ['Em', [[74, 1], [71, 1], [67, 1]]],
    ['Am', [[69, 1], [72, 1], [76, 1]]], ['D7', [[74, 2], [0, 1]]],
    ['Em', [[71, 1], [74, 1], [79, 1]]], ['C', [[76, 1.5], [74, .5], [72, 1]]],
    ['G', [[74, 1], [71, 1], [67, 1]]], ['D', [[69, 1], [74, 1], [78, 1]]],
    ['C', [[79, 1], [76, 1], [72, 1]]], ['D', [[74, 1], [78, 1], [81, 1]]],
    ['G', [[79, 2], [74, 1]]], ['G', [[71, 1], [74, 1], [0, 1]]],
  ];
  // Tokata motifi: A-G-A mordanı, sonra G F E D C# D inişi ([midi, vuruş], 0 = es)
  const TOCCATA = [[81, .25], [79, .125], [81, .625], [0, .25], [79, .25], [77, .25], [76, .25], [74, .25], [73, .5], [74, 1.25]];

  const TRACKS = {
    dracula: {
      bpm: 64, beats: 4, wind: true,
      bars: [
        { ch: 'Dm', lead: TOCCATA, toll: true },
        { ch: 'Dm', lead: TOCCATA.map(([m, d]) => [m ? m - 12 : 0, d]) },
        { ch: 'Bb', arp: true },
        { ch: 'Bb', arp: true },
        { ch: 'Gm', arp: true, toll: true },
        { ch: 'Gm', arp: true },
        { ch: 'A',  arp: true },
        { ch: 'A7', arp: true },
        { ch: 'Dm', arp: true, choir: true, toll: true, mel: [[69, 1], [65, 1], [62, 2]] },
        { ch: 'F',  arp: true, choir: true },
        { ch: 'Gm', arp: true, choir: true, mel: [[70, 1], [69, 1], [67, 2]] },
        { ch: 'Bb', arp: true, choir: true },
        { ch: 'Gm', arp: true, choir: true, toll: true, mel: [[74, 2], [70, 2]] },
        { ch: 'Dm', arp: true, choir: true },
        { ch: 'A',  arp: true, choir: true, mel: [[64, 1], [61, 1], [57, 2]] },
        { ch: 'A7', arp: true },
      ],
    },
    // Karanlık sürüm: daha yavaş, daha pes, Napoliten ve eksik yedili akorlar,
    // kalp atışı, sürekli koro, kısık (karanlık) org rengi, müzik kutusu yok.
    dracula_dark: {
      bpm: 54, beats: 4, organCut: 900, melOct: 0, wind: true,
      bars: [
        { ch: 'Dm', lead: TOCCATA, toll: true },
        { ch: 'Dm', lead: TOCCATA.map(([m, d]) => [m ? m - 12 : 0, d]) },
        { ch: 'Cd7', big: true, toll: true },
        { ch: 'Dm', choir: true },
        { ch: 'Dm', heart: true, choir: true },
        { ch: 'Eb', heart: true, choir: true },
        { ch: 'Dm', heart: true, arpSlow: true },
        { ch: 'A',  heart: true, arpSlow: true },
        { ch: 'Gm', heart: true, choir: true, toll: true, mel: [[65, 2], [64, 2]] },
        { ch: 'Eb', heart: true, choir: true },
        { ch: 'Cd7', heart: true, arpSlow: true },
        { ch: 'Dm', heart: true, choir: true, mel: [[62, 2], [61, 2]] },
        { ch: 'Bb', heart: true, choir: true, toll: true },
        { ch: 'Gm', heart: true, choir: true },
        { ch: 'A',  heart: true, choir: true, mel: [[57, 4]] },
        { ch: 'A7', heart: true, arpSlow: true },
      ],
    },
    // Yılbaşı: müzik kutusu + kızak çanları + pizzicato vals, yaylı arka plan
    winter: {
      bpm: 100, beats: 3, pad: 'strings', melOct: 0, melVol: 0.1,
      bars: WINTER.map(([ch, mel], i) => ({ ch, mel, waltz: true, sleigh: true, strings: i >= 8 })),
    },
    // Gece yarısı yaklaşırken: hızlı, saat tik takı
    winter_rush: {
      bpm: 132, beats: 3, pad: 'strings', melOct: 0, melVol: 0.1,
      bars: WINTER.map(([ch, mel]) => ({ ch, mel, waltz: true, sleigh: true, tick: true, strings: true })),
    },
    // İstanbul: ney ezgisi, kanun cevabı, ud bası, darbuka (maksum), yumuşak yaylılar
    istanbul: {
      bpm: 92, beats: 4, pad: 'strings', padVol: 0.03, drumVol: 0.2,
      bars: IST.map(([ch, mel]) => ({ ch, ney: mel, oud: true, drum: 'D.TtD.T.', strings: true }))
        .concat(IST.map(([ch, mel], i) => ({ ch, pmel: mel, oud: true, kanun: i % 2 === 0, drum: 'D.TtD.Tt', strings: true }))),
    },
    // Son vapur kaçarken: hızlı, yoğun darbuka, kanun ezgisi
    istanbul_rush: {
      bpm: 128, beats: 4, pad: 'strings', padVol: 0.035, drumVol: 0.22,
      bars: IST.map(([ch, mel]) => ({ ch, pmel: mel, oud: true, kanun: true, drum: 'DtTtDtTtD.TtDTTT', strings: true })),
    },
    // Endülüs: flamenko gitar tıngırtısı, palmas, gitar ezgisi, araya arpej
    andalusia: {
      bpm: 100, beats: 4, pad: 'none', drumVol: 0.16,
      bars: AND.map(([ch, mel]) => ({ ch, pmel: mel, strum: 'D.xuD.xu', drum: '..C...C.' }))
        .concat(AND.slice(0, 4).map(([ch]) => ({ ch, strum: 'D.xuD.xu', falseta: true, drum: '..C.C.C.' })))
        .concat(AND.slice(4).map(([ch, mel]) => ({ ch, pmel: mel.map(([m, d]) => [m ? m + 12 : 0, d]), strum: 'D.xuDuxu', drum: '..C..CC.' }))),
    },
    // Fenerler sönerken: hızlı rasgueado, yoğun palmas, cajón
    andalusia_rush: {
      bpm: 138, beats: 4, pad: 'none', drumVol: 0.2,
      bars: AND.map(([ch, mel]) => ({ ch, pmel: mel, strum: 'DuxuDuxu', drum: 'K.CCS.CCK.CCS.CC' })),
    },
    // Uzay: synth pad, 16'lık arpej, yumuşak bas, çan ezgisi
    space: {
      bpm: 104, beats: 4, pad: 'synth', melOct: 12, melVol: 0.06, drumVol: 0.14,
      bars: SPC.slice(0, 4).map(([ch]) => ({ ch, pad: true, arp16: true }))
        .concat(SPC.map(([ch, mel]) => ({ ch, pad: true, arp16: true, mel, bass: 'x.x.x.x.', drum: 'K...H...K.K.H...' })))
        .concat(SPC.slice(4).map(([ch]) => ({ ch, pad: true, arp16: true, bass: 'x.xxx.xx', drum: 'K.H.S.H.K.HKS.H.' }))),
    },
    // Oksijen biterken: minör, hızlı arpej, alarm
    // Roma: mandolin tremolosu, tef, oom-pa; ikinci turda akordeon
    rome: {
      bpm: 290, beats: 6, pad: 'none', drumVol: 0.1, oomChord: 'mand',
      bars: ROM.map(([ch, mel]) => ({ ch, mand: mel, oom: 'B.cb.c', drum: 'H..H.t' }))
        .concat(ROM.map(([ch, mel], i) => ({ ch, acc: mel, oom: 'B.cb.c', drum: 'H.tH.t', toll: i === 0 }))),
    },
    // Çanlar çalmak üzere: hızlı tarantella, kilise çanı
    rome_rush: {
      bpm: 380, beats: 6, pad: 'none', drumVol: 0.12, oomChord: 'mand',
      bars: ROM.map(([ch, mel], i) => ({ ch, mand: mel, oom: 'BccBcc', drum: 'HttHtt', toll: i % 2 === 0 })),
    },
    // Kyoto: koto ezgisi, shakuhachi cevabı, yumuşak taiko, hafif yaylılar
    kyoto: {
      bpm: 72, beats: 4, pad: 'strings', padVol: 0.025, drumVol: 0.12,
      bars: KYO.map(([ch, mel]) => ({ ch, koto: mel, kanun: true, drum: 'K.......', strings: true }))
        .concat(KYO.map(([ch, mel]) => ({ ch, ney: up(mel, -12), kanun: true, drum: 'K...K...', strings: true }))),
    },
    // Çiçekler dökülürken: taiko hızlanır
    kyoto_rush: {
      bpm: 108, beats: 4, pad: 'strings', padVol: 0.03, drumVol: 0.16,
      bars: KYO.map(([ch, mel]) => ({ ch, koto: mel, kanun: true, drum: 'K.K.KKK.', strings: true })),
    },
    // Rio: samba vurmalıları, kavakinyo tıngırtısı, ezgi
    rio: {
      bpm: 100, beats: 4, pad: 'none', drumVol: 0.13,
      bars: RIO.map(([ch, mel]) => ({ ch, pmel: up(mel, 12), strum: 'D.uxD.ux.uD.uxDu', drum: 'KHtHKHtHKHtHKHtH' }))
        .concat(RIO.map(([ch, mel], i) => ({ ch, mel: mel, strum: 'D.uxD.ux.uD.uxDu', drum: 'KHtHKHtHKHtHKHtH', apito: i === 0 }))),
      melOct: 0, melVol: 0.06,
    },
    // Geçit başlarken: hızlı batucada, düdük
    rio_rush: {
      bpm: 132, beats: 4, pad: 'none', drumVol: 0.15,
      bars: RIO.map(([ch, mel], i) => ({ ch, pmel: up(mel, 12), strum: 'DuxuDuxuDuxuDuxu', drum: 'KttSKttSKttSKtSS', apito: i % 2 === 0 })),
    },
    // Paris: musette akordeonu, vals oom-pa-pa
    paris: {
      bpm: 168, beats: 3, pad: 'none', oomChord: 'acc', accVol: 0.14, chordVol: 0.06,
      bars: PAR.map(([ch, mel]) => ({ ch, acc: mel, oom: 'Bcc' })),
    },
    // Son metro: hızlı vals, saat tik takı
    paris_rush: {
      bpm: 222, beats: 3, pad: 'none', oomChord: 'acc', accVol: 0.14, chordVol: 0.06,
      bars: PAR.map(([ch, mel]) => ({ ch, acc: mel, oom: 'Bcc', tick: true })),
    },
    // Bavyera: polka, tuba ve akordeon, trampet
    bavaria: {
      bpm: 240, beats: 4, pad: 'none', drumVol: 0.07, oomChord: 'acc', tuba: true, accVol: 0.06, chordVol: 0.025,
      bars: BAV.map(([ch, mel]) => ({ ch, acc: mel, oom: 'Bcbc', drum: '.S.S' }))
        .concat(BAV.map(([ch, mel], i) => ({ ch, acc: up(mel, 12), oom: 'Bcbc', drum: 'KSKS', cuckoo: i === 7 }))),
    },
    // Guguk ötmek üzere: hızlı polka, guguk kuşu
    bavaria_rush: {
      bpm: 300, beats: 4, pad: 'none', drumVol: 0.08, oomChord: 'acc', tuba: true, accVol: 0.06, chordVol: 0.025,
      bars: BAV.map(([ch, mel], i) => ({ ch, acc: mel, oom: 'Bcbc', drum: 'KSKS', cuckoo: i % 2 === 1 })),
    },
    space_alarm: {
      bpm: 132, beats: 4, pad: 'synth', melOct: 12, melVol: 0.05, drumVol: 0.16,
      bars: [['Am'], ['F'], ['G'], ['E'], ['Am'], ['F'], ['Dm'], ['E']].map(([ch], i) => ({ ch, pad: true, arp16: true, bass: 'xxxxxxxx', drum: 'K.HSK.HSK.HSK.SS', alarm: i % 2 === 0 })),
    },
  };

  const VOLUME = 0.2;
  const LOOKAHEAD = 0.4;
  let ac = null, master = null, input = null, duckGain = null, timer = null, windSrc = null;
  let track = null, nextBarTime = 0, barIndex = 0, playing = false, wanted = 'dracula', switching = false;
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

  /* ---------- ses grafiği ---------- */
  function impulse(ctx, secs, decay) {
    const len = Math.floor(ctx.sampleRate * secs), buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }
  function build(ctx) {
    const out = {};
    out.master = ctx.createGain(); out.master.gain.value = 0;
    out.duck = ctx.createGain(); out.duck.gain.value = 1;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4200;
    const verb = ctx.createConvolver(); verb.buffer = impulse(ctx, 3.2, 2.6); // taş katedral yankısı
    const wet = ctx.createGain(); wet.gain.value = 0.55;
    const dry = ctx.createGain(); dry.gain.value = 0.75;
    out.master.connect(lp); lp.connect(dry); lp.connect(verb); verb.connect(wet);
    dry.connect(out.duck); wet.connect(out.duck); out.duck.connect(ctx.destination);
    return out;
  }
  function ensure() {
    if (ac) return true;
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return false; }
    const g = build(ac); input = g.master; input.gain.value = 1; duckGain = g.duck; master = newBus();
    return true;
  }
  // Her parça kendi kanalından çalar. Geçişte eski kanal kısılıp koparılır,
  // böylece önceden sıraya konmuş notalar yeni parçanın altında çalmaz.
  function newBus() { const b = ac.createGain(); b.gain.value = 0; b.connect(input); return b; }
  function retire(b, secs) {
    const now = ac.currentTime;
    b.gain.cancelScheduledValues(now); b.gain.setValueAtTime(b.gain.value, now); b.gain.linearRampToValueAtTime(0, now + secs);
    setTimeout(() => { try { b.disconnect(); } catch (e) {} }, secs * 1000 + 150);
  }
  function swapBus(fadeOut, fadeIn) {
    retire(master, fadeOut);
    if (windSrc) { const w = windSrc; windSrc = null; setTimeout(() => { try { w.stop(); } catch (e) {} }, fadeOut * 1000 + 100); }
    master = newBus();
    if (fadeIn != null) {
      const now = ac.currentTime;
      master.gain.setValueAtTime(0, now); master.gain.linearRampToValueAtTime(VOLUME, now + fadeIn);
      if (track.wind) windSrc = wind();
    }
  }

  /* ---------- çalgılar (ac ve master üzerinden) ---------- */
  function env(g, t, a, peak, hold, rel) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.setValueAtTime(peak, t + a + hold);
    g.gain.linearRampToValueAtTime(0.0001, t + a + hold + rel);
  }
  // kilise orgu: 16', 8', 4' borular (sinüs + yumuşak kare)
  function organ(notes, t, dur, vol) {
    const g = ac.createGain(), f = ac.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = (track && track.organCut) || 1600;
    g.connect(f); f.connect(master);
    notes.forEach((m) => {
      [[-12, 0.35, 'sine'], [0, 1, 'sine'], [12, 0.45, 'sine'], [0, 0.12, 'square']].forEach(([k, a, type]) => {
        const o = ac.createOscillator(), og = ac.createGain();
        o.type = type; o.frequency.value = hz(m + k); o.detune.value = (Math.random() - 0.5) * 6;
        og.gain.value = a / notes.length; o.connect(og); og.connect(g);
        o.start(t); o.stop(t + dur + 1.2);
      });
    });
    env(g, t, 0.35, vol, Math.max(0, dur - 0.45), 0.9);
  }
  // öncü org sesi (tokata): daha parlak, çabuk atak
  function lead(m, t, dur, vol) {
    const g = ac.createGain(), f = ac.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 2600; g.connect(f); f.connect(master);
    [[0, 1, 'sawtooth'], [-12, 0.5, 'sine'], [12, 0.25, 'sine']].forEach(([k, a, type]) => {
      const o = ac.createOscillator(), og = ac.createGain();
      o.type = type; o.frequency.value = hz(m + k); og.gain.value = a;
      o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 0.5);
    });
    env(g, t, 0.015, vol, Math.max(0, dur - 0.04), 0.25);
  }
  // klavsen: testere dişi, hızlı sönüm
  function harpsi(m, t, vol) {
    const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.value = hz(m);
    f.type = 'bandpass'; f.frequency.value = hz(m) * 3; f.Q.value = 0.7;
    o.connect(f); f.connect(g); g.connect(master);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    o.start(t); o.stop(t + 0.6);
  }
  // müzik kutusu çanı
  function bell(m, t, dur, vol) {
    const g = ac.createGain();
    [[1, 1, 'triangle'], [2.0, 0.25, 'sine']].forEach(([r, a, type]) => {
      const o = ac.createOscillator(), og = ac.createGain();
      o.type = type; o.frequency.value = hz(m) * r; og.gain.value = a;
      o.connect(og); og.connect(g); o.start(t); o.stop(t + dur * 1.6 + 0.8);
    });
    g.connect(master);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.8, dur * 1.6));
  }
  // uzak kilise çanı: uyumsuz kısmi tonlar, uzun sönüm
  function toll(m, t, vol) {
    const g = ac.createGain(); g.connect(master);
    [[0.5, 0.5], [1, 1], [2.4, 0.45], [2.76, 0.35], [4.07, 0.2], [5.4, 0.12]].forEach(([r, a]) => {
      const o = ac.createOscillator(), og = ac.createGain();
      o.type = 'sine'; o.frequency.value = hz(m) * r; og.gain.value = a;
      o.connect(og); og.connect(g); o.start(t); o.stop(t + 6);
    });
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 5.5);
  }
  // koro "aah": iki hafif kaymış testere dişi + formant süzgeci
  function choir(notes, t, dur, vol) {
    const g = ac.createGain(), f1 = ac.createBiquadFilter(), f2 = ac.createBiquadFilter();
    f1.type = 'bandpass'; f1.frequency.value = 750; f1.Q.value = 4;
    f2.type = 'bandpass'; f2.frequency.value = 1150; f2.Q.value = 5;
    g.connect(f1); g.connect(f2); f1.connect(master); f2.connect(master);
    notes.forEach((m) => [-7, 7].forEach((det) => {
      const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m + 12); o.detune.value = det;
      const og = ac.createGain(); og.gain.value = 1 / (notes.length * 2);
      o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 1.5);
    }));
    env(g, t, 1.2, vol, Math.max(0, dur - 1.4), 1.3);
  }
  // kalp atışı: perdesi düşen alçak sinüs, "güm-güm"
  function heart(t, vol) {
    [[0, 1], [0.28, 0.7]].forEach(([dt, a]) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(72, t + dt); o.frequency.exponentialRampToValueAtTime(38, t + dt + 0.18);
      o.connect(g); g.connect(master);
      g.gain.setValueAtTime(0.0001, t + dt);
      g.gain.exponentialRampToValueAtTime(vol * a, t + dt + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dt + 0.32);
      o.start(t + dt); o.stop(t + dt + 0.35);
    });
  }
  // pizzicato bas / akor teli
  function pizz(m, t, vol) {
    const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
    o.type = 'triangle'; o.frequency.value = hz(m);
    f.type = 'lowpass'; f.frequency.value = 1400;
    o.connect(f); f.connect(g); g.connect(master);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
    o.start(t); o.stop(t + 0.4);
  }
  // yaylılar: kaymış testere dişleri, yumuşak süzgeç, yavaş giriş
  function strings(notes, t, dur, vol) {
    const g = ac.createGain(), f = ac.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 1900; g.connect(f); f.connect(master);
    notes.forEach((m) => [-6, 6].forEach((det) => {
      const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = det;
      const og = ac.createGain(); og.gain.value = 1 / (notes.length * 2);
      o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 1);
    }));
    env(g, t, 0.6, vol, Math.max(0, dur - 0.7), 0.8);
  }
  // kızak çanı: kısa, tiz gürültü patlaması + iki çan tonu
  let noiseBuf = null, noiseCtx = null;
  function noise() {
    if (noiseCtx !== ac) {
      noiseCtx = ac; const len = ac.sampleRate; noiseBuf = ac.createBuffer(1, len, ac.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    return noiseBuf;
  }
  function sleigh(t, vol) {
    const src = ac.createBufferSource(); src.buffer = noise();
    const f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 6500;
    const g = ac.createGain(); src.connect(f); f.connect(g); g.connect(master);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    src.start(t, Math.random() * 0.5); src.stop(t + 0.14);
    [5200, 6900].forEach((fr) => {
      const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sine'; o.frequency.value = fr;
      o.connect(og); og.connect(master);
      og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(vol * 0.25, t + 0.003);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.18); o.start(t); o.stop(t + 0.2);
    });
  }
  // telli çalgı (gitar, ud, kanun): süzgeci kapanan testere dişi + üst ses
  function pluck(m, t, vol, dec, bright, oct) {
    dec = dec || 1; const g = ac.createGain(), f = ac.createBiquadFilter();
    f.type = 'lowpass'; f.Q.value = 1.5;
    f.frequency.setValueAtTime(bright || 3200, t); f.frequency.exponentialRampToValueAtTime(380, t + dec * 0.8);
    f.connect(g); g.connect(master);
    [['sawtooth', 1, 1], ['triangle', oct || 2.003, 0.35]].forEach(([type, r, a]) => {
      const o = ac.createOscillator(), og = ac.createGain(); o.type = type; o.frequency.value = hz(m) * r; og.gain.value = a;
      o.connect(og); og.connect(f); o.start(t); o.stop(t + dec + 0.05);
    });
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
  }
  // gitar tıngırtısı: notalar 15 ms arayla, aşağı ya da yukarı
  function strum(notes, t, vol, up, dec) {
    const ns = up ? notes.slice().reverse() : notes;
    ns.forEach((m, i) => pluck(m, t + i * 0.016, vol, dec || 0.9, 2600));
  }
  // ney: nefesli sinüs, titreşim (vibrato), hafif hava sesi
  function ney(m, t, dur, vol) {
    const g = ac.createGain(); g.connect(master);
    const o = ac.createOscillator(), o2 = ac.createOscillator(), og2 = ac.createGain();
    o.type = 'sine'; o.frequency.value = hz(m); o2.type = 'triangle'; o2.frequency.value = hz(m) * 2; og2.gain.value = 0.12;
    const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 5.2; lg.gain.value = hz(m) * 0.006;
    lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
    o.connect(g); o2.connect(og2); og2.connect(g);
    const n = ac.createBufferSource(); n.buffer = noise(); const nf = ac.createBiquadFilter(), ng = ac.createGain();
    nf.type = 'bandpass'; nf.frequency.value = hz(m) * 2; nf.Q.value = 3; ng.gain.value = 0.25;
    n.loop = true; n.connect(nf); nf.connect(ng); ng.connect(g);
    [o, o2, lfo].forEach((x) => { x.start(t); x.stop(t + dur + 0.4); }); n.start(t, Math.random() * 0.5); n.stop(t + dur + 0.4);
    env(g, t, 0.12, vol, Math.max(0, dur - 0.2), 0.3);
  }
  // akordeon: iki hafif akortsuz kamış (musette), hızlı titreşim
  function accordion(notes, t, dur, vol) {
    const g = ac.createGain(), f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2600; f.Q.value = 0.8;
    g.connect(f); f.connect(master);
    const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 6.5; lg.gain.value = vol * 0.25;
    lfo.connect(lg); lg.connect(g.gain);
    notes.forEach((m) => [[-11, 'sawtooth', 0.5], [11, 'sawtooth', 0.5], [0, 'square', 0.18]].forEach(([det, type, a]) => {
      const o = ac.createOscillator(), og = ac.createGain(); o.type = type; o.frequency.value = hz(m); o.detune.value = det;
      og.gain.value = a / notes.length; o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 0.12);
    }));
    lfo.start(t); lfo.stop(t + dur + 0.12);
    env(g, t, 0.025, vol, Math.max(0, dur - 0.06), 0.08);
  }
  // tuba: yuvarlak, kısa bas
  function tuba(m, t, dur, vol) {
    const g = ac.createGain(), f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 520;
    g.connect(f); f.connect(master);
    [['sawtooth', 0.6], ['sine', 1]].forEach(([type, a]) => { const o = ac.createOscillator(), og = ac.createGain(); o.type = type; o.frequency.value = hz(m); og.gain.value = a; o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 0.1); });
    env(g, t, 0.03, vol, Math.max(0, dur - 0.08), 0.08);
  }
  // mandolin: aynı notayı hızla tekrar eden tremolo
  function mandolin(m, t, dur, vol) {
    const step = 0.072; for (let x = 0; x < dur - 0.02; x += step) pluck(m, t + x, x ? vol * 0.7 : vol, 0.22, 4400, 2.003);
  }
  // koto: parlak, uzun sönen tel
  function koto(m, t, dur, vol) { pluck(m, t, vol, Math.min(1.8, dur + 0.8), 5200, 3.001); pluck(m + 12, t + 0.004, vol * 0.25, 0.5, 6000); }
  // samba düdüğü (apito): kısa tiz çağrı
  function apito(t, vol) {
    [[0, 0.12], [0.18, 0.12], [0.36, 0.3]].forEach(([d, len]) => {
      const o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
      o.type = 'sine'; o.frequency.value = 2700; l.frequency.value = 38; lg.gain.value = 140; l.connect(lg); lg.connect(o.frequency);
      o.connect(g); g.connect(master); g.gain.setValueAtTime(0.0001, t + d); g.gain.linearRampToValueAtTime(vol, t + d + 0.01);
      g.gain.setValueAtTime(vol, t + d + len - 0.02); g.gain.linearRampToValueAtTime(0.0001, t + d + len);
      [o, l].forEach((x) => { x.start(t + d); x.stop(t + d + len + 0.02); });
    });
  }
  // vurmalılar: D/T/t darbuka, C el çırpma, K kick, S trampet/cajón, H zil
  function hit(c, t, vol) {
    const burst = (ft, fq, q, dur, v, at) => {
      const s = ac.createBufferSource(); s.buffer = noise(); const f = ac.createBiquadFilter(), g = ac.createGain();
      f.type = ft; f.frequency.value = fq; f.Q.value = q; s.connect(f); f.connect(g); g.connect(master);
      g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(v, at + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      s.start(at, Math.random() * 0.5); s.stop(at + dur + 0.02);
    };
    const thump = (f0, f1, dur, v) => {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine';
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.6);
      o.connect(g); g.connect(master); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.start(t); o.stop(t + dur + 0.02);
    };
    if (c === 'D') { thump(130, 62, 0.35, vol * 1.6); burst('lowpass', 500, 1, 0.08, vol * 0.4, t); }
    else if (c === 'T') { burst('bandpass', 3200, 1.4, 0.07, vol * 0.9, t); thump(720, 600, 0.05, vol * 0.3); }
    else if (c === 't') burst('bandpass', 2600, 1.4, 0.05, vol * 0.45, t);
    else if (c === 'C') { [0, 0.011, 0.022].forEach((d) => burst('bandpass', 1300, 0.9, 0.02, vol * 0.8, t + d)); burst('bandpass', 1300, 0.9, 0.14, vol * 0.5, t + 0.03); }
    else if (c === 'K') thump(150, 42, 0.3, vol * 1.7);
    else if (c === 'S') { burst('highpass', 1600, 0.7, 0.14, vol * 0.7, t); thump(240, 180, 0.08, vol * 0.4); }
    else if (c === 'H') burst('highpass', 8000, 0.7, 0.035, vol * 0.35, t);
  }
  // synth: arpej, pad, bas, alarm
  function synthNote(m, t, dur, vol, type, cut) {
    const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
    o.type = type || 'square'; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.value = cut || 2200;
    o.connect(f); f.connect(g); g.connect(master);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.start(t); o.stop(t + dur + 0.02);
  }
  function synthPad(notes, t, dur, vol) {
    const g = ac.createGain(), f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1100;
    const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 0.2; lg.gain.value = 500; lfo.connect(lg); lg.connect(f.frequency);
    g.connect(f); f.connect(master);
    notes.forEach((m) => [-9, 9].forEach((det) => {
      const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = det;
      const og = ac.createGain(); og.gain.value = 1 / (notes.length * 2); o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 1.4);
    }));
    lfo.start(t); lfo.stop(t + dur + 1.4);
    env(g, t, 0.9, vol, Math.max(0, dur - 1), 1.2);
  }
  function alarm(t, vol) {
    [[880, 0], [660, 0.2], [880, 0.4], [660, 0.6]].forEach(([fr, d]) => {
      const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
      o.type = 'square'; o.frequency.value = fr; f.type = 'lowpass'; f.frequency.value = 1800;
      o.connect(f); f.connect(g); g.connect(master);
      g.gain.setValueAtTime(0.0001, t + d); g.gain.linearRampToValueAtTime(vol, t + d + 0.01);
      g.gain.setValueAtTime(vol, t + d + 0.15); g.gain.linearRampToValueAtTime(0.0001, t + d + 0.18);
      o.start(t + d); o.stop(t + d + 0.2);
    });
  }
  // saat tik takı: tahta blok
  function woodTick(t, vol, hi) {
    const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
    o.type = 'square'; o.frequency.value = hi ? 1900 : 1500;
    f.type = 'bandpass'; f.frequency.value = hi ? 1900 : 1500; f.Q.value = 6;
    o.connect(f); f.connect(g); g.connect(master);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05); o.start(t); o.stop(t + 0.06);
  }
  // rüzgâr: süzülmüş gürültü, yavaşça dalgalanan süzgeç
  function wind() {
    const len = ac.sampleRate * 4, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
    const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 500; f.Q.value = 1.2;
    const lfo = ac.createOscillator(), lg = ac.createGain();
    lfo.frequency.value = 0.07; lg.gain.value = 280; lfo.connect(lg); lg.connect(f.frequency);
    const g = ac.createGain(); g.gain.value = 0.035;
    src.connect(f); f.connect(g); g.connect(master);
    src.start(); lfo.start();
    return { stop() { try { src.stop(); lfo.stop(); } catch (e) {} } };
  }

  function scheduleBar(t) {
    const beat = 60 / track.bpm, barDur = beat * track.beats, b = track.bars[barIndex], ch = CH[b.ch];
    const pad = track.pad || 'organ';
    if (pad === 'strings') {
      if (b.strings) strings(ch.notes, t, barDur, track.padVol || 0.045);
    } else if (pad === 'synth') {
      if (b.pad) synthPad(ch.notes.map((m) => m + 12), t, barDur, 0.05);
    } else if (pad === 'organ') organ([ch.bass].concat(ch.notes), t, barDur, b.lead ? 0.16 : b.big ? 0.34 : 0.22);
    const dv = track.drumVol || 0.18;
    if (b.drum) { const st = barDur / b.drum.length; [...b.drum].forEach((c, i) => { if (c !== '.') hit(c, t + i * st, dv); }); }
    if (b.oud) { pluck(ch.bass + 12, t, 0.13, 1, 1300); pluck(ch.bass + 19, t + 2 * beat, 0.08, 0.9, 1300); }
    if (b.kanun) ch.notes.forEach((m, i) => pluck(m + 24, t + 2.5 * beat + i * 0.09, 0.045, 0.8, 4200));
    if (b.ney) { let x = t; b.ney.forEach(([m, d]) => { if (m) ney(m, x, d * beat, 0.09); x += d * beat; }); }
    if (b.pmel) { let x = t; b.pmel.forEach(([m, d]) => { if (m) pluck(m, x, 0.1, Math.min(1.6, d * beat + 0.4), 3400); x += d * beat; }); }
    if (b.strum) {
      const gv = [ch.bass + 12].concat(ch.notes.map((m) => m + 12)), st = barDur / b.strum.length;
      [...b.strum].forEach((c, i) => {
        if (c === 'D') strum(gv, t + i * st, 0.05, false, 0.9);
        else if (c === 'u') strum(gv.slice(1), t + i * st, 0.03, true, 0.5);
        else if (c === 'x') { strum(gv, t + i * st, 0.04, false, 0.07); hit('t', t + i * st, 0.08); }
      });
    }
    if (b.falseta) { const c = ch.notes.map((m) => m + 24), pat = [c[0], c[1], c[2], c[1], c[0] + 12, c[2], c[1], c[2]]; pat.forEach((m, i) => pluck(m, t + i * beat / 2, 0.06, 0.6, 3600)); }
    if (b.arp16) { const c = ch.notes.map((m) => m + 12), pat = [c[0], c[1], c[2], c[0] + 12, c[2], c[1], c[0] + 12, c[2], c[0], c[1], c[2], c[0] + 12, c[2] + 12, c[0] + 12, c[2], c[1]]; pat.forEach((m, i) => synthNote(m, t + i * beat / 4, beat / 4 * 0.9, i % 4 ? 0.025 : 0.04, 'square', 2400)); }
    if (b.bass) { const st = barDur / b.bass.length; [...b.bass].forEach((c, i) => { if (c === 'x') synthNote(ch.bass, t + i * st, st * 0.9, 0.16, 'sawtooth', 380); }); }
    if (b.alarm) alarm(t + 2 * beat, 0.035);
    if (b.oom) {
      const st = barDur / b.oom.length;
      [...b.oom].forEach((c, i) => {
        const x = t + i * st;
        if (c === 'B' || c === 'b') { const m = c === 'B' ? ch.bass : ch.bass + 7; if (track.tuba) tuba(m, x, st * 0.8, 0.11); else pluck(m + 12, x, 0.13, 0.5, 1100); }
        else if (c === 'c') { if (track.oomChord === 'acc') accordion(ch.notes.map((m) => m + 12), x, st * 0.55, track.chordVol || 0.035); else strum(ch.notes.map((m) => m + 12), x, 0.035, false, 0.25); }
      });
    }
    if (b.acc) { let x = t; b.acc.forEach(([m, d]) => { if (m) accordion([m], x, d * beat * 0.92, track.accVol || 0.075); x += d * beat; }); }
    if (b.mand) { let x = t; b.mand.forEach(([m, d]) => { if (m) mandolin(m, x, d * beat, 0.09); x += d * beat; }); }
    if (b.koto) { let x = t; b.koto.forEach(([m, d]) => { if (m) koto(m, x, d * beat, 0.17); x += d * beat; }); }
    if (b.apito) apito(t, 0.03);
    if (b.cuckoo) { bell(84, t + 2 * beat, beat, 0.07); bell(80, t + 3 * beat, beat * 1.5, 0.07); }
    if (b.waltz) {
      pizz(ch.bass, t, 0.22);
      for (let k = 1; k < track.beats; k++) ch.notes.forEach((m, i) => pizz(m + 12, t + k * beat + i * 0.012, 0.05));
    }
    if (b.sleigh) for (let k = 0; k < track.beats * 2; k++) sleigh(t + k * beat / 2, k % 2 ? 0.025 : 0.045);
    if (b.tick) for (let k = 0; k < track.beats; k++) woodTick(t + k * beat, 0.09, k === 0);
    if (b.big) organ([ch.bass - 12].concat(ch.notes.map((m) => m + 12)), t, barDur, 0.12);
    if (b.lead) { let x = t; b.lead.forEach(([m, d]) => { if (m) lead(m, x, d * beat, 0.13); x += d * beat; }); }
    if (b.arp) {
      const c = ch.notes.map((m) => m + 12), pat = [c[0], c[2], c[1], c[2], c[0] + 12, c[2], c[1], c[2]];
      pat.forEach((m, i) => harpsi(m, t + i * beat / 2, i % 4 === 0 ? 0.06 : 0.04));
    }
    if (b.arpSlow) {
      const c = ch.notes, pat = [c[0], c[c.length - 1], c[1], c[c.length - 1]];
      pat.forEach((m, i) => harpsi(m, t + i * beat, 0.05));
    }
    if (b.heart) { heart(t, 0.22); heart(t + 2 * beat, 0.16); }
    if (b.choir) choir(ch.notes, t, barDur, 0.05);
    if (b.toll) toll(50, t, 0.1);
    const mo = track.melOct != null ? track.melOct : 12;
    const mv = track.melVol || 0.07;
    if (b.mel) { let x = t; b.mel.forEach(([m, d]) => { if (m) bell(m + mo, x, d * beat, mv); x += d * beat; }); }
    barIndex = (barIndex + 1) % track.bars.length;
    return t + barDur;
  }
  function tick() {
    if (!playing) return;
    while (nextBarTime < ac.currentTime + LOOKAHEAD) nextBarTime = scheduleBar(nextBarTime);
  }

  /* ---------- iOS arka plan dönüşü ---------- */
  let armed = false;
  function startLoop() {
    nextBarTime = ac.currentTime + 0.1;
    clearInterval(timer); timer = setInterval(tick, 100); tick();
  }
  function rebuild() {
    try { if (windSrc) windSrc.stop(); ac.close(); } catch (e) {}
    ac = null; master = null; input = null; duckGain = null; windSrc = null;
    ensure();
    if (playing) {
      master.gain.setValueAtTime(0, ac.currentTime);
      master.gain.linearRampToValueAtTime(VOLUME, ac.currentTime + 1.5);
      if (track.wind) windSrc = wind(); startLoop();
    }
  }
  function armGesture() {
    if (armed) return; armed = true;
    const h = () => {
      armed = false;
      ['pointerdown', 'touchend'].forEach((e) => document.removeEventListener(e, h, true));
      if (!ac || ac.state === 'running') return;
      ac.resume().catch(() => {});
      setTimeout(() => { if (ac && ac.state !== 'running') rebuild(); }, 300);
    };
    ['pointerdown', 'touchend'].forEach((e) => document.addEventListener(e, h, true));
  }
  function wake() {
    if (!ac || ac.state === 'running') return;
    ac.resume().catch(() => {});
    setTimeout(() => { if (ac && ac.state !== 'running') armGesture(); }, 300);
  }

  /* ---------- önizleme: çevrimdışı WAV ---------- */
  async function renderWav(name, secs) {
    const sr = 44100, off = new OfflineAudioContext(2, sr * secs, sr);
    const saved = [ac, master, duckGain, track, barIndex];
    ac = off; const g = build(off); master = g.master; duckGain = g.duck;
    master.gain.setValueAtTime(VOLUME * 2.2, 0);
    track = TRACKS[name] || TRACKS.dracula; barIndex = 0;
    if (track.wind) wind();
    let t = 0.05; while (t < secs) t = scheduleBar(t);
    const buf = await off.startRendering();
    [ac, master, duckGain, track, barIndex] = saved;
    const n = buf.length, ch = 2, bytes = 44 + n * ch * 2, dv = new DataView(new ArrayBuffer(bytes));
    const w = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
    w(0, 'RIFF'); dv.setUint32(4, bytes - 8, true); w(8, 'WAVEfmt '); dv.setUint32(16, 16, true);
    dv.setUint16(20, 1, true); dv.setUint16(22, ch, true); dv.setUint32(24, sr, true);
    dv.setUint32(28, sr * ch * 2, true); dv.setUint16(32, ch * 2, true); dv.setUint16(34, 16, true);
    w(36, 'data'); dv.setUint32(40, n * ch * 2, true);
    const L = buf.getChannelData(0), R = buf.getChannelData(1);
    for (let i = 0, o = 44; i < n; i++, o += 4) {
      dv.setInt16(o, Math.max(-1, Math.min(1, L[i])) * 0x7fff, true);
      dv.setInt16(o + 2, Math.max(-1, Math.min(1, R[i])) * 0x7fff, true);
    }
    let s = ''; const u8 = new Uint8Array(dv.buffer);
    for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    return btoa(s);
  }

  const Music = {
    play(name) {
      if (!ensure()) return;
      if (ac.state !== 'running') wake();
      if (playing && track === TRACKS[name]) return;
      track = TRACKS[name] || TRACKS.dracula; wanted = name in TRACKS ? name : 'dracula';
      playing = true; barIndex = 0;
      swapBus(0.3, 2.5);
      startLoop();
    },
    stop() {
      if (!ac || !playing) return;
      playing = false; clearInterval(timer);
      swapBus(0.6, null);
    },
    duck(on) {
      if (!ac) return;
      duckGain.gain.cancelScheduledValues(ac.currentTime);
      duckGain.gain.setValueAtTime(duckGain.gain.value, ac.currentTime);
      duckGain.gain.linearRampToValueAtTime(on ? 0 : 1, ac.currentTime + (on ? 0.2 : 1));
      if (on) clearInterval(timer);
      else if (playing) {
        wake();
        nextBarTime = Math.max(nextBarTime, ac.currentTime + 0.1);
        clearInterval(timer); timer = setInterval(tick, 100);
      }
    },
    // Parçayı yumuşak geçişle değiştir (çalmıyorsa sadece sonraki play için hatırla)
    mood(name) {
      if (!TRACKS[name]) return;
      wanted = name;
      if (!playing || !ac || track === TRACKS[name]) return;
      clearInterval(timer);
      track = TRACKS[name]; barIndex = 0;
      swapBus(0.8, 1.4);
      startLoop();
    },
    get wanted() { return wanted; },
    wake,
    renderWav,
    get playing() { return playing; },
  };
  window.Music = Music;
})();
