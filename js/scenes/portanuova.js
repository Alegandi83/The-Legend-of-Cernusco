/* Atto II — Porta Nuova, Milano. Il quartiere nuovo, grattacieli con le piante, startup, monopattini. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C, P = G.PAINT, S = G.STATE, UI = G.UI;

  const SKY_H = 110, PLAZA_Y = 130, LAWN_Y = 162;

  G.ENG.define({
    id: 'portanuova',
    name: 'Porta Nuova',
    w: 640,
    start: { x: 100, y: 188 },
    scale: { top: 160, bot: 192, min: 0.8, max: 1.12 },
    walk: [[16, 160, 608, 32]],

    paint(b) {
      // giorno pieno: cielo sereno, luminoso
      P.sky(b, 0, 0, 640, SKY_H, 'pomeriggio');

      // grattacieli di vetro con piante sui balconi (bosco verticale stilizzato)
      // torre 1: a sinistra, vetro con riflessi scuri e verdi
      PX.vgrad(b, 20, 40, 100, 90, [C.gray[5], C.gray[3]], { from: 0, to: 1 });
      // balconi con vegetazione ogni 15px
      for (let y = 50; y < 120; y += 15) {
        PX.hline(b, 20, 120, y, C.gray[2]);
        for (let x = 25; x < 115; x += 20) {
          PX.fillRect(b, x, y + 1, 12, 8, C.leaf[2]);
          PX.fillRect(b, x + 2, y + 3, 8, 4, C.leaf[1]);
        }
      }

      // torre 2: centro-sinistra, vetro più luminoso
      PX.vgrad(b, 130, 35, 95, 95, [C.gray[4], C.gray[2]], { from: 0, to: 1 });
      // balconi
      for (let y = 48; y < 125; y += 16) {
        PX.hline(b, 130, 225, y, C.gray[1]);
        for (let x = 138; x < 220; x += 22) {
          PX.fillRect(b, x, y + 1, 14, 8, C.leaf[1]);
          PX.fillRect(b, x + 3, y + 3, 8, 4, C.leaf[0]);
        }
      }

      // torre 3: centro, la più alta, con terrazze enormi
      PX.vgrad(b, 240, 25, 110, 105, [C.gray[5], C.gray[1]], { from: 0, to: 1 });
      for (let y = 40; y < 125; y += 18) {
        PX.hline(b, 240, 350, y, C.gray[2]);
        for (let x = 250; x < 345; x += 25) {
          PX.fillRect(b, x, y + 1, 18, 10, C.leaf[2]);
          PX.fillRect(b, x + 4, y + 3, 10, 5, C.leaf[1]);
        }
      }

      // torre 4: centro-destra
      PX.vgrad(b, 365, 42, 95, 88, [C.gray[4], C.gray[2]], { from: 0, to: 1 });
      for (let y = 55; y < 125; y += 16) {
        PX.hline(b, 365, 460, y, C.gray[1]);
        for (let x = 373; x < 453; x += 22) {
          PX.fillRect(b, x, y + 1, 14, 8, C.leaf[1]);
          PX.fillRect(b, x + 3, y + 3, 8, 4, C.leaf[0]);
        }
      }

      // torre 5: a destra
      PX.vgrad(b, 475, 48, 105, 82, [C.gray[3], C.gray[1]], { from: 0, to: 1 });
      for (let y = 60; y < 125; y += 15) {
        PX.hline(b, 475, 580, y, C.gray[2]);
        for (let x = 485; x < 570; x += 21) {
          PX.fillRect(b, x, y + 1, 13, 8, C.leaf[2]);
          PX.fillRect(b, x + 2, y + 3, 9, 4, C.leaf[1]);
        }
      }

      // piazza rialzata e scalinata (porfido geometrico)
      P.porphyry(b, 0, PLAZA_Y, 640, 32, 13);
      // scalinata (rettangoli per gradini)
      for (let i = 0; i < 6; i++) {
        const gy = PLAZA_Y - 6 - i * 5;
        PX.hline(b, 300, 340, gy, C.gray[3]);
      }

      // specchio d'acqua (rettangolo simple blu)
      PX.fillRect(b, 350, 108, 60, 20, C.water[2]);
      PX.hline(b, 350, 410, 108, C.water[1]);
      PX.hline(b, 350, 410, 128, C.water[3]);

      // prato geometrico «non calpestare» (verde staccato)
      P.grass(b, 480, LAWN_Y, 160, 30, 15);
      // cartello "non calpestare"
      G.FONT.draw(b, 'NON', 500, 169, C.red);
      PX.rect(b, 497, 167, 32, 10, C.red);

      // monopattini parcheggiati male (sagome diagonali, sparse)
      const scooterX = [120, 180, 420, 540];
      scooterX.forEach((sx, i) => {
        const angle = (i % 2) * 25 - 15; // piccolo angolo
        // tavola (semplice)
        PX.fillRect(b, sx, 155 + i, 28, 2, C.gray[2]);
        // ruote
        PX.circle(b, sx + 6, 158 + i, 2, C.night[2]);
        PX.circle(b, sx + 22, 158 + i, 2, C.night[2]);
      });

      // cantiere con gru (a destra, con elementi)
      // recinto
      PX.rect(b, 580, 90, 50, 70, C.red);
      PX.rect(b, 582, 92, 46, 66, C.yellow);
      // gru: braccio
      PX.hline(b, 600, 630, 92, C.gray[2]);
      // fune
      PX.vline(b, 630, 92, 160, C.gray[1]);
      // gancio
      PX.circle(b, 630, 160, 1, C.gray[2]);
      // torre della gru
      PX.fillRect(b, 598, 60, 6, 32, C.gray[1]);
      PX.vline(b, 598, 50, 60, C.gray[2]);
      PX.vline(b, 603, 50, 60, C.gray[2]);

      // gente che corre con lo smoothie (sagome dinamiche)
      // persona 1
      PX.fillRect(b, 200, 170, 2, 8, C.skin[0]);
      PX.fillRect(b, 198, 165, 6, 5, C.brick[2]);
      PX.fillRect(b, 190, 172, 8, 2, C.gray[3]);
      // persona 2
      PX.fillRect(b, 320, 173, 2, 7, C.skin[1]);
      PX.fillRect(b, 318, 168, 6, 5, C.brick[1]);
      PX.fillRect(b, 310, 175, 8, 2, C.gray[3]);

      // targa con nome di un fondo d'investimento (anonimamente satirico)
      G.FONT.draw(b, 'VENTURE', 350, 145, C.gray[4]);
      G.FONT.draw(b, 'CAPITAL', 345, 152, C.gray[4]);
      PX.rect(b, 340, 143, 50, 16, C.gray[3]);

      // piano di calpestio: asphalt duro con strisce pedonali da y=160 a y=216
      P.asphalt(b, 0, 160, 640, 56, 9, true);
      // strisce pedonali bianche (da sinistra a destra ogni 60px)
      for (let sx = 20; sx < 640; sx += 60) {
        PX.hline(b, sx, sx + 24, 175, C.white);
        PX.hline(b, sx, sx + 24, 180, C.white);
        PX.hline(b, sx, sx + 24, 185, C.white);
        PX.hline(b, sx, sx + 24, 190, C.white);
      }
    },

    props: [
      // piccioni che camminano fra i monopattini
      {
        back: true,
        draw: (b, t, cam) => {
          P.pigeon(b, 150 - cam + Math.round(Math.sin(t * 0.3) * 30), LAWN_Y - 10, t, 0);
        }
      },
      {
        back: true,
        draw: (b, t, cam) => {
          P.pigeon(b, 450 - cam + Math.round(Math.sin(t * 0.25 + 2) * 25), LAWN_Y - 8, t, 1);
        }
      },
      // gru che ruota il braccio (loop lento)
      {
        y: 100,
        draw(b, t, cam) {
          const angle = (t * 0.2) % Math.PI * 2;
          const swing = Math.round(Math.sin(angle) * 8);
          // braccio oscillante
          PX.hline(b, 600, 630 + swing, 92, C.gray[2]);
        }
      },
      // fune della gru che oscilla
      {
        y: 125,
        draw(b, t, cam) {
          const sway = Math.round(Math.sin(t * 0.4) * 2);
          PX.vline(b, 630 + sway, 92, 160, C.gray[1]);
        }
      },
      // gente che corre (loop di movimento)
      {
        y: 174,
        draw(b, t, cam) {
          const walk1 = Math.round(Math.sin(t * 0.5) * 3);
          const walk2 = Math.round(Math.sin(t * 0.4 + 1.5) * 3);
          // persona 1
          PX.fillRect(b, 200 + walk1, 170, 2, 8, C.skin[0]);
          PX.fillRect(b, 198 + walk1, 165, 6, 5, C.brick[2]);
          PX.fillRect(b, 190 + walk1, 172, 8, 2, C.gray[3]);
          // persona 2
          PX.fillRect(b, 320 + walk2, 173, 2, 7, C.skin[1]);
          PX.fillRect(b, 318 + walk2, 168, 6, 5, C.brick[1]);
          PX.fillRect(b, 310 + walk2, 175, 8, 2, C.gray[3]);
        }
      }
    ],

    npcs: [
      {
        id: 'kevin', x: 300, y: 185, dir: 'side', flip: true,
        label: 'Kevin', side: 'left',
        get char() { return G.CAST.kevin.sprite; },
        onLook() {
          UI.say('ambrogio', 'Kevin. Startupparo puro: lo riconosci dal linguaggio. Dice «scalabilità» come altri dicono «ciao». Per lui il consenso è un KPI.');
        },
        onTalk() { dlgKevin(); }
      },
      {
        id: 'vigilessa', x: 420, y: 188, dir: 'side', flip: false,
        label: 'la vigilessa',
        side: 'right',
        get char() { return G.CAST.vigilessa.sprite; },
        onLook() {
          UI.say('ambrogio', 'Una vigilessa. Forse per il cantiere, forse per i monopattini parcheggiati male. Forse solo per sorvegliarmi.');
        },
        onTalk() { dlgVigilessa(); }
      }
    ],

    hotspots: [
      {
        id: 'torre', x: 240, y: 25, w: 110, h: 105, label: 'una torre',
        walkTo: [295, 185],
        onLook() {
          UI.say('ambrogio', 'Grattacielo con le piante sui balconi. Chiamano «bosco verticale» quello che potrebbe essere semplice vanità con pothos.');
        },
        onUse() {
          UI.say('ambrogio', 'Non mi lasciano salire. Accesso esclusivamente a chi possiede startup o derivati.');
        }
      },
      {
        id: 'monopattini', x: 100, y: 150, w: 500, h: 25, label: 'monopattini parcheggiati male',
        walkTo: [300, 185],
        onLook() {
          UI.say('ambrogio', 'Monopattini stesi come vittime di una strage urbana, uno ancora acceso che buzz da solo, dimenticato da chi andava al meeting su Zoom.');
        },
        onUse() {
          UI.say('ambrogio', 'Pensarci di salirci sopra mentre parlo di consenso sarebbe ironico. E probabilmente illecito.');
        }
      },
      {
        id: 'cantiere', x: 580, y: 85, w: 55, h: 75, label: 'il cantiere e la gru',
        walkTo: [600, 185],
        onLook() {
          UI.say('ambrogio', 'Cantiere. La gru ruota ancora. Se chiedi quando finisce, nessuno ti sa dire. Se muore, almeno resta il cantiere: ricordo perpetuo che qualcosa doveva accadere.');
        },
        onUse() {
          UI.say('ambrogio', 'Il nastro è delimitato. Chi contesta i cantieri eterni passa per nimby.');
        }
      },
      {
        id: 'distributore', x: 290, y: 160, w: 50, h: 30, label: 'distributore di insalate',
        walkTo: [315, 190],
        onLook() {
          UI.say('ambrogio', 'Distributore automatico di insalate. «Fresche al 90%» dice l\'etichetta. L\'altro 10% è speranza.');
        },
        onUse() {
          UI.say('ambrogio', 'Non ho soldi per test empirici sulla salutezza urbana.');
        }
      },
      {
        id: 'prato', x: 480, y: 160, w: 160, h: 32, label: 'il prato «non calpestare»',
        walkTo: [540, 185],
        onLook() {
          UI.say('ambrogio', 'Prato geometrico, recintato dal nulla, legittimità sospesa in un cartello rosso. Qui il verde è promessa, non diritto di calpestio.');
        },
        onUse() {
          UI.say('ambrogio', 'Se lo calpesto, divento un vandalo di spazi pubblici semi-privati. Se non lo calpesto, passo per uno che rispetta i codici: tragico.');
        }
      },
      {
        id: 'targa', x: 340, y: 140, w: 50, h: 20, label: 'targa di un fondo d\'investimento',
        walkTo: [365, 190],
        onLook() {
          UI.say('ambrogio', 'Targa: un nome di fondo d\'investimento. Non il padrone del luogo, solo chi lo possiede finanziariamente. Sottile differenza nel capitalismo urbano.');
        },
        onUse() {
          UI.say('ambrogio', 'Limare il nome dall\'ottone sarebbe un gesto, non una soluzione.');
        }
      },
      {
        id: 'acqua', x: 350, y: 105, w: 60, h: 25, label: 'lo specchio d\'acqua',
        walkTo: [380, 185],
        onLook() {
          UI.say('ambrogio', 'Stagno artificiale in una piazza rialzata. Bella idea, ma fredda. Niente papere, niente vita: solo effetto.');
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
      if (S.once('portanuova_intro')) dlgIntro();
      else if (S.has('portanuova_intro_seen') && !S.has('end_portanuova')) {
        UI.say('ambrogio', 'Kevin controlla questa piazza come fosse un ecosistema. Mi servono metriche per parlargli.');
      }
    }
  });

  /* ---------------------------------------------------------------- dialoghi */

  function dlgIntro() {
    S.set('portanuova_intro_seen');
    UI.say('narratore', 'Porta Nuova, giorno pieno. Grattacieli di vetro, piante sui balconi, monopattini abbandonati.');
    UI.say('kevin', 'Eyyy, ciao! Cos\'è, stai pitchando una startup?', { talker: G.ENG.scene.npcs[0] });
    UI.say('ambrogio', 'Stavo pensando più a una campagna civica, ma in un certo senso...');
    UI.say('kevin', 'Perfetto. Allora parliamo di metriche.', { talker: G.ENG.scene.npcs[0] });
  }

  function dlgKevin() {
    const k = G.ENG.scene.npcs[0];

    if (S.has('end_portanuova')) {
      UI.say('kevin', 'Sei veramente interessante. Serie A nel fundraising urbano.', { talker: k });
      return;
    }

    UI.choose([
      {
        text: 'Parlare di KPI del consenso. «Target engagement 75%».',
        go() {
          UI.say('ambrogio', 'Il mio KPI è semplice: engagement del consenso al 75%. Net promoter score nel quartiere, gamification della firma.');
          UI.say('kevin', 'Ohhh! Adoro! Allora stai tokenizzando il consenso? Chi sono gli stakeholder? Qual è il tuo TAM?', { talker: k });
          UI.say('ambrogio', 'Il TAM... il totale addressable market è Milano intera, ma il SAM iniziale è questo quartiere. Versione MVP.');
          UI.say('kevin', 'Yeeees! Scaling thinking. Mi piaci. Con te si scala. Dentro.', { talker: k });
          G.ENG.run([() => {
            S.set('end_portanuova');
            S.addConsenso(12);
          }]);
          UI.say('narratore', 'Ho detto quattro corbellerie con tono serio e sono dentro il giro che conta.');
        }
      },
      {
        text: 'Rifiutare di parlare di metriche. «Qui non tutto si misura».',
        go() {
          UI.say('ambrogio', 'Non mi piace ridurre tutto a numeri. Il consenso non è un KPI, è fiducia. La gente non è un bucket di CSV.');
          UI.say('kevin', 'Ohhh wow, sei... vintage. Analogico. Mamma che fascino.', { talker: k });
          UI.say('ambrogio', 'Suona come un insulto in tre lingue.');
          UI.say('kevin', 'No no, è complimento. Siamo ossessionati dal data che ci siamo dimenticati della magia del caos. Tu sei il caos. Dentro.', { talker: k });
          G.ENG.run([() => {
            S.set('end_portanuova');
            S.addConsenso(6);
          }]);
          UI.say('narratore', 'Ha apprezzato il mio rifiuto di monetizzare come atto di ribellione. La modernità non ha coerenza.');
        }
      },
      {
        text: 'Rubare il linguaggio di Kevin. «Blockchain per la tracciabilità del voto».',
        go() {
          UI.say('ambrogio', 'Stavo pensando: blockchain per la tracciabilità immutabile del consenso. Smart contract fra me e l\'elettore, decentralizzato.');
          UI.say('kevin', 'WAIT WAIT WAIT. Sì, ma la gas fee? Chi paga l\'infrastruttura? Tokenomics?', { talker: k });
          UI.say('ambrogio', 'Ehh... monete locali? Cernusco coin? Minted al momento della firma?');
          UI.say('kevin', 'Perfetto. Stai pensando come un visionario che non sa cosa dice. Geniale. Dentro, ma mi devi portare il whitepaper.', { talker: k });
          G.ENG.run([() => {
            S.set('end_portanuova');
            S.addConsenso(-5);
          }]);
          UI.say('narratore', 'Ho promesso una cosa che non esiste. Mi sia di lezione: in politica, il bluff costoso è il più costoso.');
        }
      }
    ]);
  }

  function dlgVigilessa() {
    if (S.has('end_portanuova')) {
      UI.say('vigilessa', 'Stai dentro la piazza. Perlomeno uno che sa dove sta il potere.', { talker: G.ENG.scene.npcs[1] });
      return;
    }

    UI.say('vigilessa', 'Bella campagna. Ma qui, le regole sono altre.', { talker: G.ENG.scene.npcs[1] });
    UI.say('ambrogio', 'Quali?');
    UI.say('vigilessa', 'Quelle che non sono scritte. E se non le conosci, non le infrangi.', { talker: G.ENG.scene.npcs[1] });
  }
})(window);
