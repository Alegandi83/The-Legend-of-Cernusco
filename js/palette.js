/* Palette a indici: 48 colori in ramp coerenti. L'indice 0 è trasparente. */
(function (G) {
  'use strict';

  // nome -> indice. Le ramp vanno dal più scuro al più chiaro.
  const HEX = [
    '#00000000', // 0 trasparente

    // 1-5 notte / ombre profonde
    '#0d0b14', '#171426', '#231f3a', '#332c52', '#463c6b',

    // 6-11 cielo giorno (basso -> alto)
    '#8fd3e8', '#74c2e0', '#58aed6', '#3f97c9', '#2f7fb4', '#245f93',

    // 12-16 cielo caldo (tramonto)
    '#ffd9a0', '#ffb978', '#f98f5e', '#d9654f', '#a34552',

    // 17-22 pietra / intonaco milanese
    '#f2e6d2', '#ddcbb0', '#c2ab8c', '#a08a6c', '#7c684f', '#564636',

    // 23-27 mattone / cotto
    '#d98b63', '#bd6a49', '#994e37', '#733a2a', '#4d261c',

    // 28-33 fogliame
    '#cfe36b', '#a8cf52', '#79b03f', '#4f8a34', '#356629', '#20431d',

    // 34-38 acqua naviglio
    '#9fd9c9', '#63b8ae', '#3f8f93', '#2b6a74', '#1c4551',

    // 39-43 incarnato
    '#ffd7b0', '#f0b68c', '#cf8f69', '#a66848', '#6e402c',

    // 44-49 grigi / asfalto / metallo
    '#ececf2', '#c8c8d2', '#9a9aa8', '#6e6e7c', '#4a4a56', '#2b2b34',

    // 50-55 accenti
    '#1f9e4b', // 50 verde metropolitana
    '#e4322b', // 51 rosso gonfalone
    '#ffffff', // 52 bianco
    '#f5c518', // 53 giallo gazebo
    '#7a4fd1', // 54 viola comizio
    '#ff7bac'  // 55 rosa aperitivo
  ];

  const RGBA = new Uint8ClampedArray(HEX.length * 4);
  HEX.forEach((h, i) => {
    const s = h.slice(1);
    RGBA[i * 4] = parseInt(s.slice(0, 2), 16);
    RGBA[i * 4 + 1] = parseInt(s.slice(2, 4), 16);
    RGBA[i * 4 + 2] = parseInt(s.slice(4, 6), 16);
    RGBA[i * 4 + 3] = s.length > 6 ? parseInt(s.slice(6, 8), 16) : 255;
  });

  const C = {
    T: 0,
    night: [1, 2, 3, 4, 5],
    sky: [6, 7, 8, 9, 10, 11],
    warm: [12, 13, 14, 15, 16],
    stone: [17, 18, 19, 20, 21, 22],
    brick: [23, 24, 25, 26, 27],
    leaf: [28, 29, 30, 31, 32, 33],
    water: [34, 35, 36, 37, 38],
    skin: [39, 40, 41, 42, 43],
    gray: [44, 45, 46, 47, 48, 49],
    metro: 50, red: 51, white: 52, yellow: 53, violet: 54, pink: 55,
    black: 1, dark: 2
  };

  G.PAL = { HEX, RGBA, N: HEX.length, C };
})(window);
