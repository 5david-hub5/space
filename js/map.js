/*
 * map.js — «точечная» карта мира: 2D (равнопромежуточная) и 3D-глобус (ортографическая),
 * зоны видимости событий, метка наблюдателя. Canvas, без зависимостей.
 */
import { LAND_GRID, decodeLandGrid } from './landgrid.js';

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

export class SkyMap {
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
