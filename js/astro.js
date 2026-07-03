/*
 * astro.js — астрономические расчёты по алгоритмам Жана Меёса
 * («Astronomical Algorithms», 2-е изд.), без внешних зависимостей.
 * Точность: фазы Луны и затмения — до 1–2 минут; положения планет — до угловых минут.
 */

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

export function sind(x) { return Math.sin(x * DEG); }
export function cosd(x) { return Math.cos(x * DEG); }
export function norm360(x) { x %= 360; return x < 0 ? x + 360 : x; }

/* ---------- Время ---------- */

// Юлианская дата из Date (UTC)
export function jdFromDate(date) {
  return date.getTime() / 86400000 + 2440587.5;
}
export function dateFromJd(jd) {
  return new Date((jd - 2440587.5) * 86400000);
}
// ΔT (сек), аппроксимация Эспенака—Меёса для 2015–2050
export function deltaT(year) {
  const t = year - 2015;
  return 67.62 + 0.3645 * t + 0.0039755 * t * t;
}
// JDE (земное время) -> JD (UT)
export function jdeToJdUt(jde, year) {
  return jde - deltaT(year) / 86400;
}

// Гринвичское звёздное время (градусы) для JD (UT)
export function gmst(jd) {
  const T = (jd - 2451545.0) / 36525;
  return norm360(280.46061837 + 360.98564736629 * (jd - 2451545.0)
    + 0.000387933 * T * T - T * T * T / 38710000);
}

/* ---------- Солнце (гл. 25, низкая точность ~0.01°) ---------- */

export function sunPosition(jd) {
  const T = (jd - 2451545.0) / 36525;
  const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const e = 0.016708634 - 0.000042037 * T;
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sind(M)
    + (0.019993 - 0.000101 * T) * sind(2 * M)
    + 0.000289 * sind(3 * M);
  const trueLong = L0 + C;
  const nu = M + C;
  const R = 1.000001018 * (1 - e * e) / (1 + e * cosd(nu)); // а.е.
  const Omega = 125.04 - 1934.136 * T;
  const lambda = trueLong - 0.00569 - 0.00478 * sind(Omega); // видимая долгота
  const eps = obliquity(T) + 0.00256 * cosd(Omega);
  const ra = norm360(RAD * Math.atan2(cosd(eps) * sind(lambda), cosd(lambda)));
  const dec = RAD * Math.asin(sind(eps) * sind(lambda));
  return { lambda: norm360(lambda), ra, dec, R };
}

function obliquity(T) {
  return 23.43929111 - 0.01300416 * T - 1.64e-7 * T * T + 5.04e-7 * T * T * T;
}

/* ---------- Луна (гл. 47, усечённые ряды ELP; ~0.01° по долготе) ---------- */

// [D, M, M', F, коэф. долготы (1e-6 град), коэф. расстояния (1e-3 км)]
const LR_TERMS = [
  [0,0,1,0, 6288774, -20905355], [2,0,-1,0, 1274027, -3699111],
  [2,0,0,0, 658314, -2955968],   [0,0,2,0, 213618, -569925],
  [0,1,0,0, -185116, 48888],     [0,0,0,2, -114332, -3149],
  [2,0,-2,0, 58793, 246158],     [2,-1,-1,0, 57066, -152138],
  [2,0,1,0, 53322, -170733],     [2,-1,0,0, 45758, -204586],
  [0,1,-1,0, -40923, -129620],   [1,0,0,0, -34720, 108743],
  [0,1,1,0, -30383, 104755],     [2,0,0,-2, 15327, 10321],
  [0,0,1,2, -12528, 0],          [0,0,1,-2, 10980, 79661],
  [4,0,-1,0, 10675, -34782],     [0,0,3,0, 10034, -23210],
  [4,0,-2,0, 8548, -21636],      [2,1,-1,0, -7888, 24208],
  [2,1,0,0, -6766, 30824],       [1,0,-1,0, -5163, -8379],
  [1,1,0,0, 4987, -16675],       [2,-1,1,0, 4036, -12831],
  [2,0,2,0, 3994, -10445],       [4,0,0,0, 3861, -11650],
  [2,0,-3,0, 3665, 14403],       [0,1,-2,0, -2689, -7003],
  [2,0,-1,2, -2602, 0],          [2,-1,-2,0, 2390, 10056],
  [1,0,1,0, -2348, 6322],        [2,-2,0,0, 2236, -9884],
];
// [D, M, M', F, коэф. широты (1e-6 град)]
const B_TERMS = [
  [0,0,0,1, 5128122], [0,0,1,1, 280602], [0,0,1,-1, 277693],
  [2,0,0,-1, 173237], [2,0,-1,1, 55413], [2,0,-1,-1, 46271],
  [2,0,0,1, 32573],   [0,0,2,1, 17198],  [2,0,1,-1, 9266],
  [0,0,2,-1, 8822],   [2,-1,0,-1, 8216], [2,0,-2,-1, 4324],
  [2,0,1,1, 4200],    [2,1,0,-1, -3359], [2,-1,-1,1, 2463],
  [2,-1,0,1, 2211],   [2,-1,-1,-1, 2065],[0,1,-1,-1, -1870],
];

