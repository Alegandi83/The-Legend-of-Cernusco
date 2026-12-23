/* Atto II — Stadio di San Siro, Milano. L'endorsement del tifoso. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C, P = G.PAINT, S = G.STATE, UI = G.UI;

  G.ENG.define({
    id: 'sansiro',
    name: 'Lo stadio',
    w: 640,
    start: { x: 80, y: 188 },
    scale: { top: 160, bot: 192, min: 0.8, max: 1.12 },
    walk: [[16, 160, 608, 32]],

    paint(b) {
      const G0 = 152; // linea di terra

      // Cielo pomeriggio
      P.sky(b, 0, 0, 640, 110, 'pomeriggio');
      P.clouds(b, 0, 20, 640, 50, 7);

      // Sfondo lontano: skyline industriale
      P.skyline(b, 0, 105, 640, 20, C.gray[2]);

      // Fascia di profondità fra skyline e terra: sfumatura in grigio-marrone
      PX.vgrad(b, 0, 125, 640, G0 - 125, C.gray, { from: 5, to: 4 });

      // STADIO — silhouette di cemento e acciaio
      // struttura principale: forma rettangolare con altezza degradante verso i lati
      // ---- la mole dello stadio -------------------------------------------
      const SX = 96, SW = 440, STOP = 44, SBOT = G0;
      // corpo: anello di cemento con costoloni verticali
      PX.fillRect(b, SX, STOP + 16, SW, SBOT - STOP - 16, C.gray[4]);
      for (let x = SX; x < SX + SW; x += 8) {
        PX.fillRect(b, x, STOP + 16, 5, SBOT - STOP - 16, C.gray[3]);
        PX.vline(b, x, STOP + 16, SBOT, C.gray[2]);
        PX.vline(b, x + 4, STOP + 16, SBOT, C.gray[5]);
      }
      // la curvatura: i bordi scendono più in basso
      for (let i = 0; i < 40; i++) {
        const h = Math.round(16 - 16 * Math.cos((i / 40) * Math.PI / 2));
        PX.fillRect(b, SX + i, STOP + 16, 1, h, C.sky[2]);
        PX.fillRect(b, SX + SW - 1 - i, STOP + 16, 1, h, C.sky[2]);
      }
      // anelli orizzontali (i piani dell'impianto)
      [0.34, 0.6].forEach((f) => {
        const y = STOP + 16 + Math.round((SBOT - STOP - 16) * f);
        PX.hline(b, SX, SX + SW - 1, y, C.gray[2]);
        PX.hline(b, SX, SX + SW - 1, y + 1, C.gray[5]);
        for (let x = SX + 2; x < SX + SW; x += 8) PX.fillRect(b, x, y + 2, 4, 3, C.night[3]);
      });
      // copertura: travi rosse che sporgono
      PX.fillRect(b, SX - 10, STOP + 8, SW + 20, 8, C.red);
      PX.fillRect(b, SX - 10, STOP + 8, SW + 20, 3, PX.shift(C.red, 1));
      PX.hline(b, SX - 10, SX + SW + 9, STOP + 15, PX.shift(C.red, -1));
      for (let x = SX - 6; x < SX + SW + 8; x += 18) {
        PX.fillRect(b, x, STOP + 2, 4, 7, C.gray[2]);
        PX.fillRect(b, x, STOP + 2, 4, 2, C.gray[1]);
      }
      // quattro rampe elicoidali agli angoli: torri con spirale
      [SX + 14, SX + 132, SX + SW - 146, SX + SW - 28].forEach((rx, k) => {
        const rw = 26, rtop = STOP + 10;
        PX.fillRect(b, rx - rw / 2, rtop, rw, SBOT - rtop, C.gray[3]);
        PX.fillRect(b, rx - rw / 2, rtop, 4, SBOT - rtop, C.gray[2]);
        PX.fillRect(b, rx + rw / 2 - 4, rtop, 4, SBOT - rtop, C.gray[5]);
        // la spirale: nastri inclinati che girano attorno alla torre
        for (let y = rtop + 6; y < SBOT - 2; y += 7) {
          const ph = ((y - rtop) / 7) % 2;
          const x0 = rx - rw / 2 + (ph ? 0 : 3);
          PX.fillRect(b, x0, y, rw - 3, 3, C.gray[5]);
          PX.fillRect(b, x0, y, rw - 3, 1, C.gray[2]);
          // parapetto
          for (let i = 0; i < rw - 3; i += 3) PX.set(b, x0 + i, y - 1, C.gray[2]);
        }
        // pilastro centrale che si intravede
        PX.vline(b, rx, rtop + 4, SBOT, C.gray[4]);
        // torre faro sopra due rampe su quattro
        if (k === 0 || k === 3) {
          PX.vline(b, rx, STOP - 22, rtop, C.gray[4]);
          PX.fillRect(b, rx - 6, STOP - 30, 13, 9, C.gray[3]);
          PX.fillRect(b, rx - 5, STOP - 29, 11, 7, C.warm[0]);
          for (let i = 0; i < 3; i++) PX.vline(b, rx - 4 + i * 4, STOP - 29, STOP - 23, C.white);
        }
      });
      // base e ombra
      PX.fillRect(b, SX - 12, SBOT - 5, SW + 24, 5, C.gray[5]);
      PX.hline(b, SX - 12, SX + SW + 11, SBOT - 5, C.gray[3]);

      // Piazzale (asfalto) da G0 fino al fondo del buffer
      P.asphalt(b, 0, G0, 640, 216 - G0, 11, false);

      // Transenne in primo piano (a sinistra)
      for (let i = 0; i < 8; i++) {
        PX.fillRect(b, 20 + i * 20, 168, 16, 4, C.gray[3]);
        PX.vline(b, 22 + i * 20, 172, 190, C.gray[2]);
        PX.vline(b, 32 + i * 20, 172, 190, C.gray[2]);
      }

      // Bancarella di sciarpe e merchandise a sinistra
      PX.fillRect(b, 440, 168, 60, 4, C.gray[3]);
      PX.vline(b, 445, 172, 185, C.gray[2]);
      PX.vline(b, 495, 172, 185, C.gray[2]);
      // Panni appesi
      PX.fillRect(b, 450, 160, 8, 12, C.red);
      PX.fillRect(b, 462, 160, 8, 12, C.brick[0]);
      PX.fillRect(b, 474, 160, 8, 12, C.night[2]);

      // Pullman in fondo (silhouette)
      PX.fillRect(b, 520, 155, 90, 25, C.gray[1]);
      PX.fillRect(b, 525, 145, 80, 10, C.gray[0]);
      for (let i = 0; i < 5; i++) {
        PX.fillRect(b, 530 + i * 15, 155, 8, 12, C.night[2]);
      }
      // Ruote
      PX.circle(b, 535, 182, 5, C.night[1]);
      PX.circle(b, 598, 182, 5, C.night[1]);

      // Fumogeni lontani (colonna di vapore sfumata)
      for (let i = 0; i < 5; i++) {
        PX.ellipse(b, 300 + i * 15, 90 - i * 4, 20 - i * 2, 12 - i * 1, PX.shift(C.gray[0], -i));
      }

      // Cartacce sparse (pallini di carta)
      PX.set(b, 150, 192, C.gray[2]);
      PX.set(b, 180, 194, C.gray[2]);
      PX.set(b, 320, 190, C.gray[2]);
      PX.set(b, 410, 193, C.gray[2]);

      // Pozzanghera (riflesso)
      P.water(b, 580, 182, 50, 8);
    },

    props: [
      // Fumogeni animati
      {
        back: true,
        draw(b, t, cam) {
          const phase = Math.sin(t * 0.3) * 0.5 + 0.5;
          for (let i = 0; i < 4; i++) {
            const opacity = Math.max(0, 0.4 - i * 0.1 - Math.sin(t * 0.4 + i) * 0.1);
            if (opacity > 0.05) {
              const y = 85 - i * 8 + Math.round(Math.sin(t * 0.2 + i * 0.5) * 2);
              const x = 300 + i * 10 - cam + Math.round(Math.cos(t * 0.15 + i) * 3);
              PX.ellipse(b, x, y, 25 - i * 3, 15 - i * 2, PX.shift(C.gray[0], -i - 1));
            }
          }
        }
      },
      // Bandiera che sventola (sopra il pullman)
      {
        y: 190,
        draw(b, t, cam) {
          const wave = Math.round(Math.sin(t * 0.8) * 3);
          PX.vline(b, 560 - cam, 140, 160, C.gray[3]);
          PX.fillRect(b, 560 - cam + wave, 140, 15, 12, C.red);
          PX.fillRect(b, 560 - cam + wave, 140, 1, 12, PX.shift(C.red, -1));
        }
      }
    ],

    npcs: [
      {
        id: 'ultras', x: 300, y: 184, dir: 'side', flip: false,
        label: 'il tifoso', side: 'right',
        get char() { return G.CAST.ultras.sprite; },
        onLook() { UI.say('ambrogio', 'Ha la sciarpa al collo, il tono della gente che sa cosa vuole. E lo grida.'); },
        onTalk() { dlgUltras(); }
      },
      {
        id: 'vigilessa', x: 150, y: 182, dir: 'side', flip: true,
        label: 'la vigilessa', side: 'left',
        hidden: () => !S.once('vigilessa_sansiro'),
        get char() { return G.CAST.vigilessa.sprite; },
        onLook() { UI.say('ambrogio', 'Vigila il piazzale. Ha visto entrare duemila persone da mattina: il caos ordinato è il suo mestiere.'); },
        onTalk() { dlgVigilessa(); }
      }
    ],

    hotspots: [
      {
        id: 'stadio', x: 140, y: 60, w: 300, h: 65, label: 'lo stadio',
        walkTo: [290, 192],
        onLook() {
          UI.say('ambrogio', 'Cemento e acciaio. Rampe che salgono in spirale, copertura con le travi rosse, fari che di sera accendono il cielo. È una macchina.');
        }
      },
      {
        id: 'bancarella', x: 440, y: 155, w: 70, h: 30, label: 'bancarella di sciarpe',
        walkTo: [475, 192],
        onLook() {
          UI.say('ambrogio', 'Sciarpe, magliette, gadget di plastica. Chi compra sa già di cosa è tifoso; ci torna per confermarlo.');
        }
      },
      {
        id: 'cancello', x: 400, y: 90, w: 40, h: 50, label: 'cancello chiuso',
        walkTo: null,
        onLook() {
          UI.say('ambrogio', "Un cancello di ferro, catene, divieto di ingresso. Dietro di là c'è il terreno di gioco.");
        },
        onUse() { UI.say('ambrogio', "Blindato. Qui l'accesso è riservato."); }
      },
      {
        id: 'cartello', x: 520, y: 110, w: 60, h: 25, label: 'cartello «nuovo impianto»',
        walkTo: [545, 192],
        onLook() {
          UI.say('ambrogio', "Un grande pannello pubblicitario. NUOVO IMPIANTO — ENTRO IL... e il resto è grigio. Dicono da vent'anni, ogni tanto cambiano la data.");
        }
      },
      {
        id: 'transenne', x: 20, y: 165, w: 160, h: 30, label: 'transenne',
        walkTo: null,
        onLook() {
          UI.say('ambrogio', 'Transenne in ferro. Separano il piazzale e creano corsie. Piccole architetture di ordine.');
        }
      },
      {
        id: 'pozzanghera', x: 575, y: 180, w: 60, h: 15, label: 'pozzanghera',
        walkTo: null,
        onLook() {
          UI.say('ambrogio', "Fango e acqua riflessa. Il piazzale drenava male pure quando lo costruivano, nel '26.");
        }
      }
    ],

    exits: [
      {
        id: 'to_metro', x: 580, y: 150, w: 60, h: 50, label: 'verso la fermata',
        onUse() { UI.openMap(); }
      }
    ],

    onEnter() {
      if (S.once('sansiro_intro')) intro();
    }
  });

  /* ================================================================ helper graphics */

  function drawRampaElicoidale(b, x, y, corner) {
    // Rampa elicoidale vista da fuori: spirali concentriche di cemento
    const steps = 3;
    for (let i = 0; i < steps; i++) {
      const r = 6 - i * 1.5;
      const col = PX.shift(C.gray[3], -i);
      PX.arch(b, x, y + i, r, r, col);
      if (i === 0) PX.set(b, x - 1, y, C.gray[4]); // spigolo illuminato
    }
  }

  function drawTorreLinciata(b, x, y) {
    // Torre faro (cilindro con lampada)
    PX.fillRect(b, x - 2, y, 4, 25, C.gray[2]);
    PX.fillRect(b, x - 1, y, 2, 25, C.gray[4]);
    PX.circle(b, x, y - 2, 3, C.yellow);
    PX.circle(b, x, y - 2, 1, C.white);
  }

  /* ================================================================ dialoghi */

  function intro() {
    UI.say('narratore', 'Piazzale dello stadio, pomeriggio di partita. Duemila persone, una sola religione, e una domanda senza risposta giusta.');
  }

  function dlgUltras() {
    const n = G.ENG.scene.npcs[0];
    if (S.once('ultras_1')) {
      UI.say('ultras', 'Eyyy, tè! Tu sei quello che si candida a sindaco?', { talker: n });
      UI.say('ambrogio', 'Ho sentito parlare di me. Lieto.');
      UI.say('ultras', 'Qua a Milano la gente sa. Poco, ma sa. Io te lo dico: se parli di politica allo stadio, devi sapere una cosa.', { talker: n });
    }
    UI.choose([
      {
        text: 'Per chi tifi?',
        go() {
          UI.say('ambrogio', 'Per chi tifi tu? Così mi orientifico.');
          UI.say('ultras', 'Ho il cuore rossonero. Passione, storia, sofferenza. Questo è il calcio.', { talker: n });
          UI.say('ambrogio', 'Allora io tifo... Milano.');
          UI.say('ultras', 'Milano che cosa? Sei diplomatico come un sindaco già in carica. Mezza sciarpa non la metto a nessuno.', { talker: n });
          G.ENG.run([() => { if (S.once('ultras_diplomatico')) S.addConsenso(-3); }]);
        }
      },
      {
        text: 'Questo è uno stadio, conta il gioco, non la politica',
        go() {
          UI.say('ambrogio', 'Qui dentro conta solo il pallone, no? La politica resta fuori.');
          UI.say('ultras', 'Perfetto, allora me lo lasci perdere il discorso da candidato, va? Vatti mettere dietro la curva e conta i tiri in porta.', { talker: n });
          G.ENG.run([() => { if (S.once('ultras_scanze')) S.addConsenso(-5); }]);
        }
      },
      {
        text: 'Non è di parte la politica giusta, è della gente.',
        go() {
          UI.say('ambrogio', "Non sono qua per il calcio. Sono qua per il quartiere. Monopattini che bloccano la piazza, una ciclabile che non finisce mai, autobus che vengono quando vogliono loro.");
          UI.say('ultras', "…", { talker: n });
          UI.say('ultras', "Forse non è una risposta da idiota, 'sta cosa.", { talker: n });
          UI.say('ambrogio', "Ho una promessa. E un gazebo.");
          UI.say('ultras', "Uno con un gazebo ha già vinto mezza partita. Va bene. Ti do il mio consenso. E dico agli altri di muoversi.", { talker: n });
          G.ENG.run([() => {
            S.set('end_stadio');
            S.addConsenso(15);
            UI.toast("Il tifoso approva");
          }]);
        }
      }
    ]);
  }

  function dlgVigilessa() {
    const n = G.ENG.scene.npcs[1];
    if (S.once('vigilessa_1')) {
      UI.say('vigilessa', "Giorno. Lei il candidato. Ho visto la campagna: uno che parla di quartiere, non di squadre.", { talker: n });
      UI.say('ambrogio', "Ho promesso di ascoltare. Lei che ne pensa di San Siro?");
      UI.say('vigilessa', "Il piazzale è caos, ma è caos prevedibile. Chi sa riordinare Milano comincia dall'ordine, non dal caos. Cominciamo da meno rifiuti qua attorno.", { talker: n });
    }
  }
})(window);
