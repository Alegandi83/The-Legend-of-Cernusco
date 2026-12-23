/* Toolkit di disegno su buffer a indici di palette.
   Ogni buffer è { w, h, d: Uint8Array } dove d[y*w+x] = indice di palette (0 = trasparente). */
(function (G) {
  'use strict';
  const C = G.PAL.C;

  /* indice -> { ramp, pos } per poter scurire/schiarire restando nella stessa famiglia */
  const RAMP_OF = new Array(G.PAL.N).fill(null);
  Object.keys(C).forEach((k) => {
    const v = C[k];
    if (Array.isArray(v)) v.forEach((idx, pos) => { RAMP_OF[idx] = { ramp: v, pos }; });
  });

  const BAYER = [
    [0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]
  ];

  const PX = {
    RAMP_OF,

    create(w, h, fill) {
      const b = { w, h, d: new Uint8Array(w * h) };
      if (fill) b.d.fill(fill);
      return b;
    },
    clone(b) { return { w: b.w, h: b.h, d: new Uint8Array(b.d) }; },
    copyInto(dst, src) { dst.d.set(src.d); },

    /** indice spostato di `n` passi nella sua ramp (negativo = più scuro) */
    shift(idx, n) {
      const r = RAMP_OF[idx];
      if (!r) return idx;
      const p = Math.max(0, Math.min(r.ramp.length - 1, r.pos + n));
      return r.ramp[p];
    },

    set(b, x, y, c) {
      x |= 0; y |= 0;
      if (c === 0 || x < 0 || y < 0 || x >= b.w || y >= b.h) return;
      b.d[y * b.w + x] = c;
    },
    get(b, x, y) {
      x |= 0; y |= 0;
      if (x < 0 || y < 0 || x >= b.w || y >= b.h) return 0;
      return b.d[y * b.w + x];
    },

    fill(b, c) { b.d.fill(c); },

    fillRect(b, x, y, w, h, c) {
      if (c === 0) return;
      x |= 0; y |= 0; w |= 0; h |= 0;
      const x0 = Math.max(0, x), y0 = Math.max(0, y);
      const x1 = Math.min(b.w, x + w), y1 = Math.min(b.h, y + h);
      for (let j = y0; j < y1; j++) b.d.fill(c, j * b.w + x0, j * b.w + x1);
    },

    rect(b, x, y, w, h, c) {
      this.hline(b, x, x + w - 1, y, c); this.hline(b, x, x + w - 1, y + h - 1, c);
      this.vline(b, x, y, y + h - 1, c); this.vline(b, x + w - 1, y, y + h - 1, c);
    },

    hline(b, x0, x1, y, c) {
      if (x1 < x0) { const t = x0; x0 = x1; x1 = t; }
      this.fillRect(b, x0, y, x1 - x0 + 1, 1, c);
    },
    vline(b, x, y0, y1, c) {
      if (y1 < y0) { const t = y0; y0 = y1; y1 = t; }
      this.fillRect(b, x, y0, 1, y1 - y0 + 1, c);
    },

    line(b, x0, y0, x1, y1, c) {
      x0 |= 0; y0 |= 0; x1 |= 0; y1 |= 0;
      const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0);
      const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
      let err = dx + dy;
      for (;;) {
        this.set(b, x0, y0, c);
        if (x0 === x1 && y0 === y1) break;
        const e2 = 2 * err;
        if (e2 >= dy) { err += dy; x0 += sx; }
        if (e2 <= dx) { err += dx; y0 += sy; }
      }
    },

    /** ellisse piena centrata in (cx,cy) */
    ellipse(b, cx, cy, rx, ry, c) {
      if (rx <= 0 || ry <= 0) return;
      for (let y = -ry; y <= ry; y++) {
        const t = 1 - (y * y) / (ry * ry);
        if (t <= 0) { this.set(b, cx, cy + y, c); continue; }
        const w = Math.round(rx * Math.sqrt(t));
        this.hline(b, cx - w, cx + w, cy + y, c);
      }
    },

    circle(b, cx, cy, r, c) { this.ellipse(b, cx, cy, r, r, c); },

    /** arco a tutto sesto: semicerchio superiore pieno */
    arch(b, cx, cy, rx, ry, c) {
      for (let y = -ry; y <= 0; y++) {
        const t = 1 - (y * y) / (ry * ry);
        const w = t <= 0 ? 0 : Math.round(rx * Math.sqrt(t));
        this.hline(b, cx - w, cx + w, cy + y, c);
      }
    },

    /** poligono pieno (array di [x,y]) con scanline */
    poly(b, pts, c) {
      let min = 1e9, max = -1e9;
      for (const p of pts) { if (p[1] < min) min = p[1]; if (p[1] > max) max = p[1]; }
      min = Math.max(0, Math.floor(min)); max = Math.min(b.h - 1, Math.ceil(max));
      const xs = [];
      for (let y = min; y <= max; y++) {
        xs.length = 0;
        for (let i = 0, n = pts.length; i < n; i++) {
          const a = pts[i], d = pts[(i + 1) % n];
          const ay = a[1], dy = d[1];
          if ((ay <= y && dy > y) || (dy <= y && ay > y)) {
            xs.push(a[0] + ((y - ay) / (dy - ay)) * (d[0] - a[0]));
          }
        }
        xs.sort((p, q) => p - q);
        for (let i = 0; i + 1 < xs.length; i += 2) {
          this.hline(b, Math.round(xs[i]), Math.round(xs[i + 1]), y, c);
        }
      }
    },

    /** dithering ordinato fra due colori; level 0..16 (0 = tutto c0) */
    dither(b, x, y, w, h, c0, c1, level) {
      for (let j = 0; j < h; j++) {
        for (let i = 0; i < w; i++) {
          const th = BAYER[(y + j) & 3][(x + i) & 3];
          this.set(b, x + i, y + j, th < level ? c1 : c0);
        }
      }
    },

    /** sfumatura verticale su una ramp, con transizioni dithered */
    vgrad(b, x, y, w, h, ramp, opt) {
      const o = opt || {};
      const from = o.from == null ? 0 : o.from;
      const to = o.to == null ? ramp.length - 1 : o.to;
      const steps = Math.abs(to - from) + 1;
      const band = h / steps;
      const dir = to >= from ? 1 : -1;
      for (let j = 0; j < h; j++) {
        const t = j / band;             // posizione continua nella ramp
        const k = Math.min(steps - 1, Math.floor(t));
        const frac = t - k;
        const cA = ramp[from + dir * k];
        const cB = ramp[from + dir * Math.min(steps - 1, k + 1)];
        for (let i = 0; i < w; i++) {
          const th = BAYER[(y + j) & 3][(x + i) & 3] / 16;
          this.set(b, x + i, y + j, frac > th ? cB : cA);
        }
      }
    },

    /** rumore sparso: usa `c` con probabilità p, deterministico per seed */
    noise(b, x, y, w, h, c, p, seed) {
      let s = (seed || 1) >>> 0;
      for (let j = 0; j < h; j++) {
        for (let i = 0; i < w; i++) {
          s = (s * 1664525 + 1013904223) >>> 0;
          if ((s >>> 8) / 16777216 < p) this.set(b, x + i, y + j, c);
        }
      }
    },

    /** scurisce/schiarisce una zona muovendosi nelle ramp */
    shade(b, x, y, w, h, n) {
      const x1 = Math.min(b.w, x + w), y1 = Math.min(b.h, y + h);
      for (let j = Math.max(0, y); j < y1; j++) {
        for (let i = Math.max(0, x); i < x1; i++) {
          const k = j * b.w + i;
          if (b.d[k]) b.d[k] = this.shift(b.d[k], n);
        }
      }
    },

    /** come shade ma solo dove una maschera (funzione) ritorna true */
    shadeIf(b, x, y, w, h, n, test) {
      const x1 = Math.min(b.w, x + w), y1 = Math.min(b.h, y + h);
      for (let j = Math.max(0, y); j < y1; j++) {
        for (let i = Math.max(0, x); i < x1; i++) {
          const k = j * b.w + i;
          if (b.d[k] && test(i, j, b.d[k])) b.d[k] = this.shift(b.d[k], n);
        }
      }
    },

    /** contorno scuro attorno ai pixel non trasparenti (solo sul bordo esterno) */
    outline(b, c) {
      const o = new Uint8Array(b.d);
      for (let y = 0; y < b.h; y++) {
        for (let x = 0; x < b.w; x++) {
          if (o[y * b.w + x]) continue;
          const n = (x > 0 && o[y * b.w + x - 1]) || (x < b.w - 1 && o[y * b.w + x + 1]) ||
                    (y > 0 && o[(y - 1) * b.w + x]) || (y < b.h - 1 && o[(y + 1) * b.w + x]);
          if (n) b.d[y * b.w + x] = c;
        }
      }
    },

    /** copia un buffer sorgente dentro `b`; opt: {flip, remap:{from:to}, alphaOnly} */
    blit(b, src, dx, dy, opt) {
      const o = opt || {};
      const rm = o.remap;
      for (let y = 0; y < src.h; y++) {
        for (let x = 0; x < src.w; x++) {
          let c = src.d[y * src.w + (o.flip ? src.w - 1 - x : x)];
          if (!c) continue;
          if (rm && rm[c] != null) c = rm[c];
          if (o.shift) c = this.shift(c, o.shift);
          this.set(b, dx + x, dy + y, c);
        }
      }
    },

    /** riquadro di finestre regolari su una facciata */
    windows(b, x, y, cols, rows, stepX, stepY, w, h, cOn, cOff, seed) {
      let s = (seed || 7) >>> 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          s = (s * 1103515245 + 12345) >>> 0;
          const lit = ((s >>> 16) & 7) > 4;
          this.fillRect(b, x + c * stepX, y + r * stepY, w, h, lit ? cOn : cOff);
        }
      }
    },

    /** converte in ImageData (riusa il buffer passato) */
    toImageData(b, img) {
      const out = img.data, src = b.d, pal = G.PAL.RGBA;
      for (let i = 0, n = src.length; i < n; i++) {
        const c = src[i] * 4, o = i * 4;
        out[o] = pal[c]; out[o + 1] = pal[c + 1]; out[o + 2] = pal[c + 2]; out[o + 3] = pal[c + 3];
      }
      return img;
    }
  };

  G.PX = PX;
})(window);
