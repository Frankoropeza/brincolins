import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { parse } from 'parse5';
import { tipoEnlace, relPortafolio } from './enlaces-externos.mjs';
import { SITE_URL } from '../src/data/site.ts';

const dist = resolve(process.argv[2] ?? 'dist');
let paginas = 0;
let aliados = 0;
function* elementos(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elementos(child);
}
const atributo = (node, name) => node.attrs.find(attr => attr.name === name)?.value;

function revisar(dir) {
  for (const entrada of readdirSync(dir, { withFileTypes: true })) {
    const ruta = join(dir, entrada.name);
    if (entrada.isDirectory()) { revisar(ruta); continue; }
    if (!entrada.name.endsWith('.html')) continue;
    paginas++;
    const pagina = relative(dist, ruta);
    const doc = parse(readFileSync(ruta, 'utf8'));
    const url = new URL(pagina.replace(/index\.html$/, ''), SITE_URL);
    const base = [...elementos(doc)].find(el => el.tagName === 'base' && atributo(el, 'href') !== undefined);
    const destinoBase = base ? new URL(atributo(base, 'href'), url) : url;
    for (const el of elementos(doc)) {
      if (el.tagName !== 'a') continue;
      const href = atributo(el, 'href');
      if (href === undefined) continue;
      const tipo = tipoEnlace(href, destinoBase);
      if (tipo === 'portafolio') aliados++;
      if (tipo === 'texto' || (tipo === 'portafolio' && atributo(el, 'rel') !== relPortafolio)) {
        console.error(`${pagina}: ${href} — ${tipo === 'texto' ? 'destino externo sin autorización' : 'rel incorrecto'}`);
        process.exitCode = 1;
      }
    }
  }
}
revisar(dist);
if (!paginas) throw new Error('No hay HTML compilado para revisar.');
if (!process.exitCode) console.log(`✓ check-enlaces-externos — ${paginas} documentos, ${aliados} enlaces dofollow al portafolio, 0 destinos ajenos.`);
