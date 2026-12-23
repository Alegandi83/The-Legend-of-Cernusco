/* Audio generato: effetti e due temi a onde quadre. Nessun file esterno. */
(function (G) {
  'use strict';

  const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
  function hz(n, oct) { return 440 * Math.pow(2, (NOTE[n] + (oct - 4) * 12 - 9) / 12); }

  /* melodie: [nota, ottava, durata in sedicesimi] — null = pausa */
  const TRACKS = {
    cernusco: {
      bpm: 104,
      lead: [['E', 4, 2], ['G', 4, 2], ['A', 4, 4], ['G', 4, 2], ['E', 4, 2], ['D', 4, 4],
             ['E', 4, 2], ['G', 4, 2], ['B', 4, 4], ['A', 4, 2], ['G', 4, 2], ['E', 4, 4],
             ['D', 4, 2], ['E', 4, 2], ['G', 4, 4], ['A', 4, 4], [null, 0, 4],
             ['C', 5, 2], ['B', 4, 2], ['G', 4, 4], ['E', 4, 4], ['D', 4, 4]],
      bass: [['A', 2, 8], ['A', 2, 8], ['F', 2, 8], ['F', 2, 8], ['C', 3, 8], ['C', 3, 8], ['G', 2, 8], ['G', 2, 8]]
    },
    milano: {
      bpm: 126,
      lead: [['A', 4, 2], ['C', 5, 2], ['E', 5, 2], ['D', 5, 2], ['C', 5, 4], ['A', 4, 4],
             ['G', 4, 2], ['A', 4, 2], ['C', 5, 4], [null, 0, 2], ['E', 5, 2], ['D', 5, 4],
             ['C', 5, 2], ['A', 4, 2], ['G', 4, 4], ['E', 4, 4], [null, 0, 4],
             ['F', 4, 2], ['A', 4, 2], ['C', 5, 4], ['B', 4, 4], ['A', 4, 4]],
      bass: [['A', 2, 4], ['A', 2, 4], ['E', 2, 4], ['E', 2, 4], ['F', 2, 4], ['F', 2, 4], ['C', 3, 4], ['C', 3, 4],
             ['D', 3, 4], ['D', 3, 4], ['A', 2, 4], ['A', 2, 4], ['E', 3, 4], ['E', 3, 4], ['E', 2, 8]]
    }
  };

  const AUDIO = {
    on: true,
    ctx: null,
    master: null,
    musicGain: null,
    current: null,
    _timer: null,

    enable() {
      if (this.ctx) { this.resume(); return; }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { this.on = false; return; }
      // su iOS la sessione va dichiarata «playback», altrimenti il tasto silenzioso zittisce tutto
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* non c'è */ }
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.on ? 0.5 : 0;
      this.master.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.16;
      this.musicGain.connect(this.master);
      this._session();
      this.resume();
    },

    /** il contesto nasce sospeso su quasi tutti i browser mobili: va risvegliato dentro un gesto */
    resume() {
      if (!this.ctx) return;
      if (this.ctx.state !== 'running') { const p = this.ctx.resume(); if (p && p.catch) p.catch(() => {}); }
    },

    /** un ciclo di silenzio vero su elemento <audio>: è ciò che sposta iOS fuori dalla sessione «ambient» */
    _session() {
      if (this._el || !window.Audio) return;
      try {
        const el = new Audio(this._silenzio());
        el.loop = true;
        el.setAttribute('playsinline', '');      // niente lettore a schermo intero
        el.muted = false;                        // su iOS volume e muted sono di sola lettura
        const p = el.play();
        if (p && p.catch) p.catch(() => {});
        // farlo passare dentro il grafo rende la sessione più stabile quando la pagina torna in primo piano
        try { this.ctx.createMediaElementSource(el).connect(this.master); } catch (e) { /* già collegato */ }
        this._el = el;
      } catch (e) { /* senza elemento si prosegue: su Android basta il resume */ }
    },

    /** WAV PCM 8 bit, mezzo secondo di silenzio, costruito qui: nel progetto non entrano file */
    _silenzio() {
      const n = 4000, hdr = 44;
      const b = new Uint8Array(hdr + n);
      const str = (o, s) => { for (let i = 0; i < s.length; i++) b[o + i] = s.charCodeAt(i); };
      const u32 = (o, v) => { b[o] = v & 255; b[o + 1] = (v >> 8) & 255; b[o + 2] = (v >> 16) & 255; b[o + 3] = (v >> 24) & 255; };
      const u16 = (o, v) => { b[o] = v & 255; b[o + 1] = (v >> 8) & 255; };
      str(0, 'RIFF'); u32(4, 36 + n); str(8, 'WAVEfmt '); u32(16, 16);
      u16(20, 1); u16(22, 1); u32(24, 8000); u32(28, 8000); u16(32, 1); u16(34, 8);
      str(36, 'data'); u32(40, n);
      b.fill(128, hdr);                          // 128 = zero per il PCM a 8 bit senza segno
      let s = '';
      for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
      return 'data:audio/wav;base64,' + btoa(s);
    },

    toggle() {
      this.on = !this.on;
      if (this.on) this.enable();
      if (this.master) this.master.gain.value = this.on ? 0.5 : 0;
      if (this.on && G.ENG.scene && !this.current) this.forScene(G.ENG.scene.id);
      G.UI.toast(this.on ? 'Audio acceso' : 'Audio spento');
    },

    /** nota singola */
    tone(f, dur, type, vol, dest, slide) {
      if (!this.ctx || !this.on) return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type || 'square';
      o.frequency.setValueAtTime(f, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, slide), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(dest || this.master);
      o.start(t); o.stop(t + dur + 0.02);
    },

    /* ----------------------------------------------------------- effetti */
    blip() { this.tone(520 + Math.random() * 90, 0.045, 'square', 0.07); },
    click() { this.tone(300, 0.05, 'triangle', 0.12, null, 180); },
    step() { this.tone(110 + Math.random() * 30, 0.035, 'triangle', 0.05); },
    pickup() {
      this.tone(660, 0.09, 'square', 0.16);
      setTimeout(() => this.tone(880, 0.12, 'square', 0.16), 90);
      setTimeout(() => this.tone(1320, 0.16, 'square', 0.12), 190);
    },
    good() {
      [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.tone(f, 0.14, 'square', 0.14), i * 70));
    },
    bad() {
      this.tone(220, 0.2, 'sawtooth', 0.14, null, 110);
      setTimeout(() => this.tone(180, 0.28, 'sawtooth', 0.12, null, 90), 120);
    },
    fanfare() {
      [[523, 0], [659, 110], [784, 220], [1046, 330], [784, 470], [1046, 560]]
        .forEach(([f, d]) => setTimeout(() => this.tone(f, 0.3, 'square', 0.18), d));
    },

    /* ------------------------------------------------------------ musica */
    play(name) {
      if (!this.ctx || this.current === name) return;
      this.stop();
      const tr = TRACKS[name];
      if (!tr) return;
      this.current = name;
      const sixteenth = 60 / tr.bpm / 4;
      let i = 0, j = 0, tLead = 0, tBass = 0;
      const startAt = this.ctx.currentTime + 0.1;

      const schedule = () => {
        if (!this.ctx || this.current !== name) return;
        const ahead = this.ctx.currentTime - startAt + 1.2;
        while (tLead < ahead) {
          const n = tr.lead[i % tr.lead.length];
          if (n[0]) this._at(hz(n[0], n[1]), n[2] * sixteenth * 0.9, 'square', 0.11, startAt + tLead);
          tLead += n[2] * sixteenth; i++;
        }
        while (tBass < ahead) {
          const n = tr.bass[j % tr.bass.length];
          if (n[0]) this._at(hz(n[0], n[1]), n[2] * sixteenth * 0.95, 'triangle', 0.17, startAt + tBass);
          tBass += n[2] * sixteenth; j++;
        }
      };
      schedule();
      this._timer = setInterval(schedule, 600);
    },

    _at(f, dur, type, vol, when) {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f, when);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(vol, when + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      o.connect(g); g.connect(this.musicGain);
      o.start(when); o.stop(when + dur + 0.05);
    },

    stop() {
      if (this._timer) { clearInterval(this._timer); this._timer = null; }
      this.current = null;
    },

    /** sceglie il tema in base alla scena */
    forScene(id) {
      const milano = ['centrale', 'duomo', 'galleria', 'navigli', 'portanuova', 'sansiro', 'marino'];
      this.play(milano.indexOf(id) >= 0 ? 'milano' : 'cernusco');
    }
  };

  /* Sblocco: i browser (tutti quelli mobili, e Chrome da tempo) accendono l'audio solo dentro
     un gesto dell'utente. Si resta in ascolto del primo tocco/clic/tasto finché il contesto
     non è davvero «running», poi ci si toglie di mezzo. */
  const EVENTI = ['pointerdown', 'touchend', 'mousedown', 'keydown'];
  function sblocca() {
    AUDIO.enable();
    if (!AUDIO.ctx) return stacca();
    if (AUDIO.on && !AUDIO.current) {
      // un filo di musica subito: conferma all'orecchio che l'audio c'è
      AUDIO.forScene(G.ENG && G.ENG.scene ? G.ENG.scene.id : 'martesana');
    }
    if (AUDIO.ctx.state === 'running') stacca();
  }
  function stacca() { EVENTI.forEach((e) => window.removeEventListener(e, sblocca)); }
  EVENTI.forEach((e) => window.addEventListener(e, sblocca, { passive: true }));

  // tornando da un'altra app il contesto resta sospeso: si risveglia e si rimette il tema
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    AUDIO.resume();
    if (AUDIO._el && AUDIO._el.paused) { const p = AUDIO._el.play(); if (p && p.catch) p.catch(() => {}); }
  });

  G.AUDIO = AUDIO;
})(window);
