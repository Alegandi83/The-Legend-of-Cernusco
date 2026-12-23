# SINDACO!

> da Cernusco sul Naviglio a Palazzo Marino

Avventura grafica punta-e-clicca in pixel art, in italiano. Ambrogio Bussola, 26 anni, vuole diventare
sindaco di Milano: comincia da un gazebo storto sull'alzaia della Martesana.

Tutto originale e tutto disegnato da codice: non c'è un solo file di immagine o di audio nel progetto.
Sfondi, personaggi, font e musica sono generati a runtime.

![Quattro scene del gioco: l'alzaia della Martesana a Cernusco, Piazza del Duomo, la Galleria e la Darsena dei Navigli](docs/screenshots.png)

<sub>In senso orario dall'alto a sinistra: l'alzaia della Martesana · Piazza del Duomo · la Darsena e i Navigli · la Galleria.</sub>

## Come si gioca

Apri `index.html` con un doppio clic (non serve alcun server né build).

| Comando | Effetto |
|---|---|
| clic | cammina, parla, interagisci |
| tasto destro | osserva |
| clic sull'icona in basso | prendi in mano un oggetto, poi clic sul bersaglio |
| `M` | mappa della metropolitana (dall'Atto II) |
| `S` | audio acceso/spento |
| `Esc` | pausa |
| `Maiusc+D` | mostra walkbox e hotspot (debug) |

Il gioco si salva da solo in `localStorage`.

### Su telefono e tablet

Stesso gioco, stessa pagina: il canvas riempie lo schermo e i comandi passano al dito.

| Gesto | Effetto |
|---|---|
| tocco breve | cammina, parla, interagisci |
| pressione lunga | osserva (come il tasto destro) |
| tocco sull'icona in basso | prendi in mano un oggetto, poi tocca il bersaglio |
| `M` nell'HUD | mappa della metropolitana (dall'Atto II) |
| `. . .` nell'HUD | pausa, audio acceso/spento, aiuto |

Si gioca in orizzontale: in verticale il gioco avvisa e si può comunque proseguire.
L'audio parte al primo tocco (i browser lo concedono solo dentro un gesto) e su iPhone
resta udibile anche con l'interruttore del silenzioso inserito.

## Struttura

| File | Contenuto |
|---|---|
| `js/palette.js` | 56 colori in ramp coerenti; l'indice 0 è trasparente |
| `js/pixel.js` | disegno su buffer a indici di palette: primitive, dithering, ramp di luce, outline |
| `js/font.js` | font bitmap 5×7 proprio, con accenti italiani |
| `js/sprites.js` | personaggi parametrici 18×32, ritratti 40×40, icone 16×16 |
| `js/paint.js` | pittori riusabili: cielo, edifici, alberi, acqua, pavimentazioni, arredo urbano |
| `js/engine.js` | telecamera, camminata nella walkbox con scala prospettica, hotspot, coda di azioni |
| `js/ui.js` | HUD, dialoghi con ritratto, inventario, mappa della metro, menu, titoli |
| `js/audio.js` | effetti e due temi a onde quadre, generati con WebAudio |
| `js/state.js` | consenso, atto, flag, inventario, salvataggio |
| `js/cast.js`, `js/items.js` | personaggi e oggetti |
| `js/scenes/*.js` | una scena per file: sfondo, hotspot, NPC, dialoghi |
| `specs/design.md` | premessa, atti, meccaniche, scelte tecniche |

## Aggiungere una scena

Un file in `js/scenes/`, una `G.ENG.define({...})` e una riga in `index.html`. Il contratto è descritto
in `specs/design.md`; `js/scenes/martesana.js` è la scena di riferimento.