export function moonPosition(jd) {
  const T = (jd - 2451545.0) / 36525;
  const Lp = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T + T ** 3 / 538841 - T ** 4 / 65194000);
  const D  = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + T ** 3 / 545868 - T ** 4 / 113065000);
  const M  = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T + T ** 3 / 24490000);
  const Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T + T ** 3 / 69699 - T ** 4 / 14712000);
  const F  = norm360(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T - T ** 3 / 3526000 + T ** 4 / 863310000);
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const A1 = norm360(119.75 + 131.849 * T);
  const A2 = norm360(53.09 + 479264.290 * T);
  const A3 = norm360(313.45 + 481266.484 * T);

  let sl = 0, sr = 0, sb = 0;
  for (const [d, m, mp, f, cl, cr] of LR_TERMS) {
    const arg = d * D + m * M + mp * Mp + f * F;
    const ef = m === 0 ? 1 : (Math.abs(m) === 1 ? E : E * E);
    sl += cl * ef * sind(arg);
    sr += cr * ef * cosd(arg);
  }
  sl += 3958 * sind(A1) + 1962 * sind(Lp - F) + 318 * sind(A2);
  for (const [d, m, mp, f, cb] of B_TERMS) {
    const arg = d * D + m * M + mp * Mp + f * F;
    const ef = m === 0 ? 1 : (Math.abs(m) === 1 ? E : E * E);
    sb += cb * ef * sind(arg);
  }
  sb += -2235 * sind(Lp) + 382 * sind(A3) + 175 * sind(A1 - F) + 175 * sind(A1 + F)
      + 127 * sind(Lp - Mp) - 115 * sind(Lp + Mp);

  const lambda = norm360(Lp + sl / 1e6);
  const beta = sb / 1e6;
  const delta = 385000.56 + sr / 1e3; // км
  const eps = obliquity(T);
  const ra = norm360(RAD * Math.atan2(sind(lambda) * cosd(eps) - Math.tan(beta * DEG) * sind(eps), cosd(lambda)));
  const dec = RAD * Math.asin(sind(beta) * cosd(eps) + cosd(beta) * sind(eps) * sind(lambda));
  return { lambda, beta, delta, ra, dec };
}

// Подточка тела (широта/долгота, где тело в зените) для JD (UT)
export function subPoint(jd, ra, dec) {
  let lon = ra - gmst(jd);
  lon = ((lon + 540) % 360) - 180; // -180..180, восток положительный
  return { lat: dec, lon };
}
export function subLunarPoint(jd) {
  const m = moonPosition(jd);
  return subPoint(jd, m.ra, m.dec);
}
export function subSolarPoint(jd) {
  const s = sunPosition(jd);
  return subPoint(jd, s.ra, s.dec);
}

/* ---------- Фазы Луны (гл. 49) ---------- */

