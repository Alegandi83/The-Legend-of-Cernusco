/* Atto I — Bar dello Sport, Cernusco sul Naviglio. Interno. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C, P = G.PAINT, S = G.STATE, UI = G.UI;

  G.ENG.define({
    id: 'bar',
    name: 'Bar dello Sport',
    w: 416,
    start: { x: 60, y: 190 },
    scale: { top: 160, bot: 192, min: 0.8, max: 1.12 },
    walk: [[16, 160, 384, 32]],

    paint(b) {
      // interno: niente cielo, luce calda artificiale
      // pareti in stucco caldo
      PX.vgrad(b, 0, 0, 416, 160, [C.warm[0], C.warm[1], C.warm[2]], { from: 0, to: 2 });

      // piastrelle anni Settanta sul pavimento
      for (let y = 160; y < 216; y += 8) {
        for (let x = 0; x < 416; x += 8) {
          const c = ((Math.floor(x / 8) + Math.floor(y / 8)) % 2) ? C.brick[0] : C.brick[1];
          PX.fillRect(b, x, y, 8, 8, c);
          PX.hline(b, x, x + 7, y, PX.shift(c, -1));
          PX.vline(b, x, y, y + 7, PX.shift(c, -1));
        }
      }

      // bancone lungo la destra della scena
      PX.fillRect(b, 320, 100, 96, 92, C.brick[2]);
      PX.fillRect(b, 322, 102, 92, 20, C.warm[2]); // top del bancone (legno)
      PX.hline(b, 320, 415, 102, PX.shift(C.warm[2], 1));
      PX.hline(b, 320, 415, 103, PX.shift(C.warm[2], -2));

      // macchina del caffè: cilindrica, con beccuccio
      PX.fillRect(b, 342, 70, 20, 32, C.gray[2]);
      PX.fillRect(b, 344, 68, 16, 4, C.gray[1]); // parte alta
      PX.vline(b, 340, 70, 102, C.gray[3]);
      PX.vline(b, 361, 70, 102, C.gray[4]);
      PX.fillRect(b, 352, 100, 2, 4, C.gray[2]); // tubo di scolo
      // pulsanti
      PX.circle(b, 346, 90, 2, C.red);
      PX.circle(b, 356, 90, 2, C.yellow);
      PX.circle(b, 346, 100, 2, C.metro);

      // sgabelli sotto il bancone
      for (let i = 0; i < 3; i++) {
        PX.fillRect(b, 328 + i * 28, 125, 8, 2, C.brick[3]);
        PX.vline(b, 332 + i * 28, 125, 150, C.gray[3]);
        PX.vline(b, 333 + i * 28, 125, 150, C.gray[2]);
      }

      // tavoli (tavolini rotondi con gambe)
      // tavolo sinistro
      PX.circle(b, 80, 155, 12, C.brick[1]);
      PX.circle(b, 80, 155, 11, C.warm[1]);
      PX.vline(b, 76, 155, 170, C.gray[3]);
      PX.vline(b, 84, 155, 170, C.gray[3]);
      // tavolo centro
      PX.circle(b, 200, 165, 12, C.brick[1]);
      PX.circle(b, 200, 165, 11, C.warm[1]);
      PX.vline(b, 196, 165, 190, C.gray[3]);
      PX.vline(b, 204, 165, 190, C.gray[3]);

      // televisore appeso in alto a destra
      PX.fillRect(b, 360, 30, 50, 32, C.night[2]);
      PX.fillRect(b, 364, 34, 42, 24, C.gray[2]);
      // schermo acceso: qualche striscia colorata di interferenza
      for (let i = 0; i < 20; i++) {
        PX.hline(b, 365, 405, 35 + (i % 2), i % 2 ? C.red : C.gray[1]);
      }
      PX.vline(b, 360, 28, 35, C.gray[4]); // staffa
      PX.vline(b, 409, 28, 35, C.gray[4]);

      // slot machine lampeggiante (sinistra)
      PX.fillRect(b, 20, 90, 32, 50, C.brick[0]);
      PX.fillRect(b, 22, 95, 28, 20, C.yellow); // display
      PX.fillRect(b, 22, 95, 28, 20, C.night[2]); // numero
      G.FONT.draw(b, '7', 32, 100, C.red);
      PX.fillRect(b, 24, 120, 8, 8, C.red);  // pulsante rosso
      PX.fillRect(b, 36, 120, 8, 8, C.yellow); // pulsante giallo
      PX.hline(b, 22, 50, 138, PX.shift(C.brick[0], 1));

      // calendario storto appeso
      PX.fillRect(b, 240, 50, 36, 44, C.white);
      PX.rect(b, 240, 50, 36, 44, C.brick[2]);
      G.FONT.draw(b, '23', 248, 60, C.red); // giorno
      G.FONT.draw(b, 'DIC', 250, 70, C.night[2]); // mese
      // è storto
      PX.vline(b, 239, 50, 94, C.brick[2]);
      PX.vline(b, 275, 48, 92, C.brick[2]);

      // vetrinetta delle brioche: scaffali con bottiglie e dolci
      PX.fillRect(b, 110, 70, 50, 70, C.night[2]);
      PX.fillRect(b, 112, 72, 46, 66, C.warm[0]);
      // ripiani
      for (let i = 0; i < 3; i++) {
        PX.hline(b, 112, 157, 82 + i * 20, C.brick[2]);
      }
      // bottiglie semplici
      PX.fillRect(b, 118, 85, 3, 15, C.warm[2]); // caffè
      PX.fillRect(b, 125, 87, 3, 13, C.gray[1]); // grappa
      PX.fillRect(b, 132, 86, 3, 14, C.brick[1]); // amaro
      // brioche disegnate semplici
      PX.ellipse(b, 145, 90, 4, 3, C.warm[3]);
      PX.ellipse(b, 150, 90, 4, 3, C.warm[3]);

      // cestino delle schedine (accanto al bancone, per terra)
      PX.fillRect(b, 290, 150, 20, 18, C.gray[2]);
      for (let i = 0; i < 15; i++) {
        const y = 152 + Math.floor(Math.random() * 14);
        PX.hline(b, 292, 308, y, C.white);
      }

      // dettagli: cornici, poster (accennati come rettangoli)
      // poster calcio
      PX.fillRect(b, 10, 15, 50, 35, C.red);
      PX.rect(b, 10, 15, 50, 35, C.night[1]);
      G.FONT.draw(b, 'AC', 20, 25, C.white);
      // poster sponsor
      PX.fillRect(b, 280, 15, 50, 35, C.yellow);
      PX.rect(b, 280, 15, 50, 35, C.night[1]);
      G.FONT.draw(b, 'BIRRA', 285, 25, C.red);
    },

    props: [
      {
        y: 90,
        draw(b, t, cam) {
          // vapore della macchina del caffè che sale
          P.steam(b, 352, 68, t, 40);
        }
      },
      {
        y: 30,
        draw(b, t, cam) {
          // interferenza dello schermo TV (lampeggia)
          if (Math.floor(t * 3) % 2) {
            for (let i = 0; i < 8; i++) {
              PX.hline(b, 365, 405, 35 + i * 2, PX.shift(C.gray[2], -1));
            }
          }
        }
      },
      {
        y: 120,
        draw(b, t, cam) {
          // slot machine che lampeggia
          if (Math.floor(t * 2) % 2) {
            PX.circle(b, 24, 123, 3, C.red);
            PX.circle(b, 24, 123, 2, C.red);
          }
        }
      }
    ],

    npcs: [
      {
        id: 'tonino', x: 350, y: 188, dir: 'side', flip: false,
        label: 'Tonino', side: 'left',
        get char() { return G.CAST.tonino.sprite; },
        onLook() {
          UI.say('ambrogio', 'Tonino. Dietro il bancone da vent\'anni, conosce gli affari dei clienti meglio di quanto li conosca Dio.');
        },
        onTalk() { dlgTonino(); }
      },
      {
        id: 'pendolare', x: 160, y: 188, dir: 'side', flip: true,
        label: 'il pendolare', side: 'right',
        get char() { return G.CAST.pendolare.sprite; },
        onLook() {
          UI.say('ambrogio', 'Il pendolare. Caffè in piedi, orologio, treno da prendere. La fretta è il suo colore preferito.');
        },
        onTalk() { dlgPendolare(); }
      }
    ],

    hotspots: [
      {
        id: 'televisore', x: 360, y: 30, w: 50, h: 32, label: 'il televisore',
        walkTo: [370, 160],
        onLook() {
          UI.say('ambrogio', 'La TV accesa da stamattina. Notizie, calcio, pubblicità. È l\'unico dibattito che non interrompe nessuno.');
        },
        onUse() { UI.say('ambrogio', 'Se resto a guardare, mi addormento. E non ho tempo per dormire: ho cento firme da raccogliere.'); }
      },
      {
        id: 'slot', x: 20, y: 90, w: 32, h: 50, label: 'la slot machine',
        walkTo: [60, 160],
        onLook() {
          UI.say('ambrogio', 'Una slot machine degli anni Novanta. Qualcuno ha già giocato cento euro stamattina. Forse la stessa persona ha cento euro.');
        },
        onUse() { UI.say('ambrogio', 'Se mi metto a giocare ora, finisce che perdo le firme e il gazebo.'); }
      },
      {
        id: 'calendario', x: 240, y: 50, w: 36, h: 44, label: 'il calendario storto',
        walkTo: [260, 160],
        onLook() {
          UI.say('ambrogio', 'Il calendario di dicembre, appeso storto. È un calendario con la pubblicità di materiali edili. L\'ironia della scena è involontaria.');
        },
        onUse() { UI.say('ambrogio', 'Non ho tempo di raddrizzare calendari. Ho due settimane di campagna.'); }
      },
      {
        id: 'schedine', x: 290, y: 150, w: 20, h: 18, label: 'il cestino delle schedine',
        walkTo: [310, 165],
        onLook() {
          UI.say('ambrogio', 'Pezzi di carta stropicciati: giocate, perdite, speranze calpestate. La letteratura del bar.');
        },
        onUse() { UI.say('ambrogio', 'Rovesciare il cestino è un gesto simbolico che nessuno apprezzerebbe.'); }
      },
      {
        id: 'bancone', x: 320, y: 100, w: 96, h: 92, label: 'il bancone',
        walkTo: [350, 160],
        onLook() {
          UI.say('ambrogio', 'Il bancone di Tonino. Ha visto più debiti che crediti, più promesse che pagamenti, più speranze che risultati.');
        },
        onUse() { UI.say('ambrogio', 'Se appoggio i gomiti lì senza ordine caffè, Tonino mi guarda male per due ore.'); }
      },
      {
        id: 'vetrinetta', x: 110, y: 70, w: 50, h: 70, label: 'la vetrinetta delle brioche',
        walkTo: [140, 160],
        onLook() {
          UI.say('ambrogio', 'Caffè espresso, brioche, panettone (fuori stagione). Il panettone è qui dal 1987.');
        },
        onUse() { UI.say('ambrogio', 'Se mi compro il panettone adesso, avrò il primo oggetto della lista.'); }
      }
    ],

    exits: [
      {
        id: 'to_martesana', x: 0, y: 192, w: 416, h: 24, label: 'verso l\'alzaia',
        onUse() { UI.fadeTo(() => G.ENG.go('martesana', { x: 150, y: 190 }, 'right')); }
      },
      {
        id: 'to_piazza', x: 0, y: 192, w: 416, h: 24, label: 'verso la piazza',
        onUse() { UI.fadeTo(() => G.ENG.go('piazza', { x: 416, y: 190 }, 'up')); }
      }
    ],

    onEnter() {
      if (S.once('bar_intro')) {
        UI.say('narratore', 'Il bar dello Sport. Vapore di caffè, vecchie sigarette, e Tonino che sa tutto di tutti.');
        UI.say('ambrogio', 'Ho bisogno di una penna che scriva. Tonino ne ha una incatenata al bancone da quindici anni. Devo convincerlo a dartamela.');
      }
    }
  });

  /* ================================================================ dialoghi */

  function dlgTonino() {
    const t = G.ENG.scene.npcs[0];
    if (S.has('penna_presa')) {
      UI.say('tonino', 'La penna te l\'ho già data. Non perderla. Quella è stata parte della mia storia.', { talker: t });
      return;
    }

    if (S.once('tonino_1')) {
      UI.say('tonino', 'Ah, il Bussola. Ti candidi, eh?', { talker: t });
      UI.say('ambrogio', 'Esatto. Ho il gazebo, ho il modulo (presto), mi serve solo una penna.');
      UI.say('tonino', 'Una penna. La penna non è una cosa che si regala. È una cosa che si presta, e che non si restituisce mai.', { talker: t });
    }

    UI.choose([
      {
        text: 'Mi serve una penna che scriva. Quella incatenata al bancone?',
        go() {
          UI.say('ambrogio', 'Ho visto che hai una penna legata con una catena. Ti servirebbe davvero, o potrei prenderla io?');
          if (!S.once('tonino_lamenta_1')) {
            UI.say('tonino', 'La penna è qui perché i cretini non la rubano. E sai chi i cretini? Gli stessi che governi. Oggi è tassa su questo, domani è tassa su quello.', { talker: t });
            UI.say('tonino', 'Tra poco mi tassano l\'aria dentro il bar. Poi viene il dehors abusivo, una multa, e giù altre tasse.', { talker: t });
            G.ENG.run([() => { if (S.once('tonino_tasse')) S.addConsenso(1); }]);
          } else {
            // secondo scambio: tocchiamo un altro tema
            UI.say('tonino', 'La penna… sai cosa è? È l\'ultimo strumento che abbiamo prima che decidano tutto loro. Per questo la tengo incatenata.', { talker: t });
            G.ENG.run([() => { if (S.once('tonino_penna_simb')) S.addConsenso(2); }]);
          }
        }
      },
      {
        text: 'Come vanno gli affari?',
        go() {
          if (!S.once('tonino_lamenta_2')) {
            UI.say('tonino', 'Affari? Che affari. Ho le tasse sulle superfici, tasse sul caffè, tasse sulla tassa. E la gente non beve più come prima.', { talker: t });
            UI.say('tonino', 'Mi aprono il dehors abusivo con due sedie di plastica e mi incassano in tre mesi quello che io incasso in un anno.', { talker: t });
            G.ENG.run([() => { if (S.once('tonino_dehors')) S.addConsenso(1); }]);
          } else {
            UI.say('tonino', 'Così così. Se la gente capisse che fare politica comincia dal bar, non sceglierebbe più cretini come quelli di adesso.', { talker: t });
            G.ENG.run([() => { if (S.once('tonino_politica')) S.addConsenso(2); }]);
          }
        }
      },
      {
        text: 'Mi dai la penna e io ti prometto che cambierò le cose.',
        hide: () => S.has('penna_presa'),
        go() {
          if (!S.once('tonino_lamenta_3')) {
            // primo scambio: si lamenta
            UI.say('ambrogio', 'Mi dai la penna, e io ti prometto che cambierò le cose. Niente più tasse folli, niente dehors abusivo.');
            UI.say('tonino', 'Tutti promettono. Ultimo sindaco ha promesso lo stesso. Poi ha deciso di tassar tutto quello che stava in piedi.', { talker: t });
            UI.say('tonino', 'Voi politici siete uguali. Prima il gazebo, poi la carica, poi dimenticate il bar.', { talker: t });
            G.ENG.run([() => { if (S.once('tonino_scettico')) S.addConsenso(-1); }]);
          } else {
            // dopo il secondo scambio: consegna la penna
            UI.say('ambrogio', 'Ti prometto una cosa: se vinci, il primo tavolo di confronto è qui. Dentro il bar.');
            UI.say('tonino', 'Tavolo di confronto… Uh, ti insegna bene la gente, eh?', { talker: t });
            UI.say('tonino', 'Va bene. Prendi la penna. Usala per scrivere le cose giuste, e ricordati che c\'è sempre un bar che aspetta il sindaco.', { talker: t });
            G.ENG.run([() => {
              S.set('penna_presa');
              S.give('penna');
              S.addConsenso(5);
              UI.toast('Penna presa — la penna che scrive');
            }]);
          }
        }
      },
      {
        text: 'Mi vendi il panettone?',
        go() {
          if (S.once('panettone_chiesto')) {
            UI.say('tonino', 'Il panettone? Siamo in dicembre, è fuori stagione, ma ce l\'ho qui dal 1987. Costa come una birra.', { talker: t });
            UI.say('ambrogio', 'Lo prendo.');
            G.ENG.run([() => {
              S.give('panettone');
              S.addConsenso(2);
              UI.toast('Panettone preso');
            }]);
            UI.say('tonino', 'Ecco. Ora hai panettone, e don Attilio ha una scusa per darti il gazebo. La politica è uno scambio di favori.', { talker: t });
          }
        }
      },
      { text: 'Torno dopo.', go() { UI.say('tonino', 'Stai qua quanto vuoi. Il bar è una cosa democrazia.', { talker: t }); } }
    ]);
  }

  function dlgPendolare() {
    const p = G.ENG.scene.npcs[1];
    if (S.once('pendolare_1')) {
      UI.say('pendolare', 'Mattina. Cappuccino, croissant, otto minuti e mi butto dal marciapiede se perdo il treno.', { talker: p });
      UI.say('ambrogio', 'Ti vedo qui ogni mattina.');
      UI.say('pendolare', 'Se non sei qui alle sei, le metropolitane ti uccidono di fretta. E di ritardi.', { talker: p });
    }
    UI.choose([
      {
        text: 'Come mai prendi sempre il treno?',
        go() {
          UI.say('ambrogio', 'Com\'è lavorare fuori e abitare qui?');
          UI.say('pendolare', 'È una vita divisa in brani. Venti minuti di treno, otto ore di ufficio, venti minuti di ritorno. E un weekend per vivere.', { talker: p });
          UI.say('pendolare', 'Un sindaco che capisse i pendolari farebbe una cosa: treni frequenti, puntuali, non affollati. Tutto il resto sono cazzate.', { talker: p });
          G.ENG.run([() => { if (S.once('pendolare_metro')) S.addConsenso(2); }]);
        }
      },
      {
        text: 'Mi firmi la lista?',
        go() {
          UI.say('pendolare', 'Lista di cosa?', { talker: p });
          UI.say('ambrogio', 'Mi candido a sindaco.');
          UI.say('pendolare', 'Ah. Se prometti i treni in orario, ti firmo adesso. Se firma con il sangue, meglio ancora.', { talker: p });
          G.ENG.run([() => { if (S.once('pendolare_firma')) S.addFirme(1); S.addConsenso(3); }]);
        }
      },
      { text: 'Buona corsa.', go() { UI.say('pendolare', 'Grazie. Spero di avere un sindaco che capisca cosa significa correre.', { talker: p }); } }
    ]);
  }
})(window);
