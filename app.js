const APP_VERSION = '1.05';
const STORAGE_KEY = 'bitfit_app_v4';

const SHARE_APPS = {
  bitfit: {
    label: 'BitFit',
    code: 'BitFit',
    url: 'https://matteospano.github.io/BitFit'
  },
  park: {
    label: 'Park&Holidays',
    code: 'Radar-park-and-holidays',
    url: 'https://matteospano.github.io/Radar-park-and-holidays'
  },
  council: {
    label: 'Council AI',
    code: 'Ai-chat-arbiter',
    url: 'https://matteospano.github.io/Ai-chat-arbiter/'
  }
};

const DAYS_SHORT = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'];
const DAYS_FULL = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'];
const MONTHS_IT = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];

const TAXONOMY = [
  { name: 'Petto', isCardio: false, kcalFactor: 5.5, exercises: ['Panca piana', 'Spinte manubri', 'Croci ai cavi', 'Chest Press', 'Piegamenti'] },
  { name: 'Schiena', isCardio: false, kcalFactor: 6.0, exercises: ['Lat Machine', 'Rematore manubrio', 'Pulley basso', 'Trazioni', 'Hyperextension'] },
  { name: 'Gambe', isCardio: false, kcalFactor: 7.2, exercises: ['Squat', 'Leg Press', 'Affondi', 'Leg Extension', 'Leg Curl', 'Calf Raise'] },
  { name: 'Spalle', isCardio: false, kcalFactor: 4.8, exercises: ['Military Press', 'Alzate laterali', 'Alzate frontali', 'Shoulder Press', 'Face Pull'] },
  { name: 'Braccia', isCardio: false, kcalFactor: 4.2, exercises: ['Curl bilanciere', 'Curl manubri', 'Pushdown cavi', 'French Press', 'Hammer Curl'] },
  { name: 'Core', isCardio: false, kcalFactor: 4.5, exercises: ['Crunch', 'Plank', 'Leg Raise', 'Russian Twist', 'Ab Wheel'] },
  { name: 'Cardio', isCardio: true, kcalFactor: 9.5, exercises: ['Tapis roulant', 'Cyclette', 'Vogatore', 'Ellittica', 'Salto corda'] }
];

const EQUIPMENT = [
  'Corpo libero',
  'Bilanciere',
  'Manubri',
  'Macchina',
  'Cavi',
  'Tapis / Cardio',
  'Kettlebell',
  'Attività custom'
];

const TEMPLATES = [
  {
    id: 'beginner',
    title: 'Prima volta in palestra',
    desc: 'Full body leggero 3 volte a settimana per imparare i movimenti base.',
    items: [
      { d: 0, g: 2, e: 1, eq: 3, s: 3, r: 12, l: 40 },
      { d: 0, g: 0, e: 3, eq: 3, s: 3, r: 12, l: 20 },
      { d: 0, g: 1, e: 0, eq: 3, s: 3, r: 12, l: 25 },
      { d: 0, g: 6, e: 0, eq: 5, s: 1, r: 15, l: 6 },
      { d: 2, g: 3, e: 3, eq: 3, s: 3, r: 12, l: 15 },
      { d: 2, g: 1, e: 2, eq: 4, s: 3, r: 12, l: 20 },
      { d: 2, g: 5, e: 0, eq: 0, s: 3, r: 15, l: 0 },
      { d: 4, g: 2, e: 3, eq: 3, s: 3, r: 12, l: 25 },
      { d: 4, g: 4, e: 1, eq: 2, s: 3, r: 12, l: 8 },
      { d: 4, g: 6, e: 1, eq: 5, s: 1, r: 20, l: 5 }
    ]
  },
  {
    id: 'weightloss',
    title: 'Dimagrimento & Cardio',
    desc: '4 sedute tra circuiti metabolici e lavoro aerobico progressivo.',
    items: [
      { d: 0, g: 6, e: 0, eq: 5, s: 1, r: 25, l: 7 },
      { d: 0, g: 2, e: 2, eq: 2, s: 3, r: 14, l: 12 },
      { d: 0, g: 5, e: 1, eq: 0, s: 3, r: 30, l: 0 },
      { d: 1, g: 6, e: 2, eq: 5, s: 2, r: 12, l: 6 },
      { d: 1, g: 0, e: 4, eq: 0, s: 3, r: 12, l: 0 },
      { d: 3, g: 6, e: 3, eq: 5, s: 1, r: 25, l: 7 },
      { d: 3, g: 1, e: 0, eq: 3, s: 3, r: 15, l: 30 },
      { d: 5, g: 6, e: 0, eq: 5, s: 1, r: 30, l: 8 }
    ]
  },
  {
    id: 'tone3',
    title: 'Tonificazione 3 giorni',
    desc: 'Equilibrio tra gambe, glutei, parte alta e cardio moderato.',
    items: [
      { d: 0, g: 2, e: 0, eq: 1, s: 4, r: 12, l: 35 },
      { d: 0, g: 2, e: 2, eq: 2, s: 3, r: 12, l: 14 },
      { d: 0, g: 5, e: 2, eq: 0, s: 3, r: 15, l: 0 },
      { d: 2, g: 1, e: 0, eq: 3, s: 3, r: 12, l: 30 },
      { d: 2, g: 0, e: 1, eq: 2, s: 3, r: 12, l: 12 },
      { d: 2, g: 3, e: 1, eq: 2, s: 3, r: 15, l: 6 },
      { d: 4, g: 2, e: 1, eq: 3, s: 4, r: 12, l: 60 },
      { d: 4, g: 6, e: 3, eq: 5, s: 1, r: 20, l: 6 }
    ]
  },
  {
    id: 'recomp',
    title: 'Ricomposizione corporea',
    desc: '4 allenamenti per ridurre massa grassa mantenendo tono muscolare.',
    items: [
      { d: 0, g: 0, e: 0, eq: 1, s: 4, r: 10, l: 45 },
      { d: 0, g: 1, e: 1, eq: 2, s: 4, r: 10, l: 18 },
      { d: 1, g: 2, e: 0, eq: 1, s: 4, r: 10, l: 55 },
      { d: 1, g: 5, e: 1, eq: 0, s: 3, r: 40, l: 0 },
      { d: 3, g: 3, e: 0, eq: 1, s: 4, r: 10, l: 30 },
      { d: 3, g: 4, e: 0, eq: 1, s: 3, r: 12, l: 22 },
      { d: 4, g: 2, e: 1, eq: 3, s: 4, r: 12, l: 80 },
      { d: 4, g: 6, e: 0, eq: 5, s: 1, r: 20, l: 8 }
    ]
  },
  {
    id: 'upperlower',
    title: 'Upper / Lower (4 giorni)',
    desc: 'Divisione classica parte superiore e inferiore due volte a settimana.',
    items: [
      { d: 0, g: 0, e: 0, eq: 1, s: 4, r: 8, l: 55 },
      { d: 0, g: 1, e: 0, eq: 3, s: 4, r: 10, l: 45 },
      { d: 0, g: 3, e: 1, eq: 2, s: 3, r: 12, l: 10 },
      { d: 1, g: 2, e: 0, eq: 1, s: 4, r: 8, l: 70 },
      { d: 1, g: 2, e: 4, eq: 3, s: 3, r: 12, l: 35 },
      { d: 3, g: 0, e: 1, eq: 2, s: 4, r: 10, l: 22 },
      { d: 3, g: 1, e: 2, eq: 4, s: 4, r: 10, l: 45 },
      { d: 4, g: 2, e: 1, eq: 3, s: 4, r: 10, l: 100 },
      { d: 4, g: 5, e: 0, eq: 0, s: 3, r: 20, l: 0 }
    ]
  },
  {
    id: 'strength',
    title: 'Forza & Fondamentali',
    desc: 'Carichi progressivi su multiarticolari a basse ripetizioni.',
    items: [
      { d: 0, g: 2, e: 0, eq: 1, s: 5, r: 5, l: 85 },
      { d: 0, g: 2, e: 3, eq: 3, s: 3, r: 10, l: 45 },
      { d: 2, g: 0, e: 0, eq: 1, s: 5, r: 5, l: 65 },
      { d: 2, g: 1, e: 1, eq: 2, s: 4, r: 8, l: 26 },
      { d: 4, g: 3, e: 0, eq: 1, s: 5, r: 6, l: 40 },
      { d: 4, g: 1, e: 3, eq: 0, s: 4, r: 6, l: 0 }
    ]
  },
  {
    id: 'ppl',
    title: 'Push / Pull / Legs',
    desc: 'Spinta, tirata e gambe su 3 o 6 giorni per volume ben distribuito.',
    items: [
      { d: 0, g: 0, e: 0, eq: 1, s: 4, r: 8, l: 60 },
      { d: 0, g: 3, e: 0, eq: 2, s: 3, r: 10, l: 18 },
      { d: 0, g: 4, e: 2, eq: 4, s: 3, r: 12, l: 25 },
      { d: 2, g: 1, e: 0, eq: 3, s: 4, r: 10, l: 50 },
      { d: 2, g: 1, e: 2, eq: 4, s: 3, r: 12, l: 45 },
      { d: 2, g: 4, e: 0, eq: 1, s: 3, r: 10, l: 28 },
      { d: 4, g: 2, e: 0, eq: 1, s: 4, r: 8, l: 75 },
      { d: 4, g: 2, e: 4, eq: 3, s: 3, r: 12, l: 40 }
    ]
  },
  {
    id: 'bodybuilder',
    title: 'Body Builder Split (5 gg)',
    desc: 'Focus ipertrofia per singolo distretto muscolare ad alto volume.',
    items: [
      { d: 0, g: 0, e: 0, eq: 1, s: 4, r: 10, l: 70 },
      { d: 0, g: 0, e: 2, eq: 4, s: 4, r: 12, l: 20 },
      { d: 1, g: 1, e: 3, eq: 0, s: 4, r: 10, l: 0 },
      { d: 1, g: 1, e: 1, eq: 2, s: 4, r: 10, l: 30 },
      { d: 2, g: 2, e: 0, eq: 1, s: 4, r: 10, l: 90 },
      { d: 2, g: 2, e: 1, eq: 3, s: 4, r: 12, l: 130 },
      { d: 3, g: 3, e: 0, eq: 1, s: 4, r: 10, l: 45 },
      { d: 3, g: 3, e: 1, eq: 2, s: 4, r: 15, l: 12 },
      { d: 4, g: 4, e: 0, eq: 1, s: 4, r: 10, l: 32 },
      { d: 4, g: 4, e: 3, eq: 1, s: 4, r: 10, l: 28 }
    ]
  },
  {
    id: 'endurance',
    title: 'Resistenza atletica',
    desc: 'Condizionamento cardiovascolare e resistenza muscolare.',
    items: [
      { d: 0, g: 6, e: 0, eq: 5, s: 1, r: 35, l: 10 },
      { d: 1, g: 6, e: 2, eq: 5, s: 3, r: 10, l: 8 },
      { d: 1, g: 5, e: 1, eq: 0, s: 3, r: 45, l: 0 },
      { d: 3, g: 2, e: 2, eq: 0, s: 4, r: 16, l: 0 },
      { d: 3, g: 0, e: 4, eq: 0, s: 4, r: 15, l: 0 },
      { d: 5, g: 6, e: 1, eq: 5, s: 1, r: 40, l: 9 }
    ]
  },
  {
    id: 'mobility',
    title: 'Mobilità & Mantenimento',
    desc: '2-3 sedute leggere per restare attivi senza stress articolare.',
    items: [
      { d: 1, g: 6, e: 1, eq: 5, s: 1, r: 20, l: 5 },
      { d: 1, g: 5, e: 1, eq: 0, s: 3, r: 30, l: 0 },
      { d: 1, g: 1, e: 4, eq: 0, s: 3, r: 12, l: 0 },
      { d: 4, g: 6, e: 0, eq: 5, s: 1, r: 20, l: 5 },
      { d: 4, g: 2, e: 5, eq: 0, s: 3, r: 15, l: 0 }
    ]
  }
];

