/* Atto II/III - Galleria Vittorio Emanuele II, Milano. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C, P = G.PAINT, S = G.STATE, UI = G.UI;

  G.ENG.define({
    id: 'galleria',
    name: 'La Galleria',
    w: 576,
    start: { x: 60, y: 188 },
    scale: { top: 164, bot: 192, min: 0.86, max: 1.1 },
    walk: [[20, 164, 536, 28]],

    paint(b) {
      const G0 = 158;                       // pavimento
      const CX = 288;
      // ---- volta di vetro e ferro -----------------------------------------
      // cielo visto attraverso i vetri
      PX.fillRect(b, 0, 0, 576, 92, C.sky[3]);
      PX.vgrad(b, 0, 0, 576, 92, C.sky, { from: 4, to: 1 });
      // profilo della volta: arco ribassato su tutta la larghezza
      for (let x = 0; x < 576; x++) {
        const t = (x - CX) / 300;
        const h = Math.round(26 + 58 * Math.min(1, t * t));   // più alta al centro
        // vetri
        PX.vline(b, x, 0, h, C.sky[1]);
        if ((x % 7) === 0) PX.vline(b, x, 0, h, C.white);      // riflesso sui vetri
        // centina di ferro
        if ((x % 22) === 0) PX.vline(b, x, 0, h + 2, C.gray[4]);
        PX.set(b, x, h, C.gray[5]);
        PX.set(b, x, h + 1, C.gray[4]);
      }
      // costoloni trasversali
      for (let k = 0; k < 7; k++) {
        const y = 6 + k * 11;
        for (let x = 0; x < 576; x += 2) {
          const t = (x - CX) / 300;
          const h = 26 + 58 * Math.min(1, t * t);
          if (y < h - 2) PX.set(b, x, y, C.gray[4]);
        }
      }
      // lucernario centrale più luminoso
      PX.dither(b, CX - 80, 0, 160, 40, 0, C.white, 6);

      // ---- facciate interne ------------------------------------------------
      const muro = C.stone[1];
      [[0, 190], [386, 190]].forEach(([bx, bw]) => {
        PX.fillRect(b, bx, 60, bw, G0 - 60, muro);
        // marcapiani
        [78, 104, 130].forEach((y) => {
          PX.hline(b, bx, bx + bw - 1, y, C.stone[3]);
          PX.hline(b, bx, bx + bw - 1, y + 1, C.stone[0]);
        });
        // finestre ad arco dei due ordini
        for (let i = 0; i < Math.floor(bw / 38); i++) {
          const wx = bx + 10 + i * 38;
          [84, 110].forEach((wy) => {
            PX.fillRect(b, wx, wy + 4, 18, 14, C.night[2]);
            PX.arch(b, wx + 9, wy + 5, 9, 7, C.night[2]);
            PX.rect(b, wx - 1, wy + 3, 20, 16, C.stone[3]);
            PX.vline(b, wx + 9, wy + 2, wy + 17, C.stone[2]);
            PX.fillRect(b, wx + 2, wy + 6, 5, 4, C.warm[0]);
          });
          // mensole
          PX.fillRect(b, wx - 2, 130, 22, 2, C.stone[2]);
        }
      });
      // archi di passaggio alle estremità
      [40, 500].forEach((ax) => {
        PX.arch(b, ax, 132, 26, 56, C.night[1]);
        PX.fillRect(b, ax - 26, 132, 52, G0 - 132, C.night[1]);
        PX.arch(b, ax, 132, 22, 50, C.night[2]);
        PX.fillRect(b, ax - 22, 132, 44, G0 - 132, C.night[2]);
      });

      // ---- fondo della galleria: il braccio che prosegue -------------------
      PX.fillRect(b, 186, 92, 204, G0 - 92, C.stone[2]);
      PX.shadeIf(b, 186, 92, 204, G0 - 92, -1, () => true);
      // arcate in prospettiva, sempre più piccole
      [[288, 58, 40], [288, 40, 28], [288, 26, 18]].forEach(([ax, aw, ah], k) => {
        PX.arch(b, ax, G0 - ah, aw, ah, PX.shift(C.stone[3], -k));
        PX.fillRect(b, ax - aw, G0 - ah, aw * 2, ah, PX.shift(C.stone[3], -k));
      });
      PX.arch(b, 288, G0 - 14, 12, 14, C.night[2]);
      PX.fillRect(b, 276, G0 - 14, 24, 14, C.night[2]);
      // cornicioni del fondo
      [104, 126].forEach((y) => {
        PX.hline(b, 186, 389, y, C.stone[4]);
        PX.hline(b, 186, 389, y + 1, C.stone[1]);
      });
      // finestre del fondo
      for (let i = 0; i < 5; i++) {
        const wx = 200 + i * 38;
        PX.fillRect(b, wx, 108, 16, 14, C.night[2]);
        PX.arch(b, wx + 8, 109, 8, 6, C.night[2]);
        PX.rect(b, wx - 1, 107, 18, 16, C.stone[4]);
      }

      // ---- vetrine del piano terra ----------------------------------------
      const vetrine = [[80, 56], [150, 56], [222, 50], [300, 50], [368, 56], [438, 52]];
      vetrine.forEach(([vx, vw], i) => {
        P.shopfront(b, vx, 134, vw, G0 - 134, i % 2 ? C.warm[0] : C.stone[0], null);
        // insegna sobria
        PX.fillRect(b, vx + 4, 130, vw - 8, 5, C.night[2]);
        PX.fillRect(b, vx + 6, 131, vw - 12, 3, C.yellow);
        // manichini e scaffali
        for (let k = 0; k < 3; k++) {
          PX.fillRect(b, vx + 8 + k * 14, G0 - 16, 4, 12, k % 2 ? C.violet : C.night[3]);
          PX.circle(b, vx + 10 + k * 14, G0 - 18, 2, C.stone[0]);
        }
      });

      // ---- pavimento a mosaico --------------------------------------------
      PX.fillRect(b, 0, G0, 576, 216 - G0, C.stone[2]);
      // fasce geometriche
      for (let y = G0; y < 216; y += 2) {
        for (let x = 0; x < 576; x += 2) {
          const d = Math.abs(x - CX) + (y - G0) * 3;
          const c = (d % 48 < 4) ? C.brick[2] : (d % 24 < 3) ? C.stone[1] : ((x + y) % 8 < 4 ? C.stone[2] : C.stone[3]);
          PX.fillRect(b, x, y, 2, 2, c);
        }
      }
      // luce del lucernario sul pavimento
      PX.dither(b, CX - 70, G0, 140, 216 - G0, 0, C.stone[0], 7);
      PX.hline(b, 0, 575, G0, C.stone[4]);

      // ottagono centrale e mosaico del toro, consumato
      PX.ellipse(b, CX, 186, 44, 16, C.stone[1]);
      PX.ellipse(b, CX, 186, 40, 13, C.stone[0]);
      PX.ellipse(b, CX, 186, 14, 6, C.warm[1]);
      PX.ellipse(b, CX, 186, 9, 4, C.stone[4]);     // la buca scavata dai tacchi
      PX.ellipse(b, CX, 186, 6, 2, C.night[3]);
      for (let k = 0; k < 8; k++) {
        const a2 = (k / 8) * Math.PI * 2;
        PX.set(b, Math.round(CX + Math.cos(a2) * 30), Math.round(186 + Math.sin(a2) * 11), C.brick[2]);
      }

      // ---- caffè: tavolini e sedie -----------------------------------------
      [[110, 176], [160, 182], [430, 178]].forEach(([tx, ty]) => {
        PX.ellipse(b, tx, ty, 9, 3, C.white);
        PX.ellipse(b, tx, ty - 1, 9, 3, C.stone[0]);
        PX.fillRect(b, tx - 1, ty, 2, 10, C.gray[4]);
        PX.ellipse(b, tx, ty + 10, 5, 2, C.gray[5]);
        [-13, 13].forEach((dx) => {
          PX.fillRect(b, tx + dx - 3, ty + 1, 6, 2, C.brick[2]);
          PX.fillRect(b, tx + dx - 3, ty - 6, 6, 7, C.brick[3]);
          PX.vline(b, tx + dx - 2, ty + 3, ty + 9, C.night[3]);
          PX.vline(b, tx + dx + 2, ty + 3, ty + 9, C.night[3]);
        });
      });

      // lampioncini in ghisa
      [206, 372].forEach((lx) => {
        PX.fillRect(b, lx - 1, 142, 3, 16, C.night[3]);
        PX.fillRect(b, lx - 3, 156, 7, 2, C.night[2]);
        PX.circle(b, lx, 139, 4, C.warm[0]);
        PX.circle(b, lx, 139, 2, C.white);
      });

      // ombre lunghe sul pavimento, luce dall'alto
      PX.shadeIf(b, 0, G0, 576, 6, -1, () => true);
    },

    props: [
      {
        y: 150,
        draw(b, t, cam) {
          const angle1 = (t * 0.5) % (Math.PI * 2), angle2 = (t * 0.4 + 2) % (Math.PI * 2);
          const r = 28;
          const t1x = Math.round(288 + Math.cos(angle1) * r), t1y = Math.round(165 + Math.sin(angle1) * r * 0.5);
          const t2x = Math.round(288 + Math.cos(angle2) * r), t2y = Math.round(165 + Math.sin(angle2) * r * 0.5);
          PX.ellipse(b, t1x, t1y - 6, 2, 3, C.skin[0]);
          PX.fillRect(b, t1x - 2, t1y - 3, 4, 7, C.gray[2]);
          PX.ellipse(b, t2x, t2y - 6, 2, 3, C.skin[1]);
          PX.fillRect(b, t2x - 2, t2y - 3, 4, 7, C.pink);
        }
      },
      {
        back: true,
        draw(b, t, cam) {
          // fascio di luce che scende dal lucernario e si muove piano
          const sway = Math.round(Math.sin(t * 0.25) * 10);
          for (let y = 20; y < 158; y += 2) {
            const half = 26 + Math.round((y - 20) * 0.34);
            const x0 = 288 + sway - half - cam;
            PX.dither(b, x0, y, half * 2, 2, 0, C.white, 1 + Math.round((158 - y) / 70));
          }
        }
      },
      {
        y: 214,
        draw(b, t, cam) {
          // alone caldo sul pavimento sotto il lucernario
          const sway = Math.round(Math.sin(t * 0.25) * 10);
          PX.dither(b, 288 + sway - 64 - cam, 158, 128, 46, 0, C.stone[0], 3);
        }
      }
    ],

    npcs: [
      {
        id: 'vecchio', x: 150, y: 188, dir: 'side', flip: false,
        label: 'il Grande Vecchio', side: 'left',
        get char() { return G.CAST.vecchio.sprite; },
        onLook() { UI.say('ambrogio', 'Il Grande Vecchio. Seduto come se possedesse la piazza, il caffè e probabilmente la storia.'); },
        onTalk() { dlgVecchio(); }
      },
      {
        id: 'usciere', x: 420, y: 188, dir: 'side', flip: true,
        label: 'l\'usciere', side: 'right',
        get char() { return G.CAST.usciere.sprite; },
        onLook() { UI.say('ambrogio', 'L\'usciere. Lì a filtrare il caos, distinguere i veri dagli altri, e ricordare cosa significa vero.'); },
        onTalk() { dlgUsciere(); }
      }
    ],

    hotspots: [
      { id: 'toro', x: 268, y: 150, w: 40, h: 40, label: 'il mosaico del toro', walkTo: [288, 180], onLook() { UI.say('ambrogio', 'Il toro. Consumato dai turisti che ci girano sopra. Per grattarsi la fortuna, dicono.'); }, onUse() { UI.say('ambrogio', 'Se mi gratto la fortuna addosso al toro, mi converte in qualcosa di più forte. O almeno di più logoro.'); } },
      { id: 'volta', x: 200, y: 30, w: 300, h: 60, label: 'la volta di ferro e vetro', walkTo: [288, 170], onLook() { UI.say('ambrogio', 'Ferro e vetro. Luce che piove dall\'alto. Mi sento piccolo sotto questo peso bello di architettura.'); }, onUse() { UI.say('ambrogio', 'Questa volta è il tetto di Milano, intrecciato. Sopra i secoli, sotto noi a correre per le urne.'); } },
      { id: 'vetrine', x: 20, y: 90, w: 540, h: 60, label: 'le vetrine di lusso', walkTo: [288, 180], onLook() { UI.say('ambrogio', 'Vetrine blindate con prezzi assurdi. Una filosofia: esporre quello che nessuno può toccare.'); }, onUse() { UI.say('ambrogio', 'Se prometto accesso a questi lussi, mi credono? No, è bene.'); } },
      { id: 'caffe', x: 100, y: 170, w: 150, h: 25, label: 'il tavolino del caffè', walkTo: [150, 190], onLook() { UI.say('ambrogio', 'Tavolino con cameriere in giacca è il Grande Vecchio che sorseggia lentamente. Lì accadono accordi.'); }, onUse() { dlgVecchio(); } },
      { id: 'lustrascarpe', x: 470, y: 180, w: 30, h: 20, label: 'lustrascarpe', walkTo: [480, 190], onLook() { UI.say('ambrogio', 'Chi lucida scarpe dentro una galleria così? Uno che sa che sporco e bellezza sono partner fissi.'); }, onUse() { UI.say('ambrogio', 'Se mi fa lucidare le scarpe, arrivo dal Grande Vecchio più presentabile.'); } }
    ],

    exits: [
      { id: 'mappa', x: 540, y: 150, w: 36, h: 60, label: 'verso la fermata', onUse() { G.UI.openMap(); } }
    ],

    onEnter() {
      if (S.once('galleria_intro')) intro();
    }
  });

  function intro() {
    UI.say('narratore', 'La Galleria Vittorio Emanuele II. Ferro, vetro, luce che piove dal lucernario come una benedizione architettonica.');
    UI.say('ambrogio', 'Ho quattro endorsement in tasca. O forse tre. Ho perso il conto, così come ho perso il filo di cosa significhi consenso.');
    UI.say('ambrogio', 'Il Grande Vecchio e seduto al caffè. Dicono che e lui a decidere chi entra a Palazzo Marino.');
    UI.say('ambrogio', 'Dicono anche che non promette niente, ma se ti sorride, hai vinto.');
  }

  function dlgVecchio() {
    const v = G.ENG.scene.npcs[0];
    if (S.has('benedizione')) {
      UI.say('vecchio', 'Rivieni a cercare favori? Sei già benedetto, ragazzo.', { talker: v });
      return;
    }
    const endorsements = ['end_duomo', 'end_navigli', 'end_portanuova', 'end_stadio'].filter(f => S.has(f)).length;
    if (S.once('vecchio_1')) {
      UI.say('vecchio', 'Siedi. Prendi un caffè. Riposati un attimo prima che il mondo ti stritoli.', { talker: v });
      UI.say('ambrogio', 'Grazie, ma sono di fretta.');
      UI.say('vecchio', 'Chiunque dica di avere fretta sta solo correndo verso un punto più lontano. Siedi comunque.', { talker: v });
    }
    UI.choose([
      {
        text: 'Ho visitato le comunita. Ho raccolto endorsement.',
        go() {
          UI.say('ambrogio', 'Duomo, Navigli, Stazione Centrale, San Siro. Ovunque ho asciugato il sudore e ho promesso cose.');
          UI.say('vecchio', 'Promesse. Stagioni naturali della politica. E tu: quante stagioni hai attraversato?', { talker: v });
          if (endorsements < 2) {
            UI.say('ambrogio', 'Abbastanza.');
            UI.say('vecchio', 'Non abbastanza. Torna quando hai percorso il doppio della strada. Il partito riconosce il senso della misura.', { talker: v });
            G.ENG.run([() => { if (S.once('vecchio_troppo_presto')) S.addConsenso(1); }]);
          } else {
            UI.say('narratore', 'Il Grande Vecchio posa la tazza. Mi guarda con occhi che hanno visto elezioni perdute e promesse mantenute.');
            UI.say('vecchio', 'Bene. Tu hai camminato. È il cammino crea sensibilita: la sensibilita è quello che serve.', { talker: v });
            UI.say('vecchio', 'Il partito riconosce in te un percorso. Non una promessa, un percorso. È il partito benedice i percorsi.', { talker: v });
            UI.say('ambrogio', 'Allora posso contarci?');
            UI.say('vecchio', 'La benedizione e già tua. Entra a Palazzo Marino e fai quello che gli altri non osano. O almeno fingere di osare.', { talker: v });
            G.ENG.run([() => { S.set('benedizione'); S.addConsenso(15); UI.toast('Benedizione del partito acquisita!'); G.ENG.run([() => { G.GAME.attoTre(); }]); }]);
          }
        }
      },
      { text: 'Come si fa a capire se il consenso è vero?', go() { UI.say('ambrogio', 'Chi mi piace, mi odia, mi mette like a caso. Come distinguo il voto dal passatempo?'); UI.say('vecchio', 'Non lo distingui. Nessuno lo distingue. È il partito lo sa bene. Ecco perché non promette niente.', { talker: v }); G.ENG.run([() => { if (S.once('vecchio_vero')) S.addConsenso(2); }]); } },
      { text: 'Mi piace stare in questa galleria.', go() { UI.say('ambrogio', 'Ferro, vetro, luce. È il posto dove si capisce che bellezza e potere sono fratelli.'); UI.say('vecchio', 'La bellezza è il primo argomento. Se non la vedi, non vedi niente. Tu almeno guardi.', { talker: v }); UI.say('vecchio', 'Ecco perché potrai ascoltare il partito senza vergogna.', { talker: v }); G.ENG.run([() => { if (S.once('vecchio_bellezza')) S.addConsenso(3); }]); } },
      { text: 'Grazie, devo andare.', go() { UI.say('vecchio', 'Vacci. Ma ricorda: il potere è una piazza. E tu in quale piazza sei?', { talker: v }); } }
    ]);
  }

  function dlgUsciere() {
    const u = G.ENG.scene.npcs[1];
    if (S.once('usciere_1')) {
      UI.say('usciere', 'Buongiorno. Qui non si entra senza ragione valida.', { talker: u });
      UI.say('ambrogio', 'Ho la benedizione del partito.');
      UI.say('usciere', 'Buongiorno. Qui non si entra senza ragione valida.', { talker: u });
    }
    UI.choose([
      { text: 'Quale è la ragione giusta per entrare a Palazzo Marino?', go() { UI.say('usciere', 'La ragione giusta è quella che porta risultati. È i risultati, ragazzo, non si vedono qui dentro.', { talker: u }); G.ENG.run([() => { if (S.once('usciere_ragione')) S.addConsenso(1); }]); } },
      { text: 'Come si arriva dalla benedizione all\'elezione?', go() { UI.say('ambrogio', 'Il Grande Vecchio mi ha benedetto. Questo significa che ho vinto?'); UI.say('usciere', 'La benedizione è il permesso di giocare. Giocare, non vincere. Vincere è un\'altra cosa.', { talker: u }); G.ENG.run([() => { if (S.once('usciere_elezione')) S.addConsenso(-1); }]); } },
      { text: 'Grazie.', go() { UI.say('usciere', 'Prego. Torni quando ha qualcosa da decidere davvero.', { talker: u }); } }
    ]);
  }

})(window);
