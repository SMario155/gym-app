const STORAGE_KEY = 'gymtracker_alpha_v1';

const DEFAULT_EXERCISES = [
  { id: 'ex_1', name: 'Panca Inclinata 30° (Multipower)', primaryMuscle: 'Petto', secondaryMuscles: ['Spalle', 'Braccia'], defaultRest: 180 },
  { id: 'ex_2', name: 'Pec Fly', primaryMuscle: 'Petto', secondaryMuscles: [], defaultRest: 150 },
  { id: 'ex_3', name: 'Trazioni', primaryMuscle: 'Dorso', secondaryMuscles: ['Braccia'], defaultRest: 240 },
  { id: 'ex_4', name: 'Pulley a presa stretta', primaryMuscle: 'Dorso', secondaryMuscles: ['Braccia'], defaultRest: 180 },
  { id: 'ex_5', name: 'Military Press', primaryMuscle: 'Spalle', secondaryMuscles: ['Braccia'], defaultRest: 180 },
  { id: 'ex_6', name: 'Alzate laterali al cavo', primaryMuscle: 'Spalle', secondaryMuscles: [], defaultRest: 120 },
  { id: 'ex_7', name: 'Push Down con triangolo', primaryMuscle: 'Braccia', secondaryMuscles: [], defaultRest: 150 },
  { id: 'ex_8', name: 'Overhead Extension con corda', primaryMuscle: 'Braccia', secondaryMuscles: [], defaultRest: 180 },
  { id: 'ex_9', name: 'Spider Curl', primaryMuscle: 'Braccia', secondaryMuscles: [], defaultRest: 150 },
  { id: 'ex_10', name: 'Curl su panca 45 gradi', primaryMuscle: 'Braccia', secondaryMuscles: [], defaultRest: 120 },
  { id: 'ex_11', name: 'Hammer Curl', primaryMuscle: 'Braccia', secondaryMuscles: [], defaultRest: 120 },
  { id: 'ex_12', name: 'Squat', primaryMuscle: 'Gambe', secondaryMuscles: [], defaultRest: 240 },
  { id: 'ex_13', name: 'RDL (Romanian Deadlift)', primaryMuscle: 'Gambe', secondaryMuscles: ['Dorso'], defaultRest: 240 },
  { id: 'ex_14', name: 'Hip Thrust', primaryMuscle: 'Gambe', secondaryMuscles: [], defaultRest: 180 },
  { id: 'ex_15', name: 'Discesa cubo piedi pari e jump', primaryMuscle: 'Pliometria', secondaryMuscles: ['Gambe'], defaultRest: 90 },
  { id: 'ex_16', name: 'Vertical Jumps Doppio', primaryMuscle: 'Pliometria', secondaryMuscles: ['Gambe'], defaultRest: 90 },
  { id: 'ex_17', name: 'SL Box', primaryMuscle: 'Pliometria', secondaryMuscles: ['Gambe'], defaultRest: 90 },
  { id: 'ex_18', name: 'Seated Broad Jump', primaryMuscle: 'Pliometria', secondaryMuscles: ['Gambe'], defaultRest: 90 },
  { id: 'ex_19', name: 'Skip Monopodalico Laterale', primaryMuscle: 'Pliometria', secondaryMuscles: ['Gambe'], defaultRest: 90 }
];

function getInitialState() {
  return {
    schemaVersion: 1,
    exercises: JSON.parse(JSON.stringify(DEFAULT_EXERCISES)),
    sessions: [],
    activeSessionId: null,
    isWorkoutActive: false
  };
}

let state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || getInitialState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function switchTab(viewName) {
  document.querySelectorAll('.tab, .view').forEach(el => el.classList.remove('active'));
  document.querySelector(`.tab[data-view="${viewName}"]`).classList.add('active');
  document.getElementById(`view-${viewName}`).classList.add('active');
  renderAll();
}

// --- APERTURA / CHIUSURA DRAWER IMPOSTAZIONI ---
const settingsBackdrop = document.getElementById('settings-backdrop');
const openSettings = () => settingsBackdrop.classList.remove('hidden');
const closeSettings = () => settingsBackdrop.classList.add('hidden');

document.getElementById('btn-open-settings').addEventListener('click', openSettings);
document.getElementById('btn-close-settings').addEventListener('click', closeSettings);
settingsBackdrop.addEventListener('click', (e) => {
  if (e.target === settingsBackdrop) closeSettings();
});

