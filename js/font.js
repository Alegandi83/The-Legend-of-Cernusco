/* Font bitmap proprio, box 5x7. Formato di una riga: "<char> <offsetY> <riga> <riga> ...".
   Maiuscole alte 5 (righe 1-5), minuscole x-height 4 (righe 2-5), aste a riga 1, discendenti riga 6.
   La larghezza di avanzamento è calcolata dall'inchiostro reale, così il testo non è monospaziato. */
(function (G) {
  'use strict';

  const DATA = `
A 1 .###. #...# ##### #...# #...#
B 1 ####. #...# ####. #...# ####.
C 1 .###. #...# #.... #...# .###.
D 1 ####. #...# #...# #...# ####.
E 1 ##### #.... ####. #.... #####
F 1 ##### #.... ####. #.... #....
G 1 .###. #.... #..## #...# .###.
H 1 #...# #...# ##### #...# #...#
I 1 ### .#. .#. .#. ###
J 1 ..### ....# ....# #...# .###.
K 1 #...# #..#. ###.. #..#. #...#
L 1 #.... #.... #.... #.... #####
M 1 #...# ##.## #.#.# #...# #...#
N 1 #...# ##..# #.#.# #..## #...#
O 1 .###. #...# #...# #...# .###.
P 1 ####. #...# ####. #.... #....
Q 1 .###. #...# #...# #..#. .##.#
R 1 ####. #...# ####. #..#. #...#
S 1 .#### #.... .###. ....# ####.
T 1 ##### ..#.. ..#.. ..#.. ..#..
U 1 #...# #...# #...# #...# .###.
V 1 #...# #...# #...# .#.#. ..#..
W 1 #...# #...# #.#.# ##.## #...#
X 1 #...# .#.#. ..#.. .#.#. #...#
Y 1 #...# .#.#. ..#.. ..#.. ..#..
Z 1 ##### ...#. ..#.. .#... #####
a 2 .###. ....# .#### #...# .####
b 1 #.... #.... ####. #...# ####.
c 2 .###. #.... #.... #.... .###.
d 1 ....# ....# .#### #...# .####
e 2 .###. #...# ##### #.... .###.
f 1 ..##. .#... ####. .#... .#...
g 2 .#### #...# .#### ....# .###.
h 1 #.... #.... ####. #...# #...#
i 1 # . # # #
j 1 ..# ... ..# ..# ..# ..# ##.
k 1 #.... #..#. ###.. #..#. #...#
l 1 ##. .#. .#. .#. .##
m 2 ##.#. #.#.# #.#.# #.#.# #.#.#
n 2 ####. #...# #...# #...# #...#
o 2 .###. #...# #...# #...# .###.
p 2 ####. #...# ####. #.... #....
q 2 .#### #...# .#### ....# ....#
r 2 #.##. ##..# #.... #.... #....
s 2 .#### #.... .###. ....# ####.
t 1 .#... ####. .#... .#... ..##.
u 2 #...# #...# #...# #...# .####
v 2 #...# #...# #...# .#.#. ..#..
w 2 #...# #...# #.#.# #.#.# .#.#.
x 2 #...# .#.#. ..#.. .#.#. #...#
y 2 #...# #...# .#### ....# .###.
z 2 ##### ...#. ..#.. .#... #####
0 1 .###. #..## #.#.# ##..# .###.
1 1 .#. ##. .#. .#. ###
2 1 .###. #...# ...#. ..#.. #####
3 1 ####. ....# ..##. ....# ####.
4 1 #..#. #..#. ##### ...#. ...#.
5 1 ##### #.... ####. ....# ####.
6 1 .###. #.... ####. #...# .###.
7 1 ##### ....# ...#. ..#.. ..#..
8 1 .###. #...# .###. #...# .###.
9 1 .###. #...# .#### ....# .###.
. 5 # #
, 5 .# .# #.
: 2 # . . # .
; 2 .# .. .. .# #.
! 1 # # # . #
? 1 .###. #...# ...#. ..... ..#..
' 1 # #
" 1 #.# #.#
- 3 ###
– 3 ####
_ 6 #####
/ 1 ...# ..#. .#.. #... ....
\\ 1 #... .#.. ..#. ...# ....
( 1 .# #. #. #. .#
) 1 #. .# .# .# #.
« 2 .#.# #.#. .#.# ....
» 2 #.#. .#.# #.#. ....
* 1 #.# .#. #.#
+ 2 .#. ### .#.
= 2 #### .... ####
% 1 ##..# ...#. ..#.. .#... #..##
€ 1 .### ##.. ###. ##.. .###
$ 0 ..#.. .#### ##### ####. ..#..
& 1 .##.. #..#. .##.. #..#. .##.#
@ 1 .###. #..## #.#.# #.... .###.
# 1 .#.#. ##### .#.#. ##### .#.#.
à 0 ..#.. ..... .###. ....# .#### #...# .####
è 0 ..#.. ..... .###. #...# ##### #.... .###.
é 0 ...#. ..... .###. #...# ##### #.... .###.
ì 0 ..#.. ..... ..#.. ..... ..#.. ..#.. ..#..
ò 0 ..#.. ..... .###. #...# #...# #...# .###.
ù 0 ..#.. ..... #...# #...# #...# #...# .####
`;

  const GLYPHS = {};
  DATA.trim().split('\n').forEach((line) => {
    const parts = line.trim().split(' ');
    const ch = parts[0] === '' ? ' ' : parts[0];
    const off = parseInt(parts[1], 10);
    const rows = parts.slice(2);
    let w = 0;
    rows.forEach((r) => { w = Math.max(w, r.length); });
    const px = [];
    rows.forEach((r, j) => {
      for (let i = 0; i < r.length; i++) if (r[i] === '#') px.push([i, off + j]);
    });
    let ink = 0;
    px.forEach((p) => { ink = Math.max(ink, p[0] + 1); });
    GLYPHS[ch] = { px, w: ink || w, adv: (ink || w) + 1 };
  });
  GLYPHS[' '] = { px: [], w: 3, adv: 3 };

  // alias tipografici: virgolette curve, trattini, puntini e simboli dell'interfaccia
  const ALIAS = {
    '\u2019': "'", '\u2018': "'", '\u201c': '"', '\u201d': '"',
    '\u2014': '\u2013', '\u00ab': '\u00ab', '\u00bb': '\u00bb',
    '\u00e0': '\u00e0', '\u00e9': '\u00e9'
  };
  Object.keys(ALIAS).forEach((k) => { if (!GLYPHS[k] && GLYPHS[ALIAS[k]]) GLYPHS[k] = GLYPHS[ALIAS[k]]; });

  // glifi disegnati a parte: puntino centrale, freccia e cuneo dell'interfaccia, puntini di sospensione
  function glyph(ch, w, px) { GLYPHS[ch] = { px, w, adv: w + 1 }; }
  glyph('\u00b7', 2, [[0, 3]]);
  glyph('\u2026', 5, [[0, 5], [2, 5], [4, 5]]);
  glyph('\u25bc', 5, [[0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [1, 3], [2, 3], [3, 3], [2, 4]]);
  glyph('\u2023', 3, [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [2, 3]]);
  glyph('\u2192', 5, [[0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [2, 1], [3, 2], [3, 4], [2, 5]]);

  const FONT = {
    H: 7,
    LINE: 9,

    width(s) {
      let w = 0;
      for (const ch of s) { const g = GLYPHS[ch] || GLYPHS['?']; w += g.adv; }
      return w > 0 ? w - 1 : 0;
    },

    /** disegna testo; opt: {shadow: colore ombra 1px in basso a destra} */
    draw(buf, s, x, y, c, opt) {
      const o = opt || {};
      let cx = x;
      for (const ch of s) {
        const g = GLYPHS[ch] || GLYPHS['?'];
        if (o.shadow) for (const p of g.px) G.PX.set(buf, cx + p[0] + 1, y + p[1] + 1, o.shadow);
        for (const p of g.px) G.PX.set(buf, cx + p[0], y + p[1], c);
        cx += g.adv;
      }
      return cx - x;
    },

    /** manda a capo rispettando le parole; ritorna un array di righe */
    wrap(s, maxW) {
      const out = [];
      s.split('\n').forEach((para) => {
        const words = para.split(' ');
        let line = '';
        words.forEach((wd) => {
          const test = line ? line + ' ' + wd : wd;
          if (this.width(test) > maxW && line) { out.push(line); line = wd; }
          else line = test;
        });
        out.push(line);
      });
      return out;
    }
  };

  G.FONT = FONT;
})(window);
