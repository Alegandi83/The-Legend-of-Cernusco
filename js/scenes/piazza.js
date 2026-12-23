/* Atto I — Piazza del Municipio, Cernusco sul Naviglio. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C, P = G.PAINT, S = G.STATE, UI = G.UI;

  G.ENG.define({
    id: 'piazza',
    name: 'Piazza del Municipio',
    w: 544,
    start: { x: 60, y: 188 },
    scale: { top: 152, bot: 192, min: 0.82, max: 1.12 },
    walk: [[16, 152, 512, 40]],

    paint(b) {
      const G0 = 150;                       // linea di terra
      P.sky(b, 0, 0, 544, 104, 'mattina');
      P.clouds(b, 0, 14, 544, 30, 7);

      // fondale: muraglia lontana, così fra un edificio e l'altro non resta il vuoto
      PX.vgrad(b, 0, 96, 544, G0 - 96, C.stone, { from: 5, to: 4 });
      PX.dither(b, 0, 96, 544, 6, C.stone[5], C.sky[0], 7);

      // cortina di case dietro la piazza, con le basi sulla linea di terra
      P.building(b, -6, 86, 64, G0 - 86, { color: C.stone[1], floors: 2, cols: 3, shutters: true, roof: 'coppi', seed: 3 });
      P.building(b, 62, 94, 56, G0 - 94, { color: C.brick[0], floors: 2, cols: 3, shutters: true, roof: 'coppi', seed: 4 });
      P.building(b, 372, 90, 70, G0 - 90, { color: C.stone[2], floors: 2, cols: 4, shutters: true, roof: 'coppi', seed: 6 });
      P.building(b, 448, 98, 100, G0 - 98, { color: C.warm[0], floors: 2, cols: 5, shutters: true, roof: 'coppi', seed: 8 });

      // il municipio: corpo centrale con portico che poggia a terra
      P.building(b, 150, 48, 210, G0 - 48, {
        color: C.stone[2], floors: 3, cols: 6, shutters: true, portico: true, roof: 'coppi', seed: 11
      });
      // orologio e timpano
      PX.poly(b, [[255, 34], [300, 50], [210, 50]], C.stone[1]);
      PX.poly(b, [[255, 38], [292, 50], [255, 50]], C.stone[3]);
      PX.circle(b, 255, 62, 7, C.stone[0]);
      PX.circle(b, 255, 62, 6, C.night[2]);
      PX.vline(b, 255, 57, 62, C.yellow);
      PX.hline(b, 255, 259, 62, C.yellow);
      // targa sopra l'ingresso
      PX.fillRect(b, 228, 112, 54, 9, C.stone[1]);
      G.FONT.draw(b, 'COMUNE', 238, 113, C.night[2]);

      // scalinata davanti al portico
      PX.fillRect(b, 190, G0 - 8, 132, 8, C.stone[3]);
      for (let i = 0; i < 4; i++) {
        PX.fillRect(b, 190 + i * 5, G0 - 8 + i * 2, 132 - i * 10, 2, C.stone[2]);
        PX.hline(b, 190 + i * 5, 322 - i * 5, G0 - 7 + i * 2, C.stone[4]);
      }

      // lastricato della piazza
      P.porphyry(b, 0, G0, 544, 216 - G0, 23);
      PX.hline(b, 0, 543, G0, C.gray[5]);

      // bacheca degli avvisi su due paletti
      PX.fillRect(b, 66, 140, 3, 12, C.gray[4]);
      PX.fillRect(b, 104, 140, 3, 12, C.gray[4]);
      PX.fillRect(b, 60, 112, 52, 30, C.stone[4]);
      PX.rect(b, 60, 112, 52, 30, C.stone[2]);
      PX.fillRect(b, 63, 115, 46, 24, C.white);
      G.FONT.draw(b, 'AVVISI', 65, 116, C.red);
      PX.hline(b, 64, 108, 124, C.gray[2]);
      for (let i = 0; i < 4; i++) PX.hline(b, 65, 86 + (i % 2) * 14, 127 + i * 3, C.gray[3]);
      PX.fillRect(b, 92, 126, 15, 11, C.stone[0]);
      PX.rect(b, 92, 126, 15, 11, C.gray[3]);
      for (let i = 0; i < 3; i++) PX.hline(b, 94, 104, 128 + i * 3, C.gray[3]);

      // aiuola rialzata con panchine
      PX.fillRect(b, 20, 136, 104, 14, C.stone[3]);
      PX.hline(b, 20, 123, 136, C.stone[1]);
      P.grass(b, 22, 130, 100, 8, 1);
      P.bush(b, 26, 138, 40, 2);
      for (let i = 0; i < 6; i++) PX.set(b, 30 + i * 14, 132 + (i % 2), C.red);
      P.bench(b, 134, 162);
      P.bench(b, 390, 162);

      // fontanella in ghisa
      PX.fillRect(b, 414, 126, 10, 24, C.leaf[4]);
      PX.fillRect(b, 412, 122, 14, 5, C.leaf[3]);
      PX.fillRect(b, 418, 130, 4, 2, C.gray[3]);
      PX.ellipse(b, 419, 150, 7, 2, C.water[2]);

      // arredo
      P.lamp(b, 88, 152, 24, false);
      P.lamp(b, 470, 152, 24, false);
      P.bin(b, 126, 152);
      P.bollard(b, 340, 152);
      P.bollard(b, 364, 152);

      // asta del gonfalone sulla facciata (il drappo lo anima la prop)
      PX.vline(b, 170, 58, 104, C.gray[3]);
      PX.fillRect(b, 168, 56, 5, 2, C.gray[4]);

      // ombra del palazzo sul lastricato
      PX.shadeIf(b, 150, G0, 210, 10, -1, () => true);
    },

    props: [
      {
        y: 60,
        draw(b, t, cam) {
          // gonfalone animato che sventola
          P.flag(b, 170 - cam, 58, t, C.red, 30);
        }
      },
      {
        y: 100,
        draw(b, t, cam) {
          // ombra mobile della nuvola
          P.dapple(b, 0, 160, 544, 32, 13);
        }
      }
    ],

    npcs: [
      {
        id: 'brambilla', x: 270, y: 188, dir: 'side', flip: false,
        label: 'assessore Brambilla', side: 'right',
        hidden: () => S.has('modulo_preso'),
        get char() { return G.CAST.brambilla.sprite; },
        onLook() {
          UI.say('ambrogio', 'L\'assessore Brambilla. Mani in tasca, aria da professionista della riunione. Se parla solo di tavoli di confronto, è lui.');
        },
        onTalk() { dlgBrambilla(); }
      },
      {
        id: 'vigilessa', x: 100, y: 180, dir: 'side', flip: true,
        label: 'la vigilessa', side: 'left',
        get char() { return G.CAST.vigilessa.sprite; },
        onLook() {
          UI.say('ambrogio', 'La vigilessa. Sta guardando un\'auto come se stesse per mullarla, ma l\'auto potrebbe non esistere davvero.');
        },
        onTalk() { dlgVigilessa(); }
      }
    ],

    hotspots: [
      {
        id: 'municipio', x: 150, y: 48, w: 210, h: 102, label: 'il municipio',
        walkTo: [255, 162],
        onLook() {
          UI.say('ambrogio', 'Il palazzo del comune. Porfido e burocratici. Dentro c\'è il modulo che serve, ma Brambilla non me lo dà finché il ciclista non la smette di protestare.');
        },
        onUse() { UI.say('ambrogio', 'Devo parlarci con Brambilla. Se la prendo male, mi manda a compilare moduli per tre ore.'); }
      },
      {
        id: 'bacheca', x: 58, y: 110, w: 56, h: 42, label: 'la bacheca degli avvisi',
        walkTo: [86, 162],
        onLook() {
          UI.say('ambrogio', 'Riunioni il giovedì, il dehors è chiuso, gli scavi continuano. Annunci che cambieranno il corso della storia amministrativa. Forse.');
        },
        onUse() { UI.say('ambrogio', 'Nella vera politica locale, la bacheca è il social media. Mi contento a guardare.'); }
      },
      {
        id: 'gonfalone', x: 136, y: 56, w: 30, h: 44, label: 'il gonfalone',
        walkTo: [160, 162],
        onLook() {
          UI.say('ambrogio', 'Il gonfalone della città. Rosso e bianco, sventola orgoglioso. Quando sarò sindaco, lì dentro ci metto una girella e un neon.');
        },
        onUse() { UI.say('ambrogio', 'Toccare il gonfalone è un reato costituzionale (non lo so davvero, ma non rischio).'); }
      },
      {
        id: 'aiuola', x: 20, y: 128, w: 104, h: 24, label: 'l\'aiuola della piazza',
        walkTo: [70, 162],
        onLook() {
          UI.say('ambrogio', 'Panchine di legno, qualche fiore, e la certezza che entro tre mesi non ci sarà più niente di questo. La democrazia diretta comincia qui.');
        },
        onUse() { UI.say('ambrogio', 'Se mi siedo a campagna elettorale ancora chiusa, sembro disoccupato.'); }
      },
      {
        id: 'fontanella', x: 408, y: 120, w: 24, h: 32, label: 'la fontanella',
        walkTo: [420, 162],
        onLook() {
          UI.say('ambrogio', 'Una fontanella comunale. L\'acqua è fresca, almeno fino a ottobre. Qui beve anche Gianna col suo cane.');
        },
        onUse() { UI.say('ambrogio', 'Non bevo da una fontanella in campagna elettorale. Se mi riprendono, finisce il comizio.'); }
      }
    ],

    exits: [
      {
        id: 'to_martesana', x: 520, y: 150, w: 24, h: 60, label: 'verso l\'alzaia',
        onUse() { UI.fadeTo(() => G.ENG.go('martesana', { x: 540, y: 188 }, 'left')); }
      },
      {
        id: 'to_villa', x: 0, y: 150, w: 16, h: 60, label: 'verso la villa',
        onUse() { UI.fadeTo(() => G.ENG.go('villa', { x: 40, y: 188 }, 'right')); }
      },
      {
        id: 'to_bar', x: 0, y: 192, w: 544, h: 24, label: 'verso il bar',
        onUse() { UI.fadeTo(() => G.ENG.go('bar', { x: 416, y: 190 }, 'down')); }
      }
    ],

    onEnter() {
      if (S.once('piazza_intro')) {
        UI.say('ambrogio', 'La piazza del Municipio. Qui dentro c\'è il modulo che serve, e fuori c\'è il primo ostacolo: Brambilla, che parla solo di «fasi di valutazione».');
        UI.say('ambrogio', 'Ma prima voglio il modulo. E per avere il modulo, devo convincere Brambilla che il ciclista non gli protesta più davanti a casa.');
      }
    }
  });

  /* ================================================================ dialoghi */

  function dlgBrambilla() {
    const b = G.ENG.scene.npcs[0];
    if (S.has('ciclista_via')) {
      // il ciclista non protesta più, quindi consegna il modulo
      if (S.once('brambilla_ok')) {
        UI.say('brambilla', 'Ah, Bussola. Ho sentito che il ciclista ha trovato altre strade per lamentarsi. Bravo.', { talker: b });
        UI.say('ambrogio', 'Ho promesso la ciclabile completa.');
        UI.say('brambilla', 'Tutti promettono il mondo. Almeno tu hai una visione. E un gazebo.', { talker: b });
        G.ENG.run([() => {
          S.set('modulo_preso');
          S.give('modulo');
          S.addConsenso(5);
          UI.toast('Modulo ricevuto');
        }]);
        UI.say('brambilla', 'Ecco il modulo. ML/7-bis, bollato, ufficiale. Con questo puoi raccogliere firme. Se te le daranno.', { talker: b });
      } else {
        UI.say('brambilla', 'Come procede l\'avventura politica? Il ciclista ancora non batte il tuo portone?', { talker: b });
      }
      return;
    }

    // il ciclista sta ancora protestando
    if (S.once('brambilla_1')) {
      UI.say('brambilla', 'Lei è il Bussola, vero? Figlio della signora dal quarto piano.', { talker: b });
      UI.say('ambrogio', 'Esatto. Mi candido.');
      UI.say('brambilla', 'Mi sono accorto. Ho ricevuto quattro visite dal ciclista questa settimana. Dice che la piazzetta non ha una ciclabile.', { talker: b });
      UI.say('ambrogio', 'Parlo io con lui. Prometto il resto.');
      UI.say('brambilla', 'Bravo. Quando il ciclista ne avrà abbastanza di protestare, ritorniamo a parlare. Per il modulo.', { talker: b });
    }

    UI.choose([
      {
        text: 'Ho promesso al ciclista la ciclabile. Lui se ne va, mi dai il modulo?',
        hide: () => S.has('ciclista_via'),
        go() {
          UI.say('ambrogio', 'Ho promesso al ciclista una pista ciclabile completa. Se se ne va da sotto casa sua, tu mi consegni il modulo bollato. Deal?');
          UI.say('brambilla', 'Se il ciclista scompare dal mio cancello, mi hai fatto il favore più grande dell\'anno. Aspetto buone notizie.', { talker: b });
          UI.say('brambilla', 'Nel frattempo, vai a interessarvi di quella storia. Quando torna il silenzio, io ho il modulo pronto.', { talker: b });
        }
      },
      {
        text: 'Mi serve il modulo. Quanto costa?',
        go() {
          UI.say('brambilla', 'Il modulo non si vende, si amministra. Se vuoi candidarti, fai come gli altri: aspetta i tempi.', { talker: b });
          UI.say('ambrogio', '…');
          UI.say('brambilla', 'O risolvi il problema del ciclista. Lui, con tutta questa storia del pedone che non torna a casa, ha rotto l\'armonia della commissione.', { talker: b });
          G.ENG.run([() => { if (S.once('brambilla_ciclo')) S.addConsenso(-2); }]);
        }
      },
      {
        text: 'Questo è il comune più disorganizzato che abbia mai visto.',
        go() {
          UI.say('ambrogio', 'Questa amministrazione è disorganizzata, inefficiente, una giungla burocratica.');
          UI.say('brambilla', 'Vero, assolutamente. Sei il terzo candidato questa settimana che lo dice. Non vinca però prima di aver capito che disorganizzato mantiene l\'ordine.', { talker: b });
          G.ENG.run([() => { if (S.once('brambilla_critica')) S.addConsenso(-3); }]);
        }
      },
      { text: 'Tornerò dopo.', go() { UI.say('brambilla', 'Bene. Ti aspetto quando il ciclista riposa un po\'.', { talker: b }); } }
    ]);
  }

  function dlgVigilessa() {
    const v = G.ENG.scene.npcs[1];
    if (S.once('vigilessa_1')) {
      UI.say('vigilessa', 'Buongiorno. Stavo per multare questa macchina, ma è di un assessore. Lei vuole candidarsi?', { talker: v });
      UI.say('ambrogio', 'Come lo sa?');
      UI.say('vigilessa', 'Qui si sa tutto. Ho multato tre candidati diversi questo mese. Lei almeno porta il gazebo.', { talker: v });
    }
    UI.choose([
      {
        text: 'Come ci si candida a sindaco?',
        go() {
          UI.say('vigilessa', 'Modulo, cento firme, e una lista civica. Se vuole le firme la raccogliendo sotto il gazebo, io però le multo se occupa la piazza senza permesso.', { talker: v });
          UI.say('ambrogio', 'Perché mi parli come se fosse una cosa normale?');
          UI.say('vigilessa', 'Perché lo è. Dopo la multa, la gente ti stringe la mano e firma per ripicca. Funziona sempre.', { talker: v });
          G.ENG.run([() => { if (S.once('vigilessa_tattica')) S.addConsenso(2); }]);
        }
      },
      {
        text: 'Perché stai multando nessuno?',
        go() {
          UI.say('ambrogio', 'Stavi per multare quell\'auto. Perché?');
          UI.say('vigilessa', 'Era fuori dalle righe. Poi ho visto il tagliando dell\'assessore e ho cambiato idea. La multa si concede ai comuni cittadini, non ai colleghi.', { talker: v });
          UI.say('ambrogio', 'È un sistema equo?');
          UI.say('vigilessa', 'No. Ma è milanista. E mi piace.', { talker: v });
          G.ENG.run([() => { if (S.once('vigilessa_etica')) S.addConsenso(-1); }]);
        }
      },
      { text: 'Vado a candidarmi.', go() { UI.say('vigilessa', 'Mi farai sapere quando vinci? Così le parcheggio a cavallo.', { talker: v }); } }
    ]);
  }
})(window);