// --- NAVIGAZIONE TABS ---
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => switchTab(tab.dataset.view));
});

// --- IMPOSTAZIONI: CARICA OFF-SEASON ---
document.getElementById('btn-load-sample').addEventListener('click', () => {
  if (!confirm('Vuoi caricare le sedute della scheda Off-Season (Upper, Gambe, Pliometria)?')) return;
  const makeSets = (n, w = '', r = '') => Array.from({ length: n }, () => ({ weight: w, reps: r, rpe: '', done: false }));
  
  state.sessions = [
    {
      id: 'sess_upper',
      name: 'Seduta Upper (Off-Season)',
      items: [
        { exerciseId: 'ex_1', lastNote: '', note: '', sets: makeSets(3, '20', '8') },
        { exerciseId: 'ex_2', lastNote: '', note: '', sets: makeSets(2, '54', '8') },
        { exerciseId: 'ex_3', lastNote: 'Corpo libero', note: '', sets: makeSets(3, '', '6') },
        { exerciseId: 'ex_4', lastNote: '', note: '', sets: makeSets(2, '45', '8') },
        { exerciseId: 'ex_5', lastNote: '', note: '', sets: makeSets(2, '10', '8') },
        { exerciseId: 'ex_6', lastNote: '', note: '', sets: makeSets(2, '14', '8') },
        { exerciseId: 'ex_7', lastNote: '', note: '', sets: makeSets(2, '41', '8') },
        { exerciseId: 'ex_8', lastNote: '', note: '', sets: makeSets(2, '32', '8') },
        { exerciseId: 'ex_9', lastNote: '', note: '', sets: makeSets(2, '7.5', '8') },
        { exerciseId: 'ex_10', lastNote: '', note: '', sets: makeSets(2, '', '') },
        { exerciseId: 'ex_11', lastNote: '', note: '', sets: makeSets(2, '8', '8') }
      ]
    },
    {
      id: 'sess_lower',
      name: 'Seduta Forza Arti Inferiori',
      items: [
        { exerciseId: 'ex_12', lastNote: '', note: '', sets: makeSets(3) },
        { exerciseId: 'ex_13', lastNote: '', note: '', sets: makeSets(3) },
        { exerciseId: 'ex_14', lastNote: '', note: '', sets: makeSets(3) }
      ]
    },
    {
      id: 'sess_plyo',
      name: 'Pliometria (60-120s)',
      items: [
        { exerciseId: 'ex_15', lastNote: 'Discesa dal cubo e salto in alto', note: '', sets: makeSets(3, 'BW', '6') },
        { exerciseId: 'ex_16', lastNote: 'Partenza da seduto, 2 salti consecutivi', note: '', sets: makeSets(3, 'BW', '6') },
        { exerciseId: 'ex_17', lastNote: 'Salto monopodalico sul box', note: '', sets: makeSets(3, 'BW', '6') },
        { exerciseId: 'ex_18', lastNote: 'Salto in avanti da seduto', note: '', sets: makeSets(3, 'BW', '6') },
        { exerciseId: 'ex_19', lastNote: '10s dx/sx ostacolo', note: '', sets: makeSets(3, 'BW', '10s') }
      ]
    }
  ];
  state.activeSessionId = 'sess_upper';
  state.isWorkoutActive = false;
  saveState();
  closeSettings();
  switchTab('workout');
});

