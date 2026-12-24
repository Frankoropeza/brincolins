import { PHONE_TEL, WHATSAPP, SITE_URL, SAME_AS } from '../src/data/site.ts';

// Dominios del portafolio enlazados por BRINCOLINS, con o sin www.
const dominios = new Set([
  'bolasdisco.com',
  'inflapy.com',
  'mededul.com',
  'mesaspicnic.com',
  'palomita.mx',
  'pantalla-led.com',
  'promocionaless.com',
]);
const normalizar = (host) => host.toLowerCase().replace(/^www\./, '');

export const relPortafolio = 'noopener external';

export function tipoEnlace(href, base = SITE_URL) {
  const url = URL.parse(href, base);
  if (!url) return 'texto';
  if (url.protocol === 'tel:') return url.href === `tel:${PHONE_TEL}` ? 'contacto' : 'texto';
  // La configuración del sitio no tiene correo de contacto habilitado.
  if (!['http:', 'https:'].includes(url.protocol)) return 'texto';
  const host = normalizar(url.hostname);
  if (host === new URL(SITE_URL).hostname) return 'interno';
  if (dominios.has(host)) return 'portafolio';
  if (url.hostname === 'wa.me') {
    return url.origin === 'https://wa.me' && !url.username && !url.password && url.pathname === `/${WHATSAPP}` ? 'contacto' : 'texto';
  }
  if (SAME_AS.includes(url.href)) return 'contacto';
  return 'texto';
}

function textoVisible(node) {
  if (node.type === 'text') return node.value;
  if (node.tagName === 'svg' || String(node.properties?.ariaHidden) === 'true') return '';
  if (node.tagName === 'img') return node.properties?.alt ?? '';
  return (node.children ?? []).map(textoVisible).join('');
}

export function externalLinks() {
  function visitar(node) {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      visitar(child);
      if (child.tagName !== 'a' || !child.properties?.href) return child;
      const props = child.properties;
      const tipo = tipoEnlace(props.href);
      if (tipo === 'portafolio') {
        props.rel = relPortafolio.split(' ');
        props.target = '_blank';
      } else if (tipo === 'contacto' && /^https?:\/\//i.test(props.href)) {
        // Conservar los atributos históricos de los enlaces de contacto Markdown.
        props.rel ??= ['nofollow', 'noopener', 'noreferrer'];
        props.target ??= '_blank';
      } else if (tipo === 'texto') {
        const url = URL.parse(props.href, SITE_URL);
        const etiqueta = { 'tel:': 'Teléfono', 'mailto:': 'Correo' }[url?.protocol];
        if (etiqueta) return { type: 'text', value: `${etiqueta}: ${url.pathname}` };
        if (url?.hostname === 'wa.me' && /^\/\d+$/.test(url.pathname)) {
          return { type: 'text', value: `WhatsApp: +${url.pathname.slice(1)}` };
        }
        let texto = textoVisible(child).trim().replace(/^[↗→]\s*|\s*[↗→]+$/gu, '').trim();
        if (!texto || texto === url?.hostname || /^(?:https?:\/\/|\/\/|www\.)\S+$/i.test(texto) || texto === url?.host + url?.pathname) {
          texto = props.title || url?.hostname || texto;
        }
        return { type: 'text', value: texto };
      }
      return child;
    });
  }
  return visitar;
}
