/* Atto II — Darsena e Navigli, Milano. L'aperitivo, la lista d'ingresso, la ricevuta da 18 euro. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C, P = G.PAINT, S = G.STATE, UI = G.UI;

  const WATER_Y = 96, WATER_H = 44, DECK_Y = 160;

  G.ENG.define({
    id: 'navigli',
    name: 'Darsena e Navigli',
    w: 640,
    start: { x: 100, y: 190 },
    scale: { top: 160, bot: 192, min: 0.8, max: 1.12 },
    walk: [[16, 160, 608, 32]],

    paint(b) {
      // tramonto: cielo caldo sfumato
      P.sky(b, 0, 0, 640, 100, 'tramonto');

      // sponda opposta: case basse di ringhiera, 3-4 piani, intonaco caldo
      P.skyline(b, 0, 92, 640, 42, PX.shift(C.stone[2], -1));
      // case vere con dettaglio
      P.building(b, 10, 56, 60, 36, {
        color: C.warm[0], floors: 3, cols: 3, shutters: true, balconies: true,
        seed: 11
      });
      P.building(b, 80, 60, 70, 32, {
        color: C.brick[0], floors: 3, cols: 4, shutters: true, balconies: true,
        seed: 15
      });
      P.building(b, 160, 52, 90, 40, {
        color: C.stone[1], floors: 4, cols: 5, shutters: false, balconies: true,
        seed: 20
      });
      P.building(b, 270, 64, 60, 28, {
        color: C.warm[1], floors: 3, cols: 3, shutters: true, balconies: true,
        seed: 25
      });
      P.building(b, 350, 58, 75, 34, {
        color: C.brick[1], floors: 3, cols: 4, shutters: true, balconies: true,
        seed: 30
      });
      P.building(b, 440, 66, 65, 26, {
        color: C.stone[2], floors: 3, cols: 3, shutters: true, balconies: true,
        seed: 35
      });
      P.building(b, 520, 55, 110, 37, {
        color: C.warm[2], floors: 4, cols: 6, shutters: true, balconies: true,
        seed: 40
      });

      // riva erbosa
      P.farBank(b, 0, 92, 640, 4, 18);

      // acqua della darsena: larga, riflette il tramonto
      P.water(b, 0, WATER_Y, 640, WATER_H);
      // riflessi arancioni dell'acqua
      for (let i = 0; i < 7; i++) {
        const rx = 60 + i * 90;
        P.reflect(b, rx, WATER_Y, 65 + (i % 2) * 15, 8, C.warm[2]);
      }

      // sponda in porfido
      P.porphyry(b, 0, WATER_Y + WATER_H, 640, 8, 7);

      // barconi ormeggiati (sagome scure, catenacci, gavitelli colorati)
      // barcone 1 a sinistra
      PX.fillRect(b, 20, WATER_Y + 30, 80, 10, C.night[2]);
      PX.hline(b, 20, 100, WATER_Y + 30, C.night[3]);
      for (let i = 25; i < 100; i += 15) {
        PX.vline(b, i, WATER_Y + 36, WATER_Y + 42, C.night[1]);
        PX.circle(b, i, WATER_Y + 38, 1, C.red);
      }
      // catenacci
      PX.fillRect(b, 25, WATER_Y + 24, 3, 6, C.gray[2]);
      PX.fillRect(b, 95, WATER_Y + 24, 3, 6, C.gray[2]);

      // barcone 2 centrale
      PX.fillRect(b, 180, WATER_Y + 32, 100, 10, C.night[3]);
      PX.hline(b, 180, 280, WATER_Y + 32, C.night[4]);
      for (let i = 190; i < 280; i += 18) {
        PX.vline(b, i, WATER_Y + 38, WATER_Y + 44, C.night[1]);
        PX.circle(b, i, WATER_Y + 40, 1, C.yellow);
      }
      PX.fillRect(b, 185, WATER_Y + 26, 3, 6, C.gray[2]);
      PX.fillRect(b, 275, WATER_Y + 26, 3, 6, C.gray[2]);

      // barcone 3 a destra
      PX.fillRect(b, 410, WATER_Y + 31, 85, 10, C.night[2]);
      PX.hline(b, 410, 495, WATER_Y + 31, C.night[3]);
      for (let i = 420; i < 490; i += 16) {
        PX.vline(b, i, WATER_Y + 37, WATER_Y + 43, C.night[1]);
        PX.circle(b, i, WATER_Y + 39, 1, C.pink);
      }
      PX.fillRect(b, 415, WATER_Y + 25, 3, 6, C.gray[2]);
      PX.fillRect(b, 490, WATER_Y + 25, 3, 6, C.gray[2]);

      // monopattino abbandonato nell'acqua (sagoma sospesa fra acqua e sponda)
      PX.fillRect(b, 530, WATER_Y + 36, 32, 2, C.gray[2]);
      PX.circle(b, 540, WATER_Y + 38, 2, C.gray[3]);
      PX.circle(b, 556, WATER_Y + 38, 2, C.gray[3]);

      // marciapiede e pavimentazione: porfido
      P.porphyry(b, 0, 148, 640, 68, 11);

      // tavolini sul marciapiede (ripetuti, con sedie ai lati)
      const tableX = [80, 180, 300, 420, 540];
      tableX.forEach((tx, i) => {
        // tavolo (top)
        PX.fillRect(b, tx - 16, 172, 32, 2, C.gray[3]);
        PX.rect(b, tx - 16, 172, 32, 2, C.gray[1]);
        // gambe
        PX.fillRect(b, tx - 14, 174, 2, 6, C.gray[2]);
        PX.fillRect(b, tx + 12, 174, 2, 6, C.gray[2]);
        // sedie ai lati
        for (let j = 0; j < 2; j++) {
          const sx = tx - 20 - j * 40;
          if (sx > 0) {
            PX.fillRect(b, sx, 180, 2, 4, C.gray[2]);
          }
        }
      });

      // ghirlande di lampadine animate (sagoma fissa, flickering nel prop)
      // filo fra i tavoli
      for (let i = 0; i < 15; i++) {
        const qx = 50 + i * 42;
        for (let k = 0; k <= 38; k++) {
          const sag = Math.round(Math.sin((k / 38) * Math.PI) * 3);
          PX.set(b, qx + k, 132 + sag, C.gray[2]);
        }
        for (let j = 0; j < 3; j++) {
          const bulbX = qx + 8 + j * 12;
          const sag = Math.round(Math.sin(((bulbX - qx) / 38) * Math.PI) * 3);
          PX.circle(b, bulbX, 134 + sag, 2, C.yellow);
        }
      }

      // insegne al neon al primo piano delle case (nomi locali, schemi semplici)
      // insegna 1: "SPRITZ BAR" (testo fuori, contorno)
      G.FONT.draw(b, 'SPRITZ', 95, 155, C.pink);
      PX.rect(b, 92, 153, 32, 10, C.pink);

      // insegna 2: "CIBO" (azzurro)
      G.FONT.draw(b, 'CIBO', 230, 155, C.sky[0]);
      PX.rect(b, 227, 153, 20, 10, C.sky[0]);

      // coda di persone in attesa (sagome semplici, profili variati)
      // fila verticale di sagome stilizzate, in profondità
      const queueX = [600, 605, 610];
      let qy = 185;
      for (let i = 0; i < 6; i++) {
        const qidx = i % queueX.length;
        const sx = queueX[qidx];
        PX.fillRect(b, sx, qy, 3, 5, C.night[2]);
        qy -= 3;
      }

      // ponticello di ferro (semplice, strutturato)
      PX.fillRect(b, 550, WATER_Y - 10, 70, 6, C.gray[1]);
      PX.hline(b, 550, 620, WATER_Y - 11, C.gray[0]);
      for (let i = 555; i < 620; i += 8) {
        PX.vline(b, i, WATER_Y - 20, WATER_Y - 11, C.gray[2]);
      }
      PX.hline(b, 550, 620, WATER_Y - 20, C.gray[2]);
    },

    props: [
      // onde animate (ripples sulla darsena)
      {
        back: true,
        draw: (b, t, cam) => P.ripples(b, t, cam, 0, WATER_Y, 640, WATER_H, 7)
      },
      // piccioni che camminano sul porfido
      {
        back: true,
        draw: (b, t, cam) => {
          P.pigeon(b, 150 - cam + Math.round(Math.sin(t * 0.25) * 20), DECK_Y + 20, t, 0);
        }
      },
      {
        back: true,
        draw: (b, t, cam) => {
          P.pigeon(b, 420 - cam + Math.round(Math.sin(t * 0.3 + 1.5) * 25), DECK_Y + 18, t, 1);
        }
      },
      // lampadine lampeggianti (flickering)
      {
        back: true,
        draw(b, t, cam) {
          const flicker = Math.floor(Math.sin(t * 2.2) * 0.5 + 0.5);
          if (flicker === 0) {
            for (let i = 0; i < 15; i++) {
              const qx = 50 + i * 42;
              for (let j = 0; j < 3; j++) {
                const bulbX = qx + 8 + j * 12;
                const sag = Math.round(Math.sin(((bulbX - qx) / 38) * Math.PI) * 3);
                PX.circle(b, bulbX - cam, 134 + sag, 2, C.warm[1]);
              }
            }
          }
        }
      },
      // insegne che lampeggiano (alternativamente accese/spente, seed diverso per ognuna)
      {
        y: 157,
        draw(b, t, cam) {
          const neon1 = Math.abs(Math.sin(t * 1.8)) > 0.3;
          const neon2 = Math.abs(Math.sin(t * 1.5 + 1)) > 0.3;

          if (neon1) {
            G.FONT.draw(b, 'SPRITZ', 95, 155, C.pink);
            PX.rect(b, 92, 153, 32, 10, C.pink);
          }
          if (neon2) {
            G.FONT.draw(b, 'CIBO', 230, 155, C.sky[0]);
            PX.rect(b, 227, 153, 20, 10, C.sky[0]);
          }
        }
      }
    ],

    npcs: [
      {
        id: 'pierre', x: 320, y: 185, dir: 'side', flip: false,
        label: 'Pierre il PR', side: 'right',
        get char() { return G.CAST.pierre.sprite; },
        onLook() {
          UI.say('ambrogio', 'Pierre. Guardaparola della notte, controllo lista, decisionista di chi entra e chi resta fuori. Mi tratta la democrazia come una coda al locale.');
        },
        onTalk() { dlgPierre(); }
      },
      {
        id: 'jessica', x: 470, y: 188, dir: 'side', flip: true,
        label: 'Jessica',
        hidden: () => S.has('jessica_via'),
        side: 'left',
        get char() { return G.CAST.jessica.sprite; },
        onLook() {
          UI.say('ambrogio', 'Jessica. Influencer, bella come una storia Instragram cui credi ancora. Se lei è qui, qui è importante.');
        },
        onTalk() { dlgJessica(); }
      }
    ],

    hotspots: [
      {
        id: 'barconi', x: 50, y: 110, w: 420, h: 60, label: 'i barconi',
        walkTo: [250, 185],
        onLook() {
          UI.say('ambrogio', 'Tre barconi ormeggiati come fossero stanziali. Uno è una giostra di prosecco; gli altri due? Storie di navigazione e carte di credito.');
        },
        onUse() {
          UI.say('ambrogio', 'Non mi lasciano salire. Pierre controlla il flusso come se fossero i riti di iniziazione.');
        }
      },
      {
        id: 'acqua', x: 0, y: 96, w: 640, h: 48, label: 'la darsena',
        walkTo: [null, null],
        onLook() {
          UI.say('ambrogio', 'La darsena. Acqua che riflette il tramonto come uno specchio caro, con gavitelli che galleggiano come palloncini di una festa che non è tua.');
        },
        onUse() {
          UI.say('ambrogio', 'C\'è un monopattino là dentro. Metafora perfetta: un mezzo moderno, abbandonato, un fiasco dell\'innovazione urbana.');
        }
      },
      {
        id: 'menu', x: 100, y: 150, w: 60, h: 20, label: 'il menù con i prezzi',
        walkTo: [130, 185],
        onLook() {
          UI.say('ambrogio', 'Due spritz e sei patatine: diciotto euro. La civetta della socialità urbana. Stai pagando il tramonto e la compagnia, non le patatine.');
        },
        onUse() {
          UI.say('ambrogio', 'Fischiare non basta. Quando il prezzo è una promessa, chi protesta passa per taccagno.');
        }
      },
      {
        id: 'lampadine', x: 60, y: 128, w: 500, h: 12, label: 'ghirlande di lampadine',
        walkTo: [300, 180],
        onLook() {
          UI.say('ambrogio', 'Lampadine gialle che lampeggiano. Se le spegni tutte insieme, qui diventa un luogo vero. Se le accendi, è una festa comprata.');
        },
        onUse() {
          UI.say('ambrogio', 'Non sono qui per vandalizzi. Accese, mi costano il consenso; spente, mi costano la serata.');
        }
      },
      {
        id: 'coda', x: 598, y: 160, w: 32, h: 32, label: 'la coda del locale',
        walkTo: [600, 185],
        onLook() {
          UI.say('ambrogio', 'Una coda di gente in attesa. Aspettano di entrare. Aspettano Pierre. Aspirano a socialità.');
        },
        onUse() {
          UI.say('ambrogio', 'Se mi metto in fila qui, mi confondo. Se resto fuori, sono uno che non riesce. Questa è tutta la politica.');
        }
      },
      {
        id: 'ponte', x: 550, y: 100, w: 70, h: 70, label: 'il ponticello',
        walkTo: [585, 185],
        onLook() {
          UI.say('ambrogio', 'Ferro ossidato, verniciato una volta forse. Ha retto per trent\'anni. Più resistente di qualsiasi promessa qui intorno.');
        }
      }
    ],

    exits: [
      {
        id: 'to_metro', x: 0, y: 150, w: 16, h: 50, label: 'verso la fermata',
        onUse() { G.UI.openMap(); }
      }
    ],

    onEnter() {
      if (S.once('navigli_intro')) dlgIntro();
      else if (S.has('navigli_intro_seen') && !S.has('end_navigli')) {
        UI.say('ambrogio', 'Pierre controlla la lista. Non sono ancora dentro il giro che conta. Devo convincerlo, o pagare.');
      }
    }
  });

  /* ---------------------------------------------------------------- dialoghi */

  function dlgIntro() {
    S.set('navigli_intro_seen');
    UI.say('narratore', 'Darsena, tramonto. L\'aperitivo a diciotto euro e la lista di Pierre.');
    UI.say('pierre', 'Tu non sei in lista.', { talker: G.ENG.scene.npcs[0] });
    UI.say('ambrogio', 'Arrivo da Cernusco. Ho cento firme e tanta voglia di non tornare.');
    UI.say('jessica', 'Interessante.', { talker: G.ENG.scene.npcs[1] });
  }

  function dlgPierre() {
    const p = G.ENG.scene.npcs[0];

    if (S.has('end_navigli')) {
      UI.say('pierre', 'Già dentro. Bravo, ha tenuto botta.', { talker: p });
      return;
    }

    UI.choose([
      {
        text: 'Pagare direttamente. 18 euro. Niente chiacchiere.',
        go() {
          UI.say('ambrogio', 'Quanto costa? Diciotto euro?');
          UI.say('pierre', 'Così è. Ma tu sei candidato. Quindi paga trenta, paga come uno che ha fretta.', { talker: p });
          UI.say('narratore', 'Trenta euro. Mezza campagna elettorale buttata in due spritz e indegnità.');
          G.ENG.run([() => {
            S.take('modulo');
            S.give('spritz');
            S.set('end_navigli');
            S.addConsenso(8);
          }]);
          UI.say('pierre', 'Dentro. E ricordati: il vino è gratis solo ai veri amici.', { talker: p });
          UI.say('ambrogio', 'Ho capito il messaggio.', { talker: undefined });
        }
      },
      {
        text: 'Fingere di conoscere gente. «Conosco Marco di Navigli».',
        go() {
          UI.say('ambrogio', 'Ho un amico che viene sempre qui. Marco. Conosce tutti.');
          UI.say('pierre', 'Marco chi?', { talker: p });
          UI.say('ambrogio', 'Marco... Navigli.');
          UI.say('pierre', 'Navigli è un quartiere, non un cognome. E tu stai già mentendo.', { talker: p });
          UI.say('narratore', 'Pierre mi guarda fisso. Poi sorride.');
          UI.say('pierre', 'Mi piaci meno. Però il bluff mi diverte. Dentro, ma stavolta paghi quaranta.', { talker: p });
          G.ENG.run([() => {
            S.give('spritz');
            S.set('end_navigli');
            S.addConsenso(-2);
          }]);
        }
      },
      {
        text: 'Essere sinceramente provinciale. «Non so come funziona qui».',
        go() {
          UI.say('ambrogio', 'Veramente non so come funziona. A Cernusco entra chi vuole. Accendo il gazebo e tutti vogliono firmare.');
          UI.say('pierre', 'Gazebo?', { talker: p });
          UI.say('jessica', '«Cernusco Avanti»? Ho visto il post. Era viral.', { talker: G.ENG.scene.npcs[1] });
          UI.say('narratore', 'Pierre decide di lasciarmi passare solo perché non sa dove sia Cernusco.');
          UI.say('pierre', 'Va bene. Dentro. E sinceramente, buona fortuna.', { talker: p });
          G.ENG.run([() => {
            S.give('spritz');
            S.set('end_navigli');
            S.addConsenso(10);
          }]);
          UI.say('ambrogio', 'Ho l\'impressione di averlo fatto bene pur non sapendo cosa stessi facendo.', { talker: undefined });
        }
      }
    ]);
  }

  function dlgJessica() {
    if (S.has('end_navigli')) {
      UI.say('jessica', 'Dentro il giro. Bello.', { talker: G.ENG.scene.npcs[1] });
      return;
    }

    UI.say('jessica', 'Mi sono piaciuti i tuoi post. Crudi, poco millennial. Raro.', { talker: G.ENG.scene.npcs[1] });
    UI.say('ambrogio', 'Grazie. Li scrivo fra una telefonata e l\'altra, senza telefono.');
  }
})(window);
