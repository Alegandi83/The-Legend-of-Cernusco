/* Personaggi parametrici 18x32 + ritratti 36x36 + icone 16x16, tutto disegnato da codice. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C;

  const W = 18, H = 32;

  function shade(c, n) { return PX.shift(c, n); }

  /* ---------------------------------------------------------------- capelli */
  function hair(b, style, col, dir, hx, hy) {
    const d = shade(col, -1), l = shade(col, 1);
    const top = hy - 1;
    if (style === 'calvo') {
      PX.fillRect(b, hx + 1, top + 1, 6, 1, d);
      return;
    }
    // calotta comune
    PX.fillRect(b, hx, top, 8, 2, col);
    PX.set(b, hx, top + 1, d); PX.set(b, hx + 7, top + 1, d);
    PX.fillRect(b, hx + 1, top - 1, 6, 1, col);
    PX.fillRect(b, hx + 2, top - 1, 3, 1, l);

    if (style === 'ciuffo') {
      PX.fillRect(b, hx + 4, top - 2, 3, 1, col);
      PX.set(b, hx + 6, top - 1, l);
      if (dir !== 'up') PX.fillRect(b, hx + 1, top + 2, 2, 1, col);
    } else if (style === 'corti') {
      PX.fillRect(b, hx, top + 2, 1, 2, d);
      PX.fillRect(b, hx + 7, top + 2, 1, 2, d);
    } else if (style === 'coda') {
      PX.fillRect(b, hx - 1, top + 1, 1, 5, col);
      PX.fillRect(b, hx - 2, top + 3, 1, 3, d);
      PX.fillRect(b, hx + 7, top + 2, 1, 2, d);
    } else if (style === 'lunghi') {
      PX.fillRect(b, hx - 1, top + 1, 1, 7, col);
      PX.fillRect(b, hx + 8, top + 1, 1, 7, col);
      PX.fillRect(b, hx - 1, top + 6, 1, 2, d);
      PX.fillRect(b, hx + 8, top + 6, 1, 2, d);
    } else if (style === 'riccio') {
      PX.fillRect(b, hx - 1, top, 10, 3, col);
      PX.set(b, hx - 1, top, 0); PX.set(b, hx + 8, top, 0);
      PX.set(b, hx + 1, top - 1, col); PX.set(b, hx + 4, top - 2, col); PX.set(b, hx + 6, top - 1, col);
      PX.fillRect(b, hx - 1, top + 3, 1, 2, d); PX.fillRect(b, hx + 8, top + 3, 1, 2, d);
    }
  }

  /* ---------------------------------------------------------------- testa */
  function head(b, o, dir, hy) {
    const sk = o.skin, skd = shade(sk, -1), skl = shade(sk, 1);
    const hx = 5;
    // collo
    PX.fillRect(b, 8, hy + 9, 2, 2, skd);
    // cranio
    PX.fillRect(b, hx, hy, 8, 9, sk);
    PX.set(b, hx, hy, 0); PX.set(b, hx + 7, hy, 0);
    PX.set(b, hx, hy + 8, 0); PX.set(b, hx + 7, hy + 8, 0);
    // luce dall'alto a sinistra
    PX.fillRect(b, hx + 1, hy + 1, 3, 2, skl);
    PX.fillRect(b, hx + 6, hy + 3, 1, 4, skd);

    if (dir === 'up') {
      hair(b, o.hairStyle, o.hair, dir, hx, hy);
      PX.fillRect(b, hx, hy + 2, 8, 5, o.hair);
      return;
    }
    if (dir === 'side') {
      PX.set(b, hx + 5, hy + 4, C.black);          // occhio
      PX.set(b, hx + 7, hy + 5, skd);               // naso
      PX.fillRect(b, hx + 4, hy + 7, 2, 1, shade(sk, -2)); // bocca
      if (o.beard) PX.fillRect(b, hx + 3, hy + 6, 4, 3, o.beard);
    } else {
      PX.set(b, hx + 2, hy + 4, C.black);
      PX.set(b, hx + 5, hy + 4, C.black);
      PX.set(b, hx + 3, hy + 6, skd);
      PX.fillRect(b, hx + 2, hy + 7, 4, 1, shade(sk, -2));
      if (o.beard) { PX.fillRect(b, hx + 1, hy + 6, 6, 3, o.beard); PX.fillRect(b, hx + 2, hy + 7, 4, 1, shade(o.beard, -1)); }
    }
    hair(b, o.hairStyle, o.hair, dir, hx, hy);

    if (o.glasses) {
      const g = C.gray[1];
      if (dir === 'side') { PX.fillRect(b, hx + 4, hy + 3, 3, 3, 0); PX.rect(b, hx + 4, hy + 3, 3, 3, g); }
      else {
        PX.rect(b, hx + 1, hy + 3, 3, 3, g); PX.rect(b, hx + 4, hy + 3, 3, 3, g);
        PX.set(b, hx + 2, hy + 4, C.black); PX.set(b, hx + 5, hy + 4, C.black);
      }
    }
    if (o.hat === 'coppola') {
      PX.fillRect(b, hx - 1, hy - 1, 10, 2, o.hatCol || C.gray[3]);
      PX.fillRect(b, hx + 5, hy + 1, 4, 1, shade(o.hatCol || C.gray[3], -1));
    } else if (o.hat === 'casco') {
      PX.fillRect(b, hx - 1, hy - 2, 10, 4, o.hatCol || C.white);
      PX.fillRect(b, hx - 1, hy + 2, 2, 1, shade(o.hatCol || C.white, -1));
    }
  }

  /* ---------------------------------------------------------------- corpo */
  function body(b, o, dir, frame) {
    const sh = o.shirt, shd = shade(sh, -1), shl = shade(sh, 1);
    const pa = o.pants, pad = shade(pa, -1);
    const sk = o.skin;
    const bob = (frame === 1 || frame === 3) ? 1 : 0;
    const hy = 2 + bob;
    const ty = 12 + bob;   // torso
    const ly = 22 + bob;   // gambe

    // gambe: 4 fasi di passo
    const swing = [0, 1, 0, -1][frame];
    if (dir === 'side') {
      PX.fillRect(b, 7 + swing, ly, 3, 8, pa);
      PX.fillRect(b, 8 - swing, ly, 3, 8, pad);
      PX.fillRect(b, 6 + swing, ly + 8, 4, 2, C.gray[4]);
      PX.fillRect(b, 8 - swing, ly + 8, 4, 2, shade(C.gray[4], -1));
    } else {
      PX.fillRect(b, 6, ly, 3, 8 - Math.abs(swing), pa);
      PX.fillRect(b, 9, ly, 3, 8 - Math.abs(swing), pad);
      PX.fillRect(b, 5, ly + 8 - Math.abs(swing), 4, 2, C.gray[4]);
      PX.fillRect(b, 9, ly + 8 - Math.abs(swing), 4, 2, shade(C.gray[4], -1));
    }

    // busto
    PX.fillRect(b, 5, ty, 8, 10, sh);
    PX.fillRect(b, 5, ty, 2, 10, shl);
    PX.fillRect(b, 11, ty, 2, 10, shd);
    if (o.jacket) {
      const jk = o.jacket, jkd = shade(jk, -1);
      PX.fillRect(b, 4, ty, 3, 11, jk);
      PX.fillRect(b, 11, ty, 3, 11, jkd);
      PX.fillRect(b, 4, ty, 10, 1, jk);
      if (o.tie) { PX.fillRect(b, 8, ty + 1, 2, 5, o.tie); PX.set(b, 8, ty + 6, shade(o.tie, -1)); }
    }

    // braccia
    const aSw = [1, 0, -1, 0][frame];
    if (dir === 'side') {
      PX.fillRect(b, 8, ty + 1, 3, 6, o.jacket ? shade(o.jacket, -1) : shd);
      PX.fillRect(b, 8, ty + 7 + aSw, 3, 2, sk);
    } else {
      PX.fillRect(b, 3, ty + 1 + aSw, 2, 7, o.jacket || sh);
      PX.fillRect(b, 13, ty + 1 - aSw, 2, 7, o.jacket ? shade(o.jacket, -1) : shd);
      PX.fillRect(b, 3, ty + 8 + aSw, 2, 2, sk);
      PX.fillRect(b, 13, ty + 8 - aSw, 2, 2, sk);
    }

    head(b, o, dir, hy);

    // accessori tenuti in mano
    if (o.prop === 'valigetta') {
      PX.fillRect(b, 13, ty + 9 - aSw, 5, 4, C.brick[3]);
      PX.fillRect(b, 13, ty + 9 - aSw, 5, 1, C.brick[2]);
      PX.set(b, 15, ty + 8 - aSw, C.gray[4]);
    } else if (o.prop === 'cartellina') {
      PX.fillRect(b, 2, ty + 5 + aSw, 4, 6, C.yellow);
      PX.fillRect(b, 3, ty + 7 + aSw, 2, 1, C.gray[3]);
    } else if (o.prop === 'spritz') {
      PX.fillRect(b, 14, ty + 6 - aSw, 3, 3, C.warm[2]);
      PX.set(b, 15, ty + 9 - aSw, C.gray[1]);
    } else if (o.prop === 'megafono') {
      PX.fillRect(b, 13, ty + 5 - aSw, 2, 3, C.gray[2]);
      PX.poly(b, [[15, ty + 3 - aSw], [17, ty + 2 - aSw], [17, ty + 10 - aSw], [15, ty + 9 - aSw]], C.red);
    }
    if (o.sash) { // fascia tricolore
      PX.line(b, 5, ty + 2, 12, ty + 8, C.leaf[3]);
      PX.line(b, 6, ty + 2, 13, ty + 8, C.white);
      PX.line(b, 7, ty + 2, 14, ty + 8, C.red);
    }
  }

  function charFrame(o, dir, frame) {
    const b = PX.create(W, H);
    body(b, o, dir, frame);
    PX.outline(b, C.night[0]);
    return b;
  }

  /** set completo di animazioni per un personaggio */
  function makeChar(o) {
    const opts = Object.assign({
      skin: C.skin[0], hair: C.brick[4], hairStyle: 'ciuffo',
      shirt: C.sky[3], pants: C.night[3]
    }, o);
    const set = { opts };
    ['down', 'side', 'up'].forEach((dir) => {
      set[dir] = [0, 1, 2, 3].map((f) => charFrame(opts, dir, f));
      set[dir + 'Idle'] = charFrame(opts, dir, 0);
    });
    return set;
  }

  /* ---------------------------------------------------------------- ritratto */
  function makePortrait(o) {
    const b = PX.create(40, 40);
    const sk = o.skin || C.skin[0], skd = shade(sk, -1), skl = shade(sk, 1);
    // sfondo a vignetta
    PX.fillRect(b, 0, 0, 40, 40, C.night[2]);
    PX.ellipse(b, 20, 22, 19, 19, C.night[3]);
    // spalle
    PX.fillRect(b, 4, 32, 32, 8, o.jacket || o.shirt || C.sky[3]);
    PX.fillRect(b, 4, 32, 32, 1, shade(o.jacket || o.shirt || C.sky[3], 1));
    if (o.tie) PX.fillRect(b, 18, 33, 4, 7, o.tie);
    // collo e volto
    PX.fillRect(b, 16, 28, 8, 5, skd);
    PX.fillRect(b, 10, 8, 20, 22, sk);
    PX.fillRect(b, 10, 8, 3, 3, 0); PX.fillRect(b, 27, 8, 3, 3, 0);
    PX.fillRect(b, 10, 27, 2, 3, 0); PX.fillRect(b, 28, 27, 2, 3, 0);
    PX.fillRect(b, 12, 10, 7, 6, skl);
    PX.fillRect(b, 26, 14, 3, 12, skd);
    // occhi
    PX.fillRect(b, 14, 18, 4, 3, C.white); PX.fillRect(b, 22, 18, 4, 3, C.white);
    PX.fillRect(b, 15, 19, 2, 2, C.night[1]); PX.fillRect(b, 23, 19, 2, 2, C.night[1]);
    PX.fillRect(b, 14, 16, 4, 1, shade(o.hair || C.brick[4], -1));
    PX.fillRect(b, 22, 16, 4, 1, shade(o.hair || C.brick[4], -1));
    // naso e bocca
    PX.fillRect(b, 19, 20, 2, 4, skd);
    PX.fillRect(b, 17, 26, 6, 1, shade(sk, -2));
    if (o.beard) { PX.fillRect(b, 13, 24, 14, 6, o.beard); PX.fillRect(b, 17, 26, 6, 1, shade(o.beard, -2)); }
    // capelli
    const hc = o.hair || C.brick[4];
    if (o.hairStyle !== 'calvo') {
      PX.fillRect(b, 9, 5, 22, 6, hc);
      PX.fillRect(b, 11, 3, 18, 3, hc);
      PX.fillRect(b, 13, 4, 8, 2, shade(hc, 1));
      if (o.hairStyle === 'ciuffo') PX.fillRect(b, 20, 1, 8, 3, hc);
      if (o.hairStyle === 'lunghi' || o.hairStyle === 'coda') { PX.fillRect(b, 7, 8, 3, 18, hc); PX.fillRect(b, 30, 8, 3, 18, hc); }
      if (o.hairStyle === 'riccio') { PX.fillRect(b, 6, 4, 28, 7, hc); PX.circle(b, 8, 8, 3, hc); PX.circle(b, 32, 8, 3, hc); }
    } else {
      PX.fillRect(b, 11, 7, 18, 2, skl);
    }
    if (o.glasses) {
      PX.rect(b, 13, 17, 6, 5, C.gray[1]); PX.rect(b, 21, 17, 6, 5, C.gray[1]);
      PX.hline(b, 19, 20, 19, C.gray[1]);
    }
    if (o.hat === 'coppola') { PX.fillRect(b, 7, 2, 26, 5, o.hatCol || C.gray[3]); PX.fillRect(b, 26, 6, 8, 2, shade(o.hatCol || C.gray[3], -1)); }
    PX.outline(b, C.night[0]);
    return b;
  }

  /* ---------------------------------------------------------------- icone */
  const ICONS = {
    modulo(b) {
      PX.fillRect(b, 3, 1, 10, 14, C.stone[0]);
      PX.fillRect(b, 3, 1, 10, 1, C.stone[1]);
      for (let i = 0; i < 5; i++) PX.hline(b, 5, 11, 4 + i * 2, C.gray[2]);
      PX.fillRect(b, 9, 11, 4, 3, C.red);
    },
    penna(b) {
      PX.line(b, 3, 13, 11, 3, C.sky[4]);
      PX.line(b, 4, 13, 12, 3, C.sky[3]);
      PX.fillRect(b, 11, 2, 3, 3, C.yellow);
      PX.set(b, 3, 14, C.night[1]);
    },
    gazebo(b) {
      PX.poly(b, [[8, 1], [15, 7], [1, 7]], C.yellow);
      PX.poly(b, [[8, 2], [13, 7], [8, 7]], shade(C.yellow, -1));
      PX.vline(b, 2, 7, 14, C.gray[3]); PX.vline(b, 13, 7, 14, C.gray[3]);
      PX.hline(b, 2, 13, 8, shade(C.yellow, -1));
    },
    firme(b) {
      PX.fillRect(b, 2, 2, 11, 12, C.stone[0]);
      PX.fillRect(b, 4, 1, 11, 12, C.white);
      for (let i = 0; i < 4; i++) PX.hline(b, 6, 12, 4 + i * 2, C.sky[4]);
      PX.line(b, 6, 11, 12, 11, C.night[2]);
    },
    fascia(b) {
      PX.poly(b, [[2, 2], [6, 2], [14, 13], [10, 13]], C.leaf[3]);
      PX.poly(b, [[4, 2], [8, 2], [16, 13], [12, 13]], C.white);
      PX.poly(b, [[6, 2], [9, 2], [17, 13], [14, 13]], C.red);
      PX.circle(b, 9, 10, 2, C.yellow);
    },
    chiavi(b) {
      PX.circle(b, 5, 5, 3, C.yellow);
      PX.circle(b, 5, 5, 1, 0);
      PX.line(b, 7, 7, 13, 13, C.yellow);
      PX.hline(b, 10, 12, 13, C.yellow);
      PX.hline(b, 9, 11, 11, C.yellow);
    },
    selfie(b) {
      PX.fillRect(b, 4, 2, 8, 12, C.gray[4]);
      PX.fillRect(b, 5, 4, 6, 8, C.sky[1]);
      PX.poly(b, [[8, 6], [11, 11], [5, 11]], C.stone[1]);
      PX.set(b, 8, 13, C.gray[2]);
    },
    spritz(b) {
      PX.poly(b, [[3, 2], [13, 2], [8, 9]], C.warm[2]);
      PX.fillRect(b, 3, 2, 11, 2, C.warm[0]);
      PX.vline(b, 8, 9, 13, C.gray[2]);
      PX.hline(b, 5, 11, 14, C.gray[2]);
      PX.circle(b, 11, 3, 1, C.leaf[2]);
    },
    volantini(b) {
      PX.fillRect(b, 1, 4, 10, 11, C.white);
      PX.fillRect(b, 3, 2, 10, 11, C.stone[0]);
      PX.fillRect(b, 5, 1, 10, 11, C.white);
      PX.fillRect(b, 7, 3, 6, 2, C.red);
      for (let i = 0; i < 3; i++) PX.hline(b, 7, 12, 6 + i * 2, C.gray[2]);
    },
    tessera(b) {
      PX.fillRect(b, 1, 4, 14, 9, C.metro);
      PX.fillRect(b, 1, 4, 14, 2, shade(C.metro, 1));
      PX.fillRect(b, 3, 8, 5, 3, C.white);
      PX.hline(b, 9, 13, 9, C.white);
    },
    panettone(b) {
      PX.fillRect(b, 3, 6, 10, 8, C.brick[1]);
      PX.ellipse(b, 8, 6, 6, 3, C.brick[0]);
      PX.ellipse(b, 8, 5, 4, 2, C.warm[0]);
      PX.fillRect(b, 3, 12, 10, 2, C.brick[3]);
      PX.set(b, 6, 5, C.brick[4]); PX.set(b, 10, 6, C.brick[4]);
    }
  };

  function makeIcon(name) {
    const b = PX.create(16, 16);
    if (ICONS[name]) ICONS[name](b);
    PX.outline(b, C.night[0]);
    return b;
  }

  G.SPR = { W, H, makeChar, makePortrait, makeIcon, ICONS };
})(window);