// phase: 0 = новолуние, 0.25 = первая четверть, 0.5 = полнолуние, 0.75 = последняя
export function moonPhaseJde(k, phase) {
  k = Math.floor(k) + phase;
  const T = k / 1236.85;
  let jde = 2451550.09766 + 29.530588861 * k
    + 0.00015437 * T * T - 1.5e-7 * T ** 3 + 7.3e-10 * T ** 4;
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const M  = norm360(2.5534 + 29.10535670 * k - 0.0000014 * T * T - 1.1e-7 * T ** 3);
  const Mp = norm360(201.5643 + 385.81693528 * k + 0.0107582 * T * T + 0.00001238 * T ** 3 - 5.8e-8 * T ** 4);
  const F  = norm360(160.7108 + 390.67050284 * k - 0.0016118 * T * T - 0.00000227 * T ** 3 + 1.1e-8 * T ** 4);
  const Om = norm360(124.7746 - 1.56375588 * k + 0.0020672 * T * T + 0.00000215 * T ** 3);

  let corr = 0;
  if (phase === 0 || phase === 0.5) {
    const c = phase === 0
      ? [-0.40720, 0.17241, 0.01608, 0.01039, 0.00739, -0.00514, 0.00208]
      : [-0.40614, 0.17302, 0.01614, 0.01043, 0.00734, -0.00515, 0.00209];
    corr = c[0] * sind(Mp) + c[1] * E * sind(M) + c[2] * sind(2 * Mp)
      + c[3] * sind(2 * F) + c[4] * E * sind(Mp - M) + c[5] * E * sind(Mp + M)
      + c[6] * E * E * sind(2 * M)
      - 0.00111 * sind(Mp - 2 * F) - 0.00057 * sind(Mp + 2 * F)
      + 0.00056 * E * sind(2 * Mp + M) - 0.00042 * sind(3 * Mp)
      + 0.00042 * E * sind(M + 2 * F) + 0.00038 * E * sind(M - 2 * F)
      - 0.00024 * E * sind(2 * Mp - M) - 0.00017 * sind(Om)
      - 0.00007 * sind(Mp + 2 * M) + 0.00004 * sind(2 * Mp - 2 * F)
      + 0.00004 * sind(3 * M) + 0.00003 * sind(Mp + M - 2 * F)
      + 0.00003 * sind(2 * Mp + 2 * F) - 0.00003 * sind(Mp + M + 2 * F)
      + 0.00003 * sind(Mp - M + 2 * F) - 0.00002 * sind(Mp - M - 2 * F)
      - 0.00002 * sind(3 * Mp + M) + 0.00002 * sind(4 * Mp);
  } else {
    corr = -0.62801 * sind(Mp) + 0.17172 * E * sind(M)
      - 0.01183 * E * sind(Mp + M) + 0.00862 * sind(2 * Mp)
      + 0.00804 * sind(2 * F) + 0.00454 * E * sind(Mp - M)
      + 0.00204 * E * E * sind(2 * M) - 0.00180 * sind(Mp - 2 * F)
      - 0.00070 * sind(Mp + 2 * F) - 0.00040 * sind(3 * Mp)
      - 0.00034 * E * sind(2 * Mp - M) + 0.00032 * E * sind(M + 2 * F)
      + 0.00032 * E * sind(M - 2 * F) - 0.00028 * E * E * sind(Mp + 2 * M)
      + 0.00027 * E * sind(2 * Mp + M) - 0.00017 * sind(Om);
    const W = 0.00306 - 0.00038 * E * cosd(M) + 0.00026 * cosd(Mp)
      - 0.00002 * cosd(Mp - M) + 0.00002 * cosd(Mp + M) + 0.00002 * cosd(2 * F);
    corr += phase === 0.25 ? W : -W;
  }
  // Дополнительные планетные поправки (A1..A14)
  const A = [
    [299.77 + 0.107408 * k - 0.009173 * T * T, 0.000325],
    [251.88 + 0.016321 * k, 0.000165], [251.83 + 26.651886 * k, 0.000164],
    [349.42 + 36.412478 * k, 0.000126], [84.66 + 18.206239 * k, 0.000110],
    [141.74 + 53.303771 * k, 0.000062], [207.14 + 2.453732 * k, 0.000060],
    [154.84 + 7.306860 * k, 0.000056], [34.52 + 27.261239 * k, 0.000047],
    [207.19 + 0.121824 * k, 0.000042], [291.34 + 1.844379 * k, 0.000040],
    [161.72 + 24.198154 * k, 0.000037], [239.56 + 25.513099 * k, 0.000035],
    [331.55 + 3.592518 * k, 0.000023],
  ];
  for (const [ang, coef] of A) corr += coef * sind(ang);
  return jde + corr;
}

