/* Atto I — Alzaia del Naviglio della Martesana, Cernusco sul Naviglio. Scena iniziale. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C, P = G.PAINT, S = G.STATE, UI = G.UI;

  const WATER_Y = 118, WATER_H = 32, PATH_Y = 156;

  G.ENG.define({
    id: 'martesana',
    name: 'Alzaia della Martesana',
    w: 576,
    start: { x: 96, y: 188 },
    scale: { top: 163, bot: 192, min: 0.82, max: 1.12 },
    walk: [[16, 163, 544, 29]],

    paint(b) {
      P.sky(b, 0, 0, 576, 108, 'mattina');
      P.clouds(b, 0, 16, 576, 44, 4);

      // sponda opposta: case basse, campanile, filare
      P.skyline(b, 0, 100, 576, 31, C.night[4]);
      P.building(b, 40, 68, 70, 34, { color: C.stone[1], floors: 2, cols: 4, shutters: true, roof: 'coppi', seed: 2 });
      P.building(b, 150, 76, 54, 26, { color: C.brick[0], floors: 2, cols: 3, shutters: true, roof: 'coppi', seed: 5 });
      P.building(b, 332, 72, 84, 30, { color: C.stone[2], floors: 2, cols: 5, shutters: true, roof: 'coppi', seed: 9 });
      P.building(b, 452, 78, 60, 24, { color: C.stone[1], floors: 2, cols: 3, shutters: true, roof: 'coppi', seed: 12 });
      // campanile
      PX.fillRect(b, 256, 40, 18, 62, C.stone[2]);
      PX.fillRect(b, 256, 40, 3, 62, C.stone[1]);
      PX.fillRect(b, 271, 40, 3, 62, C.stone[3]);
      PX.fillRect(b, 254, 38, 22, 3, C.stone[1]);
      PX.arch(b, 265, 62, 5, 8, C.night[2]);
      PX.fillRect(b, 260, 62, 10, 10, C.night[2]);
      PX.poly(b, [[265, 22], [277, 40], [253, 40]], C.brick[2]);
      PX.poly(b, [[265, 26], [273, 40], [265, 40]], C.brick[3]);
      PX.vline(b, 265, 16, 22, C.gray[3]);
      PX.circle(b, 265, 15, 1, C.yellow);
      // sponda erbosa che scende all'acqua
      P.farBank(b, 0, 104, 576, 14, 14);
      // filare sull'altra riva
      for (let i = 0; i < 11; i++) P.tree(b, 14 + i * 54, 116, 14 + (i % 3) * 4, 100 + i);

      // acqua
      P.water(b, 0, WATER_Y, 576, WATER_H);
      P.reflect(b, 40, WATER_Y, 70, 6, C.stone[4]);
      P.reflect(b, 258, WATER_Y, 16, 10, C.stone[4]);
      P.reflect(b, 332, WATER_Y, 84, 5, C.stone[4]);

      // muro di sponda in mattoni
      PX.fillRect(b, 0, WATER_Y + WATER_H, 576, 8, C.brick[2]);
      for (let i = 0; i < 576; i += 7) {
        PX.fillRect(b, i + ((i / 7) % 2 ? 3 : 0), WATER_Y + WATER_H, 6, 3, C.brick[1]);
        PX.fillRect(b, i + ((i / 7) % 2 ? 0 : 3), WATER_Y + WATER_H + 4, 6, 3, C.brick[3]);
      }
      PX.hline(b, 0, 575, WATER_Y + WATER_H - 1, C.brick[4]);
      // parapetto
      for (let i = 4; i < 576; i += 24) {
        PX.vline(b, i, PATH_Y - 12, PATH_Y - 1, C.night[3]);
        PX.set(b, i, PATH_Y - 13, C.night[2]);
      }
      PX.hline(b, 0, 575, PATH_Y - 12, C.night[3]);
      PX.hline(b, 0, 575, PATH_Y - 8, C.night[4]);

      // alzaia sterrata
      P.dirtPath(b, 0, PATH_Y, 576, 50, 7, true);
      PX.hline(b, 0, 575, PATH_Y, C.stone[5]);
      P.grass(b, 0, 204, 576, 12, 3);
      P.bush(b, 0, 208, 70, 2);
      P.bush(b, 348, 208, 100, 6);

      // platani: tronco dietro il parapetto, chioma che esce dal bordo alto
      [[46, 58], [392, 64], [556, 54]].forEach((t, i) => {
        PX.ellipse(b, t[0] + 6, PATH_Y + 6, Math.round(t[1] * 0.42), 4, PX.shift(C.stone[3], -1));
        P.tree(b, t[0], PATH_Y + 4, t[1], 40 + i);
      });
      P.dapple(b, 0, PATH_Y, 576, 44, 13);

      // ponticello a destra
      PX.fillRect(b, 494, WATER_Y - 6, 82, 8, C.brick[2]);
      PX.arch(b, 529, WATER_Y + 16, 22, 18, C.night[2]);
      PX.fillRect(b, 507, WATER_Y + 16, 44, 16, C.night[2]);
      PX.hline(b, 494, 575, WATER_Y - 7, C.brick[1]);
      for (let i = 496; i < 576; i += 8) PX.vline(b, i, WATER_Y - 14, WATER_Y - 7, C.night[3]);
      PX.hline(b, 494, 575, WATER_Y - 14, C.night[3]);

      // arredo
      P.bench(b, 118, 200);
      P.bench(b, 424, 200);
      P.bin(b, 152, 200);
      P.lamp(b, 262, 202, 30, false);
      P.lamp(b, 486, 202, 30, false);
      P.bollard(b, 20, 202);
      P.sign(b, 198, 192, 44, 16, C.leaf[3], 'CICLABILE', C.white);

      // banchetto: tavolino con cartello appeso
      PX.fillRect(b, 76, 182, 32, 3, C.brick[1]);
      PX.fillRect(b, 76, 185, 32, 1, C.brick[3]);
      PX.fillRect(b, 79, 186, 2, 11, C.gray[4]);
      PX.fillRect(b, 103, 186, 2, 11, C.gray[4]);
      PX.fillRect(b, 76, 164, 32, 18, C.white);
      PX.rect(b, 76, 164, 32, 18, C.gray[3]);
      G.FONT.draw(b, 'CERNUSCO', 78, 166, C.red);
      PX.fillRect(b, 79, 174, 26, 1, C.red);
      G.FONT.draw(b, 'AVANTI', 83, 176, C.night[3]);
    },

    props: [
      { back: true, draw: (b, t, cam) => P.ripples(b, t, cam, 0, WATER_Y, 576, WATER_H, 33) },
      { back: true, draw: (b, t, cam) => { P.duck(b, 120 - cam + Math.round(Math.sin(t * 0.4) * 24), WATER_Y + 20, t, 0); } },
      { back: true, draw: (b, t, cam) => { P.duck(b, 300 - cam + Math.round(Math.sin(t * 0.3 + 2) * 30), WATER_Y + 25, t, 1); } },
      { back: true, draw: (b, t, cam) => { P.duck(b, 310 - cam + Math.round(Math.sin(t * 0.3 + 2.4) * 30), WATER_Y + 28, t, 2); } },
      {
        y: 198,
        draw(b, t, cam) {
          if (!S.has('gazebo_montato')) return;
          const x = 64 - cam;
          // gazebo giallo montato sopra il tavolino
          PX.fillRect(b, x + 2, 150, 4, 48, C.gray[4]);
          PX.fillRect(b, x + 44, 150, 4, 48, C.gray[4]);
          PX.poly(b, [[x + 25, 132], [x + 54, 152], [x - 4, 152]], C.yellow);
          PX.poly(b, [[x + 25, 134], [x + 48, 152], [x + 25, 152]], PX.shift(C.yellow, -1));
          PX.hline(b, x - 4, x + 54, 152, PX.shift(C.yellow, -2));
          const sway = Math.round(Math.sin(t * 1.7) * 1);
          for (let i = 0; i < 5; i++) PX.vline(b, x - 2 + i * 13 + sway, 152, 156, C.yellow);
          G.FONT.draw(b, 'AVANTI', x + 12, 144, C.red);
        }
      }
    ],

    npcs: [
      {
        id: 'gianna', x: 330, y: 192, dir: 'side', flip: true,
        label: 'signora Gianna', side: 'left',
        get char() { return G.CAST.gianna.sprite; },
        onLook() { UI.say('ambrogio', 'La signora Gianna. Porta a spasso un cane che pesa quanto lei e conosce tutti: se firma lei, firma il quartiere.'); },
        onTalk() { dlgGianna(); }
      },
      {
        id: 'ciclista', x: 250, y: 176, dir: 'down',
        label: 'il ciclista',
        hidden: () => S.has('ciclista_via'),
        get char() { return G.CAST.ciclista.sprite; },
        onLook() { UI.say('ambrogio', 'Casco, luci, borraccia e l’espressione di chi ha appena schivato uno sportello aperto. Un elettore arrabbiato è pur sempre un elettore.'); },
        onTalk() { dlgCiclista(); }
      }
    ],

    hotspots: [
      {
        id: 'tavolino', x: 70, y: 170, w: 40, h: 32, label: 'il mio banchetto',
        walkTo: [116, 192],
        onLook() {
          if (S.has('firme_fatte')) UI.say('ambrogio', 'Cento firme. Il banchetto ha fatto il suo dovere, il tavolino pure: ha solo tre gambe e mezza.');
          else UI.say('ambrogio', 'Un tavolino pieghevole, un cartello scritto a mano e tanta speranza. Manca tutto il resto.');
        },
        onUse() { banchetto(); }
      },
      {
        id: 'canale', x: 0, y: 118, w: 576, h: 42, label: 'il naviglio',
        walkTo: [null, null],
        onLook() {
          UI.say('ambrogio', 'La Martesana. Acqua verdina, papere indifferenti e il mito fondativo di ogni cernuschese: «di qua passava la roba per il Duomo».');
        },
        onUse() {
          UI.say('ambrogio', 'Buttarsi nel naviglio è un gesto che in politica si fa in senso figurato, e di solito più avanti nella carriera.');
        }
      },
      {
        id: 'panchina', x: 110, y: 186, w: 26, h: 18, label: 'panchina',
        onLook() { UI.say('ambrogio', 'Una panchina con inciso un cuore e due nomi. Il consenso più duraturo mai registrato a Cernusco.'); },
        onUse() { UI.say('ambrogio', 'Se mi siedo adesso non mi alzo più, e la carriera politica finisce qui con una bella vista.'); }
      },
      {
        id: 'cartello', x: 196, y: 182, w: 50, h: 22, label: 'cartello della ciclabile',
        walkTo: [206, 192],
        onLook() {
          UI.say('ambrogio', '«PISTA CICLABILE — fine lavori: primavera». Non dice di quale anno. Un capolavoro di comunicazione istituzionale.');
        },
        onUse() { UI.say('ambrogio', 'Non si tocca. Quel cartello è più vecchio di me e ha più seguito.'); }
      },
      {
        id: 'ponte', x: 494, y: 100, w: 76, h: 60, label: 'il ponticello',
        walkTo: [520, 190],
        onLook() { UI.say('ambrogio', 'Il ponte. Di là c’è la provincia, di qua c’è il mio collegio elettorale. La geopolitica comincia sempre da un ponte.'); }
      }
    ],

    exits: [
      {
        id: 'to_piazza', x: 556, y: 150, w: 20, h: 60, label: 'verso la piazza',
        onUse() { UI.fadeTo(() => G.ENG.go('piazza', { x: 40, y: 190 }, 'right')); }
      },
      {
        id: 'to_bar', x: 0, y: 150, w: 16, h: 60, label: 'verso il centro',
        onUse() { UI.fadeTo(() => G.ENG.go('bar', { x: 150, y: 190 }, 'left')); }
      }
    ],

    onEnter() {
      if (S.once('intro')) intro();
      else if (S.has('firme_pronte') && !S.has('firme_fatte')) {
        UI.say('ambrogio', 'Gazebo, modulo, penna. È il momento. Dietro quel banchetto c’è il mio destino, o almeno il mio pomeriggio.');
      }
    }
  });

  /* ---------------------------------------------------------------- scene */

  function intro() {
    UI.say('narratore', 'Cernusco sul Naviglio, un martedì di ottobre. Ventisei anni, una laurea triennale e un tavolino pieghevole.');
    UI.say('ambrogio', 'Allora. Il piano è semplice: cento firme, una lista civica, le comunali. Poi la Regione, poi Milano, poi il balcone di Palazzo Marino.');
    UI.say('ambrogio', 'Ho tutto quello che serve: una visione, un cartello scritto col pennarello e nessuna delle tre cose che servono davvero.');
    UI.say('ambrogio', 'Mi mancano il modulo bollato, una penna che scriva e un gazebo. Senza gazebo non sei un candidato, sei uno che sta in piedi.');
    UI.say('narratore', 'Clic per camminare. Clic sulle persone per parlarci. Tasto destro per guardare, che in politica è gratis.');
  }

  function banchetto() {
    if (S.has('firme_fatte')) {
      UI.say('ambrogio', 'Il banchetto ha dato tutto. Adesso tocca alle urne.');
      return;
    }
    if (!S.has('gazebo_montato')) {
      const ok = S.hasItem('gazebo');
      if (ok) {
        UI.say('ambrogio', 'Monto il gazebo. Tre metri per tre di legittimità politica.');
        G.ENG.run([() => { S.take('gazebo'); S.set('gazebo_montato'); S.addConsenso(5); UI.toast('Gazebo montato'); }]);
        UI.say('ambrogio', 'Ecco. Adesso sembro uno che ha qualcosa da dire.');
      } else {
        UI.say('ambrogio', 'Senza gazebo non si comincia. Don Attilio ne ha uno in oratorio, e un debito morale da riscuotere.');
      }
      return;
    }
    const manca = [];
    if (!S.hasItem('modulo')) manca.push('il modulo bollato');
    if (!S.hasItem('penna')) manca.push('una penna che scriva');
    if (manca.length) {
      UI.say('ambrogio', 'Mi manca ancora ' + manca.join(' e ') + '. La democrazia è anche cancelleria.');
      return;
    }
    raccolta();
  }

  function raccolta() {
    S.set('firme_pronte');
    UI.say('ambrogio', 'Gazebo montato, modulo in mano, penna che scrive. Signore e signori: la raccolta firme è aperta.');
    UI.choose([
      {
        text: 'Gridare nel megafono: «Firmate per il cambiamento!»',
        go() {
          UI.say('ambrogio', 'FIRMATE PER IL CAMBIAMENTO!');
          UI.say('narratore', 'Tre persone cambiano marciapiede. Una signora chiede se è una raccolta per il canile.');
          G.ENG.run([() => S.addFirme(18)]);
          raccoltaFine();
        }
      },
      {
        text: 'Offrire un caffè a chi firma',
        go() {
          UI.say('ambrogio', 'Chi firma ha un caffè offerto al bar di Tonino!');
          UI.say('narratore', 'Fila di undici persone in quattro minuti. Tonino, dal bar, alza il pollice e la tariffa.');
          G.ENG.run([() => { S.addFirme(42); S.addConsenso(6); }]);
          raccoltaFine();
        }
      },
      {
        text: 'Parlare di piste ciclabili, come promesso',
        hide: () => !S.has('promessa_ciclabile'),
        go() {
          UI.say('ambrogio', 'Pista ciclabile continua fino alla Martesana. Senza interruzioni. Senza «fine lavori: primavera».');
          UI.say('narratore', 'Il passaparola dei ciclisti è una macchina da guerra. In mezz’ora il banchetto è assediato da gente in lycra.');
          G.ENG.run([() => { S.addFirme(55); S.addConsenso(12); }]);
          raccoltaFine();
        }
      }
    ]);
  }

  function raccoltaFine() {
    G.ENG.run([() => {
      if (S.firme < 100) {
        UI.say('ambrogio', 'Siamo a ' + S.firme + '. Ne servono cento. Devo insistere: il gazebo è montato, tanto vale sfruttarlo.');
        G.ENG.run([() => raccolta()]);
        return;
      }
      S.set('firme_fatte');
      S.give('firme');
      S.addConsenso(15);
      UI.say('narratore', 'Cento firme. Alcune con la stessa calligrafia, ma la Commissione elettorale ha altro da fare.');
      UI.say('ambrogio', 'La lista «Cernusco Avanti» esiste. Ufficialmente. Con tanto di timbro.');
      UI.say('ambrogio', 'Adesso serve solo che qualcuno mi voti. Dettaglio.');
      G.ENG.run([() => G.GAME.attoDue()]);
    }]);
  }

  /* -------------------------------------------------------------- dialoghi */

  function dlgGianna() {
    const g = G.ENG.scene.npcs[0];
    if (S.has('firme_fatte')) {
      UI.say('gianna', 'Ha fatto le firme, bravo. Adesso non si monti la testa, che qui la testa montata si vede da lontano.', { talker: g });
      return;
    }
    if (S.once('gianna_1')) {
      UI.say('gianna', 'Lei è il figlio della Bussola, vero? Quella del quarto piano. Mi dica, cosa vende?', { talker: g });
      UI.say('ambrogio', 'Non vendo niente, signora. Mi candido.');
      UI.say('gianna', 'Ah. Quindi vende.', { talker: g });
      UI.say('ambrogio', '…');
    }
    UI.choose([
      {
        text: 'Mi firmerebbe la lista?',
        go() {
          if (!S.has('gazebo_montato')) {
            UI.say('gianna', 'E dove firmo, sul muro? Quando avrà un gazebo come i cristiani, ne riparliamo.', { talker: g });
            return;
          }
          UI.say('gianna', 'Firmo. Ma glielo dico: se tocca gli alberi dell’alzaia la vengo a prendere a casa. E so dove abita.', { talker: g });
          G.ENG.run([() => { if (S.once('gianna_firma')) { S.addFirme(3); S.addConsenso(4); } }]);
        }
      },
      {
        text: 'Cosa non va, in paese?',
        go() {
          UI.say('gianna', 'I monopattini sull’alzaia. Le foglie che non raccoglie nessuno. E la pista ciclabile che finisce nel nulla come un discorso di suo padre.', { talker: g });
          UI.say('ambrogio', 'Me lo segno. Tutto.');
          UI.say('gianna', 'Non si segni niente, tanto lo sa già. Il problema è che poi vi passa.', { talker: g });
          G.ENG.run([() => { if (S.once('gianna_lamenta')) S.set('sa_ciclabile'); }]);
        }
      },
      {
        text: 'Bel cane. Come si chiama?',
        go() {
          UI.say('gianna', 'Gigi. Come mio marito buonanima. Stessa faccia, stesso carattere, stessa passione per il salame.', { talker: g });
          UI.say('ambrogio', 'Condoglianze. E complimenti.');
          G.ENG.run([() => { if (S.once('gianna_cane')) S.addConsenso(2); }]);
        }
      },
      { text: 'Tornerò più tardi.', go() { UI.say('gianna', 'Certo. Tanto io sono sempre qui. Come le foglie.', { talker: g }); } }
    ]);
  }

  function dlgCiclista() {
    const n = G.ENG.scene.npcs[1];
    if (S.once('ciclista_1')) {
      UI.say('ciclista', 'Ma lei lo vede? LO VEDE?', { talker: n });
      UI.say('ambrogio', 'Vedo un cartello.');
      UI.say('ciclista', 'Vede la FINE della ciclabile. Duecento metri e poi: ghiaia. Ghiaia! Io qui ci vengo da sei anni e sono sempre duecento metri.', { talker: n });
    }
    UI.choose([
      {
        text: 'Le prometto la ciclabile completa. Per davvero.',
        go() {
          UI.say('ambrogio', 'Le prometto una cosa sola: la ciclabile finita. Non «entro il mandato». Finita.');
          UI.say('ciclista', 'Lo dicono tutti.', { talker: n });
          UI.say('ambrogio', 'Lo so. Ma io ho un gazebo, e chi ha un gazebo risponde al popolo.');
          UI.say('ciclista', 'Questa è talmente stupida che le credo. Firmo. E lo dico agli altri del gruppo: siamo in centoventi.', { talker: n });
          G.ENG.run([() => {
            S.set('promessa_ciclabile'); S.set('ciclista_via');
            S.addFirme(6); S.addConsenso(10);
            UI.toast('Il ciclista se n’è andato a reclutare i suoi');
          }]);
          UI.say('narratore', 'Riparte pedalando. Sotto casa dell’assessore non ci passa più: adesso ha una promessa da controllare.');
        }
      },
      {
        text: 'Le prometto «un tavolo di confronto».',
        go() {
          UI.say('ambrogio', 'Apriremo un tavolo di confronto con tutti gli stakeholder del territorio.');
          UI.say('ciclista', 'Un tavolo. Io chiedo asfalto e lei mi dà un tavolo.', { talker: n });
          UI.say('ciclista', 'Sa cosa? Vada pure. Ma la ciclabile me la ricordo, e ho memoria lunga e gambe buone.', { talker: n });
          G.ENG.run([() => { if (S.once('ciclista_tavolo')) S.addConsenso(-5); }]);
        }
      },
      {
        text: 'Guardi che la ghiaia è un’opera di contenimento.',
        go() {
          UI.say('ambrogio', 'Tecnicamente la ghiaia è un’opera di contenimento idraulico.');
          UI.say('ciclista', 'Tecnicamente io ci ho bucato due volte. Si levi dai piedi.', { talker: n });
          G.ENG.run([() => { if (S.once('ciclista_ghiaia')) S.addConsenso(-8); }]);
        }
      },
      { text: 'Lascio perdere.', go() { UI.say('ciclista', 'Come tutti.', { talker: n }); } }
    ]);
  }
})(window);
