# SINDACO! — da Cernusco sul Naviglio a Palazzo Marino

Avventura grafica punta-e-clicca in pixel art. Tono: avventuroso, ironico, irriverente.
Tutto originale: nessun personaggio, marchio o opera esistente; i luoghi sono reinterpretati in chiave satirica.

## 1. Premessa

Ambrogio Bussola, 26 anni, laurea triennale in Scienze della Comunicazione e un sogno: il balcone di Palazzo Marino.
Comincia però dove tutti cominciano: un gazebo storto sull'alzaia della Martesana, a Cernusco sul Naviglio.

## 2. Obiettivo del giocatore

Portare il **Consenso** da 0 a 100 attraversando tre atti, raccogliendo firme, endorsement e figuracce.

## 3. Atti

| Atto | Dove | Traguardo |
|---|---|---|
| I — *La gavetta* | Cernusco sul Naviglio | 100 firme per la lista «Cernusco Avanti»: modulo bollato, penna che scrive, gazebo |
| II — *Il trionfo locale* | Cernusco | Vinci le comunali, ottieni la fascia tricolore (taglia M) |
| III — *La scalata* | Milano | Quattro endorsement (Duomo, Navigli, Porta Nuova, San Siro) e le chiavi di Palazzo Marino |

## 4. Scene

**Cernusco sul Naviglio:** alzaia della Martesana · piazza del municipio · capolinea della metropolitana
· bar dello Sport · parco della villa settecentesca

**Milano:** stazione centrale · piazza del Duomo · galleria · Darsena e Navigli · Porta Nuova
· stadio · Palazzo Marino

## 5. Meccaniche

- **Movimento:** clic sul pavimento, il personaggio cammina nella *walkbox*; scala con la profondità.
- **Interazione:** clic su un hotspot = azione contestuale, tasto destro = osserva. L'etichetta appare al passaggio.
- **Dialoghi:** ad albero, con scelte che muovono il Consenso; ritratti pixel dei personaggi.
- **Inventario:** barra in basso, combinazione oggetto → hotspot.
- **Viaggio:** mappa della metropolitana, sbloccata a fine Atto I.
- **Salvataggio:** automatico in `localStorage`.

## 6. Scelte tecniche

| Decisione | Perché |
|---|---|
| Canvas 2D a **384×216** con upscale intero | pixel autentici, nessuna interpolazione |
| Buffer a **indici di palette** (non RGBA) | disciplina cromatica, dithering vero, ramp di luce |
| Pixel art **disegnata da codice** | niente asset binari, tutto versionabile e modificabile |
| Script classici, nessun bundler | si apre con doppio clic, senza build |
| Font bitmap 5×7 proprio | coerenza con la grafica, accenti italiani inclusi |

## 7. Palette

32 colori in ramp (cielo, pietra, mattone, fogliame, acqua, incarnato) più accenti: verde metropolitana,
rosso-bianco del gonfalone, giallo gazebo.
