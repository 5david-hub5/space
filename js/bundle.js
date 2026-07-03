/* Космические события — единый бандл (автосборка из js/*.js, см. test/build-bundle.mjs) */
'use strict';

const __landgrid = (() => {
// Автогенерировано из Natural Earth land-110m
const LAND_GRID = {
  step: 1, w: 360, h: 180,
  bits: "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/v8/AOD//z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+///D/////5//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAH/j/+//////8PAAAAgB0AAHgAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAOD//wP8//////8BAACAfx4AAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAA4+I73//n///////8AAAAAfwAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAOAQACDwP4D///////8BAAAAPAQAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAADzAgPP5H8D//////38AAAAAAAAAAAAA4AEAAAD+DwAAAAAAAAAAAAAAAAAAAIC/g7PfBwAA/v////8AAAAAAAAAAADgBwAAwP//PwAA4B8AAAAAAAAAAAAAAAAMAAD8AgAA+P////8AAAAAAAAAAABwAAAA/P//AwAAAAAAAAAAAAAAAAAAAP8Ahvc5OwAA8P///38AAAAAAAAAAAAcAADg////34cHAAcAAAAAAAAAAAAAgN9/xzf8RwAA4P///z8AAAAAAAAAAAAPAB7g//////8fgB8AAAAAAQAAAAAAAO//B3f8/wsA4P///z8AAAAAAAAAAAAPAG////////8f2f8HAAAAAAD4HwAAAAD8H/D4/38A4P///xMAAAAAAPAHAAAAgN//////////////DwAAAAD+///h/4//H+/Bg/8BwP7//w8AAAAAwP8fAAAAj9///////////////88/AeD///////8DB8TPB/4AAP///wAAAAAA8P//AwDjf77/////////////////DwD////////////vh/kPwP//BwAAAAAA/P//H/P//5//////////////////34H8////////////Afw/gP//AQAAAAAA/v+fH////+///////////////////vD///////////9fAPwYgP8PAOA/AAAA/+N/8P//////////////////////QID4///////////Pw/0DAP8HAMAfAACA//F//v////////////////////8/AAP4///////////BBPAHAP4HAAAAAADg//z///////////////////////9/AID///////////8AQ8ABAPwBAAAAAAD8P/7///////////////////////9fAMD//////////z8AwA8AAPgBAAAAAAD+H/7/////////////////////Of8BAID///z//////z8AwD8AAMABAAAAAAD+P/z///////////////////9/wH8AAAD8MwD//////x8AwH8MAAAAAAAAAAD+P2D///////////////////95cAAAAACAAwD8/////38AwP8eAAAAAAAAgAGcH/D//////////////////wEAOAAAAADADgDA/////38AgP8/AAAAAAAAwANAH/T//////////////////wAAfgAAAAAwAAAA//////8PgP8/AAAAAAAAwAFwD/7/////////////////PwAAfwAAAAAGAAAA//////8/wP//AAAAAAAAwAOwA/7/////////////////DwCAPwAAAIAAAAAA/v//////8///BwAAAAAAOAcgcP//////////////////HwAAHwAAAAAAAACA+P//////4///DwAAAAAAOA74/////////////////////wUADwAAAAAAAAAA8P//////4///DwAAAAAAGD///////////////////////wUAAwAAAAAAAAAA8P//////7///FwAAAAAAAB///////////////////////wUAAgAAAAAAAAAA0P//////////CAAAAAAAgOH//////////////////////w0AAAAAAAAAAAAAYP////////8xLAAAAAAAAPz//////////////////////wwAAAAAAAAAAAAAAP7//////38HfgAAAAAAgP///////////////////////wQAAAAAAAAAAAAAAP3///////8HUAAAAAAAAP7/////////////////////fwQAAAAAAAAAAAAAAP////////+XAAAAAAAAAPz///93/P//////////////PwwAAAAAAAAAAAAAAP////////9/AAAAAAAAAPj//f9j/v//////////////HwAAAAAAAAAAAAAAAP////////8MAAAAAAAAAPj/+P8B/P//////////////DwQAAAAAAAAAAAAAAP///////z8AAAAAAAAAcPzH8/8A8P//////////////Bx4AAAAAAAAAAAAAAP///////x8AAAAAAAAA+H+Aw/8AwP////////////9/AA8AAAAAAAAAAAAAAP///////x8AAAAAAAAA+D8Aj//w4f////////////8/AAAAAAAAAAAAAAAAAP///////wMAAAAAAAAA+B8wuE/+/////////////98fAAMAAAAAAAAAAAAAAP///////wMAAAAAAAAA+A8wEMf//////////////0cOAAMAAAAAAAAAAAAAAP7//////wEAAAAAAAAA+A8AAI7//////////////wMOAAEAAAAAAAAAAAAAAP7//////wAAAAAAAAAA+AcABob//////////////zccwAEAAAAAAAAAAAAAAPz//////wAAAAAAAAAAQOB/AAQ2/////////////x8c8AEAAAAAAAAAAAAAAPj//////wAAAAAAAAAAQPx/AAAA/////////////w8Y/gEAAAAAAAAAAAAAAPD/////fwAAAAAAAAAA4P8/AAAA/////////////w+EGwAAAAAAAAAAAAAAAMD/////HwAAAAAAAAAA8P9/AACA/////////////x/AAwAAAAAAAAAAAAAAAID/////DwAAAAAAAAAA+P//BwaA/////////////x/AAAAAAAAAAAAAAAAAAID9////BwAAAAAAAAAA/P//D3+E/////////////z9AAAAAAAAAAAAAAAAAAAD5////BwAAAAAAAAAA/P//f////////////////x8AAAAAAAAAAAAAAAAAAADy/x8GBgAAAAAAAAAA/P/////v/8///////////z8AAAAAAAAAAAAAAAAAAAD0/w8ABgAAAAAAAAAA/v////+//4///////////z8AAAAAAAAAAAAAAAAAAADu/wcADgAAAAAAAACA//////8f/x/+/////////x8AAAAAAAAAAAAAAAAAAACI/wcALAAAAAAAAADA//////8//z/g/////////w8AAAAAAAAAAAAAAAAAAACQ/wcACAAAAAAAAADg//////9//r+A/////////wcAAAAAAAAAAAAAAAAAAAAQ/wMAAAAAAAAAAADg//////9//n8cgP///////ycAAAAAAAAAAAAAAAAAAAAA/gMAAAAAAAAAAADw////////+P9/AP///////xEAAAAAAAAAAAAAAAAAAAAA/AMAHQAAAAAAAADw////////+P//APz/f///fxAAAAAAAAAAAAAAAAAAAAAA+AcAYAAAAAAAAAD4////////+f9/APz/B///BgAAAAAAAAAAAAAAAAAAAAAA/AccgAEAAAAAAADw////////8f9/AOD/B/5/AAAAAAAAAAAAAAAAAQAAAAAA+A8eADgAAAAAAADw////////4f8/AOD/Afw/BgAAAAAAAAAAAAAAAAAAAAAA8J8PAPwCAAAAAADw////////4/8fAOD/APw/AgAAAAAAAAAAAAAAAAAAAAAAgP8PAAAAAAAAAADw////////x/8HAOB/APx/ADAAAAAAAAAAAAAAAAAAAAAAAP4PAAAAAAAAAAD4////////h/8BAOA/APz/ADAAAAAAAAAAAAAAAAAAAAAAAID/AAAAAAAAAAD4////////j/8AAMAPAMD/ATAAAAAAAAAAAAAAAAAAAAAAAAD/AQAAAAAAAAD4////////nx8AAMAPAMD/ATAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAD4////////vwcAAIAPAMD/AcAAAAAAAAAAAAAAAAAAAAAAAADgAQAAAAAAAAD4////////fwAAAIAPAMD8AQABAAAAAAAAAAAAAAAAAAAAAADAAAgAAAAAAADw////////f2AAAAAPAID4AUACAAAAAAAAAAAAAAAAAAAAAADAAe9zAAAAAADg/////////34AAAAPAEBwAAgAAAAAAAAAAAAAAAAAAAAAAAAAE+9/AAAAAADA/////////38AAAAXAEAgAAQCAAAAAAAAAAAAAAAAAAAAAAAAz///AAAAAACA/////////z8AAAASAMAAAIACAAAAAAAAAAAAAAAAAAAAAAAAyP//AQAAAACA/////////z8AAAAwAIAAAEAHAAAAAAAAAAAAAAAAAAAAAAAAgP//AwAAAAAA/v///////x8AAAAwAAADAAMBAAAAAAAAAAAAAAAAAAAAAAAAwP//fwAAAAAA/A/+/////x8AAAAAAAAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAgP///wAAAAAAEAD8/////w8AAAAAADAGwAcAAAAAAAAAAAAAAAAAAAAAAAAAgP///wEAAAAAAADA/////wcAAAAAAGAG4AEAAAAAAAAAAAAAAAAAAAAAAAAA4P///wEAAAAAAADA/////wMAAAAAAMAM+AMAAAAAAAAAAAAAAAAAAAAAAAAA4P///wMAAAAAAADg/////wEAAAAAAIAL/gMQAAAAAAAAAAAAAAAAAAAAAAAA8P///wMAAAAAAADg////fwAAAAAAAIAH/vMQAAAAAAAAAAAAAAAAAAAAAAAA8P///wcAAAAAAADg////PwAAAAAAAAAP/gMAAQAAAAAAAAAAAAAAAAAAAAAA+P///38AAAAAAADg////PwAAAAAAAAAO/DmAAwAAAAAAAAAAAAAAAAAAAAAA+P///38BAAAAAADA////HwAAAAAAAAA+/DkA8gAAAAAAAAAAAAAAAAAAAAAA8P////8fAAAAAACA////DwAAAAAAAAA8wChE/gcAAAAAAAAAAAAAAAAAAAAA+P////8/AAAAAACA////BwAAAAAAAAA4AEAA8B8AAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////BwAAAAAAAAAwAEAAxD8NAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////BwAAAAAAAADAAQAAxP+AAAAAAAAAAAAAAAAAAAAA8P//////AQAAAAAA/v//BwAAAAAAAACAHwAAwH8ABAAAAAAAAAAAAAAAAAAA4P//////AQAAAAAA/v//BwAAAAAAAAAAQFYEAMcAAAAAAAAAAAAAAAAAAAAA4P//////AAAAAAAA/v//DwAAAAAAAAAAAAgBAIABMAAAAAAAAAAAAAAAAAAAwP//////AAAAAAAA/v//DwAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAgP////9/AAAAAAAA/P//DwAAAAAAAAAAAAAAAQQAAAAAAAAAAAAAAAAAAAAAgP////8/AAAAAAAA/v//HyAAAAAAAAAAAACAHwQAAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA/v//HyAAAAAAAAAAAADADwwAAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA////HzAAAAAAAAAAAADsDxwAAAAAAAAAAAAAAAAAAAAAAP7///8fAAAAAAAA////DzgAAAAAAAAAAAD/DxwAAAAAAAAAAAAAAAAAAAAAAPj///8fAAAAAAAA////Dz8AAAAAAAAAAAD/Pz4AAAiAAAAAAAAAAAAAAAAAAOD///8fAAAAAAAA////Ax8AAAAAAAAAAMD//z4AAABAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA////AB8AAAAAAAAAAMD//z8AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAOD//38AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAPz///8BAAEAAAAAAAAAAAAAAAAAAMD///8HAAAAAAAA/P9/gA8AAAAAAAAAgP////8BAAIAAAAAAAAAAAAAAAAAAMD///8DAAAAAAAA/P//gA8AAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAMD//38AAAAAAAAA/P9/AA8AAAAAAAAAwP////8HAAAAAAAAAAAAAAAAAAAAAOD//x8AAAAAAAAA+P9/AAcAAAAAAAAA4P////8PAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAIAAAAAAAAAwP////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA+P8fAAAAAAAAAAAA4P////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA+P8fAAAAAAAAAAAAwP////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA8P8PAAAAAAAAAAAAgP////8/AAAAAAAAAAAAAAAAAAAAAOD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wEAAAAAAAAAwP8DAAAAAAAAAAAAAP////8fAAAAAAAAAAAAAAAAAAAAAOD//wAAAAAAAAAAwP8BAAAAAAAAAAAAAP8D/P8PAAAAAAAAAAAAAAAAAAAAAPD/fwAAAAAAAAAAwH8AAAAAAAAAAAAAgP8A2P8HAAAAAAAAAAAAAAAAAAAAAPD/OwAAAAAAAAAAgAEAAAAAAAAAAAAAAAcA6P8HAAAAAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8DAAACAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAEAAAAAAAAAAAAAAAAAPz/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAIAAAAAAAAAAAAAAAAAPj/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGgAAAA4AAAAAAAAAAAAAAAAAPg/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAPw/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAALAAAAAAAAAAAAAAAAAPwfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAIADAAAAAAAAAAAAAAAAAPgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAMABAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAP4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAIAfAAAAAAAeeADADwAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAPD/AADA/////////z8AAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAgP///wH4//////////8DAAAAAAAAAAAAAAAAAAAAADAfAAAAAAAAAAAAAADw8////wP+////////////AwAAAAAAAAAAAAAAAAAAAHA/AAAAAAAAAAA8//P//////+D/////////////HwAAAAAAAAAAAAAAAAAAAP5+AAAAAAAA5v////////////D//////////////38AAAAAAAAAAAAAAAAAAAB+AAAAAACA/////////////////////////////38AAAAAAAAAYAYA4ON/OPh/AAAAAADw/////////////////////////////x8AAAAAAADwv/EXgP////8fAAAAAADw/////////////////////////////wMAAAAAAPz///////////8HAAAAAAD+/////////////////////////////wAAAAAAAPz//////////z8AAAAAAP///////////////////////////////wAAAADA/////////////wEAAAAA8P///////////////////////////////wAAAACH////////////PwAAAPgA/////////////////////////////////wcAAAAcgP//////////fwAAAP4BwP//////////////////////////////HwAAAAAAAP7//////////wf8wD8AwP//////////////////////////////DwAAAAAA/v////////////8HAAD4////////////////////////////////HwAAAAAA+P//////////////4f///////////////////////////////////wAAAAAA/P///////////////////////////////////////////////////x8A3x8AAP7///////////////////////////////////////////////////8/AAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
};
function decodeLandGrid() {
  const raw = atob(LAND_GRID.bits);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  return bytes;
}

return { LAND_GRID, decodeLandGrid };
})();
const __astro = (() => {
/*
 * astro.js — астрономические расчёты по алгоритмам Жана Меёса
 * («Astronomical Algorithms», 2-е изд.), без внешних зависимостей.
 * Точность: фазы Луны и затмения — до 1–2 минут; положения планет — до угловых минут.
 */

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

function sind(x) { return Math.sin(x * DEG); }
function cosd(x) { return Math.cos(x * DEG); }
function norm360(x) { x %= 360; return x < 0 ? x + 360 : x; }

/* ---------- Время ---------- */

// Юлианская дата из Date (UTC)
function jdFromDate(date) {
  return date.getTime() / 86400000 + 2440587.5;
}
function dateFromJd(jd) {
  return new Date((jd - 2440587.5) * 86400000);
}
// ΔT (сек), аппроксимация Эспенака—Меёса для 2015–2050
function deltaT(year) {
  const t = year - 2015;
  return 67.62 + 0.3645 * t + 0.0039755 * t * t;
}
// JDE (земное время) -> JD (UT)
function jdeToJdUt(jde, year) {
  return jde - deltaT(year) / 86400;
}

// Гринвичское звёздное время (градусы) для JD (UT)
function gmst(jd) {
  const T = (jd - 2451545.0) / 36525;
  return norm360(280.46061837 + 360.98564736629 * (jd - 2451545.0)
    + 0.000387933 * T * T - T * T * T / 38710000);
}

/* ---------- Солнце (гл. 25, низкая точность ~0.01°) ---------- */

function sunPosition(jd) {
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

function moonPosition(jd) {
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
function subPoint(jd, ra, dec) {
  let lon = ra - gmst(jd);
  lon = ((lon + 540) % 360) - 180; // -180..180, восток положительный
  return { lat: dec, lon };
}
function subLunarPoint(jd) {
  const m = moonPosition(jd);
  return subPoint(jd, m.ra, m.dec);
}
function subSolarPoint(jd) {
  const s = sunPosition(jd);
  return subPoint(jd, s.ra, s.dec);
}

/* ---------- Фазы Луны (гл. 49) ---------- */

// phase: 0 = новолуние, 0.25 = первая четверть, 0.5 = полнолуние, 0.75 = последняя
function moonPhaseJde(k, phase) {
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
function moonPhasesBetween(jdStart, jdEnd) {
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
function eclipseAtPhase(k, phase) {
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

function eclipsesBetween(jdStart, jdEnd) {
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
function solarEclipseGroundPoint(jd) {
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

const PLANETS = ['mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];

function planetGeo(name, jd) {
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
function angularSep(a, b) {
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
function oppositionsBetween(jdStart, jdEnd) {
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
function greatestElongationsBetween(jdStart, jdEnd) {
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
function conjunctionsBetween(jdStart, jdEnd, maxSep = 2.5) {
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
function planetParadesBetween(jdStart, jdEnd, minCount = 4) {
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
function altitude(jd, ra, dec, lat, lon) {
  const H = norm360(gmst(jd) + lon - ra); // часовой угол
  const sinAlt = sind(lat) * sind(dec) + cosd(lat) * cosd(dec) * cosd(H);
  return RAD * Math.asin(Math.min(1, Math.max(-1, sinAlt)));
}

return { sind, cosd, norm360, jdFromDate, dateFromJd, deltaT, jdeToJdUt, gmst, sunPosition, moonPosition, subPoint, subLunarPoint, subSolarPoint, moonPhaseJde, moonPhasesBetween, eclipseAtPhase, eclipsesBetween, solarEclipseGroundPoint, PLANETS, planetGeo, angularSep, oppositionsBetween, greatestElongationsBetween, conjunctionsBetween, planetParadesBetween, altitude };
})();
const __catalog = (() => {
/*
 * catalog.js — статические данные: метеорные потоки (ежегодные),
 * кометы и астероиды (яркие события 2026–2029, по данным на июль 2026).
 */

// Метеорные потоки: пик (месяц 1-12, день), склонение радианта, ZHR, период активности
const METEOR_SHOWERS = [
  { name: 'Квадрантиды', month: 1, day: 3, dec: 49, zhr: 110, from: [12, 28], to: [1, 12],
    desc: 'Короткий, но мощный пик (~6 часов). Радиант в созвездии Волопаса.' },
  { name: 'Лириды', month: 4, day: 22, dec: 34, zhr: 18, from: [4, 14], to: [4, 30],
    desc: 'Старейший из известных потоков, наблюдается более 2700 лет.' },
  { name: 'Эта-Аквариды', month: 5, day: 5, dec: -1, zhr: 50, from: [4, 19], to: [5, 28],
    desc: 'Пыль кометы Галлея. Лучше виден из южного полушария и тропиков.' },
  { name: 'Южные Дельта-Аквариды', month: 7, day: 30, dec: -16, zhr: 25, from: [7, 12], to: [8, 23],
    desc: 'Лучше виден из южного полушария. Слабые, но многочисленные метеоры.' },
  { name: 'Персеиды', month: 8, day: 12, dec: 58, zhr: 100, from: [7, 17], to: [8, 24],
    desc: 'Самый популярный поток года: яркие и быстрые метеоры кометы Свифта—Туттля.' },
  { name: 'Дракониды', month: 10, day: 8, dec: 54, zhr: 10, from: [10, 6], to: [10, 10],
    desc: 'Обычно слабый, но случаются вспышки активности. Радиант виден весь вечер.' },
  { name: 'Ориониды', month: 10, day: 21, dec: 16, zhr: 20, from: [10, 2], to: [11, 7],
    desc: 'Вторая встреча с пылью кометы Галлея за год. Быстрые метеоры.' },
  { name: 'Тауриды (южные)', month: 11, day: 5, dec: 14, zhr: 7, from: [10, 10], to: [11, 20],
    desc: 'Медленные и часто очень яркие болиды кометы Энке.' },
  { name: 'Леониды', month: 11, day: 17, dec: 22, zhr: 15, from: [11, 6], to: [11, 30],
    desc: 'Раз в ~33 года устраивают метеорные бури. Очень быстрые метеоры.' },
  { name: 'Геминиды', month: 12, day: 14, dec: 33, zhr: 150, from: [12, 4], to: [12, 20],
    desc: 'Самый обильный поток года: медленные яркие метеоры астероида Фаэтон.' },
  { name: 'Урсиды', month: 12, day: 22, dec: 76, zhr: 10, from: [12, 17], to: [12, 26],
    desc: 'Радиант у Полярной звезды — только для северного полушария.' },
];

// Кометы и астероиды: разовые события (даты пика, зона видимости по склонению)
// instrument: 'eye' | 'binoculars' | 'telescope'
const SPECIAL_OBJECTS = [
  {
    kind: 'comet', name: 'Комета 10P/Темпеля 2',
    start: '2026-07-15', peak: '2026-09-01', end: '2026-10-31',
    mag: 7.0, dec: -15, instrument: 'binoculars',
    desc: 'С июля 2026 видна на вечернем небе после заката. У перигелия блеск ~7m — хорошо видна в бинокль или небольшой телескоп под тёмным небом.',
  },
  {
    kind: 'comet', name: 'Комета 2P/Энке',
    start: '2026-12-01', peak: '2027-02-01', end: '2027-02-20',
    mag: 6.0, dec: 0, instrument: 'binoculars',
    desc: 'С декабря 2026 постепенно разгорается, пик с конца января до середины февраля 2027 (~6m) — отличная цель для бинокля.',
  },
  {
    kind: 'asteroid', name: 'Астероид 4 Веста — противостояние',
    start: '2026-09-25', peak: '2026-10-13', end: '2026-11-01',
    mag: 6.3, dec: -1, instrument: 'binoculars',
    desc: 'Ярчайший астероид достигает 6.3m в созвездии Кита. Лёгкая цель для бинокля, под очень тёмным небом — на пределе видим глазом.',
  },
  {
    kind: 'asteroid', name: 'Астероид 4 Веста — противостояние',
    start: '2027-12-15', peak: '2028-01-10', end: '2028-02-05',
    mag: 6.5, dec: 20, instrument: 'binoculars',
    desc: 'Очередное противостояние Весты — цель для бинокля.',
  },
  {
    kind: 'asteroid', name: 'Астероид 99942 Апофис — сверхблизкий пролёт',
    start: '2029-04-13', peak: '2029-04-13T21:46', end: '2029-04-14',
    mag: 3.1, dec: 30, instrument: 'eye',
    lonCenter: 20, // видимость: Европа, Африка, Западная Азия
    desc: 'Уникальное событие: 340-метровый астероид пройдёт всего в ~31 600 км от поверхности Земли (ближе геостационарных спутников!) и достигнет 3.1m — виден НЕВООРУЖЁННЫМ ГЛАЗОМ. Лучшая видимость: Европа, Африка, Западная Азия.',
  },
];

const PLANET_NAMES_RU = {
  mercury: 'Меркурий', venus: 'Венера', mars: 'Марс',
  jupiter: 'Юпитер', saturn: 'Сатурн', uranus: 'Уран', neptune: 'Нептун',
};
const PLANET_NAMES_RU_GEN = {
  mercury: 'Меркурия', venus: 'Венеры', mars: 'Марса',
  jupiter: 'Юпитера', saturn: 'Сатурна', uranus: 'Урана', neptune: 'Нептуна',
};

return { METEOR_SHOWERS, SPECIAL_OBJECTS, PLANET_NAMES_RU, PLANET_NAMES_RU_GEN };
})();
const __events = (() => {
const A = __astro;
const { METEOR_SHOWERS, SPECIAL_OBJECTS, PLANET_NAMES_RU, PLANET_NAMES_RU_GEN } = __catalog;
/*
 * events.js — генерация списка космических событий за период,
 * объединяет расчёты (astro.js) и статический каталог (catalog.js).
 */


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
function eventsBetween(dateStart, dateEnd) {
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
function visibleFrom(event, lat, lon) {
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

return { eventsBetween, visibleFrom };
})();
const __map = (() => {
const { LAND_GRID, decodeLandGrid } = __landgrid;
/*
 * map.js — «точечная» карта мира: 2D (равнопромежуточная) и 3D-глобус (ортографическая),
 * зоны видимости событий, метка наблюдателя. Canvas, без зависимостей.
 */

const DEG = Math.PI / 180;

const COLORS = {
  land: 'rgba(120, 144, 180, 0.55)',
  landDim: 'rgba(120, 144, 180, 0.25)',
  zone: 'rgba(56, 210, 235, 0.85)',
  zonePartial: 'rgba(255, 182, 77, 0.75)',
  zoneCore: 'rgba(255, 120, 40, 1)',
  outline: 'rgba(56, 210, 235, 0.5)',
  graticule: 'rgba(120, 144, 180, 0.12)',
  globeEdge: 'rgba(120, 160, 220, 0.35)',
  globeFill: 'rgba(16, 26, 44, 0.6)',
  user: '#7cfc90',
};

function sind(x) { return Math.sin(x * DEG); }
function cosd(x) { return Math.cos(x * DEG); }

function angSep(lat1, lon1, lat2, lon2) {
  const c = sind(lat1) * sind(lat2) + cosd(lat1) * cosd(lat2) * cosd(lon1 - lon2);
  return Math.acos(Math.min(1, Math.max(-1, c))) / DEG;
}

// Принадлежность точки зоне; возвращает стиль ('zone'|'partial'|'core') или null
function zoneStyleAt(zone, lat, lon) {
  if (!zone) return null;
  if (zone.kind === 'global') return 'zone';
  if (zone.kind === 'band') {
    return lat >= zone.latMin && lat <= zone.latMax ? 'zone' : null;
  }
  if (zone.kind === 'cap') {
    return angSep(lat, lon, zone.lat, zone.lon) <= zone.radius ? 'zone' : null;
  }
  if (zone.kind === 'caps') {
    let style = null;
    for (const c of zone.items) {
      if (angSep(lat, lon, c.lat, c.lon) <= c.radius) {
        if (c.style === 'core') return 'core';
        style = c.style === 'partial' ? 'partial' : 'zone';
      }
    }
    return style;
  }
  return null;
}

class SkyMap {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.mode = '3d';
    this.rotLon = 20; this.rotLat = 25;
    this.zone = null;
    this.userLoc = null;
    this.onPick = null;
    this.land = decodeLandGrid();
    this._bindPointer();
    this._resizeObserver = new ResizeObserver(() => this.resize());
    this._resizeObserver.observe(canvas.parentElement || canvas);
    this.resize();
  }

  setMode(mode) { this.mode = mode; this.render(); }
  setZone(zone, focus = true) {
    this.zone = zone;
    if (focus && zone) {
      const c = this._zoneCenter(zone);
      if (c) { this.rotLon = c.lon; this.rotLat = Math.max(-70, Math.min(70, c.lat)); }
    }
    this.render();
  }
  setUser(loc) { this.userLoc = loc; this.render(); }

  _zoneCenter(zone) {
    if (zone.kind === 'cap') return { lat: zone.lat, lon: zone.lon };
    if (zone.kind === 'caps') {
      const core = zone.items.find(i => i.style === 'core') || zone.items[0];
      return { lat: core.lat, lon: core.lon };
    }
    if (zone.kind === 'band') return { lat: (zone.latMin + zone.latMax) / 2, lon: this.rotLon };
    return null;
  }

  resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = (this.canvas.parentElement || this.canvas).getBoundingClientRect();
    const w = Math.max(200, rect.width);
    const h = Math.max(180, rect.height);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.canvas.style.width = w + 'px';
    this.canvas.style.height = h + 'px';
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.w = w; this.h = h;
    this.render();
  }

  isLandCell(ix, iy) {
    const n = iy * LAND_GRID.w + ix;
    return (this.land[n >> 3] >> (n & 7)) & 1;
  }

  // Проекция; null если точка не видна (обратная сторона глобуса)
  project(lat, lon) {
    if (this.mode === '2d') {
      return [ (lon + 180) / 360 * this.w, (90 - lat) / 180 * this.h, 1 ];
    }
    const R = this.R;
    const f0 = this.rotLat, l0 = this.rotLon;
    const cosc = sind(f0) * sind(lat) + cosd(f0) * cosd(lat) * cosd(lon - l0);
    if (cosc < -0.02) return null;
    const x = R * cosd(lat) * sind(lon - l0);
    const y = R * (cosd(f0) * sind(lat) - sind(f0) * cosd(lat) * cosd(lon - l0));
    return [this.w / 2 + x, this.h / 2 - y, cosc];
  }

  unproject(px, py) {
    if (this.mode === '2d') {
      const lon = px / this.w * 360 - 180;
      const lat = 90 - py / this.h * 180;
      if (lat < -90 || lat > 90) return null;
      return { lat, lon: ((lon + 540) % 360) - 180 };
    }
    const x = px - this.w / 2, y = -(py - this.h / 2);
    const rho = Math.hypot(x, y);
    if (rho > this.R) return null;
    const c = Math.asin(Math.min(1, rho / this.R));
    if (rho < 1e-9) return { lat: this.rotLat, lon: this.rotLon };
    const sinc = Math.sin(c), cosc = Math.cos(c);
    const f0 = this.rotLat * DEG;
    const lat = Math.asin(cosc * Math.sin(f0) + y * sinc * Math.cos(f0) / rho) / DEG;
    const lon = this.rotLon + Math.atan2(x * sinc, rho * cosc * Math.cos(f0) - y * sinc * Math.sin(f0)) / DEG;
    return { lat, lon: ((lon + 540) % 360) - 180 };
  }

  get R() { return Math.min(this.w, this.h) / 2 - 12; }

  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    if (this.mode === '3d') {
      // Диск планеты
      ctx.beginPath();
      ctx.arc(this.w / 2, this.h / 2, this.R, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.globeFill;
      ctx.fill();
      ctx.strokeStyle = COLORS.globeEdge;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    } else {
      this._drawGraticule2d();
    }

    // Точки суши + зона
    const stepPx = this.mode === '2d' ? this.w / 360 : this.R * 2 / 220;
    const skip = stepPx < 1.6 ? 2 : 1; // прореживание на маленьких экранах
    const dotLand = Math.max(0.6, stepPx * 0.42);
    const dotZone = Math.max(0.9, stepPx * 0.6);

    for (let iy = 0; iy < LAND_GRID.h; iy += skip) {
      const lat = 90 - (iy + 0.5) * LAND_GRID.step;
      for (let ix = 0; ix < LAND_GRID.w; ix += skip) {
        const lon = -180 + (ix + 0.5) * LAND_GRID.step;
        const land = this.isLandCell(ix, iy);
        // «Глобальные» события (вроде новолуния) не закрашиваем — этому служит подпись под картой
        const zs = this.zone && this.zone.kind === 'global' ? null : zoneStyleAt(this.zone, lat, lon);
        if (!land && !zs) continue;
        const p = this.project(lat, lon);
        if (!p) continue;
        const fade = this.mode === '3d' ? Math.max(0.25, Math.min(1, p[2] * 2.2)) : 1;
        if (zs) {
          ctx.globalAlpha = fade * (zs === 'core' ? 1 : land ? 0.95 : 0.5);
          ctx.fillStyle = zs === 'core' ? COLORS.zoneCore : zs === 'partial' ? COLORS.zonePartial : COLORS.zone;
          const r = zs === 'core' ? dotZone * 1.25 : dotZone;
          ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r);
        } else {
          ctx.globalAlpha = fade;
          ctx.fillStyle = COLORS.land;
          ctx.fillRect(p[0] - dotLand / 2, p[1] - dotLand / 2, dotLand, dotLand);
        }
      }
    }
    ctx.globalAlpha = 1;

    // Контуры зон-«шапок»
    if (this.zone) {
      const caps = this.zone.kind === 'cap' ? [this.zone]
        : this.zone.kind === 'caps' ? this.zone.items : [];
      for (const c of caps) {
        this._drawCapOutline(c.lat, c.lon, c.radius,
          c.style === 'core' ? COLORS.zoneCore : c.style === 'partial' ? COLORS.zonePartial : COLORS.outline);
      }
      if (this.zone.kind === 'band') {
        this._drawParallel(this.zone.latMin, COLORS.outline);
        this._drawParallel(this.zone.latMax, COLORS.outline);
      }
    }

    if (this.userLoc) this._drawUser();
  }

  _drawGraticule2d() {
    const ctx = this.ctx;
    ctx.strokeStyle = COLORS.graticule;
    ctx.lineWidth = 1;
    for (let lon = -180; lon <= 180; lon += 30) {
      const x = (lon + 180) / 360 * this.w;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, this.h); ctx.stroke();
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      const y = (90 - lat) / 180 * this.h;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(this.w, y); ctx.stroke();
    }
  }

  // Полилиния по точкам (лат/лон), с разрывами на обратной стороне/антимеридиане
  _strokePath(points, color, width = 1.5, dash = []) {
    const ctx = this.ctx;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash);
    ctx.beginPath();
    let prev = null;
    for (const [lat, lon] of points) {
      const p = this.project(lat, lon);
      if (!p || (this.mode === '3d' && p[2] < 0.01)) { prev = null; continue; }
      if (prev && Math.abs(p[0] - prev[0]) < this.w / 2) ctx.lineTo(p[0], p[1]);
      else ctx.moveTo(p[0], p[1]);
      prev = p;
    }
    ctx.stroke();
    ctx.setLineDash([]);
  }

  _drawCapOutline(clat, clon, radius, color) {
    const pts = [];
    for (let a = 0; a <= 360; a += 2) {
      // Точка на угловом расстоянии radius от центра по азимуту a
      const lat = Math.asin(sind(clat) * cosd(radius) + cosd(clat) * sind(radius) * cosd(a)) / DEG;
      const dlon = Math.atan2(sind(a) * sind(radius) * cosd(clat),
        cosd(radius) - sind(clat) * sind(lat)) / DEG;
      pts.push([lat, ((clon + dlon + 540) % 360) - 180]);
    }
    this._strokePath(pts, color, 1.5, [5, 4]);
  }

  _drawParallel(lat, color) {
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 2) pts.push([lat, lon]);
    this._strokePath(pts, color, 1.5, [5, 4]);
  }

  _drawUser() {
    const p = this.project(this.userLoc.lat, this.userLoc.lon);
    if (!p) return;
    const ctx = this.ctx;
    ctx.strokeStyle = COLORS.user;
    ctx.fillStyle = COLORS.user;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(p[0], p[1], 5.5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(p[0], p[1], 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(p[0] - 10, p[1]); ctx.lineTo(p[0] - 6, p[1]);
    ctx.moveTo(p[0] + 6, p[1]); ctx.lineTo(p[0] + 10, p[1]);
    ctx.moveTo(p[0], p[1] - 10); ctx.lineTo(p[0], p[1] - 6);
    ctx.moveTo(p[0], p[1] + 6); ctx.lineTo(p[0], p[1] + 10);
    ctx.stroke();
  }

  _bindPointer() {
    const c = this.canvas;
    let dragging = false, moved = 0, lastX = 0, lastY = 0;
    c.style.touchAction = 'none';
    c.addEventListener('pointerdown', e => {
      dragging = true; moved = 0; lastX = e.clientX; lastY = e.clientY;
      c.setPointerCapture(e.pointerId);
    });
    c.addEventListener('pointermove', e => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      moved += Math.abs(dx) + Math.abs(dy);
      lastX = e.clientX; lastY = e.clientY;
      if (this.mode === '3d' && moved > 3) {
        this.rotLon = ((this.rotLon - dx * 0.35 + 540) % 360) - 180;
        this.rotLat = Math.max(-85, Math.min(85, this.rotLat + dy * 0.35));
        this.render();
      }
    });
    c.addEventListener('pointerup', e => {
      dragging = false;
      if (moved < 6 && this.onPick) {
        const rect = c.getBoundingClientRect();
        const loc = this.unproject(e.clientX - rect.left, e.clientY - rect.top);
        if (loc) this.onPick(loc);
      }
    });
    c.addEventListener('pointercancel', () => { dragging = false; });
  }
}

return { SkyMap };
})();

(() => {
const { eventsBetween, visibleFrom } = __events;
const { SkyMap } = __map;
/*
 * app.js — интерфейс: список событий за месяц, фильтры, геолокация, связь с картой.
 */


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

})();