// Все фазы Луны за интервал JD (UT)
export function moonPhasesBetween(jdStart, jdEnd) {
  const out = [];
  const yearApprox = 2000 + (jdStart - 2451545) / 365.25;
  let k = Math.floor((yearApprox - 2000) * 12.3685) - 2;
  for (; ; k++) {
    let done = true;
    for (const phase of [0, 0.25, 0.5, 0.75]) {
      const jde = moonPhaseJde(k, phase);
      const y = 2000 + (jde - 2451545) / 365.25;
      const jd = jdeToJdUt(jde, y);
      if (jd < jdEnd + 3) done = false;
      if (jd >= jdStart && jd <= jdEnd) out.push({ jd, phase });
    }
    if (done || k > (yearApprox - 2000) * 12.3685 + (jdEnd - jdStart) / 29.53 + 4) break;
  }
  out.sort((a, b) => a.jd - b.jd);
  return out;
}

/* ---------- Затмения (гл. 54) ---------- */

// Проверка затмения около фазы k (целое => солнечное; +0.5 => лунное)
export function eclipseAtPhase(k, phase) {
  k = Math.floor(k) + phase;
  const T = k / 1236.85;
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const M  = norm360(2.5534 + 29.10535670 * k - 0.0000014 * T * T);
  const Mp = norm360(201.5643 + 385.81693528 * k + 0.0107582 * T * T + 0.00001238 * T ** 3);
  const F  = norm360(160.7108 + 390.67050284 * k - 0.0016118 * T * T - 0.00000227 * T ** 3);
  const Om = norm360(124.7746 - 1.56375588 * k + 0.0020672 * T * T);
  if (Math.abs(sind(F)) > 0.36) return null; // затмения нет

  const F1 = F - 0.02665 * sind(Om);
  const A1 = norm360(299.77 + 0.107408 * k - 0.009173 * T * T);
  let jde = 2451550.09766 + 29.530588861 * k
    + 0.00015437 * T * T - 1.5e-7 * T ** 3 + 7.3e-10 * T ** 4;
  const c0 = phase === 0 ? -0.4075 : -0.4065;
  const c1 = phase === 0 ? 0.1721 : 0.1727;
  jde += c0 * sind(Mp) + c1 * E * sind(M)
    + 0.0161 * sind(2 * Mp) - 0.0097 * sind(2 * F1)
    + 0.0073 * E * sind(Mp - M) - 0.0050 * E * sind(Mp + M)
    - 0.0023 * sind(Mp - 2 * F1) + 0.0021 * E * sind(2 * M)
    + 0.0012 * sind(Mp + 2 * F1) + 0.0006 * E * sind(2 * Mp + M)
    - 0.0004 * sind(3 * Mp) - 0.0003 * E * sind(M + 2 * F1)
    + 0.0003 * sind(A1) - 0.0002 * E * sind(M - 2 * F1)
    - 0.0002 * E * sind(2 * Mp - M) - 0.0002 * sind(Om);

  const P = 0.2070 * E * sind(M) + 0.0024 * E * sind(2 * M)
    - 0.0392 * sind(Mp) + 0.0116 * sind(2 * Mp)
    - 0.0073 * E * sind(Mp + M) + 0.0067 * E * sind(Mp - M)
    + 0.0118 * sind(2 * F1);
  const Q = 5.2207 - 0.0048 * E * cosd(M) + 0.0020 * E * cosd(2 * M)
    - 0.3299 * cosd(Mp) - 0.0060 * E * cosd(Mp + M)
    + 0.0041 * E * cosd(Mp - M);
  const W = Math.abs(cosd(F1));
  const gamma = (P * cosd(F1) + Q * sind(F1)) * (1 - 0.0048 * W);
  const u = 0.0059 + 0.0046 * E * cosd(M) - 0.0182 * cosd(Mp)
    + 0.0004 * cosd(2 * Mp) - 0.0005 * cosd(M + Mp);
  const ag = Math.abs(gamma);

  const year = 2000 + (jde - 2451545) / 365.25;
  const jd = jdeToJdUt(jde, year);

  if (phase === 0) { // солнечное
    if (ag > 1.5433 + u) return null;
    let kind, mag = null;
    if (ag < 0.9972) {
      if (u < 0) kind = 'total';
      else if (u > 0.0047) kind = 'annular';
      else {
        const w2 = 0.00464 * Math.sqrt(Math.max(0, 1 - gamma * gamma));
        kind = u < w2 ? 'hybrid' : 'annular';
      }
    } else {
      kind = 'partial';
      mag = (1.5433 + u - ag) / (0.5461 + 2 * u);
      if (mag <= 0) return null;
    }
    return { type: 'solar', kind, jd, jde, gamma, u, magnitude: mag };
  } else { // лунное
    const magPen = (1.5573 + u - ag) / 0.5450;
    const magUmb = (1.0128 - u - ag) / 0.5450;
    if (magPen <= 0) return null;
    let kind;
    if (magUmb >= 1) kind = 'total';
    else if (magUmb > 0) kind = 'partial';
    else kind = 'penumbral';
    // Полудлительности фаз (мин)
    const p = 1.0128 - u, tt = 0.4678 - u;
    const n = 0.5458 + 0.04 * cosd(Mp);
    const sdPartial = magUmb > 0 ? 60 / n * Math.sqrt(Math.max(0, p * p - gamma * gamma)) : null;
    const sdTotal = magUmb >= 1 ? 60 / n * Math.sqrt(Math.max(0, tt * tt - gamma * gamma)) : null;
    return { type: 'lunar', kind, jd, jde, gamma, u, magnitude: Math.max(magUmb, 0) || magPen,
      magUmb, magPen, sdPartialMin: sdPartial, sdTotalMin: sdTotal };
  }
}

