/* Atto II–III — Stazione Centrale di Milano. Interno monumentale. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C, P = G.PAINT, S = G.STATE, UI = G.UI;

  G.ENG.define({
    id: 'centrale',
    name: 'Stazione Centrale',
    w: 640,
    start: { x: 60, y: 188 },
    scale: { top: 160, bot: 192, min: 0.8, max: 1.12 },
    walk: [[16, 160, 608, 32]],

    paint(b) {
      const G0 = 152; // linea di terra

      // cielo interno: volte altissime e ombre profonde
      PX.fillRect(b, 0, 0, 640, 60, C.stone[2]);
      PX.fillRect(b, 0, 60, 640, 20, C.stone[1]);
      PX.fillRect(b, 0, 80, 640, 60, PX.shift(C.stone[1], -2)); // ombre

      // volte a botte disegnate geometricamente
      for (let i = 0; i < 5; i++) {
        PX.arch(b, 20 + i * 130, 20, 60, 50, C.stone[0]);
        PX.arch(b, 25 + i * 130, 25, 50, 40, C.stone[2]);
      }

      // fondale continuo fra volte e terra (gradient)
      PX.vgrad(b, 0, 140, 640, G0 - 140, C.stone, { from: 4, to: 3 });

      // pilastri massicci (verticali, da soffitto a terra G0)
      for (let i = 0; i < 6; i++) {
        PX.fillRect(b, 50 + i * 110, 0, 24, G0, C.night[2]);
        PX.fillRect(b, 52 + i * 110, 0, 20, G0, C.gray[3]);
        PX.fillRect(b, 68 + i * 110, 0, 4, G0, PX.shift(C.gray[3], 2)); // luce
      }

      // scaloni (linee diagonali in prospettiva, terminano a G0)
      const startX = 100, startY = G0 - 12;
      for (let i = 0; i < 8; i++) {
        PX.hline(b, startX + i * 80, startX + i * 80 + 60, startY - i * 4, C.stone[2]);
        PX.hline(b, startX + i * 80, startX + i * 80 + 60, startY - i * 4 + 1, C.stone[1]);
        PX.hline(b, startX + i * 80 + 1, startX + i * 80 + 61, startY - i * 4 + 2, C.stone[3]); // ombra
      }

      // tabellone partenze (struttura rettangolare)
      const boardX = 350, boardY = 50, boardW = 150, boardH = 50;
      PX.fillRect(b, boardX, boardY, boardW, boardH, C.night[1]);
      PX.rect(b, boardX, boardY, boardW, boardH, C.gray[2]);
      // griglia delle lettere (mostra traccia di partenze)
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 8; col++) {
          PX.rect(b, boardX + 5 + col * 18, boardY + 8 + row * 14, 16, 12, C.gray[1]);
        }
      }
      G.FONT.draw(b, 'PARTENZE', boardX + 50, boardY + 3, C.red);

      // fasci di luce dalle vetrate (diagonal shafts)
      for (let i = 0; i < 3; i++) {
        PX.dither(b, 150 + i * 180, 0, 80, 150, 0, C.warm[0], 3);
      }

      // distributore automatico (a sinistra)
      const dispX = 80, dispY = 140;
      PX.fillRect(b, dispX, dispY, 32, 50, C.gray[2]);
      PX.rect(b, dispX, dispY, 32, 50, C.gray[4]);
      // monete intrappolate
      for (let i = 0; i < 4; i++) {
        PX.circle(b, dispX + 10 + i * 7, dispY + 25 + (i % 2) * 15, 2, C.yellow);
      }
      // display
      PX.fillRect(b, dispX + 2, dispY + 2, 28, 10, C.night[0]);
      G.FONT.draw(b, 'GUASTO', dispX + 4, dispY + 4, C.red);

      // biglietteria con fila (poggia su G0)
      const ticketX = 500;
      PX.fillRect(b, ticketX, G0 - 12, 60, 50, C.stone[2]);
      PX.rect(b, ticketX, G0 - 12, 60, 50, C.gray[3]);
      // sportello
      PX.fillRect(b, ticketX + 5, G0 - 4, 24, 24, C.night[1]);
      PX.rect(b, ticketX + 5, G0 - 4, 24, 24, C.gray[1]);
      // gente in fila (sagome)
      for (let i = 0; i < 4; i++) {
        PX.fillRect(b, ticketX + 50, G0 - 2 + i * 15, 3, 10, C.skin[2]);
      }

      // colonna con graffiti (da soffitto a terra)
      const colX = 250;
      PX.fillRect(b, colX, 120, 20, G0 - 120, C.stone[1]);
      // graffiti (linee casuali)
      PX.vline(b, colX + 4, 135, G0 - 17, C.red);
      PX.vline(b, colX + 8, 130, G0 - 2, C.red);
      PX.hline(b, colX + 2, colX + 18, G0 - 7, C.red);
      G.FONT.draw(b, 'MI', colX + 4, G0 - 12, C.red);

      // uscita verso la citta (poggia su G0)
      const exitX = 600;
      PX.fillRect(b, exitX, G0 - 12, 30, 50, C.gray[2]);
      PX.rect(b, exitX, G0 - 12, 30, 50, C.gray[1]);
      PX.vline(b, exitX + 15, G0 - 12, G0 + 38, C.gray[3]); // divisione battente
      G.FONT.draw(b, 'USCITA', exitX + 2, G0 + 8, C.white);

      // coprire il buco fra colonne (x 410..465): parete di fondo
      PX.fillRect(b, 410, 100, 55, G0 - 100, C.stone[2]);
      PX.rect(b, 410, 100, 55, G0 - 100, C.gray[3]);
      for (let j = 0; j < 4; j++) {
        for (let i = 0; i < 3; i++) {
          PX.fillRect(b, 415 + i * 15, 115 + j * 12, 8, 8, C.night[0]);
          PX.rect(b, 415 + i * 15, 115 + j * 12, 8, 8, C.gray[2]);
        }
      }

      // pavimento a porfido (da G0 fino a 216, copre HUD)
      P.porphyry(b, 0, G0, 640, 216 - G0, 5);

      // dettagli: bidoni, persone sedute come sagome
      P.bin(b, 120, 200);
      P.bin(b, 400, 200);
    },

    props: [
      // tabellone animato: lettere che girano
      {
        y: 60,
        draw(b, t, cam) {
          const boardX = 350 - cam, boardY = 50;
          // simula rotazione delle lettere flip-clock style
          const destinations = ['ROMA', 'NAPOLI', 'TORINO', 'VENEZIA', 'BOLOGNA', 'PALERMO'];
          const idx = Math.floor(t * 0.3) % destinations.length;
          const dest = destinations[idx];
          const positions = [65, 85, 105, 125];
          for (let i = 0; i < 4; i++) {
            if (i < dest.length) {
              G.FONT.draw(b, dest[i], boardX + positions[i], boardY + 25, C.yellow);
            }
          }
        }
      },
      // piccioni che camminano e becchettano
      {
        y: 190,
        draw(b, t, cam) {
          P.pigeon(b, 150 - cam + Math.round(Math.sin(t * 0.4) * 30), 182, t, 0);
          P.pigeon(b, 300 - cam + Math.round(Math.sin(t * 0.3 + 1) * 25), 185, t, 1);
          P.pigeon(b, 450 - cam + Math.round(Math.sin(t * 0.35 + 2) * 35), 180, t, 2);
        }
      },
      // gente di passaggio (sagome lontane)
      {
        back: true,
        draw(b, t, cam) {
          // persone che camminano in lontananza
          const p1 = 200 - cam + Math.round(Math.sin(t * 0.2) * 10);
          const p2 = 450 - cam + Math.round(Math.sin(t * 0.25 + 1) * 15);
          // sagome stilizzate
          PX.circle(b, p1, 100, 1, C.skin[1]);
          PX.rect(b, p1 - 1, 102, 2, 4, C.gray[2]);
          PX.circle(b, p2, 95, 1, C.skin[0]);
          PX.rect(b, p2 - 1, 97, 2, 4, C.gray[1]);
        }
      },
      // fasci di luce che si muovono (effetto di ore diverse)
      {
        back: true,
        draw(b, t, cam) {
          const phase = Math.sin(t * 0.1) * 0.5 + 0.5; // 0 to 1
          for (let i = 0; i < 3; i++) {
            const x = 150 + i * 180;
            PX.dither(b, x, 0, 60 + Math.round(phase * 20), 150, 0, C.warm[0], 2 + Math.round(phase * 2));
          }
        }
      }
    ],

    npcs: [
      {
        id: 'pendolare', x: 180, y: 170, dir: 'side', flip: true,
        label: 'il pendolare',
        get char() { return G.CAST.pendolare.sprite; },
        onLook() {
          UI.say('ambrogio', 'Giacca sgualcita, sacchetto del panettone in mano, lo sguardo di chi ha aspettato tre treni. Un vero pendolare.');
        },
        onTalk() { dlgPendolare(); }
      },
      {
        id: 'jessica', x: 400, y: 172, dir: 'side', flip: false,
        label: 'Jessica',
        hidden: () => S.atto < 2,
        get char() { return G.CAST.jessica.sprite; },
        onLook() {
          UI.say('ambrogio', 'Jessica. Influencer, smart, in recovery da una piattaforma verso l\'altra. Pronta a reinterpretarsi per il pubblico che serve.');
        },
        onTalk() { dlgJessica(); }
      }
    ],

    hotspots: [
      {
        id: 'tabellone', x: 340, y: 40, w: 170, h: 70, label: 'tabellone partenze',
        walkTo: [420, 180],
        onLook() {
          UI.say('ambrogio', 'Il tabellone. Mi dice dove andare, come se io non lo sapessi. Milano è il primo scalino, e tutti i treni vanno a Milano.');
        },
        onUse() {
          UI.say('ambrogio', 'Le partenze si susseguono. E io sono una di quelle.');
        }
      },
      {
        id: 'distributore', x: 70, y: 130, w: 50, h: 70, label: 'distributore automatico',
        walkTo: [120, 180],
        onLook() {
          UI.say('ambrogio', 'Il distributore. Trattiene le monete di chi ha fretta. Metafora perfetta di una transazione italiana.');
        },
        onUse() {
          UI.say('ambrogio', 'Roteo il pulsante. Niente. Scritto: GUASTO. Lo sapete, voi, da quando?');
        }
      },
      {
        id: 'biglietteria', x: 490, y: 130, w: 80, h: 70, label: 'biglietteria',
        walkTo: [540, 180],
        onLook() {
          UI.say('ambrogio', 'La coda. Sempre una coda. Fare coda è il diritto inalienabile del cittadino italiano.');
        },
        onUse() {
          UI.say('ambrogio', 'Aspettare in fila non è una perdita di tempo: è metodo di governo.');
        }
      },
      {
        id: 'colonna', x: 240, y: 110, w: 40, h: 80, label: 'colonna con graffiti',
        walkTo: [280, 180],
        onLook() {
          UI.say('ambrogio', 'Colonna di pietra. Scritto: MI. Tutti vogliono Milano. Nessuno scrive i suoi dubbi.');
        },
        onUse() {
          UI.say('ambrogio', 'Non me la sento di aggiungere niente. La pietra ha già detto tutto.');
        }
      },
      {
        id: 'uscita_citta', x: 590, y: 130, w: 50, h: 70, label: 'uscita verso la citta',
        walkTo: [615, 180],
        onLook() {
          if (S.atto < 2) {
            UI.say('ambrogio', 'L\'uscita. Milano è laggiù. Portone di vetro, luce del pomeriggio, il mio primo giorno da chi vuole governare.');
          } else {
            UI.say('ambrogio', 'L\'uscita. Esco da qui con gli endorsement. O almeno con la speranza.');
          }
        },
        onUse() { G.UI.openMap(); }
      }
    ],

    exits: [
      {
        id: 'to_map', x: 600, y: 150, w: 40, h: 60, label: 'verso la fermata',
        onUse() { G.UI.openMap(); }
      }
    ],

    onEnter() {
      if (S.atto >= 2 && S.once('centrale_sbarca')) {
        UI.say('narratore', 'Stazione Centrale. Volte come una cattedrale laica. Ragazzo di provincia che sbarca in città, con tre cose: il gazebo della discordia, le firme di Cernusco, il timore di non bastare.');
        UI.say('ambrogio', 'Ecco Milano. Ora ho quattro ore per farmi un\'idea e quattro amici di potere.');
      }
    }
  });

  /* ---------------------------------------------------------------- dialoghi */

  function dlgPendolare() {
    const n = G.ENG.scene.npcs[0];
    if (S.once('pendolare_1')) {
      UI.say('pendolare', 'Treno alle 14:38, sfasato di venti minuti. Sempre venti. Mi ci riporto.', { talker: n });
      UI.say('ambrogio', 'Venti minuti, ogni volta?');
      UI.say('pendolare', 'Venti minuti. È la loro firma. Li riconosci dal ritardo.', { talker: n });
    }
    UI.choose([
      {
        text: 'Da quanto pendolate?',
        go() {
          UI.say('ambrogio', 'Da quanto fate questo?');
          UI.say('pendolare', 'Sei anni. Sei anni di coincidenze che non mi tornano, traslochi che non combaciano, e la certezza che il mio treno partira alle 14:58, non alle 14:38.', { talker: n });
          G.ENG.run([() => { if (S.once('pendolare_anni')) S.addConsenso(1); }]);
        }
      },
      {
        text: 'Non pensate di trasferirvi?',
        go() {
          UI.say('ambrogio', 'Non pensate di trasferirvi a Milano?');
          UI.say('pendolare', 'Se mi trasferisco, perdo l\'identita. Io sono quello che arriva a Milano col ritardo giusto.', { talker: n });
          UI.say('ambrogio', 'E se il ritardo non c\'è?');
          UI.say('pendolare', 'Allora mi riporto a dormire: il tratto mio è quello in ritardo. È il contratto fra me e le Ferrovie.', { talker: n });
          G.ENG.run([() => { if (S.once('pendolare_trasfer')) S.addConsenso(-2); }]);
        }
      },
      {
        text: 'Che ne sa della politica di Milano?',
        go() {
          UI.say('ambrogio', 'Lei che ne sa di come va Milano?');
          UI.say('pendolare', 'So che chi la governa scappa sempre. Tutti. Dopo il primo mandato: 500 promesse e una porta girevole.', { talker: n });
          UI.say('ambrogio', 'E voi cosa cercate, allora?');
          UI.say('pendolare', 'Uno che stia qui. Che aspetti il treno in stazione come me, e che capisca che il ritardo è il tuo vero orario.', { talker: n });
          G.ENG.run([() => { if (S.once('pendolare_politica')) S.addConsenso(3); }]);
        }
      },
      { text: 'Arrivederci.', go() { UI.say('pendolare', 'Mi dira come va. Sarò qui in stazione domani, alle 14:38 — scusate, 14:58.', { talker: n }); } }
    ]);
  }

  function dlgJessica() {
    const n = G.ENG.scene.npcs[1];
    if (S.once('jessica_1')) {
      UI.say('jessica', 'Mi riconosce? Sono Jessica. Stavo per prendere un treno e poi mi è venuta un\'idea per un reel. Sono ancora qui.', { talker: n });
      UI.say('ambrogio', 'Quanto tempo?');
      UI.say('jessica', 'Un\'ora. Una piattaforma mi ha chiamato: vuole i miei follower. Mi offrono per un endorsement di stazioni ferroviarie, credete?', { talker: n });
    }
    UI.choose([
      {
        text: 'Mi farebbe un endorsement?',
        hide: () => !S.has('end_duomo'),
        go() {
          UI.say('ambrogio', 'Mi farebbe un endorsement? Per la mia lista civica?');
          UI.say('jessica', 'Dipende. Sono con la città o con la provincia? Io sono con il feed. Ma il feed ama la provincia se è ironica.', { talker: n });
          UI.say('ambrogio', 'Ironica? Io sono serio.');
          UI.say('jessica', 'Allora no. Mi trovi una battuta migliore.', { talker: n });
        }
      },
      {
        text: 'Come ha cominciato?',
        go() {
          UI.say('ambrogio', 'Come ha iniziato, la sua carriera?');
          UI.say('jessica', 'Video di gatti. Poi mi sono reinterpretata come creator di lifestyle. Poi come attivista di genere. Poi come data analyst. Ora sono influencer di stazioni.', { talker: n });
          UI.say('ambrogio', 'Che cosa preferisce?');
          UI.say('jessica', 'Chi m\'offre di più.', { talker: n });
          G.ENG.run([() => { if (S.once('jessica_cara')) S.addConsenso(-1); }]);
        }
      },
      {
        text: 'Che cosa le piace di Milano?',
        go() {
          UI.say('ambrogio', 'Che cosa le piace, di Milano?');
          UI.say('jessica', 'L\'algoritmo la ama. Mi bastano tre foto in Duomo e ho raggiunto gli hype user. Milano è il miglior filtro del mio telefono.', { talker: n });
          G.ENG.run([() => { if (S.once('jessica_milano')) S.addConsenso(1); }]);
        }
      },
      { text: 'Ci vediamo.', go() { UI.say('jessica', 'Forse. Se posso taggarvi.', { talker: n }); } }
    ]);
  }
})(window);
