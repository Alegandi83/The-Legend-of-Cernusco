/* Stato di gioco: consenso, atto, flag, inventario, salvataggio automatico. */
(function (G) {
  'use strict';
  const KEY = 'sindaco.save.v1';

  const STATE = {
    consenso: 0,
    atto: 1,
    firme: 0,
    flags: {},
    inv: [],
    scene: 'martesana',
    seen: {},

    reset() {
      this.consenso = 0; this.atto = 1; this.firme = 0;
      this.flags = {}; this.inv = []; this.seen = {}; this.scene = 'martesana';
      this.save();
    },

    has(f) { return !!this.flags[f]; },
    set(f, v) { this.flags[f] = v === undefined ? true : v; this.save(); },

    hasItem(id) { return this.inv.indexOf(id) >= 0; },
    give(id) {
      if (!this.hasItem(id)) {
        this.inv.push(id);
        G.UI.toast('Hai preso: ' + (G.ITEMS[id] ? G.ITEMS[id].name : id));
        this.save();
      }
    },
    take(id) { const i = this.inv.indexOf(id); if (i >= 0) { this.inv.splice(i, 1); this.save(); } },

    addConsenso(n, why) {
      const before = this.consenso;
      this.consenso = Math.max(0, Math.min(100, this.consenso + n));
      if (this.consenso !== before) G.UI.consensoPulse(n, why);
      this.save();
      return this.consenso;
    },

    addFirme(n) {
      this.firme = Math.min(100, this.firme + n);
      G.UI.toast('Firme raccolte: ' + this.firme + '/100');
      this.save();
    },

    /** una battuta vista una sola volta */
    once(k) { if (this.seen[k]) return false; this.seen[k] = true; this.save(); return true; },

    save() {
      try {
        localStorage.setItem(KEY, JSON.stringify({
          consenso: this.consenso, atto: this.atto, firme: this.firme,
          flags: this.flags, inv: this.inv, seen: this.seen,
          scene: G.ENG && G.ENG.scene ? G.ENG.scene.id : this.scene
        }));
      } catch (e) { /* spazio esaurito o modalità privata: si gioca lo stesso */ }
    },

    load() {
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return false;
        const d = JSON.parse(raw);
        Object.assign(this, {
          consenso: d.consenso || 0, atto: d.atto || 1, firme: d.firme || 0,
          flags: d.flags || {}, inv: d.inv || [], seen: d.seen || {}, scene: d.scene || 'martesana'
        });
        return true;
      } catch (e) { return false; }
    },

    exists() { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } }
  };

  G.STATE = STATE;
})(window);
