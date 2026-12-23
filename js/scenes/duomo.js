/* Atto II - Piazza del Duomo, Milano. La cattedrale gotica come silhouette, la piazza come palcoscenico politico. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C, P = G.PAINT, S = G.STATE, UI = G.UI;

  G.ENG.define({
    id: 'duomo',
    name: 'Piazza del Duomo',
    w: 576,
    start: { x: 60, y: 188 },
    scale: { top: 162, bot: 192, min: 0.84, max: 1.12 },
    walk: [[16, 162, 544, 30]],

    paint(b) {
      const G0 = 152;                      // linea di terra
      const CX = 300;                      // asse della facciata
      P.sky(b, 0, 0, 576, 120, 'mattina');
      P.clouds(b, 0, 26, 576, 30, 9);

      // fondale: evita i vuoti fra i corpi di fabbrica
      PX.vgrad(b, 0, 112, 576, 40, C.stone, { from: 5, to: 4 });
      PX.dither(b, 0, 112, 576, 6, C.stone[5], C.sky[0], 7);

      // ---- portici che chiudono la piazza ai lati -------------------------
      P.building(b, -10, 92, 170, G0 - 92, { color: C.stone[2], floors: 3, cols: 7, portico: true, seed: 4 });
      P.building(b, 470, 96, 120, G0 - 96, { color: C.stone[2], floors: 3, cols: 5, portico: true, seed: 7 });
      // arco di accesso alla galleria, sulla destra
      PX.fillRect(b, 424, 84, 56, G0 - 84, C.stone[1]);
      PX.arch(b, 452, 128, 20, 40, C.night[2]);
      PX.fillRect(b, 432, 128, 40, 24, C.night[2]);
      PX.poly(b, [[452, 68], [484, 86], [420, 86]], C.stone[0]);
      PX.fillRect(b, 424, 84, 56, 3, C.stone[0]);

      // ---- la cattedrale --------------------------------------------------
      const marmo = C.stone[0], marmoD = C.stone[2], marmoL = C.stone[0];
      // corpo della facciata
      PX.fillRect(b, CX - 150, 56, 300, G0 - 56, marmo);
      // venatura verticale del marmo
      for (let x = CX - 150; x < CX + 150; x += 3) {
        PX.vline(b, x, 56, G0 - 1, (x % 6) ? PX.shift(marmo, 0) : PX.shift(marmo, -1));
      }
      // luce da sinistra: metà destra più in ombra
      PX.shadeIf(b, CX + 10, 56, 140, G0 - 56, -1, () => true);
      PX.shadeIf(b, CX + 96, 56, 54, G0 - 56, -1, () => true);

      // contrafforti: sei pilastri verticali con cuspide
      const PIL = [-150, -100, -52, 0, 52, 100, 150];
      PIL.forEach((off, i) => {
        const x = CX + off - 6;
        const top = (i === 3) ? 24 : (i === 2 || i === 4) ? 36 : (i === 1 || i === 5) ? 44 : 52;
        PX.fillRect(b, x, top + 8, 13, G0 - top - 8, marmoD);
        PX.fillRect(b, x, top + 8, 4, G0 - top - 8, marmoL);
        PX.fillRect(b, x + 10, top + 8, 3, G0 - top - 8, PX.shift(marmoD, -1));
        // guglia
        PX.poly(b, [[x + 6, top - 16], [x + 13, top + 10], [x, top + 10]], marmo);
        PX.poly(b, [[x + 6, top - 12], [x + 11, top + 10], [x + 6, top + 10]], marmoD);
        // crochet lungo la guglia
        for (let k = 0; k < 4; k++) {
          PX.set(b, x + 1 - (k === 3 ? 1 : 0), top + 6 - k * 4, marmoL);
          PX.set(b, x + 11 + (k === 3 ? 1 : 0), top + 6 - k * 4, marmoD);
        }
        PX.set(b, x + 6, top - 18, C.yellow);
      });

      // guglia maggiore con la statua dorata
      PX.poly(b, [[CX, 14], [CX + 9, 60], [CX - 9, 60]], marmo);
      PX.poly(b, [[CX + 1, 20], [CX + 8, 60], [CX + 1, 60]], marmoD);
      PX.fillRect(b, CX - 2, 10, 5, 6, C.yellow);
      PX.set(b, CX, 7, C.yellow);
      PX.fillRect(b, CX - 1, 8, 3, 2, PX.shift(C.yellow, 0));

      // cuspidi (timpani) fra i contrafforti
      for (let i = 0; i < PIL.length - 1; i++) {
        const x0 = CX + PIL[i] + 7, x1 = CX + PIL[i + 1] - 7;
        const mid = (x0 + x1) / 2;
        const h = (i === 2 || i === 3) ? 62 : (i === 1 || i === 4) ? 72 : 84;
        PX.poly(b, [[mid, h - 22], [x1, h], [x0, h]], marmo);
        PX.poly(b, [[mid, h - 18], [x1 - 2, h - 1], [mid, h - 1]], marmoD);
      }

      // finestroni a sesto acuto
      for (let i = 0; i < PIL.length - 1; i++) {
        const x0 = CX + PIL[i] + 9, x1 = CX + PIL[i + 1] - 9;
        const w = x1 - x0;
        if (w < 14) continue;
        const cx = Math.round((x0 + x1) / 2);
        const top = (i === 2 || i === 3) ? 74 : (i === 1 || i === 4) ? 84 : 96;
        PX.fillRect(b, x0 + 2, top, w - 4, G0 - 42 - top, C.night[2]);
        PX.poly(b, [[cx, top - 12], [x1 - 2, top + 2], [x0 + 2, top + 2]], C.night[2]);
        // trafori
        PX.vline(b, cx, top - 6, G0 - 42, marmoD);
        PX.vline(b, cx - Math.round(w / 4), top + 4, G0 - 42, marmoD);
        PX.vline(b, cx + Math.round(w / 4), top + 4, G0 - 42, marmoD);
        PX.hline(b, x0 + 2, x1 - 2, top + Math.round((G0 - 42 - top) * 0.45), marmoD);
      }

      // rosone
      PX.circle(b, CX, 72, 15, marmoD);
      PX.circle(b, CX, 72, 13, C.night[2]);
      for (let k = 0; k < 12; k++) {
        const a2 = (k / 12) * Math.PI * 2;
        PX.line(b, CX, 72, Math.round(CX + Math.cos(a2) * 12), Math.round(72 + Math.sin(a2) * 12), marmoD);
      }
      PX.circle(b, CX, 72, 4, marmoD);
      PX.circle(b, CX, 72, 2, C.warm[1]);

      // portali a sesto acuto
      [[-104, 20, 42], [0, 26, 48], [104, 20, 42]].forEach(([off, pw, ph]) => {
        const px = CX + off;
        PX.fillRect(b, px - pw, G0 - ph, pw * 2, ph, C.night[2]);
        PX.poly(b, [[px, G0 - ph - 18], [px + pw, G0 - ph + 2], [px - pw, G0 - ph + 2]], C.night[2]);
        // strombatura
        for (let k = 1; k <= 3; k++) {
          PX.vline(b, px - pw + k, G0 - ph + 2, G0 - 1, k % 2 ? marmoD : marmo);
          PX.vline(b, px + pw - k, G0 - ph + 2, G0 - 1, k % 2 ? PX.shift(marmoD, -1) : marmoD);
        }
        PX.poly(b, [[px, G0 - ph - 14], [px + pw - 3, G0 - ph + 2], [px - pw + 3, G0 - ph + 2]], marmoD);
        PX.poly(b, [[px, G0 - ph - 10], [px + pw - 6, G0 - ph + 2], [px - pw + 6, G0 - ph + 2]], C.night[2]);
        // battenti di bronzo
        PX.fillRect(b, px - pw + 5, G0 - ph + 6, pw * 2 - 10, ph - 6, C.brick[3]);
        PX.vline(b, px, G0 - ph + 6, G0 - 1, C.brick[4]);
      });

      // gradini del sagrato
      PX.fillRect(b, CX - 160, G0, 320, 6, C.stone[1]);
      for (let k = 0; k < 3; k++) {
        PX.fillRect(b, CX - 160 + k * 4, G0 + k * 2, 320 - k * 8, 2, C.stone[0]);
        PX.hline(b, CX - 160 + k * 4, CX + 160 - k * 4, G0 + 1 + k * 2, C.stone[2]);
      }

      // ---- piazza ----------------------------------------------------------
      P.porphyry(b, 0, G0 + 6, 576, 216 - G0 - 6, 23);
      PX.hline(b, 0, 575, G0 + 6, C.gray[5]);
      // disegno radiale del lastricato
      for (let k = 0; k < 10; k++) {
        const x = 40 + k * 56;
        for (let y = G0 + 8; y < 216; y += 2) PX.set(b, x + Math.round((y - G0) * (k - 5) * 0.14), y, C.gray[3]);
      }
      // ombra della cattedrale sul lastricato
      PX.shadeIf(b, CX - 160, G0 + 6, 320, 12, -1, () => true);

      // arredo
      P.bench(b, 70, 200);
      P.bin(b, 120, 200);
      P.lamp(b, 200, 202, 26, false);
      P.lamp(b, 420, 202, 26, false);
      // transenne del cantiere eterno
      for (let k = 0; k < 5; k++) {
        const x = 440 + k * 12;
        PX.fillRect(b, x, 186, 10, 3, C.yellow);
        PX.fillRect(b, x + 2, 186, 2, 3, C.red);
        PX.vline(b, x + 1, 189, 194, C.gray[4]);
        PX.vline(b, x + 8, 189, 194, C.gray[4]);
      }
      G.FONT.draw(b, 'LAVORI IN CORSO', 438, 178, C.stone[1]);
    },

    props: [
      {
        y: 180,
        draw(b, t, cam) {
          P.pigeon(b, 150 - cam + Math.round(Math.sin(t * 0.3) * 20), 185, t, 0);
          P.pigeon(b, 250 - cam + Math.round(Math.sin(t * 0.4 + 1) * 25), 183, t, 1);
          P.pigeon(b, 380 - cam + Math.round(Math.sin(t * 0.35 + 2) * 22), 186, t, 2);
          P.pigeon(b, 420 - cam + Math.round(Math.sin(t * 0.3 + 3) * 18), 184, t, 0);
        }
      },
      {
        y: 165,
        draw(b, t, cam) {
          const wobble = Math.round(Math.sin(t * 2.5) * 2);
          // niente bandiere sulle guglie: restano i piccioni e il brulichio della piazza
        }
      }
    ],

    npcs: [
      {
        id: 'jessica', x: 400, y: 188, dir: 'side', flip: false,
        label: 'Jessica', side: 'left',
        hidden: () => S.has('jessica_via'),
        get char() { return G.CAST.jessica.sprite; },
        onLook() { UI.say('ambrogio', 'Jessica. Ha ventiduemila follower, uno smartphone è una visione della politica per trending topic.'); },
        onTalk() { dlgJessica(); }
      },
      {
        id: 'pendolare', x: 120, y: 188, dir: 'side', flip: true,
        label: 'il pendolare', side: 'right',
        get char() { return G.CAST.pendolare.sprite; },
        onLook() { UI.say('ambrogio', 'Puntuale come una tabella oraria. Valigetta, occhiali, una visione del caos urbano molto realistica.'); },
        onTalk() { dlgPendolare(); }
      }
    ],

    hotspots: [
      {
        id: 'guglie', x: 240, y: 14, w: 120, h: 80, label: 'le guglie della cattedrale',
        walkTo: [288, 165],
        onLook() { UI.say('ambrogio', 'Tre guglie acute. Se riesco a fotografarmi con le guglie alle spalle, diventano mie per l\'eternita. O almeno fino al prossimo selfie.'); },
        onUse() { UI.say('ambrogio', 'Bellissime, ma non convocano voti. Se le fotografo con Jessica, forse sì.'); }
      },
      {
        id: 'piccioni', x: 150, y: 180, w: 300, h: 20, label: 'i piccioni',
        walkTo: [250, 190],
        onLook() { UI.say('ambrogio', 'Piccioni ovunque. I veri amministratori di questa piazza: non scappano davanti a nessuno.'); },
        onUse() { UI.say('ambrogio', 'Almeno loro non mi chiederanno di promettere le piste ciclabili.'); }
      },
      {
        id: 'sagrato', x: 200, y: 120, w: 200, h: 38, label: 'il sagrato',
        walkTo: [288, 160],
        onLook() { UI.say('ambrogio', 'La scalinata verso la cattedrale. Luogo di incontri, foto di turisti, e di comizi improvvisati.'); },
        onUse() { UI.say('ambrogio', 'Il sagrato è pubblico. È il pubblico è il mio collegio di fatto.'); }
      },
      {
        id: 'cantiere', x: 436, y: 176, w: 66, h: 20, label: 'cantiere eterno',
        walkTo: [470, 190],
        onLook() { UI.say('ambrogio', 'Transenne gialle e rosse. Dicono che i lavori finiscono in primavera. Non so di quale anno.'); },
        onUse() { UI.say('ambrogio', 'Se prometto il completamento del cantiere, mi credono; e se non lo finisco, mi credono comunque.'); }
      },
      {
        id: 'selciato', x: 240, y: 170, w: 140, h: 22, label: 'il selciato della piazza',
        walkTo: [350, 185],
        onLook() { UI.say('ambrogio', 'Porfido milanese. Usato da secoli come palcoscenico naturale. E qui, oggi, comincia la mia carriera.'); },
        onUse() {
          if (S.has('end_duomo')) {
            UI.say('ambrogio', 'Ho già fatto la mia mossa. Il selciato ha registrato la mia voce.');
            return;
          }
          UI.say('ambrogio', 'Su questo selciato potrei fare un comizio con il megafono. Farmi sentire.');
          UI.choose([
            { text: 'Fare il comizio con il megafono', go() { scenaComizio(); } },
            { text: 'Lasciar perdere per ora.', go() {} }
          ]);
        }
      }
    ],

    exits: [
      { id: 'mappa', x: 540, y: 150, w: 36, h: 60, label: 'verso la fermata', onUse() { G.UI.openMap(); } }
    ],

    onEnter() {
      if (S.once('duomo_intro')) intro();
      else if (S.has('end_duomo')) {
        const modo = S.has('end_duomo_selfie') ? 'selfie' : 'comizio';
        UI.say('ambrogio', modo === 'selfie' ? 'La foto di ieri. Ventiduemila like. Politica contemporanea.' : 'Il comizio di ieri. Folla discreta, visibilità massima.');
      }
    }
  });

  function intro() {
    UI.say('narratore', 'Milano. Piazza del Duomo. Davanti alla cattedrale gotica e alle guglie che luccicano. Mi gira un po la testa.');
    UI.say('ambrogio', 'Ho scoperto che in politica, prima di prendere qualsiasi decisione, bisogna assicurarsi di essere visto mentre la prendi.');
    UI.say('ambrogio', 'Jessica ha ventiduemila follower. Se mi fotografo con le guglie, loro diventano numerosi come i piccioni. Se parlo dal sagrato con il megafono, suono importante.');
    UI.say('ambrogio', 'La questione e: a chi conviene di più farmi vedere? A chi mi guarda, o a quelli che mi ascoltano?');
  }

  function dlgJessica() {
    const j = G.ENG.scene.npcs[0];
    if (S.has('end_duomo')) {
      UI.say('jessica', 'Bella la foto di ieri! Ventiduemila like!', { talker: j });
      return;
    }
    if (S.once('jessica_1')) {
      UI.say('jessica', 'Ciao, io sono Jessica. Creo contenuti.', { talker: j });
      UI.say('ambrogio', 'Contenuti di che cosa?');
      UI.say('jessica', 'Di tutto. Fotografi, video, story, reel. Vedi queste guglie? Sono un contenuto. Vedi quei piccioni? Contenuto.', { talker: j });
    }
    UI.choose([
      {
        text: 'Mi fotograferai con le guglie?',
        go() {
          UI.say('ambrogio', 'Se mi scatti con le guglie alle spalle, io è loro diventiamo una cosa sola.');
          UI.say('jessica', 'Si, certo. Aspetta, mi metto all\'angolo giusto.', { talker: j });
          UI.say('narratore', 'Uno scatto. Perfetto! Ora posa un attimo sul sagrato. Posa. Selfie? Selfie come faccio io. Selfie.');
          G.ENG.run([() => {
            S.set('end_duomo');
            S.set('end_duomo_selfie');
            S.give('selfie');
            S.addConsenso(8);
            UI.toast('Fine endorsement: Duomo (via social)');
            S.set('jessica_via');
          }]);
        }
      },
      {
        text: 'Mi parli di consenso e visibilità?',
        go() {
          UI.say('ambrogio', 'Qual è il valore del consenso se nessuno lo vede accadere?');
          UI.say('jessica', 'Ecco. Tu hai capito. Io creo visibilità. Con me, il tuo consenso diventa contenuto. Diventa immortale.', { talker: j });
          G.ENG.run([() => { if (S.once('jessica_visibilita')) S.addConsenso(2); }]);
        }
      },
      { text: 'Grazie, ma devo andare.', go() { UI.say('jessica', 'Okay, ma ricordati: se non sei su Instagram, non esisti.', { talker: j }); } }
    ]);
  }

  function dlgPendolare() {
    const p = G.ENG.scene.npcs[1];
    if (S.once('pendolare_1')) {
      UI.say('pendolare', 'Pendolare. Cernusco-Milano, ventun anni di fedelta al binario 3.', { talker: p });
      UI.say('ambrogio', 'Ha l\'aria di qualcuno che sa come funziona il sistema.');
      UI.say('pendolare', 'Preferisco di no. Così mi infurio meno.', { talker: p });
    }
    UI.choose([
      {
        text: 'Che cosa cambieresti in questa città?',
        go() {
          UI.say('ambrogio', 'Dimmi un problema vero di Milano.');
          UI.say('pendolare', 'I ritardi della metropolitana. No, aspetta, i prezzi dei biglietti. No, i vigili. No, il traffico. No, la qualità dell\'aria.', { talker: p });
          UI.say('pendolare', 'Tutti veri. Nessuno risolvibile. Ecco Milano.', { talker: p });
          G.ENG.run([() => { if (S.once('pendolare_problemi')) S.addConsenso(3); }]);
        }
      },
      {
        text: 'Come si fa comizio in una piazza come questa?',
        go() {
          UI.say('ambrogio', 'Ti vedi con un megafono qui? A parlare di promesse?');
          UI.say('pendolare', 'Vedo te con un megafono, ma non basta il megafono: serve la piazza che ti ascolta. È la piazza ascoltera solo se hai già i voti.', { talker: p });
          UI.say('ambrogio', 'Circolo vizioso.');
          UI.say('pendolare', 'No, è politica. Uguale per definizione.', { talker: p });
          G.ENG.run([() => { if (S.once('pendolare_megafono')) S.addConsenso(-2); }]);
        }
      },
      {
        text: 'Mi firmerebbe il modulo?',
        go() {
          UI.say('pendolare', 'Si, basta che prometti una cosa: che se diventate sindaci, rendete i biglietti della metro a prezzo umano.', { talker: p });
          UI.say('ambrogio', 'Allora no, non posso promettere.');
          UI.say('pendolare', 'Nemmeno io mi sorprendo.', { talker: p });
          G.ENG.run([() => { if (S.once('pendolare_firma')) S.addConsenso(-3); }]);
        }
      },
      { text: 'Torro dopo.', go() { UI.say('pendolare', 'Prendi la metro. Aspetta cinquanta minuti. Torna.', { talker: p }); } }
    ]);
  }

  function scenaComizio() {
    UI.say('ambrogio', 'Ho il megafono. Ho la piazza. Mancano solo i voti.');
    UI.say('narratore', 'Alzo il megafono. Mi schiarisco la gola. Milanesi, amici, persone che passate di qua...');
    UI.say('narratore', 'Tre persone si fermano. Una guarda il telefono. Un\'altra conta i piccioni.');
    UI.say('ambrogio', 'Ho promesso la metropolitana più veloce, l\'aria più pulita, è il Duomo ripulito. Non ricordavo di aver promesso il Duomo.');
    UI.say('narratore', 'Folla discreta. Visibilità media. Ma il comizio e fatto.');
    G.ENG.run([() => {
      S.set('end_duomo');
      S.set('end_duomo_comizio');
      S.addConsenso(6);
      UI.toast('Fine endorsement: Duomo (via comizio)');
    }]);
  }

})(window);
