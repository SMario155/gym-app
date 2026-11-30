# GymTracker — Architettura e Stato Attuale

Progressive Web App (PWA) mobile-first per il tracciamento degli allenamenti in palestra, gestione delle schede e timer di recupero offline.

## Struttura Directory
- `index.html` — Struttura UI (3 viste principali + drawer impostazioni + barra timer fissa)
- `style.css` — Variabili tema scuro (`:root`) e layout responsive
- `app.js` — Logica di stato, rendering DOM, timer di recupero e persistenza `localStorage`
- `manifest.json` — Configurazione PWA/WebAPK standalone
- `sw.js` — Service Worker per cache offline (`CACHE_NAME = 'gymtracker-alpha-v1'`)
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

## Classi CSS Dinamiche e Funzioni Core (`style.css` / `app.js`)
- *Da completare nella prossima sessione leggendo i file attuali prima di iniziare le modifiche UI/UX*

## Regole di Sviluppo e Collaborazione AI
1. **Modifiche chirurgiche (no riscritture integrali):** Non riscrivere mai interi file da zero. Individuare sempre la specifica funzione o blocco da sostituire e spiegare:
   - cosa faceva il codice precedente;
   - cosa fa il nuovo codice;
   - perché si sceglie quella soluzione rispetto ad altre.
2. **Gestione Cache Offline (`sw.js`):** Ogni nuovo asset inserito in `assets/` o modifica ai file core richiede l'aggiornamento dell'array `ASSETS` in `sw.js` e l'incremento della versione in `CACHE_NAME` (es. `v1` -> `v2`).
3. **Workflow Terminale:** L'utente utilizza Windows PowerShell per comandi locali e `git push` su GitHub Pages.
4. **Target Progetto:** Versione 1.0 completa (con mappa anatomica SVG e metriche tecniche) entro il **12 aprile 2027**.