export function eclipsesBetween(jdStart, jdEnd) {
  const out = [];
  const yearApprox = 2000 + (jdStart - 2451545) / 365.25;
  let k = Math.floor((yearApprox - 2000) * 12.3685) - 2;
  const kEnd = (2000 + (jdEnd - 2451545) / 365.25 - 2000) * 12.3685 + 2;
  for (; k <= kEnd; k++) {
    for (const phase of [0, 0.5]) {
      const ec = eclipseAtPhase(k, phase);
      if (ec && ec.jd >= jdStart && ec.jd <= jdEnd) out.push(ec);
    }
  }
  out.sort((a, b) => a.jd - b.jd);
  return out;
}

// Точка на Земле, куда «смотрит» ось тени при солнечном затмении (прибл.)
export function solarEclipseGroundPoint(jd) {
  const s = sunPosition(jd);
  const m = moonPosition(jd);
  const AU = 149597870.7, RE = 6378.137;
  const toVec = (ra, dec, r) => [
    r * cosd(dec) * cosd(ra), r * cosd(dec) * sind(ra), r * sind(dec)];
  const S = toVec(s.ra, s.dec, s.R * AU);
  const Mv = toVec(m.ra, m.dec, m.delta);
  // Луч из Луны в направлении от Солнца
  const d = [Mv[0] - S[0], Mv[1] - S[1], Mv[2] - S[2]];
  const dl = Math.hypot(...d);
  const u = d.map(x => x / dl);
  // Ближайшая к центру Земли точка луча
  const t = -(Mv[0] * u[0] + Mv[1] * u[1] + Mv[2] * u[2]);
  let P = [Mv[0] + u[0] * t, Mv[1] + u[1] * t, Mv[2] + u[2] * t];
  const dist = Math.hypot(...P);
  if (dist > RE) P = P.map(x => x * RE / dist); // тень мимо — берём ближайшую точку на поверхности
  else {
    // пересечение луча со сферой
    const b = Mv[0] * u[0] + Mv[1] * u[1] + Mv[2] * u[2];
    const c = Mv[0] ** 2 + Mv[1] ** 2 + Mv[2] ** 2 - RE * RE;
    const disc = b * b - c;
    const tt = -b - Math.sqrt(Math.max(0, disc));
    P = [Mv[0] + u[0] * tt, Mv[1] + u[1] * tt, Mv[2] + u[2] * tt];
  }
  const dec = RAD * Math.asin(P[2] / Math.hypot(...P));
  const ra = norm360(RAD * Math.atan2(P[1], P[0]));
  return subPoint(jd, ra, dec);
}

