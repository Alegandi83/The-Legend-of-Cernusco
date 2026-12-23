/* Atto I — Parco della Villa settecentesca, Cernusco sul Naviglio. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C, P = G.PAINT, S = G.STATE, UI = G.UI;

  const VILLA_X = 180, VILLA_Y = 60, FONTANA_Y = 120;

  G.ENG.define({
    id: 'villa',
    name: 'Parco della Villa',
    w: 544,
    start: { x: 60, y: 188 },
    scale: { top: 160, bot: 192, min: 0.8, max: 1.12 },
    walk: [[16, 160, 512, 32]],

    paint(b) {
      const G0 = 152; // linea di terra

      // cielo pomeriggio
      P.sky(b, 0, 0, 544, 100, 'pomeriggio');
      P.clouds(b, 0, 20, 544, 40, 7);

      // sfondo: collina boscosa
      P.skyline(b, 0, 95, 544, 32, C.leaf[0]);

      // fondale continuo fra cielo e terra (gradient verso l'orizzonte)
      PX.vgrad(b, 0, 100, 544, G0 - 100, C.leaf, { from: 5, to: 3 });

      // villa padronale: facciata simmetrica (poggia su G0)
      // base e muri
      const villaBaseY = G0 - 40;
      PX.fillRect(b, VILLA_X - 40, villaBaseY - 30, 80, 50, C.stone[2]);
      // finestre alte
      for (let i = 0; i < 4; i++) {
        const wx = VILLA_X - 30 + i * 20;
        PX.fillRect(b, wx, villaBaseY - 20, 10, 20, C.night[1]);
        PX.rect(b, wx, villaBaseY - 20, 10, 20, C.stone[1]);
        PX.vline(b, wx + 5, villaBaseY - 20, villaBaseY, C.stone[1]); // divisione
      }
      // persiane (a sinistra e destra)
      for (let i = 0; i < 2; i++) {
        PX.fillRect(b, VILLA_X - 32 + i * 60, villaBaseY - 18, 2, 16, C.stone[3]);
        for (let j = 0; j < 4; j++) PX.hline(b, VILLA_X - 32 + i * 60, VILLA_X - 30 + i * 60, villaBaseY - 15 + j * 4, C.stone[2]);
      }
      // tetto a due spioventi con timpano
      PX.poly(b, [[VILLA_X - 42, villaBaseY - 30], [VILLA_X, villaBaseY - 60], [VILLA_X + 42, villaBaseY - 30]], C.brick[2]);
      PX.poly(b, [[VILLA_X - 40, villaBaseY - 30], [VILLA_X, villaBaseY - 56], [VILLA_X + 40, villaBaseY - 30]], C.brick[1]);
      // timpano (triangolo decorativo)
      PX.line(b, VILLA_X - 15, villaBaseY - 38, VILLA_X, villaBaseY - 48, C.stone[1]);
      PX.line(b, VILLA_X, villaBaseY - 48, VILLA_X + 15, villaBaseY - 38, C.stone[1]);
      PX.circle(b, VILLA_X, villaBaseY - 43, 3, C.stone[3]); // rosone

      // portone principale (chiuso, alla base)
      PX.fillRect(b, VILLA_X - 8, G0 - 15, 16, 15, C.night[2]);
      PX.rect(b, VILLA_X - 8, G0 - 15, 16, 15, C.gray[2]);
      PX.circle(b, VILLA_X, G0 - 8, 1, C.yellow); // pomello

      // fontana centrale con vasca
      const fX = 100, fY = FONTANA_Y;
      PX.ellipse(b, fX, fY + 10, 24, 6, C.stone[2]); // vasca
      PX.ellipse(b, fX, fY + 9, 22, 5, C.water[0]); // acqua dentro
      // colonna centrale
      PX.fillRect(b, fX - 2, fY - 10, 4, 20, C.stone[1]);
      PX.circle(b, fX, fY - 11, 3, C.stone[2]); // capitello

      // siepi geometriche (linee ortogonali, poggia su G0)
      for (let i = 0; i < 4; i++) {
        const sx = 20 + i * 130;
        PX.hline(b, sx, sx + 60, G0 - 12, C.leaf[2]);
        PX.hline(b, sx, sx + 60, G0 - 11, C.leaf[3]);
      }
      // siepi verticali
      PX.vline(b, 50, G0 - 17, G0 - 2, C.leaf[2]);
      PX.vline(b, 51, G0 - 17, G0 - 2, C.leaf[3]);
      PX.vline(b, 300, G0 - 17, G0 - 2, C.leaf[2]);
      PX.vline(b, 301, G0 - 17, G0 - 2, C.leaf[3]);

      // cipressi laterali (alberi alti, poggia su G0)
      P.tree(b, 20, G0, 32, 1, 'cipresso');
      P.tree(b, 500, G0, 28, 2, 'cipresso');

      // panchine di legno
      P.bench(b, 140, G0 + 13);
      P.bench(b, 380, G0 + 13);

      // campetto dell oratorio sul lato sinistro con rete storta
      // rete (linee diagonali, poggia su G0)
      for (let i = 0; i < 8; i++) {
        PX.line(b, 450 + i * 4, G0 + 13, 450 + i * 4 - 8, G0 + 33, C.gray[3]);
        PX.line(b, 450 + i * 4, G0 + 33, 450 + i * 4 + 8, G0 + 13, C.gray[3]);
      }

      // gazebo piegato in un angolo (accatastato, poggia su G0-2)
      const gX = 480, gY = G0 - 2;
      PX.fillRect(b, gX, gY - 20, 50, 20, PX.shift(C.yellow, -1));
      PX.rect(b, gX, gY - 20, 50, 20, C.yellow);
      for (let i = 0; i < 3; i++) PX.hline(b, gX, gX + 50, gY - 13 + i * 4, C.gray[4]);

      // targa commemorativa illeggibile (stone, graffi)
      PX.fillRect(b, 240, 85, 40, 20, C.stone[2]);
      PX.rect(b, 240, 85, 40, 20, C.gray[3]);
      G.FONT.draw(b, '...???...', 243, 90, C.stone[0]);

      // pavimento: ghiaia da G0 fino a 216 (sotto HUD)
      P.dirtPath(b, 0, G0, 544, 216 - G0, 7, false);
      P.grass(b, 0, G0 + 50, 544, 12, 3);

      // alberi lontani come silhouette (fra cielo e fontana)
      P.dapple(b, 0, 100, 544, 50, 11);
    },

    props: [
      // fontana animata (getto e riflessi)
      {
        y: FONTANA_Y,
        draw(b, t, cam) {
          const fX = 100 - cam;
          // getto acqua (arco che sale e scende)
          const archH = Math.round(Math.sin(t * 0.5) * 8);
          for (let i = 0; i < 12; i++) {
            const h = Math.round(Math.sin(i / 12 * Math.PI) * archH);
            PX.set(b, fX - 6 + i, FONTANA_Y - 20 + h, C.water[2]);
          }
          // riflesso animato nella vasca
          P.ripples(b, t, 0, fX - 24, FONTANA_Y + 8, 50, 6, 10);
        }
      },
      // bambini come sagome lontane che giocano
      {
        back: true,
        draw(b, t, cam) {
          const y1 = 130 + Math.round(Math.sin(t * 0.3) * 2);
          const y2 = 128 + Math.round(Math.sin(t * 0.3 + 1) * 2);
          PX.circle(b, 150 - cam, y1, 2, C.skin[2]); // testa
          PX.rect(b, 148 - cam, y1 + 2, 4, 3, C.red); // body
          PX.circle(b, 320 - cam, y2, 2, C.skin[1]); // testa
          PX.rect(b, 318 - cam, y2 + 2, 4, 3, C.yellow); // body
        }
      },
      // foglie che cadono
      {
        back: true,
        draw(b, t, cam) {
          for (let i = 0; i < 5; i++) {
            const x = (40 + i * 108 - cam + Math.round(Math.sin(t * 0.2 + i) * 20)) % 544;
            const y = (100 + i * 30 + (t * 20 + i * 40) % 120) % 192;
            PX.set(b, x, y, C.leaf[1]);
            PX.set(b, x + 1, y, C.leaf[2]);
          }
        }
      }
    ],

    npcs: [
      {
        id: 'parroco', x: 200, y: 170, dir: 'side', flip: false,
        label: 'don Attilio',
        get char() { return G.CAST.parroco.sprite; },
        onLook() {
          UI.say('ambrogio', 'Don Attilio. L\'oratorio è suo regno, le sedie sono il suo trono, il gazebo è il suo tributo alla democrazia.');
        },
        onTalk() { dlgParroco(); }
      }
    ],

    hotspots: [
      {
        id: 'fontana', x: 70, y: 110, w: 60, h: 40, label: 'la fontana',
        walkTo: [120, 180],
        onLook() {
          UI.say('ambrogio', 'Una fontana settecentesca. Acqua che non scorre da trentanni. Simbolo perfetto: bella da vedere, utile a nessuno.');
        },
        onUse() {
          UI.say('ambrogio', 'L\'acqua sta qui perche sta qui. Se la tolgo, qualcuno mi chiede il permesso della Soprintendenza.');
        }
      },
      {
        id: 'siepi', x: 20, y: 135, w: 300, h: 20, label: 'le siepi geometriche',
        walkTo: null,
        onLook() {
          UI.say('ambrogio', 'Siepi tagliate a squadra, secondo un ordine che non esiste piu. Chi le piantò è morto, chi dovrebbe mantenerle non lo sa, e io devo promettere che le salvo.');
        },
        onUse() {
          UI.say('ambrogio', 'Non si toccano. Sono beni archeologici, apparentemente.');
        }
      },
      {
        id: 'campetto', x: 440, y: 160, w: 80, h: 30, label: 'il campetto dell\'oratorio',
        walkTo: [470, 180],
        onLook() {
          UI.say('ambrogio', 'Il campetto. Una rete storta, una palla che non rimbalza e il sogno dei ragazzini di Cernusco. Prendo nota: prometto di aggiustare la rete.');
        },
        onUse() {
          UI.say('ambrogio', 'Don Attilio ha il pallone sgonfio. Se glielo regonfo, sono il salvatore della gioventu. Politica rionale, veramente.');
        }
      },
      {
        id: 'portone', x: VILLA_X - 10, y: VILLA_Y + 85, w: 20, h: 20, label: 'il portone della villa',
        walkTo: [VILLA_X, 180],
        onLook() {
          UI.say('ambrogio', 'Portone di massiccia leggerezza. Scritto: "Sede di rappresentanza del Comune". Non è. Non lo è mai stata. Probabilmente mai lo sarà.');
        },
        onUse() {
          UI.say('ambrogio', 'Chiuso. E dietro un portone chiuso c\'è sempre una promessa che non mantieni.');
        }
      },
      {
        id: 'gazebo_piegato', x: 455, y: 148, w: 55, h: 25, label: 'gazebo pieghevole',
        walkTo: [475, 180],
        onLook() {
          if (S.has('gazebo_preso')) {
            UI.say('ambrogio', 'Il gazebo non è piu qui. Ho un debito morale con don Attilio, e lui ha il mio panettone.');
          } else {
            UI.say('ambrogio', 'Gazebo giallo pieghevole, accartocciato in un angolo come la democrazia italiana. Don Attilio lo presta all\'oratorio, ma se porti un dolce...');
          }
        },
        onUse() {
          if (S.has('gazebo_preso')) {
            UI.say('ambrogio', 'Già fatto: gazebo scambiato, panettone consegnato. Don Attilio è contento: ha il suo dolce e la contabilita morale in pari.');
            return;
          }
          if (!S.hasItem('panettone')) {
            UI.say('ambrogio', 'Don Attilio dice che il gazebo non si muove senza una buona ragione. Un panettone (fuori stagione) è una buona ragione.');
            return;
          }
          dlgGazebo();
        }
      },
      {
        id: 'targa', x: 238, y: 83, w: 44, h: 24, label: 'targa commemorativa',
        walkTo: [260, 180],
        onLook() {
          UI.say('ambrogio', 'Targa in pietra con scritto qualcosa di importante, una volta. Adesso è tutto eroso, e la storia è cancellata dalla pioggia.');
        },
        onUse() {
          UI.say('ambrogio', 'Non ci capisco niente. E penso che nemmeno chi l\'ha messa sapesse cosa c\'era scritto.');
        }
      }
    ],

    exits: [
      {
        id: 'to_piazza', x: 0, y: 150, w: 16, h: 60, label: 'verso la piazza',
        onUse() { UI.fadeTo(() => G.ENG.go('piazza', { x: 150, y: 190 }, 'left')); }
      }
    ],

    onEnter() {
      if (S.once('villa_intro')) {
        UI.say('ambrogio', 'Villa della provincia settecentesca. Giardino all\'italiana che nessuno mantiene, fontana che non fa acqua e il gazebo della discordia.');
      }
    }
  });

  /* ---------------------------------------------------------------- dialoghi */

  function dlgParroco() {
    const n = G.ENG.scene.npcs[0];
    if (S.has('gazebo_preso')) {
      UI.say('parroco', 'Ho il mio panettone, tu hai il gazebo. La democrazia è un do ut des, ragazzo mio.', { talker: n });
      return;
    }
    if (S.once('parroco_1')) {
      UI.say('parroco', 'Lei che viene a fare da queste parti? Cercando voti fra i cipressi?', { talker: n });
      UI.say('ambrogio', 'Cercando di non essere dimenticato. E forse di aiutare.');
      UI.say('parroco', 'Aiutare è facile. Aiutare senza promettere è raro.', { talker: n });
    }
    UI.choose([
      {
        text: 'Posso avere il gazebo dell\'oratorio?',
        go() {
          UI.say('ambrogio', 'Posso avere il gazebo? Quello giallo, pieghevole.');
          UI.say('parroco', 'Il gazebo è dei ragazzi. Loro lo usano per il campetto, quando non lo dimentico gonfiato fuori.', { talker: n });
          if (!S.hasItem('panettone')) {
            UI.say('parroco', 'Se porti un panettone, buono, fatto bene, allora il gazebo te lo do io, e i ragazzi non protestano. Ho la loro fiducia.', { talker: n });
            UI.say('ambrogio', 'Un panettone? Fuori stagione?');
            UI.say('parroco', 'Se lo trovi, l\'oratorio ha tutto quello che serve. E tu avrai il tuo gazebo.', { talker: n });
          } else {
            dlgGazebo();
          }
        }
      },
      {
        text: 'Come sta il campetto?',
        go() {
          UI.say('ambrogio', 'Come sta il campetto? Quella rete è un disastro.');
          UI.say('parroco', 'La rete è un disastro, ma i ragazzi giocano lo stesso. Sanno che qualcuno un giorno la aggiustero. Almeno, spero.', { talker: n });
          G.ENG.run([() => { if (S.once('parroco_campetto')) S.addConsenso(2); }]);
        }
      },
      {
        text: 'Come vanno le cose in oratorio?',
        go() {
          UI.say('ambrogio', 'Come vanno le cose? Avete quello che vi serve?');
          UI.say('parroco', 'Ci serve memoria. E un po\' di gente che venga. Tutto il resto si arrangia. Noi le abbiamo fatte tutte, le chiese: processioni, cresime, matrimoni, funerali. Manca solo il banchetto politico.', { talker: n });
          G.ENG.run([() => { if (S.once('parroco_cose')) S.addConsenso(1); }]);
        }
      },
      { text: 'Torno dopo.', go() { UI.say('parroco', 'Stai pure qui quanto vuoi. L\'oratorio è di tutti.', { talker: n }); } }
    ]);
  }

  function dlgGazebo() {
    const n = G.ENG.scene.npcs[0];
    UI.say('ambrogio', 'Ho un panettone. Buono. Panettone autentico.');
    UI.say('parroco', 'Allora il gazebo è tuo. Prendi. E ricordati: il gazebo non è un simbolo, è una responsabilita.', { talker: n });
    G.ENG.run([() => {
      S.take('panettone');
      S.give('gazebo');
      S.set('gazebo_preso');
      S.addConsenso(5);
      UI.toast('Gazebo ottenuto');
    }]);
  }
})(window);
