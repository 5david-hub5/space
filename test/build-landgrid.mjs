import fs from 'fs';
const topo = JSON.parse(fs.readFileSync(new URL('../data/land-110m.json', import.meta.url)));
const { scale, translate } = topo.transform;
const arcs = topo.arcs.map(arc => {
  let x = 0, y = 0;
  return arc.map(([dx, dy]) => { x += dx; y += dy; return [x*scale[0]+translate[0], y*scale[1]+translate[1]]; });
});
function ringCoords(arcIdxs) {
  const pts = [];
  for (const idx of arcIdxs) {
    const a = idx >= 0 ? arcs[idx] : arcs[~idx].slice().reverse();
    pts.push(...(pts.length ? a.slice(1) : a));
  }
  return pts;
}
function unwrapRing(ring) {
  const out = [ring[0].slice()];
  for (let i = 1; i < ring.length; i++) {
    let x = ring[i][0];
    const prev = out[i-1][0];
    while (x - prev > 180) x -= 360;
    while (x - prev < -180) x += 360;
    out.push([x, ring[i][1]]);
  }
  return out;
}
const polygons = [];
for (const geom of topo.objects.land.geometries) {
  const polys = geom.type === 'Polygon' ? [geom.arcs] : geom.arcs;
  for (const poly of polys) {
    const rings = poly.map(ringCoords).map(unwrapRing);
    let minX=1e9,maxX=-1e9,minY=1e9,maxY=-1e9;
    for (const [x,y] of rings[0]) {
      if (x<minX)minX=x; if (x>maxX)maxX=x;
      if (y<minY)minY=y; if (y>maxY)maxY=y;
    }
    polygons.push({ rings, bbox: [minX, minY, maxX, maxY] });
  }
}
console.log('polygons:', polygons.length);
function inRing(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function isLand(lon, lat) {
  for (const p of polygons) {
    if (lat < p.bbox[1] || lat > p.bbox[3]) continue;
    for (const lx of [lon, lon + 360, lon - 360]) {
      if (lx < p.bbox[0] || lx > p.bbox[2]) continue;
      if (inRing(lx, lat, p.rings[0])) {
        let hole = false;
        for (let r = 1; r < p.rings.length; r++) if (inRing(lx, lat, p.rings[r])) { hole = true; break; }
        if (!hole) return true;
      }
    }
  }
  return false;
}
const W = 360, H = 180;
const bits = new Uint8Array(W * H / 8);
let count = 0;
const rows = new Array(H).fill(0);
for (let iy = 0; iy < H; iy++) {
  const lat = 90 - (iy + 0.5) + 0.000173;
  for (let ix = 0; ix < W; ix++) {
    const lon = -180 + (ix + 0.5) + 0.000131;
    if (isLand(lon, lat)) {
      const n = iy * W + ix;
      bits[n >> 3] |= 1 << (n & 7);
      count++; rows[iy]++;
    }
  }
}
console.log('land cells:', count);
rows.forEach((c, iy) => { if (c > 340) console.log('ПОДОЗРИТЕЛЬНАЯ СТРОКА', iy, 'lat', 90-(iy+0.5), 'count', c); });
const b64 = Buffer.from(bits).toString('base64');
const js = '// Автогенерировано из Natural Earth land-110m\n'
  + 'export const LAND_GRID = {\n  step: 1, w: 360, h: 180,\n  bits: "' + b64 + '",\n};\n'
  + 'export function decodeLandGrid() {\n'
  + '  const raw = atob(LAND_GRID.bits);\n'
  + '  const bytes = new Uint8Array(raw.length);\n'
  + '  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);\n'
  + '  return bytes;\n}\n';
fs.writeFileSync(new URL('../js/landgrid.js', import.meta.url), js);
console.log('written', js.length, 'bytes');