function getTodayMondayIndex() {
  const jsDay = new Date().getDay();
  return jsDay === 0 ? 6 : jsDay - 1;
}

function getDateISO(offsetDays = 0) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function getCurrentMondayISO() {
  return getDateISO(-getTodayMondayIndex());
}

function diffWeeksFromISO(pastMondayISO, currentMondayISO) {
  if (!pastMondayISO) return 0;
  const a = new Date(pastMondayISO + 'T12:00:00');
  const b = new Date(currentMondayISO + 'T12:00:00');
  const diffDays = Math.round((b - a) / (1000 * 60 * 60 * 24));
  return Math.floor(diffDays / 7);
}

function getDateISOForWeekDay(weekKey, dayIdx) {
  const todayIdx = getTodayMondayIndex();
  const diffDays = weekKey * 7 + (dayIdx - todayIdx);
  return getDateISO(diffDays);
}

function formatDateLabel(isoDate) {
  const [, m, d] = isoDate.split('-');
  if (d === '15') {
    const mIdx = Math.max(0, Math.min(11, parseInt(m, 10) - 1));
    return `15 ${MONTHS_IT[mIdx]}`;
  }
  return `${d}/${m}`;
}

let state = {
  version: APP_VERSION,
  initialized: false,
  weekAnchorMonday: getCurrentMondayISO(),
  activeTab: 'plan',
  activeWeek: 0,
  activeDay: getTodayMondayIndex(),
  chartRange: 14,
  profile: {
    sex: 'M',
    age: 'adult',
    templateTitle: 'Prima volta in palestra'
  },
  settings: {
    theme: 'light',
    fontSize: 'md',
    unitSystem: 'metric',
    autoCopyNextWeek: false,
    restDefaultSec: 90
  },
  customExercises: [],
  plans: { '-1': [], '0': [], '1': [] },
  history: []
};

let selectedTemplateId = 'beginner';
let editingExerciseId = null;
let deletingExerciseId = null;
let isRegeneratingMode = false;
let caloriesChartInstance = null;
let weightChartInstance = null;
let armedActionExerciseId = null;

// Stato timer recupero
let restRemainingSec = 90;
let restRunning = false;
let restIntervalId = null;

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

document.addEventListener('click', (e) => {
  if (!armedActionExerciseId) return;
  if (!e.target.closest('.corner-action-btn') && !e.target.closest('.corner-kcal-label')) {
    armedActionExerciseId = null;
    document.querySelectorAll('.ex-card.is-armed').forEach((el) => el.classList.remove('is-armed'));
  }
});

// ==================== TIMER RECUPERO POPUP SUPERIORE ====================
function formatSecondsMMSS(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function renderRestTimerUI() {
  const chip = document.getElementById('rest-timer-chip');
  const giant = document.getElementById('timer-giant-display');
  const hint = document.getElementById('timer-status-hint');
  const defSec = state.settings.restDefaultSec || 90;

  chip.textContent = restRunning ? `⏱ ${formatSecondsMMSS(restRemainingSec)}` : `⏱ ${restRemainingSec}s`;

  if (restRunning) {
    chip.style.backgroundColor = 'var(--warm-soft)';
    chip.style.color = 'var(--warm-accent)';
  } else {
    chip.style.backgroundColor = 'var(--accent-soft)';
    chip.style.color = 'var(--accent-text)';
  }

  if (giant) {
    giant.textContent = formatSecondsMMSS(restRemainingSec);
    giant.style.color = restRunning ? 'var(--warm-accent)' : 'var(--accent)';
  }
  if (hint) {
    hint.textContent = restRunning
      ? 'In corso · Tocca il numero per mettere in pausa'
      : restRemainingSec < defSec && restRemainingSec > 0
      ? 'In pausa · Tocca il numero per riprendere'
      : 'Tocca il numero per avviare';
  }

  [30, 60, 90, 180, 300].forEach((sec) => {
    const btn = document.getElementById(`rest-p-${sec}`);
    if (!btn) return;
    const active = defSec === sec;
    btn.style.backgroundColor = active ? 'var(--accent-soft)' : 'var(--bg-surface)';
    btn.style.borderColor = active ? 'var(--accent)' : 'var(--border-color)';
    btn.style.color = active ? 'var(--accent-text)' : 'var(--text-main)';
  });
}

function openTimerPopup() {
  renderRestTimerUI();
  document.getElementById('timer-top-popup').classList.remove('hidden');
}

function closeTimerPopup() {
  document.getElementById('timer-top-popup').classList.add('hidden');
}

function toggleRestTimer() {
  if (restRunning) {
    restRunning = false;
    clearInterval(restIntervalId);
    renderRestTimerUI();
    return;
  }

  if (restRemainingSec <= 0) {
    restRemainingSec = state.settings.restDefaultSec || 90;
  }
  restRunning = true;
  renderRestTimerUI();

  clearInterval(restIntervalId);
  restIntervalId = setInterval(() => {
    restRemainingSec -= 1;
    if (restRemainingSec <= 0) {
      restRemainingSec = 0;
      restRunning = false;
      clearInterval(restIntervalId);
      showToast('Recupero terminato!');
      setTimeout(() => {
        if (!restRunning && restRemainingSec === 0) {
          restRemainingSec = state.settings.restDefaultSec || 90;
          renderRestTimerUI();
        }
      }, 1800);
    }
    renderRestTimerUI();
  }, 1000);
}

function selectRestDuration(sec) {
  restRunning = false;
  clearInterval(restIntervalId);
  state.settings.restDefaultSec = sec;
  restRemainingSec = sec;
  saveState();
  renderRestTimerUI();
}

function resetRestTimer() {
  restRunning = false;
  clearInterval(restIntervalId);
  restRemainingSec = state.settings.restDefaultSec || 90;
  renderRestTimerUI();
}

// ==================== SHIFT SETTIMANALE & COMPATTAMENTO ====================
function applyWeeklyShiftIfNeeded() {
  const currentMonday = getCurrentMondayISO();
  if (!state.weekAnchorMonday) {
    state.weekAnchorMonday = currentMonday;
    return;
  }

  const elapsedWeeks = diffWeeksFromISO(state.weekAnchorMonday, currentMonday);
  if (elapsedWeeks <= 0) return;

  for (let step = 0; step < elapsedWeeks; step++) {
    const nextAsCurrent = (state.plans['1'] || []).map((ex) => ({ ...ex }));
    state.plans['-1'] = (state.plans['0'] || []).map((ex) => ({ ...ex }));
    state.plans['0'] = nextAsCurrent;

    if (state.settings.autoCopyNextWeek) {
      state.plans['1'] = nextAsCurrent.map((ex, idx) => ({
        ...ex,
        id: 'ex_' + Date.now() + '_' + step + '_' + idx + '_' + Math.random().toString(36).slice(2, 5),
        done: false
      }));
    } else {
      state.plans['1'] = [];
    }
  }

  state.weekAnchorMonday = currentMonday;
}

function compactOldMeasurements() {
  if (!Array.isArray(state.history) || state.history.length === 0) return;

  const now = new Date();
  const cutoffDate = new Date(now.getFullYear(), now.getMonth() - 3, 1);
  const cutoffYM = `${cutoffDate.getFullYear()}-${String(cutoffDate.getMonth() + 1).padStart(2, '0')}`;

  const recentEntries = [];
  const oldByMonth = {};

  for (const entry of state.history) {
    if (!entry || !entry.date) continue;
    const ym = entry.date.slice(0, 7);
    if (ym < cutoffYM) {
      if (!oldByMonth[ym]) oldByMonth[ym] = [];
      oldByMonth[ym].push(entry);
    } else {
      recentEntries.push(entry);
    }
  }

  const compactedEntries = Object.entries(oldByMonth).map(([ym, list]) => {
    const weights = list
      .map((e) => e.weight)
      .filter((w) => w !== null && w !== undefined && !isNaN(w));

    const avgWeight = weights.length
      ? Math.round((weights.reduce((a, b) => a + Number(b), 0) / weights.length) * 10) / 10
      : null;

    const totalKcal = list.reduce((acc, e) => acc + (Number(e.kcal) || 0), 0);

    return {
      date: `${ym}-15`,
      kcal: Math.round(totalKcal),
      weight: avgWeight,
      compacted: true
    };
  });

  state.history = [...compactedEntries, ...recentEntries].sort((a, b) => a.date.localeCompare(b.date));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = {
        ...state,
        ...parsed,
        profile: { ...state.profile, ...(parsed.profile || {}) },
        settings: { ...state.settings, ...(parsed.settings || {}) },
        customExercises: Array.isArray(parsed.customExercises) ? parsed.customExercises : [],
        plans: { '-1': [], '0': [], '1': [], ...(parsed.plans || {}) },
        history: Array.isArray(parsed.history) ? parsed.history : []
      };
    }
  } catch (e) {}

  restRemainingSec = state.settings.restDefaultSec || 90;
  applyWeeklyShiftIfNeeded();
  state.activeDay = getTodayMondayIndex();
  state.activeWeek = 0;

  const hash = window.location.hash;
  if (hash && hash.startsWith('#plan=')) {
    const code = hash.replace('#plan=', '').trim();
    const decoded = decodePlan(code);
    if (decoded && decoded.length > 0) {
      state.plans['0'] = decoded;
      state.initialized = true;
      saveState();
      history.replaceState(null, '', window.location.pathname + window.location.search);
      setTimeout(() => showToast('Scheda importata dal link!'), 300);
    }
  }
}