// --- IMPOSTAZIONI: ESPORTA / IMPORTA BACKUP ---
document.getElementById('btn-export-data').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `gymtracker_backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('btn-import-data').addEventListener('click', () => {
  document.getElementById('import-file-input').click();
});

document.getElementById('import-file-input').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const imported = JSON.parse(ev.target.result);
      if (!imported.exercises || !imported.sessions) throw new Error('Formato non valido');
      state = imported;
      saveState();
      closeSettings();
      alert('Backup ripristinato con successo!');
      switchTab('workout');
    } catch {
      alert('File di backup non valido.');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

// --- IMPOSTAZIONI: RESET STATO INIZIALE ---
document.getElementById('btn-factory-reset').addEventListener('click', () => {
  if (!confirm('Sei sicuro? Cancellerai tutte le sedute, i carichi salvati e gli esercizi personalizzati.')) return;
  localStorage.removeItem(STORAGE_KEY);
  state = getInitialState();
  saveState();
  clearInterval(timerInterval);
  document.getElementById('rest-timer-bar').classList.add('hidden');
  closeSettings();
  switchTab('workout');
});

// --- RENDER ALLENAMENTO (LOBBY + ALLENAMENTO ATTIVO) ---
function renderWorkout() {
  const tabsNav = document.getElementById('main-tabs');
  const lobbyEl = document.getElementById('workout-lobby');
  const activeEl = document.getElementById('workout-active');
  const container = document.getElementById('workout-exercises-container');

  // Se l'allenamento è attivo ma la seduta non esiste più, torniamo alla lobby
  const activeSession = state.sessions.find(s => s.id === state.activeSessionId);
  if (state.isWorkoutActive && !activeSession) {
    state.isWorkoutActive = false;
    saveState();
  }

  // --- STATO 1: LOBBY (SCELTA DELLA SCHEDA) ---
  if (!state.isWorkoutActive) {
    tabsNav.classList.remove('hidden');
    lobbyEl.classList.remove('hidden');
    activeEl.classList.add('hidden');

    if (state.sessions.length === 0) {
      lobbyEl.innerHTML = `
        <div class="card" style="text-align:center; padding: 26px 18px;">
          <h2 style="font-size:1.15rem; margin-bottom:8px;">Nessuna scheda disponibile</h2>
          <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:18px;">
            Per cominciare l'allenamento devi prima <b>creare una scheda</b> nella sezione Schede oppure <b>caricare la scheda Off-Season</b> dalle impostazioni.
          </p>
          <div style="display:flex; flex-direction:column; gap:10px;">
            <button class="btn-primary full-width" onclick="switchTab('builder')">Vai a Crea Schede</button>
            <button class="btn-ghost full-width" style="padding:11px;" onclick="document.getElementById('btn-open-settings').click()">Apri Impostazioni (Carica Off-Season)</button>
          </div>
        </div>
      `;
      return;
    }

    lobbyEl.innerHTML = `
      <div class="lobby-intro">SELEZIONA UNA SCHEDA PER INIZIARE</div>
      ${state.sessions.map(sess => {
        const totalEx = sess.items.length;
        const totalWorkingSets = sess.items.reduce(
          (acc, it) => acc + it.sets.filter(s => !s.isWarmup).length, 0
        );
        return `
          <div class="session-launch-card">
            <div>
              <h2>${sess.name}</h2>
              <div class="session-meta">${totalEx} esercizi · ${totalWorkingSets} serie allenanti</div>
            </div>
            <button class="btn-start-workout" onclick="startWorkoutSession('${sess.id}')">
              ▶ Avvia Scheda
            </button>
          </div>
        `;
      }).join('')}
    `;
    return;
  }

  // --- STATO 2: MODALITÀ ALLENAMENTO ATTIVO ---
  tabsNav.classList.add('hidden');
  lobbyEl.classList.add('hidden');
  activeEl.classList.remove('hidden');
  document.getElementById('active-workout-title').textContent = activeSession.name;

  if (activeSession.items.length === 0) {
    container.innerHTML = '<div class="card"><p style="color:var(--text-muted);font-size:0.9rem;">Questa seduta è vuota. Premi <b>Termina</b> e aggiungi esercizi dalla sezione <b>Schede</b>.</p></div>';
    return;
  }

  container.innerHTML = activeSession.items.map((item, itemIdx) => {
    const ex = state.exercises.find(e => e.id === item.exerciseId) || { name: 'Esercizio rimosso', primaryMuscle: '-', defaultRest: 0 };

    // Calcolo serie allenanti rimanenti (escludendo il riscaldamento)
    const remainingWorkingSets = item.sets.filter(s => !s.isWarmup && !s.done).length;
    const isExerciseDone = remainingWorkingSets === 0;

    // Indice della prima serie non ancora completata (per rivelazione progressiva)
    const firstUndoneIdx = item.sets.findIndex(s => !s.done);

    // Numerazione progressiva solo per le serie allenanti (1, 2, 3...)
    let workingCounter = 0;

    const setsHtml = item.sets.map((set, setIdx) => {
      if (!set.isWarmup) workingCounter++;

      // Mostriamo le serie già fatte, la prossima serie attiva, oppure una serie appena aggiunta con "+ Serie"
      const isVisible = set.done || setIdx === firstUndoneIdx || set.justAdded;
      if (!isVisible) return '';

      const rowLabel = set.isWarmup ? 'W' : workingCounter;
      const restTime = set.isWarmup ? 60 : ex.defaultRest;

      return `
        <div class="set-row ${set.done ? 'done' : ''} ${set.isWarmup ? 'warmup' : ''}">
          <span class="set-num" title="${set.isWarmup ? 'Riscaldamento / Avvicinamento' : 'Serie allenante'}">
            ${rowLabel}${set.isWarmup && !set.done ? `<button class="btn-remove-warmup" onclick="removeSet(${itemIdx}, ${setIdx})" title="Rimuovi">✕</button>` : ''}
          </span>
          <input type="text" placeholder="Kg" value="${set.weight}" onchange="updateSet(${itemIdx}, ${setIdx}, 'weight', this.value)">
          <input type="text" placeholder="Reps" value="${set.reps}" onchange="updateSet(${itemIdx}, ${setIdx}, 'reps', this.value)">
          <button class="set-check" onclick="toggleSet(${itemIdx}, ${setIdx}, ${restTime})">✓</button>
        </div>
      `;
    }).join('');

    const badgeText = isExerciseDone
      ? 'Completato ✓'
      : `${remainingWorkingSets} ${remainingWorkingSets === 1 ? 'serie rimasta' : 'serie rimaste'}`;

    return `
      <div class="card">
        <div class="card-header">
          <div>
            <h2>${ex.name}</h2>
            <span class="muscle-tag" style="display:inline-block; margin-top:6px;">${ex.primaryMuscle}${ex.defaultRest > 0 ? ` · ${ex.defaultRest}s` : ''}</span>
          </div>
          <div class="ex-badges">
            <span class="sets-remaining-badge ${isExerciseDone ? 'completed' : ''}">${badgeText}</span>
          </div>
        </div>

        ${item.lastNote ? `
          <div class="last-note-box">
            <strong>Nota precedente:</strong> ${item.lastNote}
          </div>
        ` : ''}

        <div class="set-row" style="margin-bottom:4px;font-size:0.7rem;color:var(--text-muted);text-align:center;">
          <span>#</span><span>KG</span><span>REPS</span><span>OK</span>
        </div>

        ${setsHtml}

        <div class="row" style="margin-top:10px;">
          <button class="btn-warmup" onclick="addWarmupSet(${itemIdx})">+ Riscaldamento</button>
          <button class="btn-ghost" onclick="addSet(${itemIdx})">+ Serie</button>
        </div>

        ${isExerciseDone ? `
          <input type="text" class="note-input" style="margin-top:10px;" placeholder="Note di oggi (saranno mostrate la prossima volta)..." value="${item.note || ''}" onchange="updateNote(${itemIdx}, this.value)">
        ` : ''}
      </div>
    `;
  }).join('');
}

window.startWorkoutSession = (sessionId) => {
  state.activeSessionId = sessionId;
  state.isWorkoutActive = true;
  saveState();
  renderWorkout();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

document.getElementById('btn-finish-workout').addEventListener('click', () => {
  if (!confirm('Vuoi terminare l\'allenamento? I pesi e le ripetizioni resteranno salvati per la prossima volta.')) return;

  const session = state.sessions.find(s => s.id === state.activeSessionId);
  if (session) {
    session.items.forEach(item => {
      // Se hai scritto una nota nuova oggi, diventa la "Nota precedente" per la prossima seduta
      if (item.note && item.note.trim() !== '') {
        item.lastNote = item.note.trim();
        item.note = '';
      }

      // Rimuove le serie di riscaldamento temporanee e azzera le spunte mantendo carichi e reps
      item.sets = item.sets
        .filter(s => !s.isWarmup)
        .map(s => ({ ...s, done: false, justAdded: false }));
    });
  }

  state.isWorkoutActive = false;
  clearInterval(timerInterval);
  document.getElementById('rest-timer-bar').classList.add('hidden');
  saveState();
  renderWorkout();
});

window.updateSet = (itemIdx, setIdx, field, val) => {
  const session = state.sessions.find(s => s.id === state.activeSessionId);
  session.items[itemIdx].sets[setIdx][field] = val;
  saveState();
};

window.updateNote = (itemIdx, val) => {
  const session = state.sessions.find(s => s.id === state.activeSessionId);
  session.items[itemIdx].note = val;
  saveState();
};

window.addWarmupSet = (itemIdx) => {
  const session = state.sessions.find(s => s.id === state.activeSessionId);
  const itemsSets = session.items[itemIdx].sets;
  // Inserisce la serie di avvicinamento subito prima della prima serie non ancora spuntata
  const insertIdx = itemsSets.findIndex(s => !s.done);
  const warmupObj = { weight: '', reps: '', rpe: '', done: false, isWarmup: true };

  if (insertIdx === -1) {
    itemsSets.push(warmupObj);
  } else {
    itemsSets.splice(insertIdx, 0, warmupObj);
  }
  saveState();
  renderWorkout();
};

window.removeSet = (itemIdx, setIdx) => {
  const session = state.sessions.find(s => s.id === state.activeSessionId);
  session.items[itemIdx].sets.splice(setIdx, 1);
  saveState();
  renderWorkout();
};

window.addSet = (itemIdx) => {
  const session = state.sessions.find(s => s.id === state.activeSessionId);
  const lastWorkingSet = [...session.items[itemIdx].sets].reverse().find(s => !s.isWarmup) || { weight: '', reps: '', rpe: '' };
  session.items[itemIdx].sets.push({
    weight: lastWorkingSet.weight,
    reps: lastWorkingSet.reps,
    rpe: '',
    done: false,
    isWarmup: false,
    justAdded: true
  });
  saveState();
  renderWorkout();
};

window.toggleSet = (itemIdx, setIdx, restSeconds) => {
  const session = state.sessions.find(s => s.id === state.activeSessionId);
  const set = session.items[itemIdx].sets[setIdx];
  set.done = !set.done;
  saveState();
  renderWorkout();
  if (set.done && restSeconds > 0) startTimer(restSeconds);
};

// --- RENDER BUILDER SCHEDE ---
document.getElementById('btn-create-session').addEventListener('click', () => {
  const input = document.getElementById('new-session-name');
  const name = input.value.trim();
  if (!name) return;

  const isDuplicateSession = state.sessions.some(
    s => s.name.trim().toLowerCase() === name.toLowerCase()
  );
  if (isDuplicateSession) {
    alert(`Esiste già una seduta chiamata "${name}"!`);
    return;
  }

  const newSess = { id: 'sess_' + Date.now(), name, items: [] };
  state.sessions.push(newSess);
  state.activeSessionId = newSess.id;
  input.value = '';
  saveState();
  renderBuilder();
});

function renderBuilder() {
  const list = document.getElementById('builder-sessions-list');

  list.innerHTML = state.sessions.map((sess, sIdx) => {
    const usedIds = new Set(sess.items.map(it => it.exerciseId));
    const availableExercises = state.exercises.filter(e => !usedIds.has(e.id));

    const exOptions = availableExercises.length > 0
      ? availableExercises.map(e => `<option value="${e.id}">[${e.primaryMuscle}] ${e.name}</option>`).join('')
      : '<option value="">Tutti gli esercizi già inseriti</option>';

    return `
      <div class="card">
        <div class="card-header">
          <h2>${sess.name}</h2>
          <button class="btn-ghost" style="color:var(--danger);" onclick="deleteSession(${sIdx})">Elimina</button>
        </div>
        <div class="row" style="margin-bottom:10px;">
          <select id="sel-ex-${sIdx}" ${availableExercises.length === 0 ? 'disabled' : ''}>${exOptions}</select>
          <input type="number" id="sel-sets-${sIdx}" value="3" min="1" max="10" style="width:70px;" title="Serie" ${availableExercises.length === 0 ? 'disabled' : ''}>
          <button class="btn-primary" onclick="addExToSession(${sIdx})" ${availableExercises.length === 0 ? 'disabled' : ''}>+</button>
        </div>
        ${sess.items.map((it, iIdx) => {
          const ex = state.exercises.find(e => e.id === it.exerciseId);
          return `
            <div class="ex-item">
              <span>${ex ? ex.name : 'Esercizio'} <b>(${it.sets.length} serie)</b></span>
              <button class="btn-ghost" onclick="removeExFromSession(${sIdx}, ${iIdx})">✕</button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }).join('');
}

window.addExToSession = (sIdx) => {
  const selectEl = document.getElementById(`sel-ex-${sIdx}`);
  const exId = selectEl.value;
  if (!exId) return;

  const alreadyExists = state.sessions[sIdx].items.some(it => it.exerciseId === exId);
  if (alreadyExists) return;

  const numSets = parseInt(document.getElementById(`sel-sets-${sIdx}`).value) || 3;
  state.sessions[sIdx].items.push({
    exerciseId: exId,
    lastNote: '',
    note: '',
    sets: Array.from({ length: numSets }, () => ({ weight: '', reps: '', rpe: '', done: false }))
  });
  saveState();
  renderBuilder();
};

window.removeExFromSession = (sIdx, iIdx) => {
  state.sessions[sIdx].items.splice(iIdx, 1);
  saveState();
  renderBuilder();
};

window.deleteSession = (sIdx) => {
  if (!confirm('Eliminare questa seduta?')) return;
  state.sessions.splice(sIdx, 1);
  saveState();
  renderBuilder();
};

// --- RENDER LIBRERIA ESERCIZI ---
document.getElementById('btn-add-exercise').addEventListener('click', () => {
  const name = document.getElementById('new-ex-name').value.trim();
  const muscle = document.getElementById('new-ex-muscle').value || 'Generale';
  const restRaw = document.getElementById('new-ex-rest').value;
  const rest = restRaw !== '' ? parseInt(restRaw) : 0;
  if (!name) return;

  const isDuplicate = state.exercises.some(
    ex => ex.name.trim().toLowerCase() === name.toLowerCase()
  );
  if (isDuplicate) {
    alert(`L'esercizio "${name}" è già presente nella libreria!`);
    return;
  }

  state.exercises.unshift({
    id: 'ex_' + Date.now(),
    name,
    primaryMuscle: muscle,
    secondaryMuscles: [],
    defaultRest: rest
  });

  document.getElementById('new-ex-name').value = '';
  document.getElementById('new-ex-muscle').value = '';
  document.getElementById('new-ex-rest').value = '';
  saveState();
  renderLibrary();
});

