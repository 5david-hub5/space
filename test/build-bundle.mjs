// Сборка всех модулей js/*.js в один классический скрипт js/bundle.js.
// Нужен, чтобы сайт работал и при открытии напрямую (file://), где ES-модули запрещены.
// Запуск: node test/build-bundle.mjs
import fs from 'fs';

const dir = new URL('../js/', import.meta.url);

function moduleToIife(file, varName) {
  let src = fs.readFileSync(new URL(file, dir), 'utf8');
  const exports = [];
  for (const m of src.matchAll(/^export (?:function|const|class) (\w+)/gm)) exports.push(m[1]);
  src = src.replace(/^import[^;]+;\s*$/gm, '');
  src = src.replace(/^export (function|const|class) /gm, '$1 ');
  return `const ${varName} = (() => {\n${src}\nreturn { ${exports.join(', ')} };\n})();\n`;
}

let out = "/* Космические события — единый бандл (автосборка из js/*.js, см. test/build-bundle.mjs) */\n'use strict';\n\n";
out += moduleToIife('landgrid.js', '__landgrid');
out += moduleToIife('astro.js', '__astro');
out += moduleToIife('catalog.js', '__catalog');
out += moduleToIife('events.js', '__events');
out += moduleToIife('map.js', '__map');

let app = fs.readFileSync(new URL('app.js', dir), 'utf8');
app = app.replace(/^import[^;]+;\s*$/gm, '');
out += '\n(() => {\n' + app + '\n})();\n';

// Восстановить связи между модулями (бывшие импорты)
out = out
  .replace('const __events = (() => {',
    'const __events = (() => {\nconst A = __astro;\nconst { METEOR_SHOWERS, SPECIAL_OBJECTS, PLANET_NAMES_RU, PLANET_NAMES_RU_GEN } = __catalog;')
  .replace('const __map = (() => {',
    'const __map = (() => {\nconst { LAND_GRID, decodeLandGrid } = __landgrid;')
  .replace('(() => {\n/*\n * app.js',
    '(() => {\nconst { eventsBetween, visibleFrom } = __events;\nconst { SkyMap } = __map;\n/*\n * app.js');

fs.writeFileSync(new URL('bundle.js', dir), out);
console.log('bundle.js:', (out.length / 1024).toFixed(1), 'KB');