/* ---------- Планеты (средние элементы Стэндиша, 1800–2050) ---------- */

// [a, e, i, L, ϖ, Ω] + скорости за юлианский век
const PLANET_ELEMENTS = {
  mercury: [[0.38709927, 0.20563593, 7.00497902, 252.25032350, 77.45779628, 48.33076593],
            [0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081]],
  venus:   [[0.72333566, 0.00677672, 3.39467605, 181.97909950, 131.60246718, 76.67984255],
            [0.00000390, -0.00004107, -0.00078890, 58517.81538729, 0.00268329, -0.27769418]],
  earth:   [[1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0.0],
            [0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0.0]],
  mars:    [[1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891],
            [0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343]],
  jupiter: [[5.20288700, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909],
            [-0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106]],
  saturn:  [[9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448],
            [-0.00125060, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794]],
  uranus:  [[19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.95427630, 74.01692503],
            [-0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589]],
  neptune: [[30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574],
            [0.00026291, 0.00005105, 0.00035372, 218.45945325, -0.32241464, -0.00508664]],
};

function heliocentric(name, jd) {
  const T = (jd - 2451545.0) / 36525;
  const [e0, r0] = PLANET_ELEMENTS[name];
  const a = e0[0] + r0[0] * T, e = e0[1] + r0[1] * T,
    i = e0[2] + r0[2] * T, L = e0[3] + r0[3] * T,
    pw = e0[4] + r0[4] * T, Om = e0[5] + r0[5] * T;
  const M = norm360(L - pw);
  const w = pw - Om;
  // Уравнение Кеплера
  let Erad = M * DEG;
  const ed = e;
  for (let it = 0; it < 20; it++) {
    const dE = (Erad - ed * Math.sin(Erad) - M * DEG) / (1 - ed * Math.cos(Erad));
    Erad -= dE;
    if (Math.abs(dE) < 1e-9) break;
  }
  const xv = a * (Math.cos(Erad) - ed);
  const yv = a * Math.sqrt(1 - ed * ed) * Math.sin(Erad);
  const v = RAD * Math.atan2(yv, xv);
  const r = Math.hypot(xv, yv);
  // В эклиптические координаты
  const xh = r * (cosd(Om) * cosd(v + w) - sind(Om) * sind(v + w) * cosd(i));
  const yh = r * (sind(Om) * cosd(v + w) + cosd(Om) * sind(v + w) * cosd(i));
  const zh = r * (sind(v + w) * sind(i));
  return { x: xh, y: yh, z: zh, r };
}

const MAG_PARAMS = {
  mercury: [-0.42, a => 0.0380 * a - 0.000273 * a * a + 2e-6 * a ** 3],
  venus:   [-4.40, a => 0.0009 * a + 0.000239 * a * a - 6.5e-7 * a ** 3],
  mars:    [-1.52, a => 0.016 * a],
  jupiter: [-9.40, a => 0.005 * a],
  saturn:  [-8.88, () => 0.3], // среднее влияние колец
  uranus:  [-7.19, () => 0],
  neptune: [-6.87, () => 0],
};

