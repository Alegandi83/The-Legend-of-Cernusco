/* Interfaccia: HUD, etichette, dialoghi con ritratto, inventario, mappa metro, menu, titoli. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C, F = G.FONT;
  const VW = 384, VH = 216;

  function panel(b, x, y, w, h, opt) {
    const o = opt || {};
    PX.fillRect(b, x, y, w, h, o.bg || C.night[1]);
    PX.fillRect(b, x + 1, y + 1, w - 2, h - 2, o.bg2 || C.night[2]);
    PX.rect(b, x, y, w, h, o.border || C.stone[3]);
    PX.hline(b, x + 1, x + w - 2, y + 1, PX.shift(o.bg2 || C.night[2], 1));
    // angoli smussati
    [[x, y], [x + w - 1, y], [x, y + h - 1], [x + w - 1, y + h - 1]].forEach((p) => PX.set(b, p[0], p[1], 0));
  }

  const UI = {
    dialog: null,       // {who, text, lines, portrait, reveal, choices, pick}
    toastMsg: null,
    toastT: 0,
    pulse: null,
    screen: null,       // 'title' | 'map' | 'menu' | 'end'
    invOpen: false,
    cursorItem: null,
    fade: 0,            // 0..1 nero
    fadeDir: 0,
    _fadeDone: null,
    mapNodes: [],
    titleT: 0,

    /* ------------------------------------------------------------ utilità */
    toast(msg) { this.toastMsg = msg; this.toastT = 2.6; G.AUDIO.pickup(); },
    consensoPulse(n) { this.pulse = { n, t: 1.6 }; if (n > 0) G.AUDIO.good(); else G.AUDIO.bad(); },

    fadeTo(cb, dur) {
      this.fadeDir = 1; this._fadeDone = cb; this._fadeDur = dur || 0.35;
    },

    get busy() { return this.dialog != null || this.screen != null; },

    /* ------------------------------------------------------------ dialoghi */
    say(who, text, opt) {
      const o = opt || {};
      G.ENG.run([
        () => {
          this.dialog = {
            who: who, text: text, portrait: o.portrait || (G.CAST[who] && G.CAST[who].portrait),
            color: o.color || (G.CAST[who] && G.CAST[who].color) || C.white,
            reveal: 0, choices: null
          };
          this.dialog.lines = F.wrap(text, o.portrait === null ? 352 : 300);
          if (o.talker) { o.talker.talking = true; this.dialog.talker = o.talker; }
        },
        { block: () => this.dialog != null }
      ]);
    },

    /** scelte: options = [{text, go, hide}] */
    choose(options) {
      G.ENG.run([
        () => {
          const opts = options.filter((o) => !o.hide || !o.hide());
          this.dialog = {
            who: null, text: '', lines: [], reveal: 999,
            choices: opts, pick: 0
          };
        },
        { block: () => this.dialog != null }
      ]);
    },

    /* ------------------------------------------------------------ input */
    click(sx, sy, kind) {
      if (this.fadeDir) return true;

      if (this.screen === 'title') {
        if (sy >= (G.TOUCH ? 172 : 180) && sy < (G.TOUCH ? 202 : 195)) {
          const nuova = sx < VW / 2;
          this.screen = null;
          G.AUDIO.enable();
          G.GAME.begin(!nuova && G.STATE.exists());
        }
        return true;
      }
      if (this.screen === 'end') { this.screen = 'title'; return true; }
      if (this.screen === 'menu') {
        const hit = this._menuHit(sx, sy);
        if (hit === 'riprendi') this.screen = null;
        else if (hit === 'audio') G.AUDIO.toggle();        // il menu resta aperto
        else if (hit === 'ricomincia') { this.screen = null; G.GAME.restart(); }
        else if (hit === 'aiuto') { this.screen = 'aiuto'; }
        return true;
      }
      if (this.screen === 'aiuto') { this.screen = 'menu'; return true; }
      if (this.screen === 'map') {
        for (const n of this.mapNodes) {
          if (Math.abs(sx - n.x) < 26 && Math.abs(sy - n.y) < (G.TOUCH ? 19 : 14)) {
            if (n.locked) { this.toast(n.lockMsg || 'Non ancora.'); return true; }
            this.screen = null;
            this.fadeTo(() => G.ENG.go(n.scene, n.at, n.dir));
            return true;
          }
        }
        if (sy > VH - 24) this.screen = null;
        return true;
      }

      if (this.dialog) {
        if (this.dialog.choices) {
          const i = this._choiceHit(sx, sy);
          if (i >= 0) {
            const ch = this.dialog.choices[i];
            G.AUDIO.click();
            this.dialog = null;
            if (ch.go) ch.go();
          }
          return true;
        }
        if (this.dialog.reveal < this.dialog.lines.join(' ').length) {
          this.dialog.reveal = 1e9;            // primo clic: completa il testo
        } else {
          if (this.dialog.talker) this.dialog.talker.talking = false;
          this.dialog = null;
        }
        return true;
      }

      // barra inventario
      if (G.STATE.inv.length && sy >= VH - (G.TOUCH ? 30 : 22)) {
        const i = Math.floor((sx - 6) / 20);
        if (i >= 0 && i < G.STATE.inv.length) {
          const id = G.STATE.inv[i];
          if (kind === 'look') {
            const it = G.ITEMS[id];
            this.say('ambrogio', it && it.look ? it.look : 'Roba mia.');
          } else {
            this.cursorItem = this.cursorItem === id ? null : id;
          }
          return true;
        }
      }

      // pulsanti in alto a destra: col dito la fascia sensibile scende sotto l'HUD
      const hb = G.TOUCH ? 22 : 14;
      if (sy < hb && sx > VW - 34) { this.toggleMenu(); return true; }
      if (sy < hb && sx > VW - 62 && sx <= VW - 34 && G.STATE.has('metro')) { this.openMap(); return true; }

      return false;
    },

    key(e) {
      if (e.key === 'i') { this.cursorItem = null; return true; }
      if (e.key === 'm' && G.STATE.has('metro')) { this.openMap(); return true; }
      if (e.key === 's') { G.AUDIO.toggle(); return true; }
      if (e.key === 'd' && e.shiftKey) { G.ENG.debug = !G.ENG.debug; return true; }
      if ((e.key === ' ' || e.key === 'Enter') && this.dialog && !this.dialog.choices) {
        this.click(0, 0, 'use'); return true;
      }
      return false;
    },

    toggleMenu() {
      if (this.dialog) return;
      this.screen = this.screen === 'menu' ? null : 'menu';
    },

    openMap() {
      if (this.dialog) return;
      this.screen = 'map';
      this.mapNodes = G.GAME.mapNodes();
    },

    _choiceHit(sx, sy) {
      if (!this.dialog || !this.dialog.choices) return -1;
      const n = this.dialog.choices.length;
      const h = n * 11 + 8;
      const y0 = VH - h - 6;
      if (sx < 10 || sx > VW - 10) return -1;
      const i = Math.floor((sy - y0 - 4) / 11);
      return (i >= 0 && i < n) ? i : -1;
    },

    _menuItems: ['riprendi', 'audio', 'ricomincia', 'aiuto'],
    _menuY0: 80,
    _menuHit(sx, sy) {
      for (let i = 0; i < this._menuItems.length; i++) {
        const y = this._menuY0 + i * 16;
        if (sy >= y - 2 && sy < y + 14 && sx > 116 && sx < 268) return this._menuItems[i];
      }
      return null;
    },

    /* ------------------------------------------------------------ update */
    update(dt) {
      if (this.toastT > 0) this.toastT -= dt;
      if (this.pulse) { this.pulse.t -= dt; if (this.pulse.t <= 0) this.pulse = null; }
      if (this.dialog && this.dialog.reveal < 1e9) {
        const before = Math.floor(this.dialog.reveal);
        this.dialog.reveal += dt * 42;
        if (Math.floor(this.dialog.reveal) > before + 2) G.AUDIO.blip();
      }
      if (this.screen === 'title') this.titleT += dt;

      if (this.fadeDir === 1) {
        this.fade += dt / (this._fadeDur || 0.35);
        if (this.fade >= 1) { this.fade = 1; this.fadeDir = -1; if (this._fadeDone) { this._fadeDone(); this._fadeDone = null; } }
      } else if (this.fadeDir === -1) {
        this.fade -= dt / (this._fadeDur || 0.35);
        if (this.fade <= 0) { this.fade = 0; this.fadeDir = 0; }
      }
    },

    /* ------------------------------------------------------------ disegno */
    draw(b) {
      if (this.screen === 'title') { this._drawTitle(b); return; }

      this._drawHud(b);
      if (!this.dialog && !this.screen) this._drawLabel(b);
      if (G.STATE.inv.length && !this.screen) this._drawInv(b);
      if (this.dialog) this._drawDialog(b);
      if (this.screen === 'map') this._drawMap(b);
      if (this.screen === 'menu') this._drawMenu(b);
      if (this.screen === 'aiuto') this._drawAiuto(b);
      if (this.screen === 'end') this._drawEnd(b);
      if (this.toastT > 0) this._drawToast(b);
      if (this.cursorItem && !this.screen) this._drawCursorItem(b);
      if (this.fade > 0) this._drawFade(b);
    },

    _drawFade(b) {
      const lvl = Math.round(this.fade * 16);
      PX.dither(b, 0, 0, VW, VH, 0, C.night[0], lvl);
      if (this.fade > 0.92) PX.fillRect(b, 0, 0, VW, VH, C.night[0]);
    },

    _drawHud(b) {
      PX.fillRect(b, 0, 0, VW, 13, C.night[1]);
      PX.hline(b, 0, VW - 1, 13, C.night[0]);
      const atti = ['', 'ATTO I', 'ATTO II', 'ATTO III'];
      F.draw(b, atti[G.STATE.atto] || '', 5, 3, C.yellow);
      const nome = G.ENG.scene ? G.ENG.scene.name : '';
      F.draw(b, nome, 52, 3, C.stone[1]);

      // barra consenso
      const bx = VW - 166, bw = 62;
      F.draw(b, 'CONSENSO', bx, 3, C.stone[2]);
      PX.rect(b, bx + 56, 3, bw, 6, C.gray[3]);
      const fillw = Math.round((bw - 2) * G.STATE.consenso / 100);
      for (let i = 0; i < fillw; i++) {
        const t = i / Math.max(1, bw - 2);
        const col = t < 0.34 ? C.red : t < 0.7 ? C.yellow : C.leaf[2];
        PX.vline(b, bx + 57 + i, 4, 7, col);
      }
      F.draw(b, String(G.STATE.consenso), bx + 56 + bw + 4, 3, C.white);

      if (G.STATE.has('metro')) {
        PX.fillRect(b, VW - 54, 2, 22, 10, C.metro);
        F.draw(b, 'M', VW - 46, 3, C.white);
      }
      PX.fillRect(b, VW - 28, 2, 24, 10, C.night[3]);
      F.draw(b, '. . .', VW - 24, 4, C.stone[1]);

      if (this.pulse) {
        const n = this.pulse.n;
        const txt = (n > 0 ? '+' : '') + n;
        const yy = 16 - Math.round((1.6 - this.pulse.t) * 6);
        F.draw(b, txt, VW - 44, yy, n > 0 ? C.leaf[1] : C.red, { shadow: C.night[0] });
      }
    },

    _drawLabel(b) {
      const h = G.ENG.hover;
      if (!h || !h.label) return;
      const pre = this.cursorItem ? ('Usa ' + (G.ITEMS[this.cursorItem].name) + ' con ') : '';
      const txt = pre + h.label;
      const w = F.width(txt);
      let x = Math.min(VW - w - 6, Math.max(4, G.ENG.mouse.x - w / 2));
      const y = Math.max(16, G.ENG.mouse.y - (G.TOUCH ? 26 : 14));   // col dito l'etichetta va sopra il polpastrello
      PX.fillRect(b, x - 2, y - 1, w + 4, 9, C.night[1]);
      F.draw(b, txt, x, y, C.stone[0]);
    },

    _drawInv(b) {
      const y = VH - 22;
      PX.fillRect(b, 0, y, VW, 22, C.night[1]);
      PX.hline(b, 0, VW - 1, y, C.night[0]);
      G.STATE.inv.forEach((id, i) => {
        const x = 6 + i * 20;
        const sel = this.cursorItem === id;
        PX.fillRect(b, x - 2, y + 3, 18, 18, sel ? C.stone[3] : C.night[3]);
        PX.rect(b, x - 2, y + 3, 18, 18, sel ? C.yellow : C.night[0]);
        const ic = G.GAME.icon(id);
        if (ic) PX.blit(b, ic, x, y + 4);
      });
    },

    _drawCursorItem(b) {
      const ic = G.GAME.icon(this.cursorItem);
      if (ic) PX.blit(b, ic, G.ENG.mouse.x + 4, G.ENG.mouse.y + 4);
    },

    _drawDialog(b) {
      const d = this.dialog;

      if (d.choices) {
        const n = d.choices.length;
        const h = n * 11 + 7;
        const y0 = VH - h - 6;
        panel(b, 8, y0, VW - 16, h);
        const hit = this._choiceHit(G.ENG.mouse.x, G.ENG.mouse.y);
        d.choices.forEach((c, i) => {
          const y = y0 + 4 + i * 11;
          const on = hit === i;
          if (on) PX.fillRect(b, 10, y - 1, VW - 20, 10, C.night[3]);
          F.draw(b, (on ? '‣ ' : '  ') + c.text, 13, y, on ? C.yellow : C.stone[1]);
        });
        return;
      }

      const hasP = !!d.portrait;
      const bh = Math.max(34, d.lines.length * F.LINE + 16);
      const y0 = VH - bh - 6;
      panel(b, 6, y0, VW - 12, bh);

      let tx = 12;
      if (hasP) {
        PX.fillRect(b, 10, y0 + 4, 40, 40, C.night[0]);
        PX.blit(b, d.portrait, 10, y0 + 4);
        PX.rect(b, 10, y0 + 4, 40, 40, C.stone[3]);
        tx = 56;
      }
      const name = G.CAST[d.who] ? G.CAST[d.who].name : null;
      let ty = y0 + 5;
      if (name) { F.draw(b, name, tx, ty, d.color); ty += F.LINE + 1; }

      let budget = Math.floor(d.reveal);
      d.lines.forEach((ln) => {
        if (budget <= 0) return;
        const show = ln.length <= budget ? ln : ln.slice(0, budget);
        budget -= ln.length;
        F.draw(b, show, tx, ty, C.stone[0]);
        ty += F.LINE;
      });

      if (budget > 0 && (G.ENG.t % 1) < 0.6) {
        F.draw(b, '▼', VW - 20, y0 + bh - 11, C.yellow);
      }
    },

    _drawToast(b) {
      const w = F.width(this.toastMsg) + 10;
      const x = Math.round((VW - w) / 2);
      const a = Math.min(1, this.toastT / 0.4);
      const y = 18 + Math.round((1 - a) * 4);
      PX.fillRect(b, x, y, w, 11, C.night[1]);
      PX.rect(b, x, y, w, 11, C.yellow);
      F.draw(b, this.toastMsg, x + 5, y + 2, C.white);
    },

    /* ------------------------------------------------------------ schermate */
    _drawTitle(b) {
      const GROUND = 170;
      P_sky(b);
      // skyline in controluce
      const sil = C.night[2];
      const r = (() => { let s2 = 7; return () => { s2 = (s2 * 1664525 + 1013904223) >>> 0; return (s2 >>> 8) / 16777216; }; })();
      for (let i = 0; i < 28; i++) {
        const x = i * 14;
        const h = 22 + Math.floor(r() * 46);
        PX.fillRect(b, x, GROUND - h, 13, h, sil);
        for (let k = 0; k < h / 5; k++) {
          if (r() > 0.6) PX.fillRect(b, x + 2 + Math.floor(r() * 9), GROUND - h + 3 + k * 4, 2, 2, C.yellow);
        }
      }
      // guglia al centro
      PX.poly(b, [[192, 74], [204, GROUND], [180, GROUND]], C.night[1]);
      PX.poly(b, [[192, 80], [200, GROUND], [188, GROUND]], C.night[3]);
      PX.vline(b, 192, 66, 74, C.night[1]);
      PX.circle(b, 192, 64, 2, C.yellow);
      PX.fillRect(b, 0, GROUND, VW, VH - GROUND, C.night[1]);
      PX.hline(b, 0, VW - 1, GROUND, C.night[0]);

      const t = 'SINDACO!';
      let tw = 0;
      for (const ch of t) tw += (F.width(ch) + 1) * 3;
      tw -= 3;
      const x0 = Math.round((VW - tw) / 2);
      [[2, 2, C.night[0]], [0, 0, C.yellow]].forEach(([dx, dy, col]) => {
        let cx = x0 + dx;
        for (const ch of t) { this._bigChar(b, ch, cx, 34 + dy, col, 3); cx += (F.width(ch) + 1) * 3; }
      });

      const sub = 'da Cernusco sul Naviglio a Palazzo Marino';
      F.draw(b, sub, Math.round((VW - F.width(sub)) / 2), 72, C.stone[0], { shadow: C.night[0] });

      // due pulsanti
      const hasSave = G.STATE.exists();
      const bw = 128, by = 180;
      const draw = (label, bx, on) => {
        PX.fillRect(b, bx, by, bw, 15, on ? C.stone[4] : C.night[2]);
        PX.rect(b, bx, by, bw, 15, on ? C.yellow : C.night[3]);
        F.draw(b, label, bx + Math.round((bw - F.width(label)) / 2), by + 4, on ? C.white : C.stone[1]);
      };
      const mx = G.ENG.mouse.x, my = G.ENG.mouse.y;
      const overL = my >= by && my < by + 15 && mx < VW / 2;
      const overR = my >= by && my < by + 15 && mx >= VW / 2;
      draw('NUOVA PARTITA', 28, overL || !hasSave);
      if (hasSave) draw('CONTINUA', VW - 28 - bw, overR);

      const foot = 'un\u2019avventura in pixel, con gazebo';
      F.draw(b, foot, Math.round((VW - F.width(foot)) / 2), 202, C.gray[3]);

      function P_sky(bb) {
        G.PAINT.sky(bb, 0, 0, VW, GROUND, 'tramonto');
        G.PAINT.clouds(bb, 0, 96, VW, 34, 6, C.warm[0]);
      }
    },

    _bigChar(b, ch, x, y, col, s) {
      const tmp = PX.create(6, 8);
      F.draw(tmp, ch, 0, 0, col);
      for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) {
        if (tmp.d[j * 6 + i]) PX.fillRect(b, x + i * s, y + j * s, s, s, col);
      }
    },

    _drawMenu(b) {
      PX.dither(b, 0, 0, VW, VH, 0, C.night[0], 11);
      panel(b, 108, 56, 168, 104);
      const t = 'PAUSA';
      F.draw(b, t, Math.round((VW - F.width(t)) / 2), 64, C.yellow);
      const hit = this._menuHit(G.ENG.mouse.x, G.ENG.mouse.y);
      const label = {
        riprendi: 'Riprendi',
        audio: 'Audio: ' + (G.AUDIO.on ? 'acceso' : 'spento'),
        ricomincia: 'Ricomincia da capo',
        aiuto: 'Come si gioca'
      };
      this._menuItems.forEach((k, i) => {
        const y = this._menuY0 + i * 16;
        const on = hit === k;
        if (on) PX.fillRect(b, 118, y - 2, 150, 14, C.night[3]);
        F.draw(b, (on ? '‣ ' : '  ') + label[k], 124, y, on ? C.white : C.stone[1]);
      });
      const f = 'Consenso ' + G.STATE.consenso + '/100  ·  Firme ' + G.STATE.firme + '/100';
      F.draw(b, f, Math.round((VW - F.width(f)) / 2), 146, C.gray[2]);
    },

    _drawAiuto(b) {
      PX.dither(b, 0, 0, VW, VH, 0, C.night[0], 13);
      panel(b, 40, 36, 304, 150);
      F.draw(b, 'COME SI GIOCA', 50, 44, C.yellow);
      const righe = G.TOUCH ? [
        'Tocca il terreno: Ambrogio cammina.',
        'Tocca una persona o un oggetto: ci interagisce.',
        'Tieni premuto: lo guarda e basta (spesso conviene).',
        'Oggetti: tocca l’icona in basso per prenderla in mano,',
        'poi tocca il bersaglio per usarla.',
        'Tasto M in alto: la metropolitana (dopo l’Atto I).',
        '«. . .» in alto a destra: pausa, audio, aiuto.',
        '',
        'Obiettivo: portare il Consenso a 100 e arrivare',
        'a Palazzo Marino senza perdere la faccia.',
        'Lo spoiler: la faccia la perdi comunque.'
      ] : [
        'Clic sul terreno: Ambrogio cammina.',
        'Clic su una persona o un oggetto: ci interagisce.',
        'Tasto destro: lo guarda e basta (spesso conviene).',
        'Oggetti: clic sull’icona in basso per prenderla in mano,',
        'poi clic sul bersaglio per usarla.',
        'Tasto M: mappa della metropolitana (dopo l’Atto I).',
        'Esc: pausa. Il gioco si salva da solo.',
        '',
        'Obiettivo: portare il Consenso a 100 e arrivare',
        'a Palazzo Marino senza perdere la faccia.',
        'Lo spoiler: la faccia la perdi comunque.'
      ];
      righe.forEach((r, i) => F.draw(b, r, 50, 58 + i * 10, i > 8 ? C.stone[2] : C.stone[0]));
      F.draw(b, G.TOUCH ? 'tocca per tornare' : 'clic per tornare', 50, 172, C.gray[2]);
    },

    _drawEnd(b) {
      PX.dither(b, 0, 0, VW, VH, 0, C.night[0], 14);
      panel(b, 30, 40, 324, 140);
      const t = G.GAME.endTitle || 'FINE';
      F.draw(b, t, Math.round((VW - F.width(t)) / 2), 52, C.yellow);
      (G.GAME.endText || []).forEach((r, i) => {
        F.draw(b, r, Math.round((VW - F.width(r)) / 2), 72 + i * 10, C.stone[0]);
      });
      const f = (G.TOUCH ? 'tocca' : 'clic') + ' per tornare al titolo';
      F.draw(b, f, Math.round((VW - F.width(f)) / 2), 164, C.gray[2]);
    },

    _drawMap(b) {
      PX.fillRect(b, 0, 0, VW, VH, C.night[1]);
      PX.noise(b, 0, 0, VW, VH, C.night[2], 0.12, 5);
      F.draw(b, 'DOVE ANDIAMO?', 12, 10, C.yellow);
      F.draw(b, 'linea verde, la solita', 12, 22, C.stone[2]);

      // tracciato
      const ys = 120;
      PX.fillRect(b, 24, ys - 2, VW - 48, 5, C.metro);
      this.mapNodes.forEach((n) => {
        PX.line(b, n.x, ys, n.x, n.y + (n.y < ys ? 12 : -12), C.gray[3]);
      });
      const hitN = this.mapNodes.find((n) => Math.abs(G.ENG.mouse.x - n.x) < 26 && Math.abs(G.ENG.mouse.y - n.y) < 14);
      this.mapNodes.forEach((n) => {
        const on = hitN === n;
        const col = n.locked ? C.gray[3] : (on ? C.white : C.stone[0]);
        PX.circle(b, n.x, ys, 4, n.locked ? C.gray[4] : C.white);
        PX.circle(b, n.x, ys, 2, n.locked ? C.gray[3] : C.metro);
        const w = F.width(n.label);
        const lx = Math.max(2, Math.min(VW - w - 2, n.x - Math.round(w / 2)));
        const ly = n.y < ys ? n.y : n.y;
        if (on) PX.fillRect(b, lx - 2, ly - 1, w + 4, 9, C.night[3]);
        F.draw(b, n.label, lx, ly, col);
        if (n.locked) PX.fillRect(b, lx + w + 3, ly + 1, 3, 5, C.gray[3]);
      });
      const f = G.TOUCH ? 'tocca una fermata · tocca in basso per restare qui'
        : 'clic su una fermata · clic in basso per restare qui';
      F.draw(b, f, Math.round((VW - F.width(f)) / 2), VH - 14, C.gray[2]);
    }
  };

  G.UI = UI;
  G.UI.panel = panel;
})(window);
