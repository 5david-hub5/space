/*
 * app.js — интерфейс: список событий за месяц, фильтры, геолокация, связь с картой.
 */
import { eventsBetween, visibleFrom } from './events.js';
import { SkyMap } from './map.js';

const MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
const INSTRUMENT_LABEL = {
  eye: '👁 виден глазом',
  binoculars: '🔎 нужен бинокль',
  telescope: '🔭 нужен телескоп',
};

const state = {
  year: new Date().getFullYear(),
  month: new Date().getMonth(), // 0-11
  instruments: new Set(['eye', 'binoculars', 'telescope']),
  userLoc: null,
  onlyVisible: false,
  selectedId: null,
  events: [],
};

/* ---------- Карта ---------- */
const map = new SkyMap(document.getElementById('map'));
map.onPick = loc => setUserLoc(loc, true);

document.getElementById('mode3d').addEventListener('click', () => setMode('3d'));
document.getElementById('mode2d').addEventListener('click', () => setMode('2d'));
function setMode(m) {
  map.setMode(m);
  document.getElementById('mode3d').classList.toggle('active', m === '3d');
  document.getElementById('mode2d').classList.toggle('active', m === '2d');
  try { localStorage.setItem('skymode', m); } catch (e) {}
}

/* ---------- Геолокация ---------- */
document.getElementById('geoBtn').addEventListener('click', () => {
  if (!navigator.geolocation) { alert('Геолокация недоступна в этом браузере. Нажмите на карту, чтобы указать точку вручную.'); return; }
  navigator.geolocation.getCurrentPosition(
    pos => setUserLoc({ lat: pos.coords.latitude, lon: pos.coords.longitude }, true),
    () => alert('Не удалось определить местоположение. Нажмите на карту, чтобы указать точку вручную.'),
    { timeout: 10000 }
  );
});

function setUserLoc(loc, save) {
  state.userLoc = loc;
  map.setUser(loc);
  document.getElementById('visibleToggleWrap').hidden = false;
  if (save) { try { localStorage.setItem('userloc', JSON.stringify(loc)); } catch (e) {} }
  renderList();
}

document.getElementById('onlyVisible').addEventListener('change', e => {
  state.onlyVisible = e.target.checked;
  renderList();
});

/* ---------- Фильтры инструментов ---------- */
document.querySelectorAll('#instrumentFilters .chip').forEach(btn => {
  btn.addEventListener('click', () => {
    const inst = btn.dataset.inst;
    if (state.instruments.has(inst)) state.instruments.delete(inst);
    else state.instruments.add(inst);
    if (state.instruments.size === 0) state.instruments.add(inst); // хотя бы один
    btn.classList.toggle('active', state.instruments.has(inst));
    renderList();
  });
});

/* ---------- Навигация по месяцам ---------- */
document.getElementById('prevMonth').addEventListener('click', () => shiftMonth(-1));
document.getElementById('nextMonth').addEventListener('click', () => shiftMonth(1));
function shiftMonth(d) {
  state.month += d;
  if (state.month < 0) { state.month = 11; state.year--; }
  if (state.month > 11) { state.month = 0; state.year++; }
  loadMonth();
}

/* ---------- Выбор месяца и года ---------- */
const picker = document.getElementById('monthPicker');
const yearInput = document.getElementById('mpYear');
const monthsWrap = document.getElementById('mpMonths');
const MONTHS_SHORT = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];

MONTHS_SHORT.forEach((name, i) => {
  const b = document.createElement('button');
  b.className = 'mp-month';
  b.textContent = name;
  b.addEventListener('click', () => {
    state.year = clampYear(yearInput.value);
    state.month = i;
    closePicker();
    loadMonth();
  });
  monthsWrap.appendChild(b);
});

function clampYear(v) {
  const y = parseInt(v, 10);
  return Number.isFinite(y) ? Math.max(1900, Math.min(2100, y)) : state.year;
}
function syncPicker() {
  yearInput.value = state.year;
  [...monthsWrap.children].forEach((b, i) => b.classList.toggle('active', i === state.month));
}
function closePicker() { picker.hidden = true; }