function updateHistoryCaloriesForWeekDay(weekKey, dayIdx) {
  const todayIdx = getTodayMondayIndex();
  if (weekKey > 0 || (weekKey === 0 && dayIdx > todayIdx)) return;

  const targetISO = getDateISOForWeekDay(weekKey, dayIdx);
  const dayKcal = getDayCalories(weekKey, dayIdx);

  let entry = state.history.find((h) => h.date === targetISO);
  if (!entry) {
    entry = { date: targetISO, kcal: dayKcal, weight: null };
    state.history.push(entry);
  } else {
    entry.kcal = dayKcal;
  }
}

function saveState() {
  state.version = APP_VERSION;
  updateHistoryCaloriesForWeekDay(0, getTodayMondayIndex());
  compactOldMeasurements();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function getExerciseDisplayInfo(ex) {
  if (ex.customId) {
    const c = state.customExercises.find((item) => item.id === ex.customId);
    if (c) {
      const unitKcal = Number(c.kcal) || 0;
      const mult = ex.s > 1 ? ex.s : 1;
      return {
        groupName: c.isCardio ? 'Cardio / Attività' : 'Forza',
        exerciseName: c.name,
        equipmentName: EQUIPMENT[ex.eq] || 'Attività custom',
        isCardio: !!c.isCardio,
        kcal: unitKcal * mult
      };
    }
  }
  const grp = TAXONOMY[ex.g] || TAXONOMY[0];
  const exerciseName = ex.customName || grp.exercises[ex.e] || 'Esercizio';
  const kcal = typeof ex.customKcal === 'number' ? ex.customKcal * (ex.s > 1 ? ex.s : 1) : estimateFormulaKcal(ex);
  return {
    groupName: grp.name,
    exerciseName,
    equipmentName: EQUIPMENT[ex.eq] || '',
    isCardio: grp.isCardio,
    kcal
  };
}

function estimateFormulaKcal(ex) {
  const group = TAXONOMY[ex.g] || TAXONOMY[0];
  if (group.isCardio) {
    const intensity = 1 + (ex.l || 5) * 0.06;
    return Math.round(ex.s * ex.r * group.kcalFactor * intensity);
  } else {
    const loadFactor = 1 + Math.min(ex.l || 0, 150) * 0.005;
    return Math.round(ex.s * ex.r * (group.kcalFactor * 0.35) * loadFactor);
  }
}

function estimateExerciseKcal(ex) {
  return getExerciseDisplayInfo(ex).kcal;
}

function getDayCalories(weekKey, dayIdx) {
  const list = state.plans[String(weekKey)] || [];
  return list
    .filter((ex) => ex.d === dayIdx && ex.done)
    .reduce((acc, ex) => acc + estimateExerciseKcal(ex), 0);
}

function formatWeight(kgVal) {
  if (kgVal === null || kgVal === undefined || isNaN(kgVal)) return '—';
  if (state.settings.unitSystem === 'imperial') {
    return `${(kgVal * 2.20462).toFixed(1)} lb`;
  }
  return `${Number(kgVal).toFixed(1).replace('.', ',')} kg`;
}

function formatLoad(val, isCardio) {
  if (isCardio) {
    if (state.settings.unitSystem === 'imperial') {
      return `Liv/Vel ${(val * 0.621371).toFixed(1)}`;
    }
    return `Liv/Vel ${val}`;
  }
  if (!val || val === 0) return 'Corpo libero';
  if (state.settings.unitSystem === 'imperial') {
    return `${Math.round(val * 2.20462)} lb`;
  }
  return `${val} kg`;
}

// ==================== BIT-PACKING 32 BIT + BASE64 URL-SAFE ====================
function encodePlan(exercises) {
  const count = Math.min(exercises.length, 255);
  const buffer = new Uint8Array(1 + count * 4);
  buffer[0] = (1 << 4) | (count & 0x0f);

  for (let i = 0; i < count; i++) {
    const ex = exercises[i];
    const d = (ex.d & 0x07) >>> 0;
    const g = (ex.g & 0x07) >>> 0;
    const e = (ex.e & 0x0f) >>> 0;
    const eq = (ex.eq & 0x07) >>> 0;
    const s = (Math.min(ex.s, 15) & 0x0f) >>> 0;
    const r = (Math.min(ex.r, 63) & 0x3f) >>> 0;
    const l = (Math.min(ex.l, 255) & 0xff) >>> 0;
    const done = ex.done ? 1 : 0;

    const packed =
      ((d << 29) |
        (g << 26) |
        (e << 22) |
        (eq << 19) |
        (s << 15) |
        (r << 9) |
        (l << 1) |
        done) >>> 0;

    const offset = 1 + i * 4;
    buffer[offset] = (packed >>> 24) & 0xff;
    buffer[offset + 1] = (packed >>> 16) & 0xff;
    buffer[offset + 2] = (packed >>> 8) & 0xff;
    buffer[offset + 3] = packed & 0xff;
  }

  let binary = '';
  for (let i = 0; i < buffer.length; i++) {
    binary += String.fromCharCode(buffer[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodePlan(codeStr) {
  try {
    let clean = codeStr.trim();
    if (clean.includes('#plan=')) {
      clean = clean.split('#plan=')[1];
    }
    clean = clean.replace(/-/g, '+').replace(/_/g, '/');
    while (clean.length % 4 !== 0) clean += '=';

    const binary = atob(clean);
    if (binary.length < 5) return null;

    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    const version = (bytes[0] >>> 4) & 0x0f;
    if (version !== 1) return null;

    const itemCount = Math.floor((bytes.length - 1) / 4);
    const result = [];

    for (let i = 0; i < itemCount; i++) {
      const offset = 1 + i * 4;
      const packed =
        ((bytes[offset] << 24) |
          (bytes[offset + 1] << 16) |
          (bytes[offset + 2] << 8) |
          bytes[offset + 3]) >>> 0;

      const d = (packed >>> 29) & 0x07;
      const g = (packed >>> 26) & 0x07;
      const e = (packed >>> 22) & 0x0f;
      const eq = (packed >>> 19) & 0x07;
      const s = (packed >>> 15) & 0x0f;
      const r = (packed >>> 9) & 0x3f;
      const l = (packed >>> 1) & 0xff;
      const done = (packed & 0x01) === 1;

      if (d <= 6 && TAXONOMY[g]) {
        result.push({
          id: 'ex_' + Date.now() + '_' + i + '_' + Math.random().toString(36).slice(2, 6),
          d,
          g,
          e: Math.min(e, TAXONOMY[g].exercises.length - 1),
          eq: Math.min(eq, EQUIPMENT.length - 1),
          s: Math.max(1, s),
          r: Math.max(1, r),
          l,
          note: '',
          done
        });
      }
    }
    return result;
  } catch (err) {
    return null;
  }
}

// ==================== ONBOARDING ====================
function renderTemplateCards() {
  const container = document.getElementById('template-cards');
  container.innerHTML = TEMPLATES.map((t) => {
    const active = t.id === selectedTemplateId;
    return `
      <button type="button" onclick="selectTemplate('${t.id}')" class="text-left p-3 rounded-2xl border transition" style="background-color: ${active ? 'var(--accent-soft)' : 'var(--bg-elevated)'}; border-color: ${active ? 'var(--accent)' : 'var(--border-color)'};">
        <p class="text-xs font-extrabold" style="color: ${active ? 'var(--accent-text)' : 'var(--text-main)'};">${t.title}</p>
        <p class="text-[11px] mt-0.5 leading-snug" style="color: var(--text-muted);">${t.desc}</p>
      </button>
    `;
  }).join('');
}

function selectTemplate(id) {
  selectedTemplateId = id;
  renderTemplateCards();
}

function openOnboarding(isRegen = false) {
  isRegeneratingMode = isRegen;
  closeSettings();
  const modal = document.getElementById('onboarding-modal');
  const closeBtn = document.getElementById('onboarding-close-btn');
  const subtitle = document.getElementById('onboarding-subtitle');
  const weightLabel = document.getElementById('ob-weight-label');
  const weightInput = document.getElementById('ob-weight');

  const isImp = state.settings.unitSystem === 'imperial';
  weightLabel.textContent = isImp ? 'Peso (lb)' : 'Peso (kg)';
  weightInput.value = isImp ? '165' : '75';

  if (isRegen) {
    closeBtn.classList.remove('hidden');
    subtitle.textContent = 'Aggiorna scheda corrente e prossima (storico e settimana scorsa restano intatti)';
  } else {
    closeBtn.classList.add('hidden');
    subtitle.textContent = 'Inserisci i tuoi dati base e scegli il programma più adatto';
  }

  renderTemplateCards();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeOnboarding() {
  const modal = document.getElementById('onboarding-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function applyOnboarding() {
  const sex = document.getElementById('ob-sex').value;
  const age = document.getElementById('ob-age').value;
  const rawWeight = parseFloat(document.getElementById('ob-weight').value) || 75;
  const weightKg = state.settings.unitSystem === 'imperial' ? rawWeight / 2.20462 : rawWeight;

  const tpl = TEMPLATES.find((t) => t.id === selectedTemplateId) || TEMPLATES[0];
  state.profile = { sex, age, templateTitle: tpl.title };
  state.weekAnchorMonday = getCurrentMondayISO();

  let factor = 1.0;
  if (sex === 'F') factor *= 0.72;
  if (age === 'senior') factor *= 0.85;
  if (age === 'young') factor *= 1.05;

  const buildPlan = () =>
    tpl.items.map((item, idx) => {
      const isCardio = TAXONOMY[item.g]?.isCardio;
      const calibratedLoad = isCardio ? item.l : Math.round((item.l * factor) / 2) * 2;
      return {
        id: 'ex_' + Date.now() + '_' + idx + '_' + Math.random().toString(36).slice(2, 5),
        d: item.d,
        g: item.g,
        e: item.e,
        eq: item.eq,
        s: item.s,
        r: item.r,
        l: calibratedLoad,
        note: '',
        done: false
      };
    });

  state.plans['0'] = buildPlan();
  state.plans['1'] = state.settings.autoCopyNextWeek ? buildPlan() : [];

  if (!isRegeneratingMode) {
    state.plans['-1'] = [];
    state.history = [{ date: getDateISO(0), kcal: 0, weight: Math.round(weightKg * 10) / 10 }];
  } else {
    const todayISO = getDateISO(0);
    let entry = state.history.find((h) => h.date === todayISO);
    if (!entry) {
      state.history.push({ date: todayISO, kcal: 0, weight: Math.round(weightKg * 10) / 10 });
    } else if (entry.weight === null) {
      entry.weight = Math.round(weightKg * 10) / 10;
    }
  }

  state.initialized = true;
  state.activeWeek = 0;
  state.activeDay = getTodayMondayIndex();
  saveState();
  closeOnboarding();
  renderAll();
  showToast('Scheda generata con successo!');
}

// ==================== STATO GIORNO & MODIFICA RAPIDA ====================
function isPastDay(weekKey, dayIdx) {
  const todayIdx = getTodayMondayIndex();
  if (weekKey === -1) return true;
  if (weekKey === 0 && dayIdx < todayIdx) return true;
  return false;
}

function isFutureDay(weekKey, dayIdx) {
  const todayIdx = getTodayMondayIndex();
  if (weekKey === 1) return true;
  if (weekKey === 0 && dayIdx > todayIdx) return true;
  return false;
}

function dayHasIncompletePast(weekKey, dayIdx) {
  if (!isPastDay(weekKey, dayIdx)) return false;
  const list = state.plans[String(weekKey)] || [];
  return list.some((ex) => ex.d === dayIdx && !ex.done);
}

function setWeek(w) {
  armedActionExerciseId = null;
  state.activeWeek = w;
  renderPlanView();
}

function setDay(d) {
  armedActionExerciseId = null;
  state.activeDay = d;
  renderPlanView();
}

function adjustExerciseLoad(id, delta) {
  const weekKey = state.activeWeek;
  const list = state.plans[String(weekKey)] || [];
  const ex = list.find((item) => item.id === id);
  if (!ex) return;

  const info = getExerciseDisplayInfo(ex);
  const stepMetric = info.isCardio ? 1 : (state.settings.unitSystem === 'imperial' ? 2 : 2.5);
  ex.l = Math.max(0, Math.min(255, Math.round((ex.l || 0) + delta * stepMetric)));

  updateHistoryCaloriesForWeekDay(weekKey, ex.d);
  saveState();
  renderPlanView();
  if (state.activeTab === 'stats') renderStatsView();
}

function handleKcalClick(id, isPast, event) {
  if (event) event.stopPropagation();
  if (armedActionExerciseId === id) {
    armedActionExerciseId = null;
    if (isPast) moveExerciseToToday(id);
    else anticipateExerciseToToday(id);
    return;
  }
  armedActionExerciseId = id;
  renderPlanView();
}

function renderPlanView() {
  [-1, 0, 1].forEach((w) => {
    const btn = document.getElementById(`week-btn-${w}`);
    if (w === state.activeWeek) {
      btn.style.backgroundColor = 'var(--bg-surface)';
      btn.style.color = 'var(--text-main)';
      btn.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08)';
    } else {
      btn.style.backgroundColor = 'transparent';
      btn.style.color = 'var(--text-muted)';
      btn.style.boxShadow = 'none';
    }
  });

  const copyBtn = document.getElementById('btn-copy-next');
  const copyBtnLabel = document.getElementById('btn-copy-next-label');
  if (state.activeWeek === 1) {
    copyBtn.style.display = 'none';
  } else {
    copyBtn.style.display = 'flex';
    copyBtnLabel.textContent = state.activeWeek === -1 ? 'Copia nella corrente' : 'Copia nella prossima';
  }

  const todayIdx = getTodayMondayIndex();
  const pillsEl = document.getElementById('day-pills');
  pillsEl.innerHTML = DAYS_SHORT.map((label, idx) => {
    const isSelected = idx === state.activeDay;
    const isToday = state.activeWeek === 0 && idx === todayIdx;
    const alertPast = dayHasIncompletePast(state.activeWeek, idx);
    const count = (state.plans[String(state.activeWeek)] || []).filter((e) => e.d === idx).length;

    let bg = 'var(--bg-surface)';
    let color = 'var(--text-main)';
    let border = 'var(--border-color)';

    if (isSelected) {
      bg = 'var(--accent)';
      color = '#FFFFFF';
      border = 'var(--accent)';
    } else if (isToday) {
      bg = 'var(--accent-soft)';
      color = 'var(--accent-text)';
      border = 'var(--accent)';
    }

    return `
      <button onclick="setDay(${idx})" class="py-2 rounded-2xl border flex flex-col items-center justify-center transition active:scale-95" style="background-color:${bg}; color:${color}; border-color:${border};">
        <span class="text-xs font-extrabold leading-none">
          ${label}${alertPast ? `<span style="color:${isSelected ? '#FFD2D2' : 'var(--danger)'};">!</span>` : ''}
        </span>
        <span class="mt-1.5 w-1.5 h-1.5 rounded-full" style="background-color: ${count > 0 ? (isSelected ? '#FFFFFF' : 'var(--accent)') : 'transparent'};"></span>
      </button>
    `;
  }).join('');

  const dayExercises = (state.plans[String(state.activeWeek)] || []).filter((e) => e.d === state.activeDay);
  document.getElementById('current-day-title').textContent = DAYS_FULL[state.activeDay];
  document.getElementById('btn-copy-day').style.display = dayExercises.length > 0 ? 'flex' : 'none';

  let tag = '';
  if (state.activeWeek === 0 && state.activeDay === todayIdx) tag = 'Oggi · ';
  else if (isPastDay(state.activeWeek, state.activeDay)) tag = 'Giorno passato · ';
  else if (isFutureDay(state.activeWeek, state.activeDay)) tag = 'Giorno futuro · ';

  document.getElementById('current-day-subtitle').textContent =
    dayExercises.length === 0
      ? `${tag}Nessun esercizio`
      : `${tag}${dayExercises.length} ${dayExercises.length === 1 ? 'esercizio' : 'esercizi'}`;

  const listEl = document.getElementById('exercise-list');
  if (dayExercises.length === 0) {
    listEl.innerHTML = `
      <div class="app-card rounded-3xl p-8 text-center space-y-2">
        <div class="w-11 h-11 rounded-2xl mx-auto flex items-center justify-center text-lg" style="background-color: var(--bg-subtle);">🌿</div>
        <p class="text-sm font-extrabold">Giorno di riposo</p>
        <p class="text-xs" style="color: var(--text-muted);">Recupero attivo o aggiungi un esercizio con il tasto in alto.</p>
      </div>
    `;
  } else {
    const pastDay = isPastDay(state.activeWeek, state.activeDay);
    const futureDay = isFutureDay(state.activeWeek, state.activeDay);

    listEl.innerHTML = dayExercises
      .map((ex) => {
        const info = getExerciseDisplayInfo(ex);
        const unitLabel = info.isCardio ? `${ex.r} min` : `${ex.r} rip`;
        const loadLabel = formatLoad(ex.l, info.isCardio);

        const checkControl = futureDay
          ? `<span class="w-7 h-7 rounded-lg border flex items-center justify-center opacity-35" style="border-color: var(--border-strong); color: var(--text-faint);">·</span>`
          : `<button onclick="toggleExerciseDone('${ex.id}')" aria-label="Segna completato" class="w-7 h-7 rounded-lg border-2 flex items-center justify-center transition active:scale-90" style="background-color: ${ex.done ? 'var(--accent)' : 'transparent'}; border-color: ${ex.done ? 'var(--accent)' : 'var(--border-strong)'}; color: #fff;">
              ${ex.done ? '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>' : ''}
             </button>`;

        const pillStepper = `
          <div class="pill-stepper">
            <button onclick="adjustExerciseLoad('${ex.id}', -1)" aria-label="Diminuisci carico" class="pill-stepper-btn pill-stepper-btn-minus">−</button>
            <button onclick="adjustExerciseLoad('${ex.id}', 1)" aria-label="Aumenta carico" class="pill-stepper-btn pill-stepper-btn-plus">+</button>
          </div>
        `;

        const col1Html = `
          <div class="flex flex-col items-center justify-between self-stretch shrink-0">
            ${checkControl}
            ${pillStepper}
          </div>
        `;

        const noteHtml = ex.note
          ? `<p class="text-[11px] mt-0.5 italic truncate" style="color: var(--text-muted);">“${ex.note}”</p>`
          : '';

        const col2Html = `
          <div onclick="openExerciseModal('${ex.id}')" class="flex-1 min-w-0 cursor-pointer">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md" style="background-color: var(--accent-soft); color: var(--accent-text);">${info.groupName}</span>
              <span class="text-[11px] font-medium" style="color: var(--text-muted);">${info.equipmentName}</span>
            </div>
            <p class="text-sm font-extrabold mt-0.5 leading-snug ${ex.done && !futureDay ? 'line-through' : ''}">${info.exerciseName}</p>
            <p class="text-xs font-semibold mt-0.5" style="color: var(--text-muted);">
              ${ex.s} × ${unitLabel} · ${loadLabel}
            </p>
            ${noteHtml}
          </div>
        `;

        const canShift = (pastDay && !ex.done) || futureDay;
        const armedClass = armedActionExerciseId === ex.id && canShift ? 'is-armed' : '';

        let cornerActionBtn = '';
        if (pastDay && !ex.done) {
          cornerActionBtn = `
            <button onclick="moveExerciseToToday('${ex.id}')" class="corner-action-btn px-2 py-0.5 rounded-full text-[10px] font-extrabold shadow-sm whitespace-nowrap transition active:scale-95" style="background-color: var(--warm-accent); color: #FFFFFF;">
              Sposta →
            </button>
          `;
        } else if (futureDay) {
          cornerActionBtn = `
            <button onclick="anticipateExerciseToToday('${ex.id}')" class="corner-action-btn px-2 py-0.5 rounded-full text-[10px] font-extrabold shadow-sm whitespace-nowrap transition active:scale-95" style="background-color: var(--accent); color: #FFFFFF;">
              ← Anticipa
            </button>
          `;
        }

        const kcalSpan = canShift
          ? `<button type="button" onclick="handleKcalClick('${ex.id}', ${pastDay}, event)" class="corner-kcal-label text-[11px] font-extrabold tabular-nums transition" style="color: var(--warm-accent);">~${info.kcal} kcal</button>`
          : `<span class="corner-kcal-label text-[11px] font-extrabold tabular-nums" style="color: var(--warm-accent);">~${info.kcal} kcal</span>`;

        const col3Html = `
          <div class="flex flex-col items-end justify-between self-stretch shrink-0 min-w-[68px]">
            <button onclick="askDeleteExercise('${ex.id}')" aria-label="Elimina" class="p-1 rounded-lg transition hover:opacity-80" style="color: var(--text-faint);">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>

            <div class="h-5 flex items-center justify-end">
              ${kcalSpan}
              ${cornerActionBtn}
            </div>
          </div>
        `;

        return `
          <div class="ex-card ${armedClass} app-card rounded-2xl px-3 py-2.5 transition ${ex.done && !futureDay ? 'opacity-75' : ''}">
            <div class="flex items-stretch gap-2.5">
              ${col1Html}
              ${col2Html}
              ${col3Html}
            </div>
          </div>
        `;
      })
      .join('');
  }

  const todayKcal = getDayCalories(0, todayIdx);
  document.getElementById('header-kcal-badge').textContent = `${todayKcal} kcal oggi`;
}

function toggleExerciseDone(id) {
  if (isFutureDay(state.activeWeek, state.activeDay)) return;

  const weekKey = state.activeWeek;
  const list = state.plans[String(weekKey)] || [];
  const ex = list.find((item) => item.id === id);
  if (!ex) return;

  ex.done = !ex.done;
  updateHistoryCaloriesForWeekDay(weekKey, ex.d);
  saveState();
  renderPlanView();
  if (state.activeTab === 'stats') renderStatsView();
}

function moveExerciseToToday(id) {
  armedActionExerciseId = null;
  const sourceWeek = state.activeWeek;
  const sourceList = state.plans[String(sourceWeek)] || [];
  const idx = sourceList.findIndex((item) => item.id === id);
  if (idx === -1) return;

  const [ex] = sourceList.splice(idx, 1);
  const oldDay = ex.d;
  ex.d = getTodayMondayIndex();
  ex.done = false;
  state.plans['0'].push(ex);

  updateHistoryCaloriesForWeekDay(sourceWeek, oldDay);
  updateHistoryCaloriesForWeekDay(0, getTodayMondayIndex());
  saveState();
  renderPlanView();
  showToast('Esercizio spostato a oggi');
}

function anticipateExerciseToToday(id) {
  armedActionExerciseId = null;
  const sourceWeek = state.activeWeek;
  const sourceList = state.plans[String(sourceWeek)] || [];
  const idx = sourceList.findIndex((item) => item.id === id);
  if (idx === -1) return;

  const [ex] = sourceList.splice(idx, 1);
  ex.d = getTodayMondayIndex();
  ex.done = false;
  state.plans['0'].push(ex);

  saveState();
  renderPlanView();
  showToast('Esercizio anticipato ad oggi');
}

function copyToNextWeek() {
  if (state.activeWeek === 1) return;
  const targetWeek = String(state.activeWeek + 1);
  const currentList = state.plans[String(state.activeWeek)] || [];
  state.plans[targetWeek] = currentList.map((ex, i) => ({
    ...ex,
    id: 'ex_' + Date.now() + '_' + i + '_' + Math.random().toString(36).slice(2, 5),
    done: false
  }));
  saveState();
  showToast(state.activeWeek === -1 ? 'Copiata nella settimana corrente' : 'Copiata nella prossima settimana');
}

// ==================== COPIA GIORNO SINGOLO ====================
function openCopyDayModal() {
  const daySel = document.getElementById('copy-day-target-day');
  daySel.innerHTML = DAYS_FULL.map((name, idx) => `<option value="${idx}">${name}</option>`).join('');
  daySel.value = (state.activeDay + 1) % 7;

  document.getElementById('copy-day-target-week').value = String(state.activeWeek);
  document.getElementById('copy-day-desc').textContent =
    `Copia gli esercizi di ${DAYS_FULL[state.activeDay]} in un'altra giornata (spunte azzerate).`;

  const modal = document.getElementById('copy-day-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeCopyDayModal() {
  const modal = document.getElementById('copy-day-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function confirmCopyDay() {
  const targetWeek = document.getElementById('copy-day-target-week').value;
  const targetDay = parseInt(document.getElementById('copy-day-target-day').value, 10);
  const mode = document.getElementById('copy-day-mode').value;

  if (targetWeek === String(state.activeWeek) && targetDay === state.activeDay) {
    showToast('Seleziona un giorno diverso da quello di origine');
    return;
  }

  const sourceExercises = (state.plans[String(state.activeWeek)] || []).filter((e) => e.d === state.activeDay);
  if (sourceExercises.length === 0) {
    closeCopyDayModal();
    return;
  }

  const cloned = sourceExercises.map((ex, idx) => ({
    ...ex,
    id: 'ex_' + Date.now() + '_' + idx + '_' + Math.random().toString(36).slice(2, 5),
    d: targetDay,
    done: false
  }));

  let destList = state.plans[targetWeek] || [];
  if (mode === 'replace') {
    destList = destList.filter((e) => e.d !== targetDay);
  }
  state.plans[targetWeek] = [...destList, ...cloned];

  updateHistoryCaloriesForWeekDay(parseInt(targetWeek, 10), targetDay);
  saveState();
  closeCopyDayModal();
  renderPlanView();
  showToast(`Copiato su ${DAYS_FULL[targetDay]}!`);
}

// ==================== MODALE ESERCIZIO ====================
function openExerciseModal(id = null) {
  editingExerciseId = id;
  const groupSel = document.getElementById('form-group');
  groupSel.innerHTML = TAXONOMY.map((g, idx) => `<option value="${idx}">${g.name}</option>`).join('');

  const eqSel = document.getElementById('form-equipment');
  eqSel.innerHTML = EQUIPMENT.map((eq, idx) => `<option value="${idx}">${eq}</option>`).join('');

  const customWrap = document.getElementById('custom-ex-picker-wrap');
  const customSel = document.getElementById('form-custom-select');
  if (state.customExercises.length > 0 && !id) {
    customWrap.classList.remove('hidden');
    customSel.innerHTML =
      `<option value="">— Seleziona dal catalogo base —</option>` +
      state.customExercises.map((c) => `<option value="${c.id}">${c.name} (${c.kcal} kcal)</option>`).join('');
  } else {
    customWrap.classList.add('hidden');
    customSel.value = '';
  }

  if (id) {
    const list = state.plans[String(state.activeWeek)] || [];
    const ex = list.find((item) => item.id === id);
    if (ex) {
      document.getElementById('modal-ex-title').textContent = 'Modifica esercizio';
      groupSel.value = ex.g;
      onGroupChange(true);
      document.getElementById('form-exercise').value = ex.e;
      eqSel.value = ex.eq;
      document.getElementById('form-sets').value = ex.s;
      document.getElementById('form-reps').value = ex.r;
      document.getElementById('form-note').value = ex.note || '';
      const isCardio = TAXONOMY[ex.g]?.isCardio;
      const displayLoad =
        state.settings.unitSystem === 'imperial'
          ? isCardio
            ? (ex.l * 0.621371).toFixed(1)
            : Math.round(ex.l * 2.20462)
          : ex.l;
      document.getElementById('form-load').value = displayLoad;
    }
  } else {
    document.getElementById('modal-ex-title').textContent = 'Nuovo esercizio';
    groupSel.value = 0;
    onGroupChange(false);
    eqSel.value = 1;
    document.getElementById('form-sets').value = 3;
    document.getElementById('form-reps').value = 10;
    document.getElementById('form-note').value = '';
    document.getElementById('form-load').value = state.settings.unitSystem === 'imperial' ? 45 : 20;
  }

  const modal = document.getElementById('exercise-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function onCustomSelectChange() {
  const cId = document.getElementById('form-custom-select').value;
  if (!cId) return;
  const c = state.customExercises.find((item) => item.id === cId);
  if (!c) return;

  document.getElementById('form-group').value = c.isCardio ? 6 : 0;
  onGroupChange(true);
  document.getElementById('form-equipment').value = 7;
  document.getElementById('form-sets').value = c.sets || 1;
  document.getElementById('form-reps').value = c.repsOrMins || 45;
  document.getElementById('form-load').value = c.load || 0;
}

function onGroupChange(preserveValues = false) {
  const gIdx = parseInt(document.getElementById('form-group').value, 10) || 0;
  const grp = TAXONOMY[gIdx];
  const exSel = document.getElementById('form-exercise');
  exSel.innerHTML = grp.exercises.map((name, idx) => `<option value="${idx}">${name}</option>`).join('');

  const isImp = state.settings.unitSystem === 'imperial';
  document.getElementById('label-reps-mins').textContent = grp.isCardio ? 'Minuti' : 'Ripetizioni';
  document.getElementById('label-load').textContent = grp.isCardio
    ? isImp ? 'Liv / mph' : 'Liv / km/h'
    : isImp ? 'Peso (lb)' : 'Peso (kg)';

  if (grp.isCardio && !preserveValues && !editingExerciseId) {
    document.getElementById('form-equipment').value = 5;
    document.getElementById('form-sets').value = 1;
    document.getElementById('form-reps').value = 20;
    document.getElementById('form-load').value = isImp ? 5 : 8;
  }
}

function closeExerciseModal() {
  const modal = document.getElementById('exercise-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  editingExerciseId = null;
}

function saveExerciseForm() {
  const g = parseInt(document.getElementById('form-group').value, 10) || 0;
  const e = parseInt(document.getElementById('form-exercise').value, 10) || 0;
  const eq = parseInt(document.getElementById('form-equipment').value, 10) || 0;
  const s = Math.max(1, Math.min(15, parseInt(document.getElementById('form-sets').value, 10) || 3));
  const r = Math.max(1, Math.min(63, parseInt(document.getElementById('form-reps').value, 10) || 10));
  const rawLoad = Math.max(0, parseFloat(document.getElementById('form-load').value) || 0);
  const note = (document.getElementById('form-note').value || '').trim();

  const isCardio = TAXONOMY[g]?.isCardio;
  const metricLoad =
    state.settings.unitSystem === 'imperial'
      ? Math.round(isCardio ? rawLoad / 0.621371 : rawLoad / 2.20462)
      : Math.round(rawLoad);
  const l = Math.min(255, metricLoad);

  const selectedCustomId = document.getElementById('form-custom-select')?.value || null;
  const customObj = selectedCustomId
    ? state.customExercises.find((item) => item.id === selectedCustomId)
    : null;

  const weekKey = state.activeWeek;
  const list = state.plans[String(weekKey)];
  let affectedDay = state.activeDay;

  if (editingExerciseId) {
    const idx = list.findIndex((item) => item.id === editingExerciseId);
    if (idx !== -1) {
      affectedDay = list[idx].d;
      list[idx] = { ...list[idx], g, e, eq, s, r, l, note };
    }
  } else {
    const newItem = {
      id: 'ex_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      d: state.activeDay,
      g,
      e,
      eq,
      s,
      r,
      l,
      note,
      done: false
    };
    if (customObj) {
      newItem.customId = customObj.id;
      newItem.customName = customObj.name;
      newItem.customKcal = Number(customObj.kcal) || 0;
    }
    list.push(newItem);
  }

  updateHistoryCaloriesForWeekDay(weekKey, affectedDay);
  saveState();
  closeExerciseModal();
  renderPlanView();
  if (state.activeTab === 'stats') renderStatsView();
}

// ==================== ESERCIZI PERSONALIZZATI ====================
function openCustomExercisesModal() {
  closeSettings();
  renderCustomExercisesList();
  const modal = document.getElementById('custom-ex-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeCustomExercisesModal() {
  const modal = document.getElementById('custom-ex-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function addCustomExercise() {
  const nameInput = document.getElementById('custom-name');
  const kcalInput = document.getElementById('custom-kcal');
  const name = (nameInput.value || nameInput.placeholder || '').trim();
  const kcal = parseInt(kcalInput.value || kcalInput.placeholder || '0', 10);
  const isCardio = document.getElementById('custom-type').value === 'cardio';
  const sets = Math.max(1, parseInt(document.getElementById('custom-sets').value, 10) || 1);
  const repsOrMins = Math.max(1, parseInt(document.getElementById('custom-reps').value, 10) || 45);
  const load = Math.max(0, parseInt(document.getElementById('custom-load').value, 10) || 0);

  if (!name || isNaN(kcal) || kcal <= 0) {
    showToast('Inserisci nome e calorie valide');
    return;
  }

  state.customExercises.push({
    id: 'cust_' + Date.now(),
    name,
    kcal,
    isCardio,
    sets,
    repsOrMins,
    load
  });

  nameInput.value = '';
  kcalInput.value = '';
  saveState();
  renderCustomExercisesList();
  showToast('Esercizio personalizzato salvato');
}

function deleteCustomExercise(id) {
  state.customExercises = state.customExercises.filter((c) => c.id !== id);
  saveState();
  renderCustomExercisesList();
}

function renderCustomExercisesList() {
  const el = document.getElementById('custom-ex-list');
  if (state.customExercises.length === 0) {
    el.innerHTML = `<p class="text-xs text-center py-3" style="color: var(--text-muted);">Nessun esercizio custom salvato. Esempio: "Partita di calcetto" (350 kcal × 2 tempi).</p>`;
    return;
  }
  el.innerHTML = state.customExercises
    .map(
      (c) => `
      <div class="p-3 rounded-2xl border flex items-center justify-between" style="background-color: var(--bg-elevated); border-color: var(--border-color);">
        <div>
          <p class="text-xs font-extrabold">${c.name}</p>
          <p class="text-[11px]" style="color: var(--text-muted);">${c.isCardio ? 'Cardio / Attività' : 'Forza'} · <span style="color: var(--warm-accent);">${c.kcal} kcal</span></p>
        </div>
        <button onclick="deleteCustomExercise('${c.id}')" class="text-xs font-bold px-2.5 py-1 rounded-lg" style="color: var(--danger);">Rimuovi</button>
      </div>
    `
    )
    .join('');
}

// ==================== EXPORT PROMPT AI ====================
function summarizeWeekForPrompt(weekKey) {
  const list = state.plans[String(weekKey)] || [];
  if (list.length === 0) return 'Nessun esercizio programmato.';
  return DAYS_FULL.map((dayName, dIdx) => {
    const items = list.filter((e) => e.d === dIdx);
    if (items.length === 0) return `${dayName}: Riposo`;
    const desc = items
      .map((ex) => {
        const info = getExerciseDisplayInfo(ex);
        const unit = info.isCardio ? `${ex.r} min` : `${ex.r} rip`;
        const mark = ex.done ? '[fatto]' : '[da fare]';
        const notePart = ex.note ? ` {nota: ${ex.note}}` : '';
        return `${info.exerciseName} (${ex.s}x${unit}, ${formatLoad(ex.l, info.isCardio)})${notePart} ${mark}`;
      })
      .join(', ');
    return `${dayName}: ${desc}`;
  }).join('\n');
}

function buildAiPromptText() {
  const sexLabel = state.profile?.sex === 'F' ? 'donna' : 'uomo';
  const ageMap = { young: '18-29 anni', adult: '30-49 anni', senior: '50+ anni' };
  const ageLabel = ageMap[state.profile?.age] || '30-49 anni';
  const goalLabel = state.profile?.templateTitle || 'Allenamento generale';

  const weightEntries = state.history
    .filter((h) => h.weight !== null && h.weight !== undefined)
    .slice(-8)
    .map((h) => `${formatDateLabel(h.date)}: ${formatWeight(h.weight)}`);

  return [
    `Sono ${sexLabel === 'uomo' ? 'un uomo' : 'una donna'} di ${ageLabel}, il mio obiettivo / programma attuale è: ${goalLabel}.`,
    ``,
    `Storico pesi recenti:`,
    weightEntries.length ? weightEntries.join(' | ') : 'Nessuna pesata registrata',
    ``,
    `Schedulazione settimana scorsa:`,
    summarizeWeekForPrompt(-1),
    ``,
    `Schedulazione settimana corrente:`,
    summarizeWeekForPrompt(0),
    ``,
    `Sto procedendo bene? Dovrei modificare esercizi, carichi o frequenza in palestra?`
  ].join('\n');
}

function openAiPromptModal() {
  closeSettings();
  document.getElementById('ai-prompt-output').value = buildAiPromptText();
  const modal = document.getElementById('ai-prompt-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeAiPromptModal() {
  const modal = document.getElementById('ai-prompt-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function copyAiPrompt() {
  const txt = document.getElementById('ai-prompt-output').value;
  navigator.clipboard.writeText(txt).then(() => {
    showToast('Prompt copiato negli appunti!');
  });
}

function copyAiPromptDirect() {
  navigator.clipboard.writeText(buildAiPromptText()).then(() => {
    showToast('Prompt AI copiato negli appunti!');
  });
}

// ==================== CONFERMA ELIMINAZIONE ====================
function askDeleteExercise(id) {
  deletingExerciseId = id;
  const list = state.plans[String(state.activeWeek)] || [];
  const ex = list.find((item) => item.id === id);
  if (!ex) return;

  const info = getExerciseDisplayInfo(ex);
  document.getElementById('delete-modal-desc').textContent = `Vuoi eliminare "${info.exerciseName}" dalla scheda?`;
  const warn = document.getElementById('delete-completed-warning');
  if (ex.done && !isFutureDay(state.activeWeek, ex.d)) warn.classList.remove('hidden');
  else warn.classList.add('hidden');

  const modal = document.getElementById('delete-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeDeleteModal() {
  deletingExerciseId = null;
  const modal = document.getElementById('delete-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function confirmDeleteExercise() {
  if (!deletingExerciseId) return;
  const weekKey = state.activeWeek;
  const key = String(weekKey);
  const target = (state.plans[key] || []).find((item) => item.id === deletingExerciseId);
  const affectedDay = target ? target.d : state.activeDay;

  state.plans[key] = (state.plans[key] || []).filter((item) => item.id !== deletingExerciseId);
  updateHistoryCaloriesForWeekDay(weekKey, affectedDay);
  saveState();
  closeDeleteModal();
  renderPlanView();
  if (state.activeTab === 'stats') renderStatsView();
  showToast('Esercizio eliminato');
}

// ==================== STATISTICHE & GRAFICI ====================
function setChartRange(days) {
  state.chartRange = days;
  renderStatsView();
}

function toggleWeightInput() {
  const box = document.getElementById('weight-input-box');
  box.classList.toggle('hidden');
  if (!box.classList.contains('hidden')) {
    const todayISO = getDateISO(0);
    const entry = state.history.find((h) => h.date === todayISO);
    const input = document.getElementById('today-weight-input');
    document.getElementById('weight-unit-badge').textContent =
      state.settings.unitSystem === 'imperial' ? 'lb' : 'kg';

    if (entry && entry.weight !== null) {
      input.value =
        state.settings.unitSystem === 'imperial'
          ? (entry.weight * 2.20462).toFixed(1)
          : entry.weight.toFixed(1);
    }
    input.focus();
  }
}

function saveTodayWeight() {
  const val = parseFloat(document.getElementById('today-weight-input').value);
  if (isNaN(val) || val <= 0) return;

  const weightKg = state.settings.unitSystem === 'imperial' ? val / 2.20462 : val;
  const roundedKg = Math.round(weightKg * 10) / 10;

  const todayISO = getDateISO(0);
  let entry = state.history.find((h) => h.date === todayISO);
  if (!entry) {
    state.history.push({ date: todayISO, kcal: getDayCalories(0, getTodayMondayIndex()), weight: roundedKg });
  } else {
    entry.weight = roundedKg;
  }

  saveState();
  document.getElementById('weight-input-box').classList.add('hidden');
  renderStatsView();
  showToast('Peso salvato');
}

function renderStatsView() {
  updateHistoryCaloriesForWeekDay(0, getTodayMondayIndex());

  [7, 14, 30].forEach((r) => {
    const btn = document.getElementById(`range-btn-${r}`);
    if (r === state.chartRange) {
      btn.style.backgroundColor = 'var(--bg-surface)';
      btn.style.color = 'var(--text-main)';
    } else {
      btn.style.backgroundColor = 'transparent';
      btn.style.color = 'var(--text-muted)';
    }
  });

  const labels = [];
  const kcalValues = [];
  const barColors = [];
  const weightValues = [];
  const todayISO = getDateISO(0);

  for (let i = state.chartRange - 1; i >= 0; i--) {
    const iso = getDateISO(-i);
    labels.push(formatDateLabel(iso));

    const found = state.history.find((h) => h.date === iso);
    const k = found ? found.kcal || 0 : 0;
    kcalValues.push(k);

    if (iso === todayISO) {
      barColors.push('#C86D44');
    } else if (k > 0) {
      barColors.push(state.settings.theme === 'dark' ? '#4E9A7E' : '#265947');
    } else {
      barColors.push(state.settings.theme === 'dark' ? '#2A2E2B' : '#DFDBD0');
    }

    if (found && found.weight !== null && found.weight !== undefined) {
      const wDisplay =
        state.settings.unitSystem === 'imperial'
          ? Number((found.weight * 2.20462).toFixed(1))
          : found.weight;
      weightValues.push(wDisplay);
    } else {
      weightValues.push(null);
    }
  }

  const activeDays = kcalValues.filter((v) => v > 0);
  const avgKcal = activeDays.length
    ? Math.round(activeDays.reduce((a, b) => a + b, 0) / activeDays.length)
    : 0;
  document.getElementById('stat-kcal-summary').textContent =
    `${avgKcal} kcal/media · ${activeDays.length} gg attivi`;

  const todayEntry = state.history.find((h) => h.date === todayISO);
  const weightBtn = document.getElementById('btn-log-today-weight');
  if (todayEntry && todayEntry.weight !== null && todayEntry.weight !== undefined) {
    weightBtn.textContent = `Modifica peso (${formatWeight(todayEntry.weight)})`;
  } else {
    weightBtn.textContent = 'Registra peso';
  }

  const validWeights = [...state.history].reverse().find((h) => h.weight !== null && h.weight !== undefined);
  document.getElementById('stat-weight-summary').textContent = validWeights
    ? formatWeight(validWeights.weight)
    : 'Nessuna pesata';

  const gridColor = state.settings.theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)';
  const tickColor = state.settings.theme === 'dark' ? '#9FA59F' : '#656C66';

  if (caloriesChartInstance) caloriesChartInstance.destroy();
  caloriesChartInstance = new Chart(document.getElementById('caloriesChart'), {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          data: kcalValues,
          backgroundColor: barColors,
          borderRadius: 6,
          maxBarThickness: 18
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: tickColor, font: { size: 10 }, maxTicksLimit: 7 } },
        y: { grid: { color: gridColor }, ticks: { color: tickColor, font: { size: 10 } }, beginAtZero: true }
      }
    }
  });

  if (weightChartInstance) weightChartInstance.destroy();
  weightChartInstance = new Chart(document.getElementById('weightChart'), {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          data: weightValues,
          borderColor: state.settings.theme === 'dark' ? '#4E9A7E' : '#265947',
          backgroundColor: 'rgba(38, 89, 71, 0.12)',
          borderWidth: 2.5,
          tension: 0.3,
          spanGaps: true,
          pointRadius: 3.5,
          pointBackgroundColor: '#C86D44'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: tickColor, font: { size: 10 }, maxTicksLimit: 7 } },
        y: { grid: { color: gridColor }, ticks: { color: tickColor, font: { size: 10 } } }
      }
    }
  });
}

// ==================== CONDIVISIONE APP & SCHEDA ====================
function getSelectedShareAppObj() {
  const key = document.getElementById('share-app-select')?.value || 'bitfit';
  return SHARE_APPS[key] || SHARE_APPS.bitfit;
}

function renderAppQr() {
  const appObj = getSelectedShareAppObj();
  const qrEl = document.getElementById('qrcode-app');
  if (!qrEl) return;
  qrEl.innerHTML = '';
  new QRCode(qrEl, {
    text: appObj.url,
    width: 184,
    height: 184,
    colorDark: '#1F2421',
    colorLight: '#FFFFFF',
    correctLevel: QRCode.CorrectLevel.M
  });
}

function onShareAppChange() {
  renderAppQr();
}

function copyAppShareText(mode) {
  const appObj = getSelectedShareAppObj();
  const textToCopy = mode === 'link' ? appObj.url : appObj.code;
  navigator.clipboard.writeText(textToCopy).then(() => {
    showToast(mode === 'link' ? `Link ${appObj.label} copiato!` : `Codice ${appObj.label} copiato!`);
  });
}

function renderPlanQr() {
  const weekKey = document.getElementById('plan-io-week')?.value || '0';
  const code = encodePlan(state.plans[weekKey] || []);
  const shareUrl = `${window.location.origin}${window.location.pathname}#plan=${code}`;

  const qrEl = document.getElementById('qrcode-plan');
  if (!qrEl) return;
  qrEl.innerHTML = '';
  new QRCode(qrEl, {
    text: shareUrl,
    width: 176,
    height: 176,
    colorDark: '#1F2421',
    colorLight: '#FFFFFF',
    correctLevel: QRCode.CorrectLevel.M
  });
}

function onPlanIoChange() {
  const mode = document.getElementById('plan-io-mode')?.value || 'export';
  const phraseEl = document.getElementById('plan-io-phrase');
  const exportStage = document.getElementById('plan-export-stage');
  const importStage = document.getElementById('plan-import-stage');
  const rightBtnExport = document.getElementById('plan-io-right-btn-export');
  const rightBtnImport = document.getElementById('plan-io-right-btn-import');
  const leftCodeBtn = document.getElementById('plan-io-left-btn-code');
  const leftSpacer = document.getElementById('plan-io-left-spacer');

  if (mode === 'import') {
    phraseEl.textContent = 'scheda in settimana';
    exportStage.classList.add('hidden');
    importStage.classList.remove('hidden');
    rightBtnExport.classList.add('hidden');
    rightBtnImport.classList.remove('hidden');
    if (leftCodeBtn) leftCodeBtn.classList.add('hidden');
    if (leftSpacer) leftSpacer.classList.remove('hidden');
  } else {
    phraseEl.textContent = 'scheda da settimana';
    exportStage.classList.remove('hidden');
    importStage.classList.add('hidden');
    rightBtnExport.classList.remove('hidden');
    rightBtnImport.classList.add('hidden');
    if (leftCodeBtn) leftCodeBtn.classList.remove('hidden');
    if (leftSpacer) leftSpacer.classList.add('hidden');
    renderPlanQr();
  }
}

function renderShareView() {
  const weekSel = document.getElementById('plan-io-week');
  if (weekSel) weekSel.value = String(state.activeWeek);
  renderAppQr();
  onPlanIoChange();
}

function copyPlanShareText(mode) {
  const weekKey = document.getElementById('plan-io-week')?.value || '0';
  const code = encodePlan(state.plans[weekKey] || []);
  const text =
    mode === 'link'
      ? `${window.location.origin}${window.location.pathname}#plan=${code}`
      : code;
  navigator.clipboard.writeText(text).then(() => {
    showToast(mode === 'link' ? 'Link scheda copiato!' : 'Codice scheda copiato!');
  });
}

function importPlanFromInput() {
  const raw = document.getElementById('import-code-input').value;
  const targetWeek = document.getElementById('plan-io-week').value;
  const decoded = decodePlan(raw);
  if (!decoded || decoded.length === 0) {
    showToast('Codice o link non valido');
    return;
  }
  state.plans[targetWeek] = decoded;
  state.activeWeek = parseInt(targetWeek, 10);
  saveState();
  document.getElementById('import-code-input').value = '';
  switchTab('plan');
  showToast('Scheda importata!');
}

// ==================== IMPOSTAZIONI ====================
function applyVisualPreferences() {
  const html = document.documentElement;
  if (state.settings.theme === 'dark') {
    html.classList.add('dark');
    document.getElementById('meta-theme-color').setAttribute('content', '#151716');
  } else {
    html.classList.remove('dark');
    document.getElementById('meta-theme-color').setAttribute('content', '#265947');
  }

  html.classList.remove('font-sm', 'font-md', 'font-lg');
  html.classList.add(`font-${state.settings.fontSize || 'md'}`);
}

function openSettings() {
  updateSettingsUI();
  const modal = document.getElementById('settings-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeSettings() {
  const modal = document.getElementById('settings-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function updateSettingsUI() {
  const isDark = state.settings.theme === 'dark';
  document.getElementById('theme-status-label').textContent = isDark
    ? 'Modalità scura attiva'
    : 'Modalità chiara attiva';
  document.getElementById('theme-toggle-icon').textContent = isDark ? '☀️' : '🌙';

  document.getElementById('opt-autocopy-next').checked = !!state.settings.autoCopyNextWeek;
  document.getElementById('custom-ex-count-label').textContent =
    state.customExercises.length > 0
      ? `${state.customExercises.length} salvati · es. "Partita di calcetto"`
      : 'Crea attività o esercizi con calorie dedicate';

  ['sm', 'md', 'lg'].forEach((sz) => {
    const btn = document.getElementById(`font-btn-${sz}`);
    const active = state.settings.fontSize === sz;
    btn.style.backgroundColor = active ? 'var(--accent-soft)' : 'var(--bg-surface)';
    btn.style.borderColor = active ? 'var(--accent)' : 'var(--border-color)';
    btn.style.color = active ? 'var(--accent-text)' : 'var(--text-main)';
  });

  ['metric', 'imperial'].forEach((u) => {
    const btn = document.getElementById(`unit-btn-${u}`);
    const active = state.settings.unitSystem === u;
    btn.style.backgroundColor = active ? 'var(--accent-soft)' : 'var(--bg-surface)';
    btn.style.borderColor = active ? 'var(--accent)' : 'var(--border-color)';
    btn.style.color = active ? 'var(--accent-text)' : 'var(--text-main)';
  });
}

function toggleTheme() {
  state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
  applyVisualPreferences();
  updateSettingsUI();
  saveState();
  if (state.activeTab === 'stats') renderStatsView();
}

function setFontSize(sz) {
  state.settings.fontSize = sz;
  applyVisualPreferences();
  updateSettingsUI();
  saveState();
}

function setUnitSystem(unit) {
  state.settings.unitSystem = unit;
  updateSettingsUI();
  saveState();
  renderAll();
}

function toggleAutoCopyNext(checked) {
  state.settings.autoCopyNextWeek = !!checked;
  let copiedNow = false;
  if (checked && (!state.plans['1'] || state.plans['1'].length === 0) && (state.plans['0'] || []).length > 0) {
    state.plans['1'] = state.plans['0'].map((ex, idx) => ({
      ...ex,
      id: 'ex_' + Date.now() + '_' + idx + '_' + Math.random().toString(36).slice(2, 5),
      done: false
    }));
    copiedNow = true;
  }
  saveState();
  if (state.activeTab === 'plan') renderPlanView();
  showToast(copiedNow ? 'Auto-copia attivata e prossima settimana popolata!' : (checked ? 'Auto-copia attivata' : 'Auto-copia disattivata'));
}

function exportBackupJSON() {
  saveState();
  const payload = { ...state, version: APP_VERSION };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bitfit-v${APP_VERSION}-backup-${getDateISO(0)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Backup esportato');
}

function importBackupJSON(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const imported = JSON.parse(e.target.result);
      if (imported && imported.plans) {
        state = {
          ...state,
          ...imported,
          profile: { ...state.profile, ...(imported.profile || {}) },
          settings: { ...state.settings, ...(imported.settings || {}) },
          customExercises: Array.isArray(imported.customExercises) ? imported.customExercises : [],
          plans: { '-1': [], '0': [], '1': [], ...(imported.plans || {}) },
          history: Array.isArray(imported.history) ? imported.history : [],
          initialized: true
        };
        restRemainingSec = state.settings.restDefaultSec || 90;
        applyWeeklyShiftIfNeeded();
        applyVisualPreferences();
        saveState();
        closeSettings();
        renderAll();
        showToast('Backup ripristinato!');
      } else {
        showToast('File di backup non valido');
      }
    } catch (err) {
      showToast('Errore nella lettura del file');
    }
  };
  reader.readAsText(file);
}

function resetAllData() {
  if (!confirm('Vuoi davvero azzerare tutti i dati salvati sul dispositivo?')) return;
  localStorage.removeItem(STORAGE_KEY);
  window.location.reload();
}

// ==================== NAVIGAZIONE & INIT ====================
function switchTab(tab) {
  armedActionExerciseId = null;
  state.activeTab = tab;
  ['plan', 'stats', 'share'].forEach((t) => {
    const view = document.getElementById(`view-${t}`);
    const nav = document.getElementById(`nav-${t}`);
    if (t === tab) {
      view.classList.remove('hidden');
      nav.style.color = 'var(--accent)';
    } else {
      view.classList.add('hidden');
      nav.style.color = 'var(--text-muted)';
    }
  });

  if (tab === 'plan') renderPlanView();
  if (tab === 'stats') renderStatsView();
  if (tab === 'share') renderShareView();
}

function renderAll() {
  renderRestTimerUI();
  switchTab(state.activeTab);
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('opacity-0');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add('opacity-0'), 2200);
}

loadState();
applyVisualPreferences();
renderAll();

if (!state.initialized) {
  openOnboarding(false);
}
