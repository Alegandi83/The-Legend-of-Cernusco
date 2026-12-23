/* Motore: canvas a risoluzione fissa, telecamera, camminata, hotspot, coda di azioni. */
(function (G) {
  'use strict';
  const PX = G.PX, C = G.PAL.C;

  const VW = 384, VH = 216;        // risoluzione interna
  const FLOOR_PAD = 2;

  // dito o mouse: cambia il dimensionamento, le aree da toccare e i testi dell'aiuto
  G.TOUCH = window.matchMedia ? window.matchMedia('(pointer: coarse)').matches : ('ontouchstart' in window);

  const ENG = {
    VW, VH,
    scenes: {},
    scene: null,
    t: 0,
    frame: 0,
    paused: false,
    debug: false,

    /* ------------------------------------------------------------- setup */
    init(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d', { alpha: false });
      this.ctx.imageSmoothingEnabled = false;
      this.off = document.createElement('canvas');
      this.off.width = VW; this.off.height = VH;
      this.octx = this.off.getContext('2d', { alpha: false });
      this.img = this.octx.createImageData(VW, VH);
      this.buf = PX.create(VW, VH);
      this.mouse = { x: 0, y: 0, inside: false };
      this.queue = [];
      this.player = {
        x: 100, y: 180, dir: 'side', flip: false, moving: false,
        tx: 100, ty: 180, anim: 0, char: null, speed: 52, hidden: false
      };
      this.hover = null;
      this.onSceneChange = null;
      this._bindInput();
      this._resize();
      const ridim = () => this._resize();
      window.addEventListener('resize', ridim);
      window.addEventListener('orientationchange', () => setTimeout(ridim, 120));
      if (window.visualViewport) window.visualViewport.addEventListener('resize', ridim);
      return this;
    },

    _resize() {
      const hint = document.getElementById('aiutino');
      const hintH = (hint && hint.offsetParent !== null) ? hint.offsetHeight + 18 : 0;
      const vv = window.visualViewport;
      const sw = Math.max(200, (vv ? vv.width : window.innerWidth) - 8);
      const sh = Math.max(130, (vv ? vv.height : window.innerHeight) - hintH - 8);
      const fit = Math.min(sw / VW, sh / VH);

      // schermo tattile: si riempie lo spazio anche con scala frazionaria, perché un canvas
      // a multiplo intero su un telefono resterebbe un francobollo. Col mouse invece si
      // tiene il multiplo intero, che mantiene i pixel tutti della stessa misura.
      const s = G.TOUCH ? fit : Math.max(1, Math.floor(fit));
      this.scale = s;

      // il buffer di destinazione resta su un multiplo intero (ingrandito di netto),
      // è il browser a ridurlo alla misura in CSS: così il pixel non si sdoppia a caso
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      const bs = Math.max(1, Math.min(4, Math.ceil(s * (G.TOUCH ? dpr : 1))));
      if (this.canvas.width !== VW * bs) { this.canvas.width = VW * bs; this.canvas.height = VH * bs; }
      this.canvas.style.width = (VW * s) + 'px';
      this.canvas.style.height = (VH * s) + 'px';
      this.ctx.imageSmoothingEnabled = false;
    },

    _bindInput() {
      const cv = this.canvas;
      // la misura si ricava dal rettangolo vero: regge anche la scala frazionaria del telefono
      const toLocal = (e) => {
        const r = cv.getBoundingClientRect();
        return {
          x: Math.floor((e.clientX - r.left) * VW / r.width),
          y: Math.floor((e.clientY - r.top) * VH / r.height)
        };
      };

      const PRESS = 420;      // ms di pressione per «osserva»
      const SLOP = 7;         // px di tolleranza prima di considerarlo trascinamento
      let press = null;

      const annulla = () => { if (press && press.timer) clearTimeout(press.timer); press = null; };

      cv.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        const tattile = e.pointerType === 'touch' || e.pointerType === 'pen';
        if (tattile) G.TOUCH = true;
        const p = toLocal(e);
        this.mouse.x = p.x; this.mouse.y = p.y; this.mouse.inside = true;

        if (!tattile) { this.handleClick(p.x, p.y, e.button === 2 ? 'look' : 'use'); return; }

        // col dito l'azione si decide al rilascio: tocco breve = usa, pressione lunga = osserva
        press = { x0: p.x, y0: p.y, fatto: false, id: e.pointerId };
        press.timer = setTimeout(() => {
          if (!press) return;
          press.fatto = true;
          if (navigator.vibrate) navigator.vibrate(12);
          this.handleClick(press.x0, press.y0, 'look');
        }, PRESS);
        if (cv.setPointerCapture) { try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignora */ } }
      });

      cv.addEventListener('pointermove', (e) => {
        const p = toLocal(e);
        this.mouse.x = p.x; this.mouse.y = p.y; this.mouse.inside = true;
        if (press && (Math.abs(p.x - press.x0) > SLOP || Math.abs(p.y - press.y0) > SLOP)) {
          clearTimeout(press.timer);            // si sta trascinando: niente «osserva»
          press.timer = null;
          press.x0 = p.x; press.y0 = p.y;
        }
      });

      cv.addEventListener('pointerup', (e) => {
        if (press) {
          const pr = press; annulla();
          if (!pr.fatto) { const p = toLocal(e); this.handleClick(p.x, p.y, 'use'); }
          this.mouse.inside = false;             // col dito l'etichetta non resta appesa
          return;
        }
        this.mouse.inside = e.pointerType === 'mouse';
      });

      cv.addEventListener('pointercancel', () => { annulla(); this.mouse.inside = false; });
      cv.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') this.mouse.inside = false; });
      cv.addEventListener('contextmenu', (e) => e.preventDefault());
      // doppio tocco: su iOS ingrandirebbe la pagina
      cv.addEventListener('dblclick', (e) => e.preventDefault());

      window.addEventListener('keydown', (e) => {
        if (G.UI && G.UI.key(e)) return;
        if (e.key === 'Escape') G.UI.toggleMenu();
      });
    },

    /* ------------------------------------------------------------- scene */
    define(def) {
      def.w = def.w || VW;
      def.hotspots = def.hotspots || [];
      def.npcs = def.npcs || [];
      def.props = def.props || [];
      def.exits = def.exits || [];
      def.scale = def.scale || { top: 150, bot: 206, min: 0.8, max: 1.1 };
      this.scenes[def.id] = def;
      return def;
    },

    go(id, at, dir) {
      const s = this.scenes[id];
      if (!s) { console.warn('scena assente', id); return; }
      this.scene = s;
      if (!s._bg) { s._bg = PX.create(s.w, VH, C.night[1]); s.paint(s._bg, PX, C); }
      const p = at || s.start || { x: 60, y: 190 };
      this.player.x = p.x; this.player.y = p.y;
      this.player.tx = p.x; this.player.ty = p.y;
      this.player.moving = false;
      this.face(dir || 'right');
      this.cam = this._camClamp(this.player.x - VW / 2);
      this.hover = null;
      G.AUDIO.forScene(id);
      if (s.onEnter) s.onEnter();
      if (this.onSceneChange) this.onSceneChange(s);
    },

    _camClamp(x) { return Math.max(0, Math.min((this.scene ? this.scene.w : VW) - VW, Math.round(x))); },

    /* --------------------------------------------------------- walkbox */
    walkable(x, y) {
      const s = this.scene;
      if (!s || !s.walk) return true;
      for (const r of s.walk) {
        if (x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]) return true;
      }
      return false;
    },

    nearestWalk(x, y) {
      const s = this.scene;
      if (!s || !s.walk || this.walkable(x, y)) return { x, y };
      let best = null, bd = 1e9;
      for (const r of s.walk) {
        const cx = Math.max(r[0], Math.min(r[0] + r[2], x));
        const cy = Math.max(r[1], Math.min(r[1] + r[3], y));
        const d = (cx - x) * (cx - x) + (cy - y) * (cy - y);
        if (d < bd) { bd = d; best = { x: cx, y: cy }; }
      }
      return best || { x, y };
    },

    depthScale(y) {
      const s = this.scene.scale;
      const t = Math.max(0, Math.min(1, (y - s.top) / Math.max(1, s.bot - s.top)));
      return s.min + (s.max - s.min) * t;
    },

    /* ------------------------------------------------------------- input */
    handleClick(sx, sy, kind) {
      if (G.UI.click(sx, sy, kind)) return;      // la UI ha priorità
      if (this.queue.length || this.paused) return;
      const wx = sx + this.cam, wy = sy;
      // col dito la mira è approssimativa: se non si becca nulla di preciso si riprova allargando
      const h = this.pick(wx, wy) || (G.TOUCH ? this.pick(wx, wy, 8) : null);
      if (h) {
        const wp = h.walkTo || [h.x + h.w / 2, Math.min(this.scene.scale.bot, h.y + h.h + 6)];
        const act = kind === 'look' ? (h.onLook || h.onUse) : (h.onUse || h.onLook);
        this.walkTo(wp[0], wp[1], () => {
          if (h.faceDir) this.face(h.faceDir);
          else this.faceTowards(h.x + h.w / 2);
          if (act) act.call(h, kind);
        });
        return;
      }
      const t = this.nearestWalk(wx, wy);
      this.walkTo(t.x, t.y);
    },

    pick(wx, wy, tol) {
      const s = this.scene;
      if (!s) return null;
      const t = tol || 0;
      const all = s.hotspots.concat(s.npcs.map((n) => this._npcBox(n)), s.exits);
      let best = null;
      for (const h of all) {
        if (h.hidden && h.hidden()) continue;
        if (wx >= h.x - t && wx <= h.x + h.w + t && wy >= h.y - t && wy <= h.y + h.h + t) {
          if (!best || h.y > best.y) best = h;
        }
      }
      return best;
    },

    _npcBox(n) {
      const sc = this.depthScale(n.y);
      const w = Math.round(G.SPR.W * sc), hh = Math.round(G.SPR.H * sc);
      if (!n._box) n._box = {};
      const b = n._box;
      b.x = Math.round(n.x - w / 2); b.y = Math.round(n.y - hh); b.w = w; b.h = hh;
      b.label = n.label; b.npc = n; b.walkTo = n.walkTo || [n.x + (n.side === 'right' ? 22 : -22), n.y];
      b.onUse = () => { this.faceTowards(n.x); if (n.onTalk) n.onTalk(); };
      b.onLook = n.onLook || b.onUse;
      b.hidden = n.hidden;
      return b;
    },

    /* ---------------------------------------------------------- movimento */
    walkTo(x, y, done) {
      const p = this.player;
      const t = this.nearestWalk(x, y);
      p.tx = t.x; p.ty = t.y; p.moving = true; p.done = done || null;
    },

    face(dir) {
      const p = this.player;
      if (dir === 'left') { p.dir = 'side'; p.flip = true; }
      else if (dir === 'right') { p.dir = 'side'; p.flip = false; }
      else p.dir = dir;
    },
    faceTowards(x) { this.face(x < this.player.x ? 'left' : 'right'); },

    teleport(x, y) { const p = this.player; p.x = x; p.y = y; p.tx = x; p.ty = y; p.moving = false; },

    _move(dt) {
      const p = this.player;
      if (!p.moving) { p.anim = 0; return; }
      const dx = p.tx - p.x, dy = p.ty - p.y;
      const dist = Math.hypot(dx, dy);
      const step = p.speed * this.depthScale(p.y) * dt;
      if (dist <= step) {
        p.x = p.tx; p.y = p.ty; p.moving = false; p.anim = 0;
        const d = p.done; p.done = null;
        if (d) d();
        return;
      }
      let nx = p.x + (dx / dist) * step;
      let ny = p.y + (dy / dist) * step;
      if (!this.walkable(nx, ny)) {
        if (this.walkable(nx, p.y)) ny = p.y;
        else if (this.walkable(p.x, ny)) nx = p.x;
        else { p.moving = false; const d = p.done; p.done = null; if (d) d(); return; }
      }
      const before = Math.floor(p.anim);
      p.x = nx; p.y = ny;
      if (Math.abs(dx) > Math.abs(dy) * 1.2) { p.dir = 'side'; p.flip = dx < 0; }
      else p.dir = dy < 0 ? 'up' : 'down';
      p.anim += step * 0.5;
      if (Math.floor(p.anim) !== before && Math.floor(p.anim) % 2 === 0) G.AUDIO.step();
    },

    /* ------------------------------------------------------- coda azioni */
    run(steps) { this.queue = this.queue.concat(steps); },
    _tickQueue() {
      while (this.queue.length) {
        const s = this.queue[0];
        if (typeof s === 'function') { this.queue.shift(); s(); continue; }
        if (s.wait != null) { s.wait -= 1 / 60; if (s.wait > 0) return; this.queue.shift(); continue; }
        if (s.walk) {
          if (!s._started) { s._started = true; this.walkTo(s.walk[0], s.walk[1]); return; }
          if (this.player.moving) return;
          this.queue.shift(); continue;
        }
        if (s.block) { if (s.block()) return; this.queue.shift(); continue; }
        this.queue.shift();
      }
    },

    /* ------------------------------------------------------------ render */
    draw() {
      const s = this.scene;
      const b = this.buf;
      if (!s) { PX.fill(b, C.night[1]); return; }

      // telecamera morbida sul giocatore
      const want = this.player.x - VW / 2;
      this.cam = this._camClamp(this.cam + (want - this.cam) * 0.12);
      const cam = Math.round(this.cam);

      // sfondo
      for (let y = 0; y < VH; y++) {
        const src = y * s._bg.w + cam;
        b.d.set(s._bg.d.subarray(src, src + VW), y * VW);
      }

      // props animate dietro
      s.props.forEach((p) => { if (p.back) p.draw(b, this.t, cam, PX, C); });

      // attori ordinati per profondità
      const actors = [];
      s.npcs.forEach((n) => {
        if (n.hidden && n.hidden()) return;
        actors.push({ y: n.y, draw: () => this._drawChar(n.char, n.x - cam, n.y, n.dir || 'down', n.flip, n.talking ? 'talk' : 'idle', n.anim || 0) });
      });
      if (!this.player.hidden) {
        const p = this.player;
        actors.push({ y: p.y, draw: () => this._drawChar(p.char, p.x - cam, p.y, p.dir, p.flip, p.moving ? 'walk' : (p.talking ? 'talk' : 'idle'), p.anim) });
      }
      s.props.forEach((p) => { if (!p.back) actors.push({ y: p.y != null ? p.y : 9999, draw: () => p.draw(b, this.t, cam, PX, C) }); });
      actors.sort((a, c) => a.y - c.y);
      actors.forEach((a) => a.draw());

      if (this.debug && s.walk) {
        s.walk.forEach((r) => PX.rect(b, r[0] - cam, r[1], r[2], r[3], C.pink));
        s.hotspots.concat(s.exits).forEach((h) => PX.rect(b, h.x - cam, h.y, h.w, h.h, C.metro));
      }
      G.UI.draw(b);
    },

    _drawChar(set, sx, sy, dir, flip, state, anim) {
      if (!set) return;
      if (!set[dir]) dir = 'side';                 // direzione sconosciuta: ripiega sul profilo
      const sc = this.depthScale(sy);
      let f;
      if (state === 'walk') f = set[dir][Math.floor(anim) % 4];
      else if (state === 'talk') f = set[dir][Math.floor(this.t * 6) % 2 === 0 ? 0 : 2];
      else f = set[dir + 'Idle'];
      if (!f) f = set[dir + 'Idle'] || set.sideIdle;
      if (!f) return;
      const w = Math.round(G.SPR.W * sc), h = Math.round(G.SPR.H * sc);
      const dx = Math.round(sx - w / 2), dy = Math.round(sy - h);
      // ombra
      PX.ellipse(this.buf, Math.round(sx), Math.round(sy), Math.max(3, Math.round(6 * sc)), Math.max(1, Math.round(2 * sc)), PX.shift(C.night[2], 0));
      this._blitScaled(f, dx, dy, w, h, flip);
    },

    _blitScaled(src, dx, dy, w, h, flip) {
      const b = this.buf;
      for (let y = 0; y < h; y++) {
        const sy2 = Math.min(src.h - 1, Math.floor(y * src.h / h));
        for (let x = 0; x < w; x++) {
          let sx2 = Math.min(src.w - 1, Math.floor(x * src.w / w));
          if (flip) sx2 = src.w - 1 - sx2;
          const c = src.d[sy2 * src.w + sx2];
          if (c) PX.set(b, dx + x, dy + y, c);
        }
      }
    },

    blitScaled(src, dx, dy, w, h, flip) { this._blitScaled(src, dx, dy, w, h, flip); },

    present() {
      PX.toImageData(this.buf, this.img);
      this.octx.putImageData(this.img, 0, 0);
      this.ctx.drawImage(this.off, 0, 0, this.canvas.width, this.canvas.height);
    },

    start() {
      let last = performance.now();
      let errCount = 0;
      const step = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        try {
        this.t += dt; this.frame++;
        this._tickQueue();
        if (!this.paused) this._move(dt);
        if (this.scene) {
          const wx = this.mouse.x + Math.round(this.cam);
          this.hover = this.mouse.inside ? this.pick(wx, this.mouse.y, G.TOUCH ? 8 : 0) : null;
        }
        G.UI.update(dt);
        this.draw();
        this.present();
        } catch (e) {
          // un fotogramma rotto non deve lasciare lo schermo nero: si registra e si prosegue
          if (errCount++ < 5) console.error('errore nel fotogramma', e);
          if (G.UI.fadeDir === 1) { G.UI.fade = 1; G.UI.fadeDir = -1; }
        }
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  };

  G.ENG = ENG;
})(window);
