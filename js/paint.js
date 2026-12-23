/* Pittori riusabili: cielo, edifici, alberi, acqua, pavimentazioni, arredo urbano.
   Tutte le scene li usano, così la grafica resta coerente. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C;

  function rnd(seed) {
    let s = (seed || 1) >>> 0;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return (s >>> 8) / 16777216; };
  }

  const P = {
    rnd,

    /** cielo con sfumatura; mood: mattina | pomeriggio | tramonto | notte | interno */
    sky(b, x, y, w, h, mood) {
      if (mood === 'notte') {
        PX.vgrad(b, x, y, w, h, C.night, { from: 4, to: 0 });
        const r = rnd(9);
        for (let i = 0; i < 70; i++) {
          const sx = x + Math.floor(r() * w), sy = y + Math.floor(r() * h * 0.7);
          PX.set(b, sx, sy, r() > 0.75 ? C.white : C.stone[2]);
        }
      } else if (mood === 'tramonto') {
        PX.vgrad(b, x, y, w, Math.round(h * 0.62), C.sky, { from: 5, to: 2 });
        PX.vgrad(b, x, y + Math.round(h * 0.62), w, h - Math.round(h * 0.62), C.warm, { from: 4, to: 0 });
      } else if (mood === 'pomeriggio') {
        PX.vgrad(b, x, y, w, h, C.sky, { from: 5, to: 0 });
      } else {
        PX.vgrad(b, x, y, w, h, C.sky, { from: 4, to: 0 });
        PX.dither(b, x, y + h - 14, w, 14, C.sky[0], C.warm[0], 5);
      }
    },

    /** nuvole morbide a bande dithered */
    clouds(b, x, y, w, h, seed, col) {
      const r = rnd(seed || 3);
      const c0 = col || C.white, c1 = PX.shift(c0, -1);
      for (let i = 0; i < 7; i++) {
        const cx = x + Math.floor(r() * w);
        const cy = y + Math.floor(r() * h);
        const rw = 12 + Math.floor(r() * 26), rh = 3 + Math.floor(r() * 4);
        PX.ellipse(b, cx, cy, rw, rh, c1);
        PX.ellipse(b, cx + 4, cy - 1, Math.round(rw * 0.7), rh, c0);
        PX.ellipse(b, cx - 6, cy, Math.round(rw * 0.4), Math.max(2, rh - 1), c0);
      }
    },

    /** profilo di città lontana */
    skyline(b, x, baseY, w, seed, col) {
      const r = rnd(seed || 11);
      let cx = x;
      while (cx < x + w) {
        const bw = 10 + Math.floor(r() * 18);
        const bh = 12 + Math.floor(r() * 30);
        PX.fillRect(b, cx, baseY - bh, bw, bh, col || C.night[4]);
        if (r() > 0.6) PX.fillRect(b, cx + Math.floor(bw / 2) - 1, baseY - bh - 5, 3, 5, col || C.night[4]);
        cx += bw + 1 + Math.floor(r() * 3);
      }
    },

    /** facciata con cornicione, finestre e (opzionale) balconi e portico */
    building(b, x, y, w, h, o) {
      o = o || {};
      const base = o.color || C.stone[2];
      const d = PX.shift(base, -1), l = PX.shift(base, 1);
      PX.fillRect(b, x, y, w, h, base);
      // ombreggiatura laterale
      PX.fillRect(b, x, y, 2, h, l);
      PX.fillRect(b, x + w - 3, y, 3, h, d);
      // marcapiano
      const floors = o.floors || Math.max(2, Math.floor(h / 22));
      const fh = Math.floor(h / floors);
      for (let f = 1; f < floors; f++) PX.hline(b, x, x + w - 1, y + f * fh, d);
      // cornicione
      PX.fillRect(b, x - 1, y - 2, w + 2, 3, PX.shift(base, 1));
      PX.hline(b, x - 1, x + w, y + 1, PX.shift(base, -2));
      // finestre
      const cols = o.cols || Math.max(2, Math.floor(w / 16));
      const stepX = Math.floor(w / cols);
      const ww = o.winW || Math.max(4, Math.floor(stepX * 0.45));
      const wh = o.winH || Math.max(6, Math.floor(fh * 0.45));
      const r = rnd(o.seed || (x * 7 + y));
      for (let f = 0; f < floors; f++) {
        for (let c = 0; c < cols; c++) {
          const wx = x + Math.floor(stepX * (c + 0.5)) - Math.floor(ww / 2);
          const wy = y + f * fh + Math.floor((fh - wh) / 2) + 2;
          if (o.portico && f === floors - 1) continue;
          const lit = o.lit && r() > 0.55;
          PX.fillRect(b, wx, wy, ww, wh, lit ? C.warm[0] : C.night[3]);
          PX.fillRect(b, wx, wy, ww, 1, C.night[2]);
          PX.vline(b, wx + ww - 1, wy, wy + wh - 1, C.night[2]);
          if (o.shutters) {
            PX.vline(b, wx - 1, wy, wy + wh - 1, C.leaf[4]);
            PX.vline(b, wx + ww, wy, wy + wh - 1, C.leaf[4]);
          }
          if (o.balconies && f > 0 && f < floors - (o.portico ? 1 : 0)) {
            PX.hline(b, wx - 2, wx + ww + 1, wy + wh, C.gray[4]);
            for (let i = wx - 2; i <= wx + ww + 1; i += 2) PX.vline(b, i, wy + wh - 3, wy + wh - 1, C.gray[3]);
          }
        }
      }
      if (o.portico) {
        const py = y + h - fh;
        PX.fillRect(b, x, py, w, fh, PX.shift(base, -2));
        const arcs = Math.max(2, Math.floor(w / 26));
        const aw = Math.floor(w / arcs);
        for (let i = 0; i < arcs; i++) {
          const ax = x + i * aw + Math.floor(aw / 2);
          PX.arch(b, ax, py + Math.floor(fh * 0.45), Math.floor(aw * 0.36), Math.floor(fh * 0.4), C.night[1]);
          PX.fillRect(b, ax - Math.floor(aw * 0.36), py + Math.floor(fh * 0.45), Math.floor(aw * 0.72), fh, C.night[1]);
        }
      }
      if (o.roof === 'coppi') {
        for (let i = 0; i < w; i += 3) PX.fillRect(b, x + i, y - 4, 2, 3, C.brick[1]);
        PX.hline(b, x - 1, x + w, y - 4, C.brick[3]);
      }
    },

    /** albero: tronco chiazzato e chioma a cupola con luce da sinistra.
        kind: 'platano' (default) | 'pino' | 'cipresso' */
    tree(b, x, groundY, size, seed, kind) {
      const r = rnd(seed || x);
      const hgt = Math.round(size * 1.25);
      const tw = Math.max(2, Math.round(size * 0.13));
      const cy = groundY - hgt;                       // centro chioma
      const R = Math.round(size * 0.52);

      // tronco
      const tx = x - Math.floor(tw / 2);
      PX.fillRect(b, tx, cy, tw, groundY - cy, C.stone[4]);
      PX.vline(b, tx, cy, groundY, C.stone[3]);
      PX.vline(b, tx + tw - 1, cy, groundY, C.stone[5]);
      for (let i = 0; i < size * 0.4; i++) {
        const py = groundY - Math.floor(r() * (groundY - cy));
        PX.set(b, tx + Math.floor(r() * tw), py, r() > 0.5 ? C.stone[2] : C.stone[5]);
      }
      // radici
      PX.hline(b, tx - 1, tx + tw, groundY - 1, C.stone[5]);

      if (kind === 'cipresso') {
        PX.ellipse(b, x, cy - Math.round(size * 0.1), Math.round(size * 0.2), Math.round(size * 0.62), C.leaf[4]);
        PX.ellipse(b, x - 1, cy - Math.round(size * 0.14), Math.round(size * 0.13), Math.round(size * 0.5), C.leaf[3]);
        PX.ellipse(b, x - 2, cy - Math.round(size * 0.2), Math.round(size * 0.07), Math.round(size * 0.3), C.leaf[2]);
        return;
      }
      if (kind === 'pino') {
        for (let k = 0; k < 3; k++) {
          const ry = cy + k * size * 0.24;
          const sw = size * (0.5 - k * 0.05);
          PX.poly(b, [[x, ry - size * 0.45], [x + sw, ry + 2], [x - sw, ry + 2]], C.leaf[4 - (k % 2)]);
          PX.poly(b, [[x - 1, ry - size * 0.4], [x + sw * 0.5, ry + 1], [x - sw * 0.75, ry + 1]], C.leaf[2]);
        }
        return;
      }

      // rami visibili prima della chioma
      PX.line(b, x, cy + R * 0.5, x - R * 0.55, cy, C.stone[4]);
      PX.line(b, x, cy + R * 0.6, x + R * 0.55, cy + 2, C.stone[4]);

      // cupola di base
      PX.ellipse(b, x, cy, R, Math.round(R * 0.84), C.leaf[3]);
      PX.ellipse(b, x, cy + Math.round(R * 0.3), Math.round(R * 0.92), Math.round(R * 0.6), C.leaf[3]);

      // ciuffi: posizioni pseudo-casuali dentro la cupola, non in cerchio
      const clumps = 10 + Math.round(size / 4);
      for (let i = 0; i < clumps; i++) {
        const a = r() * Math.PI * 2;
        const d = Math.sqrt(r()) * R * 0.82;
        const bx = Math.round(x + Math.cos(a) * d);
        const by = Math.round(cy + Math.sin(a) * d * 0.8);
        const br = Math.max(2, Math.round(R * (0.16 + r() * 0.16)));
        // più chiaro in alto a sinistra, più scuro in basso a destra
        const lit = (bx - x) * 0.7 + (by - cy) * 1.1;
        const col = lit < -R * 0.22 ? C.leaf[1] : lit < R * 0.12 ? C.leaf[2] : C.leaf[4];
        PX.ellipse(b, bx, by, br, Math.max(1, Math.round(br * 0.8)), col);
      }
      // colpo di luce in alto a sinistra
      PX.ellipse(b, x - Math.round(R * 0.34), cy - Math.round(R * 0.4), Math.round(R * 0.26), Math.round(R * 0.17), C.leaf[0]);
      // bordo inferiore in ombra
      for (let i = -R; i <= R; i += 2) {
        const t = 1 - (i * i) / (R * R);
        if (t <= 0) continue;
        const yy = cy + Math.round(Math.sqrt(t) * R * 0.84);
        PX.set(b, x + i, yy, C.leaf[5]);
        PX.set(b, x + i + 1, yy - 1, C.leaf[4]);
      }
      // silhouette irregolare: qualche morso sul bordo
      for (let i = 0; i < 7; i++) {
        const a = r() * Math.PI * 2;
        const bx = Math.round(x + Math.cos(a) * R * 0.95);
        const by = Math.round(cy + Math.sin(a) * R * 0.8);
        PX.ellipse(b, bx, by, 2, 2, 0);
      }
    },

    /** cespuglio basso */
    bush(b, x, y, w, seed) {
      const r = rnd(seed || x);
      for (let i = 0; i < w; i += 2) {
        const h = 3 + Math.floor(r() * 5);
        PX.fillRect(b, x + i, y - h, 3, h, i % 4 ? C.leaf[3] : C.leaf[2]);
      }
      PX.noise(b, x, y - 7, w, 7, C.leaf[1], 0.12, (seed || 1) + 4);
    },

    /** specchio d'acqua con sponda */
    water(b, x, y, w, h) {
      PX.vgrad(b, x, y, w, h, C.water, { from: 3, to: 1 });
      PX.dither(b, x, y, w, 3, C.water[3], C.water[4], 7);
      // riflessi fissi
      const r = rnd(21);
      for (let i = 0; i < w / 3; i++) {
        const sx = x + Math.floor(r() * w), sy = y + 2 + Math.floor(r() * (h - 3));
        PX.hline(b, sx, sx + 1 + Math.floor(r() * 3), sy, C.water[0]);
      }
    },

    /** increspature animate: da chiamare come prop */
    ripples(b, t, cam, x, y, w, h, seed) {
      const r = rnd(seed || 33);
      for (let i = 0; i < 26; i++) {
        const bx = x + ((r() * (w + 60) + t * (6 + i % 5) * (i % 2 ? 1 : -1)) % (w + 60)) - 30;
        const by = y + 2 + Math.floor(r() * (h - 4));
        const len = 2 + Math.floor(r() * 4);
        PX.hline(b, Math.round(bx) - cam, Math.round(bx) - cam + len, by, (i % 3) ? C.water[0] : C.white);
      }
    },

    /** riflesso verticale sfocato di una sagoma sull'acqua */
    reflect(b, x, y, w, h, col) {
      for (let j = 0; j < h; j++) {
        const o = ((j * 7) % 3) - 1;
        PX.hline(b, x + o, x + w + o, y + j, j % 2 ? col : PX.shift(col, 1));
      }
    },

    /** acciottolato / masselli dell'alzaia */
    cobbles(b, x, y, w, h, seed, base) {
      const c0 = base || C.stone[3];
      PX.fillRect(b, x, y, w, h, c0);
      const r = rnd(seed || 5);
      for (let j = 0; j < h; j += 3) {
        const off = (j / 3) % 2 ? 2 : 0;
        for (let i = -off; i < w; i += 5) {
          const v = r();
          const c = v > 0.75 ? PX.shift(c0, 1) : v > 0.45 ? c0 : PX.shift(c0, -1);
          PX.fillRect(b, x + i, y + j, 4, 2, c);
        }
      }
      PX.noise(b, x, y, w, h, PX.shift(c0, -2), 0.04, (seed || 5) + 1);
    },

    /** sterrato compattato (alzaia, parchi): fine, con tracce di ruote */
    dirtPath(b, x, y, w, h, seed, tracks) {
      const base = C.stone[3];
      PX.vgrad(b, x, y, w, h, C.stone, { from: 4, to: 2 });
      const r = rnd(seed || 6);
      for (let i = 0; i < w * h * 0.05; i++) {
        const sx = x + Math.floor(r() * w), sy = y + Math.floor(r() * h);
        PX.set(b, sx, sy, r() > 0.55 ? PX.shift(base, 1) : PX.shift(base, -1));
      }
      for (let i = 0; i < w * h * 0.004; i++) {
        const sx = x + Math.floor(r() * w), sy = y + Math.floor(r() * h);
        PX.fillRect(b, sx, sy, 2, 1, C.stone[5]);
      }
      if (tracks) {
        const t1 = y + Math.round(h * 0.42), t2 = y + Math.round(h * 0.6);
        for (let i = 0; i < w; i += 2) {
          PX.set(b, x + i, t1 + ((i / 2) % 2), PX.shift(base, -1));
          PX.set(b, x + i + 1, t2 - ((i / 2) % 2), PX.shift(base, -1));
        }
      }
    },

    /** sponda erbosa oltre l'acqua: colma lo stacco fra edifici e canale */
    farBank(b, x, y, w, h, seed) {
      PX.vgrad(b, x, y, w, h, C.leaf, { from: 5, to: 4 });
      const r = rnd(seed || 14);
      for (let i = 0; i < w * 0.5; i++) {
        const sx = x + Math.floor(r() * w);
        PX.vline(b, sx, y + h - 1, y + h - 2 - Math.floor(r() * 3), C.leaf[3]);
      }
      PX.hline(b, x, x + w - 1, y + h - 1, C.leaf[5]);
      PX.dither(b, x, y, w, 3, C.leaf[5], C.leaf[4], 7);
    },

    /** lastricato in porfido a ventaglio (piazze del centro) */
    porphyry(b, x, y, w, h, seed) {
      PX.fillRect(b, x, y, w, h, C.gray[4]);
      const r = rnd(seed || 17);
      for (let j = 0; j < h; j += 2) {
        for (let i = 0; i < w; i += 3) {
          const v = r();
          const c = v > 0.8 ? C.gray[2] : v > 0.5 ? C.gray[3] : v > 0.2 ? C.gray[4] : C.gray[5];
          PX.fillRect(b, x + i + ((j / 2) % 2), y + j, 2, 1, c);
        }
      }
    },

    /** asfalto con strisce opzionali */
    asphalt(b, x, y, w, h, seed, stripes) {
      PX.fillRect(b, x, y, w, h, C.gray[4]);
      PX.noise(b, x, y, w, h, C.gray[5], 0.18, seed || 2);
      PX.noise(b, x, y, w, h, C.gray[3], 0.08, (seed || 2) + 9);
      if (stripes) {
        const sy = y + Math.floor(h / 2);
        for (let i = 0; i < w; i += 12) PX.fillRect(b, x + i, sy, 7, 2, C.stone[1]);
      }
    },

    /** prato */
    grass(b, x, y, w, h, seed) {
      PX.vgrad(b, x, y, w, h, C.leaf, { from: 5, to: 3 });
      PX.dither(b, x, y, w, Math.min(4, h), C.stone[3], C.leaf[4], 8);
      const r = rnd(seed || 8);
      for (let i = 0; i < w * 0.6; i++) {
        const sx = x + Math.floor(r() * w), sy = y + Math.floor(r() * h);
        PX.vline(b, sx, sy, sy - 1 - Math.floor(r() * 2), r() > 0.5 ? C.leaf[1] : C.leaf[0]);
      }
    },

    /** lampione da strada */
    lamp(b, x, groundY, h, lit) {
      PX.fillRect(b, x - 1, groundY - h, 3, h, C.gray[4]);
      PX.fillRect(b, x - 2, groundY - 2, 5, 2, C.gray[5]);
      PX.line(b, x, groundY - h, x + 6, groundY - h - 3, C.gray[4]);
      PX.fillRect(b, x + 5, groundY - h - 4, 5, 3, C.gray[3]);
      if (lit) {
        PX.fillRect(b, x + 6, groundY - h - 2, 3, 2, C.warm[0]);
        PX.ellipse(b, x + 7, groundY - h - 1, 7, 5, C.warm[0]);
        PX.ellipse(b, x + 7, groundY - h - 1, 4, 3, C.white);
      } else {
        PX.fillRect(b, x + 6, groundY - h - 2, 3, 2, C.stone[1]);
      }
    },

    /** panchina di ghisa e legno */
    bench(b, x, groundY) {
      const w = 22;
      PX.fillRect(b, x, groundY - 7, w, 3, C.brick[2]);
      PX.fillRect(b, x, groundY - 7, w, 1, C.brick[1]);
      PX.fillRect(b, x, groundY - 13, w, 3, C.brick[2]);
      PX.fillRect(b, x, groundY - 13, w, 1, C.brick[1]);
      PX.fillRect(b, x + 1, groundY - 4, 2, 4, C.night[3]);
      PX.fillRect(b, x + w - 3, groundY - 4, 2, 4, C.night[3]);
      PX.vline(b, x + 1, groundY - 13, groundY - 7, C.night[3]);
      PX.vline(b, x + w - 2, groundY - 13, groundY - 7, C.night[3]);
    },

    /** cestino */
    bin(b, x, groundY) {
      PX.fillRect(b, x, groundY - 9, 7, 9, C.leaf[4]);
      PX.fillRect(b, x, groundY - 10, 7, 2, C.leaf[3]);
      PX.vline(b, x + 3, groundY - 8, groundY - 1, C.leaf[5]);
    },

    /** cartello / targa */
    sign(b, x, groundY, w, h, col, txt, txtCol) {
      PX.fillRect(b, x + Math.floor(w / 2) - 1, groundY - h, 2, h, C.gray[4]);
      PX.fillRect(b, x, groundY - h - 14, w, 15, col || C.sky[4]);
      PX.rect(b, x, groundY - h - 14, w, 15, PX.shift(col || C.sky[4], 1));
      if (txt) G.FONT.draw(b, txt, x + Math.round((w - G.FONT.width(txt)) / 2), groundY - h - 10, txtCol || C.white);
    },

    /** paletto dissuasore */
    bollard(b, x, groundY) {
      PX.fillRect(b, x, groundY - 8, 3, 8, C.gray[5]);
      PX.fillRect(b, x, groundY - 9, 3, 2, C.gray[3]);
    },

    /** papera sul naviglio (animata) */
    duck(b, x, y, t, i) {
      const bob = Math.round(Math.sin(t * 2 + i) * 1);
      PX.ellipse(b, x, y + bob, 3, 2, C.white);
      PX.fillRect(b, x + 2, y - 2 + bob, 2, 2, C.white);
      PX.set(b, x + 4, y - 1 + bob, C.yellow);
      PX.set(b, x + 2, y - 2 + bob, C.night[2]);
      PX.hline(b, x - 3, x + 3, y + 2 + bob, C.water[0]);
    },

    /** piccione (animato) */
    pigeon(b, x, y, t, i) {
      const step = Math.floor(t * 3 + i) % 4;
      const dx = (step === 1 || step === 3) ? 1 : 0;
      PX.ellipse(b, x + dx, y - 2, 3, 2, C.gray[3]);
      PX.fillRect(b, x + dx + 2, y - 4, 2, 2, C.gray[2]);
      PX.set(b, x + dx + 4, y - 3, C.warm[2]);
      PX.set(b, x + dx, y - 1, C.gray[5]);
      PX.set(b, x + dx + 2, y - 1, C.gray[5]);
      PX.set(b, x + dx + 1, y - 2, C.violet);
    },

    /** nuvola di vapore / fumo che sale */
    steam(b, x, y, t, seed) {
      const r = rnd(seed || 4);
      for (let i = 0; i < 6; i++) {
        const ph = (t * 10 + i * 7) % 40;
        const sx = x + Math.round(Math.sin((t + i) * 1.3) * 3);
        PX.ellipse(b, sx, y - ph, 2 + Math.round(ph / 14), 1 + Math.round(ph / 18), C.stone[0]);
      }
    },

    /** gonfalone / bandiera che sventola */
    flag(b, x, y, t, col, h) {
      const hh = h || 16;
      PX.vline(b, x, y, y + hh, C.gray[3]);
      for (let j = 0; j < 9; j++) {
        const w = 13 + Math.round(Math.sin(t * 3 + j * 0.5) * 2);
        PX.hline(b, x + 1, x + w, y + 2 + j, j < 3 ? C.white : (col || C.red));
      }
      PX.hline(b, x + 1, x + 10, y + 2, PX.shift(C.white, -1));
    },

    /** vetrina illuminata */
    shopfront(b, x, y, w, h, col, name) {
      PX.fillRect(b, x, y, w, h, C.night[2]);
      PX.fillRect(b, x + 2, y + 6, w - 4, h - 8, col || C.warm[0]);
      PX.fillRect(b, x, y, w, 5, PX.shift(col || C.warm[0], -2));
      if (name) G.FONT.draw(b, name, x + Math.round((w - G.FONT.width(name)) / 2), y - 1, C.white);
      PX.noise(b, x + 3, y + 7, w - 6, h - 10, C.white, 0.05, x);
      PX.hline(b, x, x + w - 1, y + h - 1, C.night[1]);
    },

    /** ombra proiettata a terra da una sagoma */
    groundShadow(b, x, y, w, h) {
      PX.shadeIf(b, x, y, w, h, -1, () => true);
    },

    /** macchie di luce filtrata dalle fronde */
    dapple(b, x, y, w, h, seed) {
      const r = rnd(seed || 12);
      for (let i = 0; i < w * h / 70; i++) {
        const sx = x + Math.floor(r() * w), sy = y + Math.floor(r() * h);
        const rw = 2 + Math.floor(r() * 4);
        PX.shadeIf(b, sx, sy, rw, 2, 1, () => true);
      }
    }
  };

  G.PAINT = P;
})(window);