export const PLANETS = ['mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];

export function planetGeo(name, jd) {
  const p = heliocentric(name, jd);
  const e = heliocentric('earth', jd);
  const gx = p.x - e.x, gy = p.y - e.y, gz = p.z - e.z;
  const delta = Math.hypot(gx, gy, gz);
  const lambda = norm360(RAD * Math.atan2(gy, gx));
  const beta = RAD * Math.asin(gz / delta);
  const T = (jd - 2451545.0) / 36525;
  const eps = obliquity(T);
  const ra = norm360(RAD * Math.atan2(sind(lambda) * cosd(eps) - Math.tan(beta * DEG) * sind(eps), cosd(lambda)));
  const dec = RAD * Math.asin(sind(beta) * cosd(eps) + cosd(beta) * sind(eps) * sind(lambda));
  const sun = sunPosition(jd);
  // Элонгация (угловое расстояние от Солнца)
  const elong = RAD * Math.acos(Math.min(1, Math.max(-1,
    sind(sun.dec) * sind(dec) + cosd(sun.dec) * cosd(dec) * cosd(sun.ra - ra))));
  // Восточная (вечер) или западная (утро)
  const dl = norm360(lambda - sun.lambda);
  const east = dl < 180;
  // Фазовый угол и величина
  const phaseAngle = RAD * Math.acos(Math.min(1, Math.max(-1,
    (p.r * p.r + delta * delta - e.r * e.r) / (2 * p.r * delta))));
  const [m0, mf] = MAG_PARAMS[name];
  const mag = m0 + 5 * Math.log10(p.r * delta) + mf(phaseAngle);
  return { lambda, beta, ra, dec, delta, r: p.r, elong, east, mag };
}

// Угловое расстояние между двумя телами (по RA/Dec, градусы)
export function angularSep(a, b) {
  return RAD * Math.acos(Math.min(1, Math.max(-1,
    sind(a.dec) * sind(b.dec) + cosd(a.dec) * cosd(b.dec) * cosd(a.ra - b.ra))));
}

// Поиск экстремума функции f(jd) в окрестности jd0 (золотое сечение)
function refineExtremum(f, jdA, jdB, maximize) {
  const phi = (Math.sqrt(5) - 1) / 2;
  let a = jdA, b = jdB;
  let c = b - phi * (b - a), d = a + phi * (b - a);
  for (let i = 0; i < 40; i++) {
    const fc = f(c), fd = f(d);
    if ((maximize && fc > fd) || (!maximize && fc < fd)) b = d; else a = c;
    c = b - phi * (b - a); d = a + phi * (b - a);
  }
  return (a + b) / 2;
}

// Оппозиции внешних планет за интервал
export function oppositionsBetween(jdStart, jdEnd) {
  const out = [];
  for (const name of ['mars', 'jupiter', 'saturn', 'uranus', 'neptune']) {
    const f = jd => {
      const p = planetGeo(name, jd);
      const s = sunPosition(jd);
      let d = norm360(p.lambda - s.lambda) - 180;
      return d;
    };
    let prev = f(jdStart);
    for (let jd = jdStart + 1; jd <= jdEnd; jd += 1) {
      const cur = f(jd);
      if (prev * cur <= 0 && prev !== cur && Math.abs(cur - prev) < 30) {
        // Бисекция
        let a = jd - 1, b = jd;
        const sa = Math.sign(prev) || 1;
        for (let i = 0; i < 30; i++) {
          const m = (a + b) / 2;
          if (Math.sign(f(m)) === sa) a = m; else b = m;
        }
        const jdOpp = (a + b) / 2;
        const p = planetGeo(name, jdOpp);
        out.push({ type: 'opposition', planet: name, jd: jdOpp, mag: p.mag, dec: p.dec });
      }
      prev = cur;
    }
  }
  out.sort((a, b) => a.jd - b.jd);
  return out;
}

// Наибольшие элонгации Меркурия и Венеры
export function greatestElongationsBetween(jdStart, jdEnd) {
  const out = [];
  for (const name of ['mercury', 'venus']) {
    const f = jd => planetGeo(name, jd).elong;
    let e1 = f(jdStart), e2 = f(jdStart + 1);
    for (let jd = jdStart + 2; jd <= jdEnd + 1; jd += 1) {
      const e3 = f(jd);
      if (e2 > e1 && e2 >= e3) {
        const jdMax = refineExtremum(f, jd - 2, jd, true);
        const p = planetGeo(name, jdMax);
        const minElong = name === 'mercury' ? 17 : 44;
        if (p.elong > minElong && jdMax >= jdStart && jdMax <= jdEnd) {
          out.push({ type: 'elongation', planet: name, jd: jdMax,
            elong: p.elong, east: p.east, mag: p.mag, dec: p.dec });
        }
      }
      e1 = e2; e2 = e3;
    }
  }
  out.sort((a, b) => a.jd - b.jd);
  return out;
}

// Сближения планет (видимые соединения) — обе на элонгации > 15°, разделение < maxSep
export function conjunctionsBetween(jdStart, jdEnd, maxSep = 2.5) {
  const out = [];
  const bright = ['mercury', 'venus', 'mars', 'jupiter', 'saturn'];
  for (let i = 0; i < bright.length; i++) {
    for (let j = i + 1; j < bright.length; j++) {
      const f = jd => angularSep(planetGeo(bright[i], jd), planetGeo(bright[j], jd));
      let s1 = f(jdStart), s2 = f(jdStart + 1);
      for (let jd = jdStart + 2; jd <= jdEnd + 1; jd += 1) {
        const s3 = f(jd);
        if (s2 < s1 && s2 <= s3 && s2 < maxSep + 1) {
          const jdMin = refineExtremum(f, jd - 2, jd, false);
          const sep = f(jdMin);
          const p1 = planetGeo(bright[i], jdMin);
          const p2 = planetGeo(bright[j], jdMin);
          if (sep < maxSep && p1.elong > 15 && p2.elong > 15 && jdMin >= jdStart && jdMin <= jdEnd) {
            out.push({ type: 'conjunction', planets: [bright[i], bright[j]],
              jd: jdMin, sep, east: p1.east, dec: (p1.dec + p2.dec) / 2,
              mags: [p1.mag, p2.mag] });
          }
        }
        s1 = s2; s2 = s3;
      }
    }
  }
  out.sort((a, b) => a.jd - b.jd);
  return out;
}

// «Парад планет»: дни, когда >= minCount ярких планет видны в одном сумеречном небе.
// Вечернее небо: планета к востоку от Солнца (элонгация > 25°) либо близка к оппозиции
// (элонгация > 140° с запада — восходит вскоре после заката). Утро — зеркально.
export function planetParadesBetween(jdStart, jdEnd, minCount = 4) {
  const bright = ['mercury', 'venus', 'mars', 'jupiter', 'saturn'];
  const days = [];
  for (let jd = jdStart; jd <= jdEnd; jd += 1) {
    let evening = [], morning = [];
    for (const name of bright) {
      const p = planetGeo(name, jd);
      if ((p.east && p.elong > 25) || (!p.east && p.elong > 140)) evening.push(name);
      if ((!p.east && p.elong > 25) || (p.east && p.elong > 140)) morning.push(name);
    }
    if (evening.length >= minCount) days.push({ jd, side: 'east', planets: evening });
    else if (morning.length >= minCount) days.push({ jd, side: 'west', planets: morning });
  }
  // Слить последовательные дни в интервалы
  const out = [];
  for (const d of days) {
    const last = out[out.length - 1];
    if (last && d.jd - last.jdEnd <= 1.5 && d.side === last.side) {
      last.jdEnd = d.jd;
      last.planets = [...new Set([...last.planets, ...d.planets])];
    } else {
      out.push({ type: 'parade', jdStart: d.jd, jdEnd: d.jd, side: d.side, planets: [...d.planets] });
    }
  }
  return out.filter(p => p.jdEnd > p.jdStart); // от одиночных дней-выбросов
}

/* ---------- Видимость из точки наблюдателя ---------- */

// Высота тела (ra/dec) над горизонтом в точке lat/lon на м�омент jd (UT)
export function altitude(jd, ra, dec, lat, lon) {
  const H = norm360(gmst(jd) + lon - ra); // часовой угол
  const sinAlt = sind(lat) * sind(dec) + cosd(lat) * cosd(dec) * cosd(H);
  return RAD * Math.asin(Math.min(1, Math.max(-1, sinAlt)));
}
