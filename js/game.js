/* Avvio, progressione degli atti, mappa della metropolitana. */
(function (G) {
  'use strict';
  const S = G.STATE, UI = G.UI, ENG = G.ENG;

  const iconCache = {};

  const GAME = {
    endTitle: '', endText: [],

    icon(id) {
      const it = G.ITEMS[id];
      if (!it) return null;
      if (!iconCache[id]) iconCache[id] = G.SPR.makeIcon(it.icon);
      return iconCache[id];
    },

    boot(canvas) {
      ENG.init(canvas);
      ENG.player.char = G.CAST.ambrogio.sprite;
      UI.screen = 'title';
      ENG.scene = ENG.scenes.martesana;
      if (!ENG.scene._bg) { ENG.scene._bg = G.PX.create(ENG.scene.w, ENG.VH, G.PAL.C.night[1]); ENG.scene.paint(ENG.scene._bg, G.PX, G.PAL.C); }
      ENG.cam = 0;
      ENG.start();
    },

    begin(resume) {
      if (resume && S.load()) {
        this.refreshLook();
        ENG.go(S.scene);
        UI.toast('Partita ripresa');
      } else {
        S.reset();
        ENG.go('martesana');
      }
    },

    restart() { S.reset(); this.refreshLook(); ENG.go('martesana'); },

    /** l'aspetto di Ambrogio cambia con la carriera */
    refreshLook() {
      const look = Object.assign({}, G.LOOKS.ambrogio);
      if (S.atto >= 2) { look.jacket = G.PAL.C.night[3]; look.tie = G.PAL.C.red; }
      if (S.atto >= 3) { look.jacket = G.PAL.C.night[2]; look.tie = G.PAL.C.violet; look.hairStyle = 'corti'; }
      if (S.has('fascia_indossata')) look.sash = true;
      const c = G.CAST.ambrogio;
      c.look = look; c._s = G.SPR.makeChar(look); c._p = G.SPR.makePortrait(look);
      ENG.player.char = c._s;
    },

    /* --------------------------------------------------------- passaggi */
    attoDue() {
      G.AUDIO.fanfare();
      S.atto = 2; S.set('metro'); S.give('tessera'); this.refreshLook();
      UI.say('narratore', '— TRE SETTIMANE DOPO —');
      UI.say('narratore', 'Alle comunali la lista «Cernusco Avanti» prende il 7,4%. Non basta per vincere, ma basta per essere decisivi.');
      UI.say('narratore', 'In cambio dell’appoggio, Ambrogio ottiene una delega. La delega al Decoro Urbano e Verde Pubblico.');
      UI.say('ambrogio', 'Assessore. Al decoro. Vuol dire foglie e cassonetti, ma sulla carta intestata c’è scritto «assessore».');
      UI.say('ambrogio', 'E soprattutto: adesso ho una tessera della metro e una fascia tricolore. Milano è a venticinque minuti.');
      G.ENG.run([() => { S.give('fascia'); UI.toast('Atto II · la metro è sbloccata (tasto M)'); S.save(); }]);
    },

    attoTre() {
      G.AUDIO.fanfare();
      S.atto = 3; this.refreshLook();
      UI.say('narratore', '— UN ANNO DOPO —');
      UI.say('narratore', 'Il partito si accorge di lui nel modo in cui i partiti si accorgono di qualcuno: per sottrazione.');
      UI.say('ambrogio', 'Due consiglieri indagati, uno trasferito a Bruxelles e il capolista che dà forfait. Resto io.');
      UI.say('ambrogio', 'Candidato sindaco di Milano. Di Milano. Io, che fino a ieri litigavo per le foglie dell’alzaia.');
      G.ENG.run([() => { UI.toast('Atto III · la città è tua, forse'); S.save(); }]);
    },

    finale(tipo) {
      S.atto = 3;
      if (tipo === 'trionfo') {
        this.endTitle = 'SINDACO';
        this.endText = [
          'Ambrogio Bussola vince con il 51,2%.',
          'Il primo atto da sindaco: completare la ciclabile',
          'della Martesana. Fine lavori: primavera.',
          '',
          'Non dice di quale anno.',
          '',
          'Consenso finale: ' + S.consenso + '/100'
        ];
      } else if (tipo === 'ballottaggio') {
        this.endTitle = 'AL BALLOTTAGGIO',
        this.endText = [
          'Ambrogio arriva secondo per ottocento voti.',
          'Il partito gli offre un posto in giunta:',
          'delega al Decoro Urbano.',
          '',
          'Di nuovo le foglie. Ma a Milano.',
          '',
          'Consenso finale: ' + S.consenso + '/100'
        ];
      } else {
        this.endTitle = 'TORNA A CERNUSCO';
        this.endText = [
          'Il 2,8%. Il gazebo resta in cantina.',
          'La signora Gianna gli offre un caffè e una frase:',
          '«Glielo avevo detto che poi vi passa».',
          '',
          'Sull’alzaia, però, le foglie ora le raccolgono.',
          '',
          'Consenso finale: ' + S.consenso + '/100'
        ];
      }
      UI.screen = 'end';
      S.save();
    },

    /* ------------------------------------------------------------ mappa */
    mapNodes() {
      const atto2 = S.atto >= 2;
      const atto3 = S.atto >= 3;
      const L = [
        { scene: 'martesana', label: 'Alzaia', at: { x: 96, y: 188 }, dir: 'right' },
        { scene: 'piazza', label: 'Piazza del Municipio', at: { x: 60, y: 190 }, dir: 'right' },
        { scene: 'bar', label: 'Bar dello Sport', at: { x: 150, y: 190 }, dir: 'left' },
        { scene: 'villa', label: 'Parco della Villa', at: { x: 60, y: 190 }, dir: 'right' },
        { scene: 'centrale', label: 'Centrale', at: { x: 60, y: 192 }, dir: 'right', locked: !atto2, lockMsg: 'Prima le firme, poi Milano.' },
        { scene: 'duomo', label: 'Duomo', at: { x: 70, y: 194 }, dir: 'right', locked: !atto2, lockMsg: 'Prima le firme, poi Milano.' },
        { scene: 'galleria', label: 'Galleria', at: { x: 60, y: 192 }, dir: 'right', locked: !atto2, lockMsg: 'Prima le firme, poi Milano.' },
        { scene: 'navigli', label: 'Navigli', at: { x: 60, y: 192 }, dir: 'right', locked: !atto2, lockMsg: 'Prima le firme, poi Milano.' },
        { scene: 'portanuova', label: 'Porta Nuova', at: { x: 60, y: 192 }, dir: 'right', locked: !atto2, lockMsg: 'Prima le firme, poi Milano.' },
        { scene: 'sansiro', label: 'Stadio', at: { x: 60, y: 194 }, dir: 'right', locked: !atto2, lockMsg: 'Prima le firme, poi Milano.' },
        { scene: 'marino', label: 'Palazzo Marino', at: { x: 60, y: 192 }, dir: 'right', locked: !atto3, lockMsg: 'Da lì non si entra senza essere candidati.' }
      ].filter((n) => ENG.scenes[n.scene]);

      const n = L.length;
      const span = 384 - 56;
      L.forEach((node, i) => {
        node.x = 28 + Math.round((span * i) / Math.max(1, n - 1));
        node.y = (i % 2) ? 136 : 96;
      });
      return L;
    }
  };

  G.GAME = GAME;

  window.addEventListener('load', () => {
    GAME.boot(document.getElementById('schermo'));

    // «gioca così com'è»: si toglie l'invito a girare il telefono e si rimisura il canvas
    const comunque = document.getElementById('comunque');
    if (comunque) {
      comunque.addEventListener('click', () => {
        document.body.classList.add('comunque');
        ENG._resize();
      });
    }
  });
})(window);