document.getElementById('search-ex').addEventListener('input', renderLibrary);

function renderLibrary() {
  const q = document.getElementById('search-ex').value.toLowerCase();
  const filtered = state.exercises.filter(e =>
    e.name.toLowerCase().includes(q) || e.primaryMuscle.toLowerCase().includes(q)
  );
  document.getElementById('library-list').innerHTML = `<div class="card">` + filtered.map(e => `
    <div class="ex-item">
      <div>
        <div style="font-weight:600;font-size:0.9rem;">${e.name}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">
          ${e.defaultRest > 0 ? `Recupero default: ${e.defaultRest}s` : 'Nessun timer automatico'}
        </div>
      </div>
      <span class="muscle-tag">${e.primaryMuscle}</span>
    </div>
  `).join('') + `</div>`;
}

// --- TIMER RECUPERO ---
let timerInterval = null;
let remainingSeconds = 0;

function startTimer(sec) {
  clearInterval(timerInterval);
  remainingSeconds = sec;
  document.getElementById('rest-timer-bar').classList.remove('hidden');
  updateTimerDisplay();

  timerInterval = setInterval(() => {
    remainingSeconds--;
    updateTimerDisplay();
    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      if (navigator.vibrate) navigator.vibrate([300, 100, 300]);
      document.getElementById('timer-display').textContent = 'PRONTO!';
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = String(Math.floor(Math.max(0, remainingSeconds) / 60)).padStart(2, '0');
  const s = String(Math.max(0, remainingSeconds) % 60).padStart(2, '0');
  document.getElementById('timer-display').textContent = `${m}:${s}`;
}

document.getElementById('btn-timer-minus').onclick = () => { remainingSeconds = Math.max(0, remainingSeconds - 15); updateTimerDisplay(); };
document.getElementById('btn-timer-plus').onclick = () => { remainingSeconds += 15; updateTimerDisplay(); };
document.getElementById('btn-timer-stop').onclick = () => { clearInterval(timerInterval); document.getElementById('rest-timer-bar').classList.add('hidden'); };

function renderAll() {
  renderWorkout();
  renderBuilder();
  renderLibrary();
}

renderAll();
// --- REGISTRAZIONE SERVICE WORKER (OFFLINE / WEBAPK) ---
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}