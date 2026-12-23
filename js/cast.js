/* Personaggi: aspetto parametrico, nome, colore del nome. Sprite e ritratti creati una volta sola. */
(function (G) {
  'use strict';
  const C = G.PAL.C;

  const LOOKS = {
    ambrogio: {
      name: 'Ambrogio', color: C.sky[0],
      skin: C.skin[0], hair: C.brick[4], hairStyle: 'ciuffo',
      shirt: C.sky[2], pants: C.night[3]
    },
    gianna: {
      name: 'signora Gianna', color: C.pink,
      skin: C.skin[1], hair: C.gray[1], hairStyle: 'riccio',
      shirt: C.violet, pants: C.night[2], glasses: true
    },
    tonino: {
      name: 'Tonino', color: C.warm[1],
      skin: C.skin[2], hair: C.gray[2], hairStyle: 'calvo',
      shirt: C.white, pants: C.night[4], beard: C.gray[2]
    },
    brambilla: {
      name: 'assessore Brambilla', color: C.yellow,
      skin: C.skin[1], hair: C.gray[2], hairStyle: 'corti',
      shirt: C.white, pants: C.night[2], jacket: C.night[3], tie: C.red,
      prop: 'valigetta'
    },
    ciclista: {
      name: 'il ciclista', color: C.leaf[1],
      skin: C.skin[1], hair: C.brick[3], hairStyle: 'corti',
      shirt: C.leaf[2], pants: C.night[4], hat: 'casco', hatCol: C.white
    },
    pendolare: {
      name: 'il pendolare', color: C.gray[2],
      skin: C.skin[2], hair: C.night[4], hairStyle: 'corti',
      shirt: C.gray[3], pants: C.night[3], prop: 'valigetta', glasses: true
    },
    jessica: {
      name: 'Jessica', color: C.pink,
      skin: C.skin[0], hair: C.yellow, hairStyle: 'lunghi',
      shirt: C.pink, pants: C.white, prop: 'selfie'
    },
    pierre: {
      name: 'Pierre il PR', color: C.violet,
      skin: C.skin[1], hair: C.night[4], hairStyle: 'coda',
      shirt: C.night[2], pants: C.night[1], jacket: C.violet, prop: 'spritz'
    },
    kevin: {
      name: 'Kevin', color: C.metro,
      skin: C.skin[1], hair: C.brick[2], hairStyle: 'corti',
      shirt: C.gray[4], pants: C.night[3], glasses: true, prop: 'cartellina'
    },
    ultras: {
      name: 'il tifoso', color: C.red,
      skin: C.skin[1], hair: C.night[4], hairStyle: 'calvo',
      shirt: C.red, pants: C.night[2], beard: C.night[4]
    },
    usciere: {
      name: 'l’usciere', color: C.stone[1],
      skin: C.skin[2], hair: C.gray[1], hairStyle: 'corti',
      shirt: C.white, pants: C.night[1], jacket: C.night[1], tie: C.night[3]
    },
    vecchio: {
      name: 'il Grande Vecchio', color: C.stone[0],
      skin: C.skin[2], hair: C.white, hairStyle: 'corti',
      shirt: C.white, pants: C.night[1], jacket: C.night[2], tie: C.violet,
      glasses: true
    },
    parroco: {
      name: 'don Attilio', color: C.stone[0],
      skin: C.skin[1], hair: C.gray[2], hairStyle: 'calvo',
      shirt: C.night[2], pants: C.night[1]
    },
    vigilessa: {
      name: 'la vigilessa', color: C.sky[1],
      skin: C.skin[1], hair: C.night[4], hairStyle: 'coda',
      shirt: C.sky[4], pants: C.night[2], hat: 'casco', hatCol: C.sky[4]
    }
  };

  const CAST = {};
  Object.keys(LOOKS).forEach((k) => {
    const l = LOOKS[k];
    CAST[k] = {
      id: k, name: l.name, color: l.color, look: l,
      get sprite() { if (!this._s) this._s = G.SPR.makeChar(l); return this._s; },
      get portrait() { if (!this._p) this._p = G.SPR.makePortrait(l); return this._p; }
    };
  });

  // il narratore non ha ritratto
  CAST.narratore = { id: 'narratore', name: null, color: C.stone[2], portrait: null };
  CAST.voce = { id: 'voce', name: null, color: C.gray[2], portrait: null };

  G.CAST = CAST;
  G.LOOKS = LOOKS;
})(window);
