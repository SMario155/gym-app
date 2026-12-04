# GymTracker — Architettura e Stato Attuale

Progressive Web App (PWA) mobile-first per il tracciamento degli allenamenti in palestra, gestione delle schede e timer di recupero offline.

## Struttura Directory
- `index.html` — Struttura UI (Lobby + Allenamento Attivo, Schede, Esercizi, drawer impostazioni, modale Patch Notes e timer flottante)
- `style.css` — Variabili tema scuro (`:root`), layout responsive, stile segmented-pill, card progressive, modale patch notes e controlli drag & drop/autocomplete
- `app.js` — Logica di stato, controllo anti-duplicati, modale Patch Notes versionata, rendering DOM, timer di recupero e persistenza `localStorage`
- `manifest.json` — Configurazione PWA/WebAPK standalone
- `sw.js` — Service Worker per cache offline (`CACHE_NAME = 'gymtracker-alpha-v11'`)
- `assets/` — Directory dedicata a icone, immagini e future tavole anatomiche

## Modello Dati (`localStorage`)
- **Chiave dati app:** `gymtracker_alpha_v1`
- **Chiave controllo versione:** `gymtracker_last_seen_version` (memorizza l'ultima `APP_VERSION` visualizzata dall'utente per mostrare le Patch Notes una sola volta ad ogni update)
- **Struttura oggetto `state`:**
  - `schemaVersion`: `1`
  - `exercises`: array di `{ id, name, primaryMuscle, secondaryMuscles[], defaultRest }`
  - `sessions`: array di `{ id, name, items: [{ exerciseId, lastNote, note, sets: [{ weight, reps, rpe, done, isWarmup?, justAdded? }] }] }`
  - `activeSessionId`: stringa ID della seduta selezionata
  - `isWorkoutActive`: booleano che distingue la Lobby dalla modalità Allenamento Attivo

## Mappa ID HTML Principali (`index.html`)
- **Header & Impostazioni:** `#btn-open-settings`, `#settings-icon`, `#settings-backdrop`, `#btn-close-settings`
- **Azioni Drawer:** `#btn-open-patchnotes`, `#settings-version-label`, `#btn-load-sample`, `#btn-export-data`, `#btn-import-data`, `#import-file-input`, `#btn-factory-reset`
- **Modale Patch Notes:** `#patchnotes-backdrop`, `#patchnotes-version-badge`, `#patchnotes-title`, `#patchnotes-body`, `#btn-close-patchnotes`, `#btn-close-patchnotes-x`
- **Viste & Tab:** `#main-tabs`, `.tab[data-view="workout|builder|library"]`, `#view-workout`, `#view-builder`, `#view-library`
- **Workout (Lobby & Attivo):** `#workout-lobby`, `#workout-active`, `#active-workout-title`, `#btn-finish-workout`, `#workout-exercises-container`
- **Builder:** `#new-session-name`, `#btn-create-session`, `#builder-sessions-list`, `#ac-input-${sIdx}`, `#ac-val-${sIdx}`, `#ac-list-${sIdx}`, `#builder-items-${sIdx}`
- **Libreria:** `#new-ex-name`, `#new-ex-muscle`, `#new-ex-rest`, `#btn-add-exercise`, `#search-ex`, `#library-list`
- **Timer:** `#rest-timer-bar`, `#timer-display`, `#btn-timer-minus`, `#btn-timer-plus`, `#btn-timer-stop`

## Funzioni Core e Funzionalità Implementate (`app.js`)
- **Versioning & Patch Notes (`APP_VERSION = '0.3.0-alpha'`):** `checkVersionUpdate()`, `renderPatchNotes()`, `openPatchNotes()`, `closePatchNotes()` (mostra novità della release e sezione *Novità in arrivo*).
- **Allenamento Attivo & Rimozione Serie:** `startWorkoutSession(id)`, `renderWorkout()`, `addWarmupSet(itemIdx)`, `addSet(itemIdx)`, `removeSet(itemIdx, setIdx)` (rimozione serie non completate con protezione di almeno 1 serie allenante), `toggleSet(itemIdx, setIdx, restSeconds)`, `#btn-finish-workout`.
- **Riordino Drag & Drop Touch-Friendly:** `setupTouchDragAndDrop(containerEl, itemSelector, onReorder)` basato su Pointer Events per riordinare gli esercizi tramite maniglia `.drag-handle` sia nel Builder sia in Allenamento Attivo.
- **Builder con Completamento Automatico:** `updateAutocompleteDropdown(sIdx, showAll)`, `selectAutocompleteExercise(sIdx, exId)`, `addExToSession(sIdx)` con filtro in tempo reale sugli esercizi non ancora presenti nella seduta.
- **Modifica Esercizi in Libreria:** `startEditExercise(exId)`, `saveEditExercise(exId)`, `cancelEditExercise()` per modificare nome, muscolo principale e recupero di default su esercizi predefiniti e personalizzati.

## Regole di Sviluppo e Collaborazione AI
1. **Modifiche chirurgiche (no riscritture integrali):** Salvo esplicita richiesta dell'utente, individuare sempre la specifica funzione o blocco da sostituire e spiegare cosa faceva prima, cosa fa ora e perché.
2. **Gestione Cache Offline (`sw.js`):** Ogni nuovo asset inserito in `assets/` o modifica ai file core richiede l'aggiornamento dell'array `ASSETS` in `sw.js` e l'incremento della versione in `CACHE_NAME` (es. `v11` -> `v12`).
3. **Workflow Terminale:** L'utente utilizza Windows PowerShell (incluso il terminale integrato di VS Code) per comandi locali e `git push` su GitHub Pages.
4. **Target Progetto:** Versione 1.0 completa (con grafici progressione carichi e mappa anatomica SVG) entro il **12 aprile 2027**.