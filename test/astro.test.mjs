import * as A from '../js/astro.js';

const fmt = jd => A.dateFromJd(jd).toISOString().slice(0, 16).replace('T', ' ');

console.log('=== Затмения 2026 (эталон: 17.02 кольцеобразное ~12:12 UT, 03.03 полное лунное ~11:34 UT, 12.08 полное ~17:46 UT, 28.08 частное лунное ~04:13 UT) ===');
const jd0 = A.jdFromDate(new Date(Date.UTC(2026, 0, 1)));
const jd1 = A.jdFromDate(new Date(Date.UTC(2027, 0, 1)));
for (const ec of A.eclipsesBetween(jd0, jd1)) {
  const gp = ec.type === 'solar' ? A.solarEclipseGroundPoint(ec.jd) : A.subLunarPoint(ec.jd);
  console.log(`${ec.type} ${ec.kind} max=${fmt(ec.jd)} UT gamma=${ec.gamma.toFixed(3)} mag=${(ec.magnitude ?? 0).toFixed(2)} точка: ${gp.lat.toFixed(1)}°, ${gp.lon.toFixed(1)}°`);
}

console.log('\n=== Затмения 2027 (эталон: 06.02 кольцеобразное, 20-21.02 полутеневое, 18.07 полутеневое, 02.08 полное ~10:07 UT, 17.08 полутеневое) ===');
const jd2 = A.jdFromDate(new Date(Date.UTC(2028, 0, 1)));
for (const ec of A.eclipsesBetween(jd1, jd2)) {
  console.log(`${ec.type} ${ec.kind} max=${fmt(ec.jd)} UT gamma=${ec.gamma.toFixed(3)} mag=${(ec.magnitude ?? 0).toFixed(2)}`);
}

console.log('\n=== Полнолуния янв-мар 2026 (эталон: 03.01 ~10:03 UT, 01.02 ~22:09 UT, 03.03 ~11:38 UT) ===');
for (const ph of A.moonPhasesBetween(jd0, jd0 + 70)) {
  if (ph.phase === 0.5) console.log('полнолуние', fmt(ph.jd), 'UT');
}

console.log('\n=== Оппозиции 2026 (эталон: Юпитер ~10.01, Сатурн ~04.10, Нептун ~23.09, Уран ~30.11) ===');
for (const op of A.oppositionsBetween(jd0, jd1)) {
  console.log(op.planet, fmt(op.jd), 'mag', op.mag.toFixed(1));
}

console.log('\n=== Элонгации Меркурия/Венеры 2026 ===');
for (const el of A.greatestElongationsBetween(jd0, jd1)) {
  console.log(el.planet, fmt(el.jd), el.elong.toFixed(1) + '°', el.east ? 'вечер' : 'утро');
}

console.log('\n=== Соединения планет 2026 ===');
for (const c of A.conjunctionsBetween(jd0, jd1)) {
  console.log(c.planets.join('+'), fmt(c.jd), c.sep.toFixed(2) + '°', c.east ? 'вечер' : 'утро');
}

console.log('\n=== Парады планет 2026-2027 ===');
for (const p of A.planetParadesBetween(jd0, jd2)) {
  console.log(p.side, fmt(p.jdStart), '—', fmt(p.jdEnd), p.planets.join(','));
}

console.log('\n=== Позиция Солнца/Луны сейчас, подточки ===');
const now = A.jdFromDate(new Date());
console.log('субсолярная:', A.subSolarPoint(now), 'сублунная:', A.subLunarPoint(now));
