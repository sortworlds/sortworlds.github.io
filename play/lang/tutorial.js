// Yeni oyuncu rehberi metinleri (8 dil). i18n.js'ten önce yüklenir.
(function () {
  const T = {
    en: { tutLift: 'Tap a tube to pick up its top piece', tutDrop: 'Now drop it on the same color or an empty tube', tutGoal: 'Goal: one color in every tube',
      tutMoves: 'Moves are limited. Sort everything before this bar runs out.', tutHard: 'Hard level: tougher puzzle, double points', tutMap: 'Your worlds are here. Finish one to unlock the next; tap to go back to any world you opened.',
      tutPts: 'Points count toward the weekly ranking', tipsAgain: 'Show tips again' },
    tr: { tutLift: 'Bir tüpe dokun, en üstteki nesneyi al', tutDrop: 'Şimdi aynı rengin üstüne ya da boş tüpe bırak', tutGoal: 'Amaç: her tüpte tek renk',
      tutMoves: 'Hamlen sınırlı. Bu çubuk dolmadan hepsini sırala.', tutHard: 'Zor bölüm: daha çetin bulmaca, iki kat puan', tutMap: 'Dünyaların burada. Birini bitirince yenisi açılır; açtığın her dünyaya buradan dönebilirsin.',
      tutPts: 'Puanların haftalık sıralamada sayılır', tipsAgain: 'İpuçlarını tekrar göster' },
    es: { tutLift: 'Toca un tubo para coger la pieza de arriba', tutDrop: 'Ahora suéltala sobre el mismo color o en un tubo vacío', tutGoal: 'Objetivo: un solo color en cada tubo',
      tutMoves: 'Los movimientos son limitados. Ordénalo todo antes de que se llene esta barra.', tutHard: 'Nivel difícil: más reto, el doble de puntos', tutMap: 'Aquí están tus mundos. Termina uno para abrir el siguiente; vuelve a cualquiera que hayas abierto.',
      tutPts: 'Los puntos cuentan para el ranking semanal', tipsAgain: 'Ver consejos otra vez' },
    pt: { tutLift: 'Toque num tubo para pegar a peça de cima', tutDrop: 'Agora solte na mesma cor ou num tubo vazio', tutGoal: 'Objetivo: uma só cor em cada tubo',
      tutMoves: 'Os movimentos são limitados. Organize tudo antes que esta barra encha.', tutHard: 'Nível difícil: mais desafio, pontos em dobro', tutMap: 'Seus mundos ficam aqui. Termine um para abrir o próximo; volte a qualquer um que já abriu.',
      tutPts: 'Os pontos contam para o ranking semanal', tipsAgain: 'Mostrar dicas de novo' },
    de: { tutLift: 'Tippe auf ein Glas, um das oberste Teil zu nehmen', tutDrop: 'Jetzt auf die gleiche Farbe oder in ein leeres Glas legen', tutGoal: 'Ziel: eine Farbe pro Glas',
      tutMoves: 'Deine Züge sind begrenzt. Sortiere alles, bevor dieser Balken voll ist.', tutHard: 'Schweres Level: kniffliger, doppelte Punkte', tutMap: 'Hier sind deine Welten. Schließe eine ab, um die nächste zu öffnen; geöffnete Welten kannst du jederzeit besuchen.',
      tutPts: 'Punkte zählen für das Wochenranking', tipsAgain: 'Tipps erneut zeigen' },
    fr: { tutLift: 'Touche un tube pour prendre la pièce du dessus', tutDrop: 'Pose-la sur la même couleur ou dans un tube vide', tutGoal: 'But : une seule couleur par tube',
      tutMoves: 'Tes coups sont limités. Trie tout avant que cette barre soit pleine.', tutHard: 'Niveau difficile : plus corsé, points doublés', tutMap: 'Tes mondes sont ici. Termine-en un pour ouvrir le suivant ; reviens quand tu veux dans ceux déjà ouverts.',
      tutPts: 'Tes points comptent pour le classement de la semaine', tipsAgain: 'Revoir les conseils' },
    it: { tutLift: 'Tocca una provetta per prendere il pezzo in cima', tutDrop: 'Ora lascialo sullo stesso colore o in una provetta vuota', tutGoal: 'Obiettivo: un solo colore per provetta',
      tutMoves: 'Le mosse sono limitate. Ordina tutto prima che questa barra si riempia.', tutHard: 'Livello difficile: più impegnativo, punti doppi', tutMap: 'Qui ci sono i tuoi mondi. Finiscine uno per sbloccare il prossimo; puoi tornare in quelli già aperti.',
      tutPts: 'I punti valgono per la classifica settimanale', tipsAgain: 'Mostra di nuovo i consigli' },
    ja: { tutLift: 'チューブをタップして一番上のピースを取ろう', tutDrop: '同じ色の上か、空のチューブに置こう', tutGoal: 'ゴール：どのチューブも1色にそろえる',
      tutMoves: '手数には限りがあるよ。このバーがいっぱいになる前にそろえよう。', tutHard: '難しいステージ：手ごわいけどポイント2倍', tutMap: 'ワールドはここ。1つクリアすると次が開くよ。開いたワールドにはいつでも戻れる。',
      tutPts: 'ポイントは週間ランキングに加算されるよ', tipsAgain: 'ヒントをもう一度見る' },
  };
  window.I18N_ADD = window.I18N_ADD || {};
  Object.keys(T).forEach((l) => { window.I18N_ADD[l] = Object.assign(window.I18N_ADD[l] || {}, T[l]); });
})();
