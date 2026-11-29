# GymTracker — Architettura e Stato Attuale

## Struttura Directory
- `index.html` — Struttura UI (3 tab + drawer impostazioni + barra timer fissa)
- `style.css` — Variabili tema scuro (`:root`) e layout mobile-first
- `app.js` — Logica di stato, rendering DOM, timer e gestione `localStorage`
- `manifest.json` — Configurazione PWA/WebAPK
- `sw.js` — Service Worker (`CACHE_NAME = 'gymtracker-alpha-v1'`)
- `assets/` — Directory dedicata a icone, immagini e future tavole anatomiche

## Modello Dati (`localStorage`)
- **Chiave:** `gymtracker_alpha_v1`
- **Struttura oggetto `state`:**
  - `schemaVersion`: `1`
  - `exercises`: array di `{ id, name, primaryMuscle, secondaryMuscles[], defaultRest }`
  - `sessions`: array di `{ id, name, items: [{ exerciseId, note, sets: [{ weight, reps, rpe, done }] }] }`
  - `activeSessionId`: stringa ID della seduta selezionata

## Mappa ID HTML Principali (`index.html`)
- **Header & Impostazioni:** `#btn-open-settings`, `#settings-icon`, `#settings-backdrop`, `#btn-close-settings`
- **Azioni Drawer:** `#btn-load-sample`, `#btn-export-data`, `#btn-import-data`, `#import-file-input`, `#btn-factory-reset`
- **Viste & Tab:** `.tab[data-view="workout|builder|library"]`, `#view-workout`, `#view-builder`, `#view-library`
- **Workout Live:** `#active-session-select`, `#workout-exercises-container`
- **Builder:** `#new-session-name`, `#btn-create-session`, `#builder-sessions-list`
- **Libreria:** `#new-ex-name`, `#new-ex-muscle`, `#new-ex-rest`, `#btn-add-exercise`, `#search-ex`, `#library-list`
- **Timer:** `#rest-timer-bar`, `#timer-display`, `#btn-timer-minus`, `#btn-timer-plus`, `#btn-timer-stop`

## Regole di Sviluppo Concordate
1. Niente riscritture integrali dei file: procedere per modifiche chirurgiche spiegando sempre cosa faceva il codice precedente, cosa fa il nuovo e perché si sceglie quella soluzione.
2. Ogni volta che si aggiunge un file in `assets/` o si modificano i file core, aggiungerlo all'array `ASSETS` in `sw.js` e incrementare la versione di `CACHE_NAME`.
3. Scadenza progetto: **12 aprile 2027**.
