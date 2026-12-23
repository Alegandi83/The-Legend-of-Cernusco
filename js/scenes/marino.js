/* Atto III — Palazzo Marino, Milano. Il finale. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C, P = G.PAINT, S = G.STATE, UI = G.UI;

  G.ENG.define({
    id: 'marino',
    name: 'Palazzo Marino',
    w: 576,
    start: { x: 96, y: 188 },
    scale: { top: 160, bot: 192, min: 0.8, max: 1.12 },
    walk() {
      return S.has('dentro') ? [[16, 110, 544, 82]] : [[16, 160, 544, 32]];
    },

    paint(b) {
      if (S.has('dentro')) {
        paintSalaConsiliare(b);
      } else {
        paintAtrio(b);
      }
    },

    props: [
      {
        y: 190,
        draw(b, t, cam) {
          if (S.has('dentro')) {
            // Lampadario che pende da sopra
            PX.vline(b, 288 - cam, 40, 60, C.gray[3]);
            PX.vline(b, 289 - cam, 40, 60, C.gray[3]);
            // Crystal ball del lampadario
            const x = 288 - cam;
            PX.ellipse(b, x, 60, 20, 12, C.white);
            PX.ellipse(b, x, 60, 18, 10, C.gray[5]);
            // Luce rifatta
            const twinkle = Math.round(Math.sin(t * 2) * 2);
            for (let i = 0; i < 3; i++) {
              PX.set(b, x - 8 + i * 8, 55 + twinkle, C.yellow);
            }
          } else {
            // Gonfalone che sventola (esterno)
            const wave = Math.round(Math.sin(t * 0.7) * 2);
            PX.vline(b, 288 - cam, 50, 90, C.gray[3]);
            PX.fillRect(b, 288 - cam + wave, 60, 20, 24, C.red);
            PX.fillRect(b, 288 - cam + wave, 60, 1, 24, PX.shift(C.red, 1));
            G.FONT.draw(b, 'MILANO', 290 - cam + wave, 68, C.white);
          }
        }
      }
    ],

    npcs: [
      {
        id: 'usciere', x: 288, y: 188, dir: 'side', flip: false,
        label: "l'usciere", side: 'right',
        hidden: () => S.has('dentro'),
        get char() { return G.CAST.usciere.sprite; },
        onLook() { UI.say('ambrogio', "L'usciere. Ha visto entrare sindaci per trent'anni. Sa riconoscere quelli che non arriveranno a metà mandato."); },
        onTalk() { dlgUsciere(); }
      },
      {
        id: 'vecchio', x: 288, y: 160, dir: 'side', flip: false,
        label: 'il Grande Vecchio', side: 'right',
        hidden: () => !S.has('dentro'),
        get char() { return G.CAST.vecchio.sprite; },
        onLook() { UI.say('ambrogio', "C'è da sempre. Fa parte del palazzo come i dipinti e il lastricato. È la memoria, se mai uno avesse bisogno di ricordarsi."); },
        onTalk() { dlgVecchio(); }
      },
      {
        id: 'brambilla', x: 450, y: 170, dir: 'side', flip: true,
        label: 'assessore Brambilla', side: 'left',
        hidden: () => !S.has('dentro'),
        get char() { return G.CAST.brambilla.sprite; },
        onLook() { UI.say('ambrogio', "Brambilla. Tornato nel suo ruolo. Aspetta il momento di dirmi «Ti l'avevo detto»."); },
        onTalk() { dlgBrambilla(); }
      }
    ],

    hotspots: [
      {
        id: 'porticato', x: 50, y: 100, w: 400, h: 50, label: 'porticato',
        walkTo: null,
        hidden: () => S.has('dentro'),
        onLook() {
          UI.say('ambrogio', "Arcate su due ordini, rinascimentali. Calcare e mattoni a vista. Dietro ogni colonna c'è un'epoca di Milano.");
        }
      },
      {
        id: 'statue', x: 100, y: 140, w: 300, h: 20, label: 'statue nelle nicchie',
        walkTo: null,
        hidden: () => S.has('dentro'),
        onLook() {
          UI.say('ambrogio', "Statue di uomini importanti. Nessuno mi dice più chi sono. Sono storia, niente di più.");
        }
      },
      {
        id: 'ritratti', x: 50, y: 100, w: 400, h: 30, label: 'ritratti dei predecessori',
        walkTo: null,
        hidden: () => !S.has('dentro'),
        onLook() {
          UI.say('ambrogio', "Visi di sindaci. Alcuni in bianco e nero, altri a colori. Tutti convinti di aver fatto il bene. Probabilmente alcuni avevano ragione.");
        }
      },
      {
        id: 'banchi', x: 100, y: 150, w: 300, h: 20, label: 'banchi della consiliatura',
        walkTo: null,
        hidden: () => !S.has('dentro'),
        onLook() {
          UI.say('ambrogio', "Banchi di legno, velluto rosso scuro. Qui succede la politica. O almeno, la gente finge che succeda.");
        }
      },
      {
        id: 'cassetto', x: 200, y: 170, w: 60, h: 20, label: 'cassetto della scrivania',
        walkTo: null,
        hidden: () => !S.has('dentro'),
        onLook() {
          UI.say('ambrogio', "Un cassetto. Dentro c'è la storia delle promesse non mantenute. Che sia il mio turno di non mantenerle?");
        }
      },
      {
        id: 'balcone', x: 450, y: 90, w: 100, h: 30, label: 'il balcone sulla piazza',
        walkTo: [500, 150],
        hidden: () => !S.has('dentro'),
        onLook() {
          UI.say('ambrogio', "Il balcone. Qui si affacciano i sindaci quando hanno vinto, quando hanno perso, quando hanno qualcosa da dire.");
        },
        onUse() { goPalco(); }
      },
      {
        id: 'lastricato', x: 0, y: 180, w: 576, h: 20, label: 'lastricato di piazza',
        walkTo: null,
        hidden: () => S.has('dentro'),
        onLook() {
          UI.say('ambrogio', "Lastricato di porfido, rosso e grigio. Dal '400 a oggi, ogni gamba che passa qua lascia un po' di usura.");
        }
      },
      {
        id: 'lampioni', x: 30, y: 155, w: 500, h: 10, label: 'lampioni di ferro',
        walkTo: null,
        hidden: () => S.has('dentro'),
        onLook() {
          UI.say('ambrogio', "Lampioni di ferro battuto. Di sera illuminano il cortile. Di giorno sono solo vecchi.");
        }
      }
    ],

    exits: [
      {
        id: 'to_metro', x: 560, y: 150, w: 16, h: 50, label: 'verso la fermata',
        hidden: () => S.has('dentro'),
        onUse() { UI.openMap(); }
      },
      {
        id: 'back_outside', x: 16, y: 150, w: 16, h: 50, label: 'indietro',
        hidden: () => !S.has('dentro'),
        onUse() { UI.fadeTo(() => { S.set('dentro', false); G.ENG.go('marino', { x: 96, y: 188 }, 'left'); }); }
      }
    ],

    onEnter() {
      if (S.once('marino_intro')) intro();
    }
  });

  /* ================================================================ paint functions */

  function paintAtrio(b) {
    const G0 = 152, CX = 288;
    // striscia di cielo sopra il cortile
    P.sky(b, 0, 0, 576, 46, 'mattina');
    P.clouds(b, 0, 6, 576, 20, 5);

    // ---- corpo di fabbrica sul fondo del cortile d'onore -------------------
    const pietra = C.stone[1];
    PX.fillRect(b, 0, 40, 576, G0 - 40, pietra);
    // bugnato: filari orizzontali
    for (let y = 40; y < G0; y += 4) PX.hline(b, 0, 575, y, PX.shift(pietra, -1));
    for (let y = 40; y < G0; y += 8) PX.hline(b, 0, 575, y + 1, PX.shift(pietra, 1));
    // cornicione di gronda
    PX.fillRect(b, 0, 40, 576, 4, PX.shift(pietra, 1));
    PX.hline(b, 0, 575, 44, C.stone[3]);
    PX.fillRect(b, 0, 36, 576, 4, C.stone[2]);
    // marcapiano fra i due ordini
    PX.fillRect(b, 0, 96, 576, 4, C.stone[2]);
    PX.hline(b, 0, 575, 96, PX.shift(pietra, 1));
    PX.hline(b, 0, 575, 99, C.stone[3]);

    // secondo ordine: finestre centinate con timpano
    for (let i = 0; i < 7; i++) {
      const wx = 44 + i * 82;
      PX.fillRect(b, wx - 14, 56, 28, 40, C.stone[2]);
      PX.fillRect(b, wx - 11, 60, 22, 34, C.night[2]);
      PX.arch(b, wx, 62, 11, 12, C.night[2]);
      PX.rect(b, wx - 12, 59, 24, 36, C.stone[0]);
      PX.vline(b, wx, 58, 94, C.stone[0]);
      PX.hline(b, wx - 11, wx + 10, 76, C.stone[0]);
      // davanzale e timpano
      PX.fillRect(b, wx - 15, 94, 30, 2, C.stone[0]);
      PX.poly(b, [[wx, 46], [wx + 15, 56], [wx - 15, 56]], C.stone[0]);
      PX.poly(b, [[wx, 49], [wx + 11, 56], [wx, 56]], C.stone[2]);
      // riflesso del vetro
      PX.fillRect(b, wx - 9, 62, 4, 8, C.sky[1]);
    }

    // primo ordine: porticato ad arcate a tutto sesto
    for (let i = 0; i < 7; i++) {
      const ax = 44 + i * 82;
      // pilastro
      PX.fillRect(b, ax - 41, 100, 14, G0 - 100, C.stone[0]);
      PX.fillRect(b, ax - 41, 100, 4, G0 - 100, PX.shift(C.stone[0], 0));
      PX.fillRect(b, ax - 30, 100, 3, G0 - 100, C.stone[3]);
      // capitello e base
      PX.fillRect(b, ax - 43, 112, 18, 3, C.stone[0]);
      PX.fillRect(b, ax - 43, G0 - 4, 18, 4, C.stone[2]);
      // vano dell'arcata, in ombra
      PX.fillRect(b, ax - 27, 118, 54, G0 - 118, C.night[2]);
      PX.arch(b, ax, 118, 27, 22, C.night[2]);
      // ghiera dell'arco
      for (let k = 0; k < 2; k++) {
        PX.arch(b, ax, 118 - k, 28 - k, 23 - k, k ? C.stone[2] : C.stone[0]);
      }
      PX.arch(b, ax, 118, 25, 20, C.night[2]);
      PX.fillRect(b, ax - 25, 118, 50, G0 - 118, C.night[2]);
      // chiave di volta
      PX.fillRect(b, ax - 2, 94, 5, 8, C.stone[0]);
      // dentro l'arcata si intravede la volta
      PX.arch(b, ax, 128, 18, 12, C.night[3]);
      // statua nella nicchia, una ogni due arcate
      if (i % 2 === 1) {
        PX.arch(b, ax, 134, 7, 14, C.night[3]);
        PX.fillRect(b, ax - 7, 134, 15, G0 - 134, C.night[3]);
        PX.fillRect(b, ax - 3, 130, 7, 20, C.stone[0]);
        PX.circle(b, ax, 127, 3, C.stone[0]);
        PX.fillRect(b, ax - 4, G0 - 6, 9, 6, C.stone[2]);
      }
    }

    // ---- ali laterali in scorcio -------------------------------------------
    [[0, 1], [576, -1]].forEach(([ox, dir]) => {
      for (let k = 0; k < 3; k++) {
        const x = ox + dir * (6 + k * 14);
        PX.fillRect(b, Math.min(x, x + dir * 12), 100, 12, G0 - 100, PX.shift(C.stone[1], -1 - k));
        PX.arch(b, x + dir * 6, 122, 7, 16, C.night[1]);
      }
    });

    // ---- pavimento del cortile ---------------------------------------------
    P.porphyry(b, 0, G0, 576, 216 - G0, 7);
    // lastre in diagonale e fascia chiara centrale
    for (let y = G0; y < 216; y += 2) {
      for (let x = 0; x < 576; x += 2) {
        if (((x + y * 2) % 40) < 2) PX.fillRect(b, x, y, 2, 2, C.stone[3]);
      }
    }
    PX.ellipse(b, CX, 196, 90, 24, C.stone[4]);
    PX.ellipse(b, CX, 196, 84, 20, C.gray[4]);
    PX.hline(b, 0, 575, G0, C.stone[3]);
    // ombra del porticato sul lastricato
    PX.shadeIf(b, 0, G0, 576, 10, -1, () => true);

    // ---- arredo --------------------------------------------------------------
    [96, 480].forEach((lx) => {
      PX.fillRect(b, lx - 1, 128, 3, 24, C.night[3]);
      PX.fillRect(b, lx - 4, 150, 9, 3, C.night[2]);
      PX.poly(b, [[lx, 116], [lx + 6, 128], [lx - 6, 128]], C.gray[4]);
      PX.fillRect(b, lx - 3, 122, 7, 6, C.warm[0]);
    });
    // asta del gonfalone (il drappo lo anima la prop)
    PX.vline(b, 240, 46, 96, C.gray[3]);
    PX.fillRect(b, 238, 44, 5, 2, C.gray[4]);
    // portone d'ingresso al centro, con i battenti
    PX.fillRect(b, CX - 22, 112, 44, G0 - 112, C.brick[3]);
    PX.arch(b, CX, 112, 22, 18, C.brick[3]);
    PX.vline(b, CX, 100, G0 - 1, C.brick[4]);
    for (let k = 0; k < 4; k++) {
      PX.hline(b, CX - 20, CX - 2, 120 + k * 8, C.brick[4]);
      PX.hline(b, CX + 2, CX + 20, 120 + k * 8, C.brick[4]);
    }
    PX.circle(b, CX - 10, 134, 2, C.yellow);
    PX.circle(b, CX + 10, 134, 2, C.yellow);
    // targa
    PX.fillRect(b, CX + 30, 118, 40, 11, C.stone[0]);
    PX.rect(b, CX + 30, 118, 40, 11, C.stone[3]);
    G.FONT.draw(b, 'COMUNE', CX + 35, 120, C.night[2]);
  }

  function paintSalaConsiliare(b) {
    const G0 = 152; // linea di terra (pavimento sala)

    // Interno sala consiliare — tono caldo, legno e velluto
    // Cielo interiore (affrescato)
    P.sky(b, 0, 0, 576, 60, 'pomeriggio');
    for (let i = 0; i < 576; i += 12) {
      PX.hline(b, i, i + 6, 55, PX.shift(C.warm[0], -1));
    }

    // Cornicione decorativo
    PX.fillRect(b, 0, 55, 576, 4, C.brick[1]);
    PX.fillRect(b, 0, 55, 576, 1, PX.shift(C.brick[1], 1));

    // Pareti in stucco (dal cornicione al pavimento)
    P.asphalt(b, 0, 59, 576, G0 - 59, 44, false);
    PX.shade(b, 0, 59, 576, G0 - 59, 2);

    // Pavimento della sala (da G0 al fondo)
    P.porphyry(b, 0, G0, 576, 216 - G0, 7);

    // Ritratti dei predecessori (piccoli rettangoli color seppia)
    const ritratti = [
      [50, 70], [130, 70], [210, 70], [290, 70], [370, 70], [450, 70],
      [60, 100], [140, 100], [220, 100], [300, 100], [380, 100], [460, 100]
    ];
    ritratti.forEach((pos, i) => {
      PX.fillRect(b, pos[0] - 10, pos[1] - 10, 20, 20, C.warm[2]);
      PX.rect(b, pos[0] - 10, pos[1] - 10, 20, 20, C.stone[2]);
      PX.set(b, pos[0] - 4, pos[1] - 4, C.gray[2]); // occhio
      PX.set(b, pos[0] + 4, pos[1] - 4, C.gray[2]); // occhio
      PX.hline(b, pos[0] - 2, pos[0] + 2, pos[1], C.stone[3]); // bocca
    });

    // Banchi in legno rosso (prima fila)
    for (let i = 0; i < 6; i++) {
      PX.fillRect(b, 20 + i * 95, 145, 85, 15, C.red);
      PX.fillRect(b, 20 + i * 95, 145, 85, 2, PX.shift(C.red, 1));
      PX.rect(b, 20 + i * 95, 145, 85, 15, C.night[1]);
    }

    // Banchi seconda fila (un po' indietro)
    for (let i = 0; i < 5; i++) {
      PX.fillRect(b, 50 + i * 110, 162, 100, 12, PX.shift(C.red, -1));
      PX.rect(b, 50 + i * 110, 162, 100, 12, C.night[1]);
    }

    // Lampadario (gestito da prop)

    // Balcone (a destra)
    PX.fillRect(b, 440, 130, 120, 4, C.gray[3]);
    PX.vline(b, 445, 134, 160, C.gray[2]);
    PX.vline(b, 455, 134, 160, C.gray[2]);
    PX.vline(b, 465, 134, 160, C.gray[2]);
    PX.vline(b, 475, 134, 160, C.gray[2]);
    PX.vline(b, 485, 134, 160, C.gray[2]);
    PX.vline(b, 495, 134, 160, C.gray[2]);
    PX.vline(b, 505, 134, 160, C.gray[2]);
    PX.vline(b, 515, 134, 160, C.gray[2]);
    PX.vline(b, 525, 134, 160, C.gray[2]);
    PX.vline(b, 535, 134, 160, C.gray[2]);
    PX.vline(b, 545, 134, 160, C.gray[2]);
    PX.vline(b, 555, 134, 160, C.gray[2]);

    // Vista della piazza dal balcone (piccolo scorcio esterno)
    P.sky(b, 445, 70, 130, 60, 'tramonto');
    P.porphyry(b, 445, 128, 130, 2, 55);
  }

  /* ================================================================ dialoghi */

  function intro() {
    UI.say('narratore', "Palazzo Marino. Cortile d'onore, porticato rinascimentale. Dal '400 gli uomini di Milano vengono qui a dirsi che hanno vinto.");
  }

  function dlgUsciere() {
    const n = G.ENG.scene.npcs[0];
    if (S.once('usciere_1')) {
      UI.say('usciere', "Lei. Lei è il candidato. Ho visto entrare duemila come lei negli ultimi trent'anni.", { talker: n });
      UI.say('ambrogio', "E quanti ne ha visti vincere?");
      UI.say('usciere', "Abbastanza. I perdenti fanno meno rumore, quindi sembrano di più.", { talker: n });
    }

    // Controllo credenziali
    const hasBlessing = S.has('benedizione');
    const endorsements = ['end_duomo', 'end_navigli', 'end_portanuova', 'end_stadio'].filter(f => S.has(f)).length;
    const canEnter = hasBlessing && endorsements === 4;

    if (!canEnter) {
      let manca = [];
      if (!hasBlessing) manca.push('la benedizione del partito');
      if (endorsements < 4) manca.push("l'approvazione di " + (4 - endorsements) + " quartiere(i)");
      UI.say('usciere', "Per entrare dentro serve: " + manca.join(" e ") + ". Lei non ha tutto. Mi dispiace, ma le regole sono le regole.", { talker: n });
      UI.say('usciere', "Può girare per il cortile. È bellissimo, architettura. Mi faccia sapere quando sarà pronto.", { talker: n });
      return;
    }

    UI.say('usciere', "Ha tutto quello che serve. Entra. Dentro c'è la sala. E c'è lui: il Grande Vecchio. Ti aspetta.", { talker: n });
    G.ENG.run([() => {
      S.set('dentro', true);
      G.ENG.go('marino', { x: 288, y: 160 }, 'right');
    }]);
  }

  function dlgVecchio() {
    const n = G.ENG.scene.npcs[1];
    if (S.once('vecchio_1')) {
      UI.say('vecchio', 'Sei qui. Bravo. Tutti i quartieri, la benedizione. Hai fatto il tour.', { talker: n });
      UI.say('ambrogio', "Ho promesso di ascoltare. L'ho fatto.");
      UI.say('vecchio', "E cosa hai imparato?", { talker: n });
      UI.say('ambrogio', "…");
      UI.say('vecchio', "La risposta non importa. Se sei qui, significa che sai già. Vai al balcone. Milano ti aspetta.", { talker: n });
    }
  }

  function dlgBrambilla() {
    const n = G.ENG.scene.npcs[2];
    if (S.once('brambilla_marino')) {
      UI.say('brambilla', "Allora? Ce l'hai fatta?", { talker: n });
      UI.say('ambrogio', "Pare di sì.");
      UI.say('brambilla', "Te l'avevo detto. Aveva ragione sulla ciclabile, e aveva ragione su tutto il resto.", { talker: n });
    }
  }

  function goPalco() {
    UI.say('ambrogio', "Vado al balcone. È il momento.");
    G.ENG.run([() => {
      UI.say('narratore', "Ambrogio si avvicina al balcone. Sotto: Piazza della Scala, le luci di sera, Milano.");
      finale();
    }]);
  }

  function finale() {
    UI.choose([
      {
        text: "Discorso sincero: «Non so se riuscirò, ma farò il possibile»",
        go() {
          UI.say('ambrogio', "Cittadini di Milano. Ho ascoltato il vostro quartiere. La ciclabile che non finisce, i monopattini, l'autobus che arriva quando vuole lui. Ho una sola cosa da dirvi: non so se riuscirò, ma farò tutto il possibile. E se sbaglierò, almeno avrete un sindaco che sa di aver sbagliato.");
          UI.say('narratore', "Silenzio. Poi applausi. Pochi, ma sinceri.");
          G.ENG.run([() => {
            S.addConsenso(8);
            finale_fine();
          }]);
        }
      },
      {
        text: "Discorso populista: «Voi siete Milano, e Milano è il potere»",
        go() {
          UI.say('ambrogio', "Voi siete Milano! Voi siete il potere! Dicono che questa città è corrotta, è ferma, è vecchia. Dicono che non cambierà mai. Sapete cosa dico? Cambierà perché VOI lo volete. Perché io sono UNO DI VOI.");
          UI.say('narratore', "La piazza tuona. Urla, fischi, battimani. È il sound della democrazia in diretta.");
          G.ENG.run([() => {
            S.addConsenso(5);
            finale_fine();
          }]);
        }
      },
      {
        text: "Discorso tecnico: «Piano di sviluppo sostenibile e mobilità consiliare»",
        go() {
          UI.say('ambrogio', "Il nostro piano prevede l'implementazione di direttrici di mobilità ottimizzate, con focus sulla transizione verde e sulla governance inclusiva dei servizi municipali.");
          UI.say('narratore', "La piazza si svuota. Perfino i piccioni se ne vanno.");
          G.ENG.run([() => {
            S.addConsenso(-10);
            finale_fine();
          }]);
        }
      }
    ]);
  }

  function finale_fine() {
    const consenso = S.consenso;
    const type = consenso >= 75 ? 'trionfo' : (consenso >= 45 ? 'ballottaggio' : 'sconfitta');

    UI.say('narratore', "La sera scende su Milano. E Ambrogio, sul balcone di Palazzo Marino, sa cosa ha detto. Non sa ancora se è abbastanza.");
    UI.say('narratore', "Ma una cosa è sicura: a Cernusco, da domani, la ciclabile sarà il suo primo impegno. Perché le promesse fatte davanti a un gazebo non si dimenticano. E nemmeno le promesse fatte davanti a Milano.");

    G.ENG.run([() => G.GAME.finale(type)]);
  }
})(window);
