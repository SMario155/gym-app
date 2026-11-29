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
    activeSessionId: null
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
        { exerciseId: 'ex_1', note: '', sets: makeSets(3, '20', '8') },
        { exerciseId: 'ex_2', note: '', sets: makeSets(2, '54', '8') },
        { exerciseId: 'ex_3', note: 'Corpo libero', sets: makeSets(3, '', '6') },
        { exerciseId: 'ex_4', note: '', sets: makeSets(2, '45', '8') },
        { exerciseId: 'ex_5', note: '', sets: makeSets(2, '10', '8') },
        { exerciseId: 'ex_6', note: '', sets: makeSets(2, '14', '8') },
        { exerciseId: 'ex_7', note: '', sets: makeSets(2, '41', '8') },
        { exerciseId: 'ex_8', note: '', sets: makeSets(2, '32', '8') },
        { exerciseId: 'ex_9', note: '', sets: makeSets(2, '7.5', '8') },
        { exerciseId: 'ex_10', note: '', sets: makeSets(2, '', '') },
        { exerciseId: 'ex_11', note: '', sets: makeSets(2, '8', '8') }
      ]
    },
    {
      id: 'sess_lower',
      name: 'Seduta Forza Arti Inferiori',
      items: [
        { exerciseId: 'ex_12', note: '', sets: makeSets(3) },
        { exerciseId: 'ex_13', note: '', sets: makeSets(3) },
        { exerciseId: 'ex_14', note: '', sets: makeSets(3) }
      ]
    },
    {
      id: 'sess_plyo',
      name: 'Pliometria (60-120s)',
      items: [
        { exerciseId: 'ex_15', note: 'Discesa dal cubo e salto in alto', sets: makeSets(3, 'BW', '6') },
        { exerciseId: 'ex_16', note: 'Partenza da seduto, 2 salti consecutivi', sets: makeSets(3, 'BW', '6') },
        { exerciseId: 'ex_17', note: 'Salto monopodalico sul box', sets: makeSets(3, 'BW', '6') },
        { exerciseId: 'ex_18', note: 'Salto in avanti da seduto', sets: makeSets(3, 'BW', '6') },
        { exerciseId: 'ex_19', note: '10s dx/sx ostacolo', sets: makeSets(3, 'BW', '10s') }
      ]
    }
  ];
  state.activeSessionId = 'sess_upper';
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

// --- RENDER ALLENAMENTO ---
function renderWorkout() {
  const select = document.getElementById('active-session-select');
  const container = document.getElementById('workout-exercises-container');

  if (state.sessions.length === 0) {
    select.innerHTML = '<option>Nessuna scheda presente</option>';
    container.innerHTML = '<div class="card"><p style="color:var(--text-muted);font-size:0.9rem;">Vai su <b>Schede</b> per crearne una oppure apri il menu <b>⚙️</b> in alto a destra per caricare la scheda Off-Season.</p></div>';
    return;
  }

  if (!state.activeSessionId || !state.sessions.find(s => s.id === state.activeSessionId)) {
    state.activeSessionId = state.sessions[0].id;
  }

  select.innerHTML = state.sessions.map(s =>
    `<option value="${s.id}" ${s.id === state.activeSessionId ? 'selected' : ''}>${s.name}</option>`
  ).join('');

  select.onchange = (e) => {
    state.activeSessionId = e.target.value;
    saveState();
    renderWorkout();
  };

  const session = state.sessions.find(s => s.id === state.activeSessionId);
  if (session.items.length === 0) {
    container.innerHTML = '<div class="card"><p style="color:var(--text-muted);font-size:0.9rem;">Seduta vuota. Aggiungi esercizi dalla tab <b>Schede</b>.</p></div>';
    return;
  }

  container.innerHTML = session.items.map((item, itemIdx) => {
    const ex = state.exercises.find(e => e.id === item.exerciseId) || { name: 'Esercizio rimosso', primaryMuscle: '-', defaultRest: 0 };
    const setsHtml = item.sets.map((set, setIdx) => `
      <div class="set-row ${set.done ? 'done' : ''}">
        <span class="set-num">${setIdx + 1}</span>
        <input type="text" placeholder="Kg" value="${set.weight}" onchange="updateSet(${itemIdx}, ${setIdx}, 'weight', this.value)">
        <input type="text" placeholder="Reps" value="${set.reps}" onchange="updateSet(${itemIdx}, ${setIdx}, 'reps', this.value)">
        <input type="text" placeholder="RPE" value="${set.rpe}" onchange="updateSet(${itemIdx}, ${setIdx}, 'rpe', this.value)">
        <button class="set-check" onclick="toggleSet(${itemIdx}, ${setIdx}, ${ex.defaultRest})">✓</button>
      </div>
    `).join('');

    return `
      <div class="card">
        <div class="card-header">
          <h2>${ex.name}</h2>
          <span class="muscle-tag">${ex.primaryMuscle}${ex.defaultRest > 0 ? ` · ${ex.defaultRest}s` : ''}</span>
        </div>
        <div class="set-row" style="margin-bottom:4px;font-size:0.7rem;color:var(--text-muted);text-align:center;">
          <span>#</span><span>KG</span><span>REPS</span><span>RPE</span><span>OK</span>
        </div>
        ${setsHtml}
        <div class="row" style="margin-top:8px;">
          <button class="btn-ghost" onclick="addSet(${itemIdx})">+ Serie</button>
          <input type="text" class="note-input" style="margin-top:0;" placeholder="Note (es. 10 lato, 6sx/4dx)..." value="${item.note || ''}" onchange="updateNote(${itemIdx}, this.value)">
        </div>
      </div>
    `;
  }).join('');
}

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

window.addSet = (itemIdx) => {
  const session = state.sessions.find(s => s.id === state.activeSessionId);
  const lastSet = session.items[itemIdx].sets.slice(-1)[0] || { weight: '', reps: '', rpe: '' };
  session.items[itemIdx].sets.push({ weight: lastSet.weight, reps: lastSet.reps, rpe: '', done: false });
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
  const newSess = { id: 'sess_' + Date.now(), name, items: [] };
  state.sessions.push(newSess);
  state.activeSessionId = newSess.id;
  input.value = '';
  saveState();
  renderBuilder();
});

function renderBuilder() {
  const list = document.getElementById('builder-sessions-list');
  const exOptions = state.exercises.map(e => `<option value="${e.id}">[${e.primaryMuscle}] ${e.name}</option>`).join('');

  list.innerHTML = state.sessions.map((sess, sIdx) => `
    <div class="card">
      <div class="card-header">
        <h2>${sess.name}</h2>
        <button class="btn-ghost" style="color:var(--danger);" onclick="deleteSession(${sIdx})">Elimina</button>
      </div>
      <div class="row" style="margin-bottom:10px;">
        <select id="sel-ex-${sIdx}">${exOptions}</select>
        <input type="number" id="sel-sets-${sIdx}" value="3" min="1" max="10" style="width:70px;" title="Serie">
        <button class="btn-primary" onclick="addExToSession(${sIdx})">+</button>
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
  `).join('');
}

window.addExToSession = (sIdx) => {
  const exId = document.getElementById(`sel-ex-${sIdx}`).value;
  const numSets = parseInt(document.getElementById(`sel-sets-${sIdx}`).value) || 3;
  state.sessions[sIdx].items.push({
    exerciseId: exId,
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
