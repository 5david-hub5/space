/*
 * events.js — генерация списка космических событий за период,
 * объединяет расчёты (astro.js) и статический каталог (catalog.js).
 */
import * as A from './astro.js';
import { METEOR_SHOWERS, SPECIAL_OBJECTS, PLANET_NAMES_RU, PLANET_NAMES_RU_GEN } from './catalog.js';

const ECLIPSE_KIND_RU = {
  total: 'полное', annular: 'кольцеобразное', partial: 'частное',
  hybrid: 'гибридное', penumbral: 'полутеневое',
};

// Освещённость Луны 0..1 на момент jd
function moonIllumination(jd) {
  const m = A.moonPosition(jd);
  const s = A.sunPosition(jd);
  const elong = A.angularSep(m, s);
  return (1 - A.cosd(elong)) / 2;
}

function ev(obj) {
  return Object.assign({ instrument: 'eye', zone: { kind: 'global' } }, obj);
}

/**
 * Все события за период [dateStart, dateEnd) (объекты Date, UTC).
 * Возвращает массив, отсортированный по дате.
 */
export function eventsBetween(dateStart, dateEnd) {
  const jd0 = A.jdFromDate(dateStart);
  const jd1 = A.jdFromDate(dateEnd);
  const out = [];

  /* --- Фазы Луны --- */
  for (const ph of A.moonPhasesBetween(jd0, jd1)) {
    const date = A.dateFromJd(ph.jd);
    const sub = A.subLunarPoint(ph.jd);
    if (ph.phase === 0.5) {
      out.push(ev({
        type: 'moon', emoji: '🌕', date,
        title: 'Полнолуние',
        desc: 'Луна полностью освещена. Видна всю ночь везде, где сейчас ночь. Лучшее время рассматривать лунные моря невооружённым глазом; кратеры — в бинокль.',
        zone: { kind: 'cap', lat: sub.lat, lon: sub.lon, radius: 90, label: 'Луна в зените здесь; видна на всей ночной половине Земли' },
      }));
    } else if (ph.phase === 0) {
      out.push(ev({
        type: 'moon', emoji: '🌑', date,
        title: 'Новолуние',
        desc: 'Луны на небе нет — самые тёмные ночи месяца. Идеальное время для наблюдения слабых объектов: Млечного Пути, галактик, метеоров.',
        zone: { kind: 'global', label: 'Тёмное небо — по всей планете' },
      }));
    } else {
      out.push(ev({
        type: 'moon', emoji: ph.phase === 0.25 ? '🌓' : '🌗', date,
        title: ph.phase === 0.25 ? 'Первая четверть' : 'Последняя четверть',
        desc: 'Освещена половина диска. Вдоль терминатора (границы света и тени) рельеф Луны виден лучше всего — даже в маленький бинокль.',
        minor: true,
        zone: { kind: 'cap', lat: sub.lat, lon: sub.lon, radius: 90 },
      }));
    }
  }

  /* --- Затмения --- */
  for (const ec of A.eclipsesBetween(jd0, jd1)) {
    const date = A.dateFromJd(ec.jd);
    if (ec.type === 'solar') {
      const gp = A.solarEclipseGroundPoint(ec.jd);
      const kindRu = ECLIPSE_KIND_RU[ec.kind];
      out.push(ev({
        type: 'solar-eclipse', emoji: '🌞', date,
        title: `Солнечное затмение (${kindRu})`,
        desc: `${kindRu[0].toUpperCase() + kindRu.slice(1)} солнечное затмение. Максимум в ${fmtTimeUt(date)}. ` +
          (ec.kind === 'total' ? 'В полосе полной фазы на 1–6 минут наступят сумерки и станет видна солнечная корона. ' :
           ec.kind === 'annular' ? 'Луна не закроет Солнце целиком — останется яркое «огненное кольцо». ' :
           `Луна закроет до ${Math.round((ec.magnitude ?? 0) * 100)}% диаметра Солнца. `) +
          '⚠️ Смотреть только через специальный солнечный фильтр! Частные фазы видны на огромной территории вокруг отмеченной зоны.',
        zone: {
          kind: 'caps',
          items: [
            { lat: gp.lat, lon: gp.lon, radius: 75, style: 'partial', label: 'Зона частных фаз (прибл.)' },
            { lat: gp.lat, lon: gp.lon, radius: ec.kind === 'partial' ? 8 : 4, style: 'core', label: ec.kind === 'partial' ? 'Максимальная фаза' : 'Центр полосы макс. фазы' },
          ],
        },
      }));
    } else {
      const sub = A.subLunarPoint(ec.jd);
      const kindRu = ECLIPSE_KIND_RU[ec.kind];
      let extra = '';
      if (ec.kind === 'total' && ec.sdTotalMin) {
        extra = ` Полная фаза длится ~${Math.round(ec.sdTotalMin * 2)} мин — Луна станет красной («кровавая Луна»).`;
      } else if (ec.kind === 'partial') {
        extra = ` Тень Земли закроет до ${Math.round(ec.magUmb * 100)}% диаметра Луны.`;
      } else {
        extra = ' Луна лишь слегка потемнеет, пройдя через полутень Земли — заметно на фотографиях.';
      }
      out.push(ev({
        type: 'lunar-eclipse', emoji: '🌒', date,
        title: `Лунное затмение (${kindRu})`,
        desc: `Максимум в ${fmtTimeUt(date)}.${extra} Затмение видно везде, где Луна над горизонтом, — примерно половина планеты. Наблюдается без всяких приборов, бинокль добавит деталей.`,
        zone: { kind: 'cap', lat: sub.lat, lon: sub.lon, radius: 90, label: 'Зона видимости: Луна над горизонтом' },
      }));
    }
  }

  /* --- Метеорные потоки --- */
  const y0 = dateStart.getUTCFullYear(), y1 = dateEnd.getUTCFullYear();
  for (let y = y0; y <= y1; y++) {
    for (const s of METEOR_SHOWERS) {
      const peak = new Date(Date.UTC(y, s.month - 1, s.day, 2));
      if (peak < dateStart || peak >= dateEnd) continue;
      const jd = A.jdFromDate(peak);
      const illum = moonIllumination(jd);
      const moonNote = illum > 0.85 ? ' ⚠️ В этом году пик совпадает с яркой Луной — видно будет только самые яркие метеоры.'
        : illum > 0.55 ? ' Луна частично засветит небо — лучше наблюдать, когда она под горизонтом.'
        : ' Луна не помешает — условия хорошие.';
      const band = s.dec >= 0
        ? { latMin: Math.max(-90, s.dec - 75), latMax: 90 }
        : { latMin: -90, latMax: Math.min(90, s.dec + 75) };
      out.push(ev({
        type: 'meteor', emoji: '☄️', date: peak, fuzzyTime: true,
        title: `${s.name} — пик потока`,
        desc: `${s.desc} До ${s.zhr} метеоров в час в идеальных условиях. Активность ${fmtRange(y, s.from, s.to)}.${moonNote} Смотреть невооружённым глазом, подальше от городской засветки, лучше после полуночи.`,
        zone: { kind: 'band', ...band, label: 'Широты, где радиант поднимается над горизонтом' },
      }));
    }
  }

  /* --- Противостояния планет --- */
  for (const op of A.oppositionsBetween(jd0, jd1)) {
    const date = A.dateFromJd(op.jd);
    const name = PLANET_NAMES_RU[op.planet];
    const inst = op.planet === 'uranus' ? 'binoculars' : op.planet === 'neptune' ? 'telescope' : 'eye';
    out.push(ev({
      type: 'planet', emoji: '🪐', date,
      title: `Противостояние ${PLANET_NAMES_RU_GEN[op.planet]}`,
      desc: `${name} находится напротив Солнца: восходит на закате, виден всю ночь, блеск максимален (${op.mag.toFixed(1)}m). ` +
        (inst === 'eye' ? 'Хорошо виден невооружённым глазом как яркая «звезда», в телескоп — детали диска.' :
         inst === 'binoculars' ? 'Виден в бинокль как звёздочка; телескоп покажет крошечный диск.' :
         'Нужен телескоп: в него планета видна как маленький голубоватый диск.'),
      instrument: inst,
      zone: decBand(op.dec, `${name} поднимается над горизонтом в этих широтах`),
    }));
  }

  /* --- Наибольшие элонгации Меркурия и Венеры --- */
  for (const el of A.greatestElongationsBetween(jd0, jd1)) {
    const date = A.dateFromJd(el.jd);
    const name = PLANET_NAMES_RU[el.planet];
    out.push(ev({
      type: 'planet', emoji: el.planet === 'venus' ? '✨' : '🌟', date,
      title: `${name}: наибольшая элонгация (${el.east ? 'вечерняя' : 'утренняя'})`,
      desc: `${name} максимально удал${el.planet === 'venus' ? 'ена' : 'ён'} от Солнца на небе (${el.elong.toFixed(0)}°) — лучшие дни, чтобы увидеть ${el.planet === 'venus' ? 'её' : 'его'} ${el.east ? 'вечером после заката, низко на западе' : 'утром перед рассветом, низко на востоке'}. Виден невооружённым глазом (${el.mag.toFixed(1)}m).`,
      zone: decBand(el.dec, `Лучшая видимость в этих широтах, ${el.east ? 'вечер' : 'утро'}`),
    }));
  }

  /* --- Соединения планет --- */
  for (const c of A.conjunctionsBetween(jd0, jd1)) {
    const date = A.dateFromJd(c.jd);
    const [n1, n2] = c.planets.map(p => PLANET_NAMES_RU[p]);
    out.push(ev({
      type: 'conjunction', emoji: '🔭', date,
      title: `Сближение: ${n1} и ${n2}`,
      desc: `Две планеты сойдутся на небе на расстояние ${c.sep.toFixed(1)}° (${c.sep < 1 ? 'меньше двух дисков Луны' : 'несколько дисков Луны'}). Красивая пара ${c.east ? 'на вечернем небе после заката' : 'на утреннем небе перед рассветом'} — видно невооружённым глазом, эффектно в бинокль.`,
      zone: decBand(c.dec, `Видно в сумерках в этих широтах`),
    }));
  }

  /* --- Парады планет --- */
  for (const p of A.planetParadesBetween(jd0 - 40, jd1 + 40)) {
    const dS = A.dateFromJd(p.jdStart), dE = A.dateFromJd(p.jdEnd);
    if (dE < dateStart || dS >= dateEnd) continue;
    const names = p.planets.map(x => PLANET_NAMES_RU[x]).join(', ');
    out.push(ev({
      type: 'parade', emoji: '🪩', date: dS, dateEnd: dE, fuzzyTime: true,
      title: `Парад планет: ${p.planets.length} планет в одном небе`,
      desc: `${names} видны одновременно ${p.side === 'east' ? 'на вечернем небе после заката' : 'на утреннем небе перед рассветом'} с ${fmtDayMonth(dS)} по ${fmtDayMonth(dE)}. Все — невооружённым глазом.`,
      zone: { kind: 'band', latMin: -60, latMax: 60, label: 'Видно почти со всей планеты, кроме полярных широт' },
    }));
  }

  /* --- Кометы и астероиды (каталог) --- */
  for (const o of SPECIAL_OBJECTS) {
    const peak = new Date(o.peak.includes('T') ? o.peak + ':00Z' : o.peak + 'T00:00:00Z');
    if (peak < dateStart || peak >= dateEnd) continue;
    out.push(ev({
      type: o.kind, emoji: o.kind === 'comet' ? '💫' : '🪨', date: peak,
      dateEnd: new Date(o.end + 'T00:00:00Z'),
      fuzzyTime: !o.peak.includes('T'),
      title: o.name,
      desc: o.desc + ` Блеск в максимуме ~${o.mag}m.`,
      instrument: o.instrument,
      zone: o.lonCenter !== undefined
        ? { kind: 'cap', lat: o.dec, lon: o.lonCenter, radius: 80, label: 'Примерная зона наилучшей видимости' }
        : decBand(o.dec, 'Объект поднимается над горизонтом в этих широтах'),
    }));
  }

  out.sort((a, b) => a.date - b.date);
  out.forEach((e, i) => { e.id = 'ev' + e.date.getTime() + '_' + i; });
  return out;
}

function decBand(dec, label) {
  return {
    kind: 'band',
    latMin: Math.max(-90, dec - 80),
    latMax: Math.min(90, dec + 80),
    label,
  };
}

function fmtTimeUt(date) {
  return date.toISOString().slice(11, 16) + ' UT';
}
const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
function fmtDayMonth(d) {
  return d.getUTCDate() + ' ' + MONTHS_GEN[d.getUTCMonth()];
}
function fmtRange(y, from, to) {
  return `с ${from[1]} ${MONTHS_GEN[from[0] - 1]} по ${to[1]} ${MONTHS_GEN[to[0] - 1]}`;
}

/**
 * Видно ли событие из точки (lat, lon)?
 */
export function visibleFrom(event, lat, lon) {
  const z = event.zone;
  if (!z || z.kind === 'global') return true;
  if (z.kind === 'band') return lat >= z.latMin && lat <= z.latMax;
  const inCap = (c) => {
    const d = A.angularSep({ ra: c.lon, dec: c.lat }, { ra: lon, dec: lat });
    return d <= c.radius;
  };
  if (z.kind === 'cap') return inCap(z);
  if (z.kind === 'caps') return z.items.some(inCap);
  return true;
}
