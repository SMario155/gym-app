# GymTracker — Architettura e Stato Attuale

Progressive Web App (PWA) mobile-first per il tracciamento degli allenamenti in palestra, gestione delle schede e timer di recupero offline.

## Struttura Directory
- `index.html` — Struttura UI (Lobby + Allenamento Attivo, Schede, Esercizi, drawer impostazioni e timer flottante)
- `style.css` — Variabili tema scuro (`:root`), layout responsive, stile segmented-pill e card progressive
- `app.js` — Logica di stato, controllo anti-duplicati, rendering DOM, timer di recupero e persistenza `localStorage`
- `manifest.json` — Configurazione PWA/WebAPK standalone
- `sw.js` — Service Worker per cache offline (`CACHE_NAME = 'gymtracker-alpha-v4'`)
- `assets/` — Directory dedicata a icone, immagini e future tavole anatomiche

## Modello Dati (`localStorage`)
- **Chiave:** `gymtracker_alpha_v1`
- **Struttura oggetto `state`:**
  - `schemaVersion`: `1`
  - `exercises`: array di `{ id, name, primaryMuscle, secondaryMuscles[], defaultRest }`
  - `sessions`: array di `{ id, name, items: [{ exerciseId, lastNote, note, sets: [{ weight, reps, rpe, done, isWarmup?, justAdded? }] }] }`
  - `activeSessionId`: stringa ID della seduta selezionata
  - `isWorkoutActive`: booleano che distingue la Lobby dalla modalità Allenamento Attivo

## Mappa ID HTML Principali (`index.html`)
- **Header & Impostazioni:** `#btn-open-settings`, `#settings-icon`, `#settings-backdrop`, `#btn-close-settings`
- **Azioni Drawer:** `#btn-load-sample`, `#btn-export-data`, `#btn-import-data`, `#import-file-input`, `#btn-factory-reset`
- **Viste & Tab:** `#main-tabs`, `.tab[data-view="workout|builder|library"]`, `#view-workout`, `#view-builder`, `#view-library`
- **Workout (Lobby & Attivo):** `#workout-lobby`, `#workout-active`, `#active-workout-title`, `#btn-finish-workout`, `#workout-exercises-container`
- **Builder:** `#new-session-name`, `#btn-create-session`, `#builder-sessions-list`
- **Libreria:** `#new-ex-name`, `#new-ex-muscle`, `#new-ex-rest`, `#btn-add-exercise`, `#search-ex`, `#library-list`
- **Timer:** `#rest-timer-bar`, `#timer-display`, `#btn-timer-minus`, `#btn-timer-plus`, `#btn-timer-stop`

## Classi CSS Dinamiche e Funzioni Core (`style.css` / `app.js`)
- **Allenamento Attivo (`app.js`):** `startWorkoutSession(id)`, `renderWorkout()` (comparsa progressiva delle serie non completate + serie con `justAdded: true`), `addWarmupSet(itemIdx)`, `addSet(itemIdx)`, `toggleSet(itemIdx, setIdx, restSeconds)`, `#btn-finish-workout` (salva `note` in `lastNote`, rimuove `isWarmup`, azzera `done` e `justAdded`).
- **Anti-Duplicati (`app.js`):** controllo case-insensitive su nomi sedute (`#btn-create-session`), nomi esercizi in libreria (`#btn-add-exercise`) e filtro dinamico via `Set` degli esercizi già presenti in scheda (`renderBuilder()` / `addExToSession()`).
- **Stati UI (`style.css`):** `.hidden`, `.session-launch-card`, `.active-workout-header`, `.sets-remaining-badge.completed`, `.set-row.done`, `.set-row.warmup`, `.last-note-box`.

## Regole di Sviluppo e Collaborazione AI
1. **Modifiche chirurgiche (no riscritture integrali):** Non riscrivere mai interi file da zero. Individuare sempre la specifica funzione o blocco da sostituire e spiegare:
   - cosa faceva il codice precedente;
   - cosa fa il nuovo codice;
   - perché si sceglie quella soluzione rispetto ad altre.
2. **Gestione Cache Offline (`sw.js`):** Ogni nuovo asset inserito in `assets/` o modifica ai file core richiede l'aggiornamento dell'array `ASSETS` in `sw.js` e l'incremento della versione in `CACHE_NAME` (es. `v4` -> `v5`).
3. **Workflow Terminale:** L'utente utilizza Windows PowerShell per comandi locali e `git push` su GitHub Pages.
4. **Target Progetto:** Versione 1.0 completa (con mappa anatomica SVG e metriche tecniche) entro il **12 aprile 2027**.