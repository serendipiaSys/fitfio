// Chequeo previo a publicar: falla si queda contenido pendiente o rastros de la web de referencia.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

const srcFiles = walk(path.join(root, 'src')).filter((f) => /\.(astro|ts|css|mjs|js)$/.test(f));
const prohibidas = /silbe|silvy|nomerindo|camilo roa|cdn\.shopify|shopify/i;
const problemas = [];

for (const f of [...srcFiles, ...walk(path.join(root, 'public'))]) {
  const rel = path.relative(root, f);
  if (prohibidas.test(rel)) problemas.push(`[referencia] nombre de archivo sospechoso: ${rel}`);
  if (!/\.(astro|ts|css|mjs|js|svg|html|txt)$/.test(f)) continue;
  fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    const where = `${rel}:${i + 1}`;
    if (prohibidas.test(line)) problemas.push(`[referencia] ${where}  ${line.trim().slice(0, 90)}`);
    if (/^\s*(\/\*\*|\*)/.test(line)) return; // comentarios de documentación: solo se revisa la referencia
    if (/TODO/.test(line)) problemas.push(`[pendiente] ${where}  ${line.trim().slice(0, 90)}`);
    if (/placeholder:\s*true/.test(line)) problemas.push(`[testimonio de ejemplo] ${where}`);
    if (/precio:\s*null as number \| null,\s*\/\/ TODO/.test(line)) {} // ya cubierto por TODO
  });
}

const imgs = new Set();
for (const f of srcFiles) for (const m of fs.readFileSync(f, 'utf8').matchAll(/['"](\/img\/[^'"]+)['"]/g)) imgs.add(m[1]);
for (const img of imgs) if (!fs.existsSync(path.join(root, 'public', img))) problemas.push(`[foto faltante] public${img}`);

if (problemas.length) {
  const grupos = problemas.reduce((a, p) => ((a[p.match(/^\[(.+?)\]/)[1]] ??= []).push(p), a), {});
  for (const [g, l] of Object.entries(grupos)) { console.log(`\n${g.toUpperCase()} (${l.length})`); l.forEach((p) => console.log('  ' + p.replace(/^\[.+?\] /, ''))); }
  console.log(`\n✗ ${problemas.length} pendientes. Todavía NO publicar.`);
  process.exit(1);
}
console.log('✓ Sin pendientes ni rastros de la web de referencia. Lista para publicar.');