document.getElementById('monthTitle').addEventListener('click', e => {
  e.stopPropagation();
  if (picker.hidden) { syncPicker(); picker.hidden = false; yearInput.focus(); yearInput.select(); }
  else closePicker();
});
document.getElementById('mpPrevYear').addEventListener('click', () => { yearInput.value = clampYear(+yearInput.value - 1); });
document.getElementById('mpNextYear').addEventListener('click', () => { yearInput.value = clampYear(+yearInput.value + 1); });
yearInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    state.year = clampYear(yearInput.value);
    closePicker();
    loadMonth();
  }
});
document.getElementById('mpToday').addEventListener('click', () => {
  const now = new Date();
  state.year = now.getFullYear();
  state.month = now.getMonth();
  closePicker();
  loadMonth();
});
picker.addEventListener('click', e => e.stopPropagation());
document.addEventListener('click', () => { if (!picker.hidden) closePicker(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePicker(); });

/* ---------- Загрузка и отрисовка ---------- */
function loadMonth() {
  document.getElementById('monthTitleText').textContent = `${MONTHS[state.month]} ${state.year}`;
  const start = new Date(Date.UTC(state.year, state.month, 1));
  const end = new Date(Date.UTC(state.year, state.month + 1, 1));
  state.events = eventsBetween(start, end);
  // Выбрать ближайшее будущее (или первое) заметное событие
  const now = new Date();
  const candidates = state.events.filter(e => !e.minor);
  const upcoming = candidates.find(e => e.date >= now) || candidates[0] || state.events[0];
  state.selectedId = upcoming ? upcoming.id : null;
  renderList();
  showZone(upcoming);
}

const dtf = new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
const df = new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'long' });

function fmtDate(e) {
  if (e.dateEnd && (e.dateEnd - e.date) > 36 * 3600 * 1000) {
    return `${df.format(e.date)} — ${df.format(e.dateEnd)}`;
  }
  if (e.fuzzyTime) return `${df.format(e.date)}, ночь`;
  return dtf.format(e.date);
}

function renderList() {
  const wrap = document.getElementById('events');
  wrap.innerHTML = '';
  let shown = 0;
  for (const e of state.events) {
    if (!state.instruments.has(e.instrument)) continue;
    const isVisible = state.userLoc ? visibleFrom(e, state.userLoc.lat, state.userLoc.lon) : null;
    if (state.onlyVisible && isVisible === false) continue;

    const card = document.createElement('article');
    card.className = 'event-card' + (e.id === state.selectedId ? ' selected' : '')
      + (isVisible === false ? ' dimmed' : '');
    card.innerHTML = `
      <div class="event-head">
        <span class="event-emoji">${e.emoji}</span>
        <span class="event-title">${e.title}</span>
        <span class="event-date">${fmtDate(e)}</span>
      </div>
      <p class="event-desc">${e.desc}</p>
      <div class="event-badges">
        <span class="badge ${e.instrument === 'eye' ? 'badge-eye' : ''}">${INSTRUMENT_LABEL[e.instrument]}</span>
        ${isVisible === true ? '<span class="badge badge-visible">✓ видно из вашей точки</span>' : ''}
        ${isVisible === false ? '<span class="badge badge-notvisible">✕ не видно из вашей точки</span>' : ''}
      </div>`;
    card.addEventListener('click', () => {
      state.selectedId = e.id;
      renderList();
      showZone(e);
    });
    wrap.appendChild(card);
    shown++;
  }
  if (!shown) {
    wrap.innerHTML = '<div class="no-events">Под текущие фильтры событий не нашлось.<br>Попробуйте другой месяц или включите все инструменты.</div>';
  }
}

function showZone(e) {
  if (!e) { map.setZone(null); return; }
  map.setZone(e.zone);
  const label = document.getElementById('zoneLabel');
  const zl = e.zone && (e.zone.label || (e.zone.kind === 'caps' && e.zone.items.map(i => i.label).filter(Boolean).join(' · ')));
  label.textContent = zl ? `${e.emoji} ${zl}` : '';
}

/* ---------- Запуск ---------- */
try {
  const savedLoc = localStorage.getItem('userloc');
  if (savedLoc) setUserLoc(JSON.parse(savedLoc), false);
  const savedMode = localStorage.getItem('skymode');
  if (savedMode) setMode(savedMode);
} catch (e) {}

loadMonth();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
