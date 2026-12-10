/* VÍVELO RH · idioma (español / English)
 *
 * Cómo funciona:
 *  1. Este script va en el <head> y es bloqueante: decide el idioma ANTES de pintar la página.
 *     Prioridad: ?lang=en|es  →  localStorage('vivelo-lang')  →  español.
 *  2. Si el idioma es inglés, carga los diccionarios (assets/i18n/en-*.js) y traduce el DOM:
 *     texto, atributos (placeholder, aria-label, title, alt) y metaetiquetas. Observa los cambios
 *     para traducir también lo que otros scripts dibujan después.
 *  3. Lo que no está en el diccionario se queda en español (nunca se rompe nada).
 *  4. El contenido ya escrito en dos idiomas (data-vl-bi) y el código/entradas de usuario no se tocan.
 *
 * API: window.VL = { lang, t(es,en), setLang(l), add(dic), faltan() }
 */
(() => {
  'use strict';
  const KEY = 'vivelo-lang';
  const qs = new URLSearchParams(location.search);
  let lang = 'es', guardado = null;
  try { guardado = localStorage.getItem(KEY); } catch {}
  const pedido = qs.get('lang');
  if (pedido === 'en' || pedido === 'es') { lang = pedido; try { localStorage.setItem(KEY, lang); } catch {} }
  else if (guardado === 'en' || guardado === 'es') lang = guardado;
  const EN = lang === 'en';
  document.documentElement.lang = lang;

  const DIC = new Map();       // texto normalizado en español (con números como ‹0›) → inglés
  const faltantes = new Set();
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const plantilla = s => { const nums = []; const k = s.replace(/\d[\d.,]*\d|\d/g, m => { nums.push(m); return '‹' + (nums.length - 1) + '›'; }); return [k, nums]; };
  const poner = (en, nums) => en.replace(/‹(\d+)›/g, (_, i) => nums[i] ?? '');
  const REGLAS = [];
  const buscar = s => {
    const n = norm(s); if (!n) return null;
    if (DIC.has(n)) return DIC.get(n);
    const [k, nums] = plantilla(n);
    if (k !== n && DIC.has(k)) return poner(DIC.get(k), nums);
    for (const [re, fn] of REGLAS) { const m = re.exec(n); if (m) { const r = fn(m, x => { const e = buscar(x); return e == null ? x : e; }); if (r != null) return r; } }
    return null;
  };
  const VL = window.VL = {
    lang, EN,
    t: (es, en) => (EN ? en : es),
    add(d) { for (const k in d) DIC.set(norm(k), d[k]); },
    rule(re, fn) { REGLAS.push([re, fn]); },
    tr: es => (EN ? (buscar(es) ?? es) : es),
    faltan: () => [...faltantes],
    setLang(l) {
      try { localStorage.setItem(KEY, l); } catch {}
      const u = new URL(location.href); u.searchParams.delete('lang');
      if (location.href === u.href) location.reload(); else location.replace(u.href);
    },
  };

  /* ─────────── Diccionarios (solo en inglés) ─────────── */
  const pagina = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
  const DIRBASE = (() => { const s = document.currentScript; return s ? s.src.replace(/i18n\.js(\?.*)?$/, '') : 'assets/'; })();
  const POR_PAGINA = {
    index: ['core', 'index', 'cargos', 'glosario'],
    laboratorio: ['core', 'laboratorio', 'cargos', 'glosario'],
    capitulo: ['core', 'capitulo', 'glosario', 'cargos'],
    temporada: ['core', 'temporada', 'cargos', 'glosario'],
    brujula: ['core', 'brujula', 'cargos'],
    precios: ['core', 'precios'],
    'quien-soy': ['core', 'quien-soy'],
    legal: ['core', 'legal'],
    pago: ['core', 'precios'],
    documentos: ['core'],
  };
  if (EN) for (const f of (POR_PAGINA[pagina] || ['core']).flatMap(x => (x === 'core' ? ['core', 'extra'] : [x]))) document.write(`<script src="${DIRBASE}i18n/en-${f}.js"><\/script>`);

  /* ─────────── Traductor del DOM ─────────── */
  const SALTAR = 'SCRIPT,STYLE,NOSCRIPT,TEXTAREA,CODE,PRE,TEMPLATE,INPUT,SELECT,OPTION,[translate="no"],[data-vl-bi],[data-vl-skip]';
  const INLINE = /^(A|B|I|EM|STRONG|SMALL|SPAN|BR|MARK|SUP|SUB|U|S|ABBR|TIME|CITE|Q|KBD|WBR)$/;
  const ATRS = ['placeholder', 'aria-label', 'title', 'alt', 'aria-description', 'data-tip', 'data-label'];
  const hechos = new WeakSet();
  const soloInline = el => { for (const h of el.querySelectorAll('*')) if (!INLINE.test(h.tagName)) return false; return true; };
  const hojaTexto = (nodo, s) => { const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s); const en = buscar(m[2]); if (en != null) { nodo.nodeValue = m[1] + en + m[3]; return true; } return false; };
  const palabrasEN = new Set();
  const registrar = s => {
    const n = norm(s); if (!n || !/[a-záéíóúñ]{2,}/i.test(n)) return;
    if (!palabrasEN.size) for (const v of DIC.values()) for (const w of String(v).toLowerCase().split(/[^a-z']+/)) if (w) palabrasEN.add(w);
    const ws = n.toLowerCase().split(/[^a-záéíóúñü']+/).filter(Boolean);
    if (ws.length && ws.every(w => palabrasEN.has(w)) && !DIC.has(n)) return; // ya está en inglés (palabras sueltas de textos partidos)
    faltantes.add(plantilla(n)[0]);
  };

  function traducir(raiz) {
    if (!EN || !raiz) return;
    if (raiz.nodeType === 3) { if (!raiz.parentElement?.closest(SALTAR) && !hojaTexto(raiz, raiz.nodeValue)) registrar(raiz.nodeValue); return; }
    if (raiz.nodeType !== 1 || raiz.closest?.(SALTAR)) return;
    // 1) elementos con marcado en línea (<b>, <em>…): se buscan completos por su innerHTML
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: n => (n.nodeType === 1 && n.matches(SALTAR) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    const textos = [], elems = [raiz];
    while (w.nextNode()) { const n = w.currentNode; if (n.nodeType === 3) textos.push(n); else elems.push(n); }
    const cubiertos = new Set();
    for (const el of elems) {
      if (cubiertos.has(el) || !el.firstElementChild || !soloInline(el)) continue;
      const html = norm(el.innerHTML), k = plantilla(html)[0];
      const en = DIC.get(html) ?? DIC.get(k);
      if (en != null) {
        el.innerHTML = k !== html && !DIC.has(html) ? poner(en, plantilla(html)[1]) : en;
        el.querySelectorAll('*').forEach(h => cubiertos.add(h));
      } else if (html.length < 1500) {
        // solo se pide clave en línea si el elemento tiene frases propias partidas por etiquetas (≥3 palabras de texto directo);
        // si no, basta la traducción hoja por hoja.
        let propio = ''; for (const c of el.childNodes) if (c.nodeType === 3) propio += c.nodeValue;
        if (propio.trim().split(/\s+/).filter(w => /[a-záéíóúñ]/i.test(w)).length >= 3) faltantes.add('<<' + k + '>>');
      }
    }
    for (const n of textos) {
      if (!n.isConnected || n.parentElement?.closest('[data-vl-hecho]')) continue;
      let cubierto = false; for (let p = n.parentElement; p; p = p.parentElement) if (cubiertos.has(p)) { cubierto = true; break; }
      if (cubierto) continue;
      if (!n.nodeValue.trim()) continue;
      if (!hojaTexto(n, n.nodeValue)) registrar(n.nodeValue);
    }
    // 2) atributos
    const conAttr = raiz.querySelectorAll ? [raiz, ...raiz.querySelectorAll(ATRS.map(a => `[${a}]`).join(','))] : [raiz];
    for (const el of conAttr) {
      if (el.closest?.(SALTAR.replace('INPUT,SELECT,OPTION,', ''))) continue;
      for (const a of ATRS) { const v = el.getAttribute?.(a); if (v) { const en = buscar(v); if (en != null) el.setAttribute(a, en); else registrar(v); } }
      if (el.tagName === 'INPUT' && el.placeholder) { const en = buscar(el.placeholder); if (en != null) el.placeholder = en; }
    }
  }
  VL.traducir = traducir;

  function metas() {
    if (!EN) return;
    const t = buscar(document.title); if (t != null) document.title = t;
    document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[name="twitter:title"],meta[name="twitter:description"]').forEach(m => { const c = m.getAttribute('content'); const en = c && buscar(c); if (en != null) m.setAttribute('content', en); });
    const og = document.querySelector('meta[property="og:locale"]'); if (og) og.setAttribute('content', 'en_US');
  }

  /* ─────────── Selector ES | EN ─────────── */
  const CSS = `
.vl-lang{display:inline-flex;align-items:center;border:1px solid currentColor;border-radius:999px;padding:3px;gap:2px;min-height:40px;font:600 12px/1 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.06em;flex:none}
.vl-lang button{appearance:none;border:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;padding:0 11px;min-height:32px;min-width:38px;border-radius:999px;cursor:pointer;opacity:.7;transition:background .2s,opacity .2s,color .2s}
.vl-lang button:hover{opacity:1}
.vl-lang button[aria-pressed="true"]{background:#F2A900;color:#0F2A3D;opacity:1}
.vl-lang button:focus-visible{outline:2px solid #F2A900;outline-offset:2px}
.vl-flotante{position:fixed;right:12px;bottom:12px;z-index:60;background:#0F2A3D;color:#EEF7FC;box-shadow:0 2px 4px rgba(0,0,0,.2),0 10px 24px rgba(0,0,0,.28)}
html[lang=en] #gloLetras{display:none}
.vl-lado{margin-left:8px}
@media (max-width:640px){
header>nav:not(.indice):not(.movil){flex-wrap:nowrap!important;overflow-x:auto;min-width:0;flex:1 1 auto;justify-content:flex-start!important;scrollbar-width:none;-webkit-overflow-scrolling:touch;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 22px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 22px),transparent);padding-right:18px}
header>nav:not(.indice):not(.movil)::-webkit-scrollbar{display:none}
.vl-lado{margin-left:4px}
}
.vl-intro{position:absolute;top:clamp(12px,3vw,24px);right:clamp(12px,3vw,24px);display:flex;align-items:center;gap:10px;color:#0F2A3D;z-index:2}
.vl-intro>span{font:500 11px/1 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;opacity:.7}
.vl-intro .vl-lang button{padding:0 14px;min-height:36px;font-size:13px}
@media (max-width:420px){.vl-intro>span{display:none}}
@media (prefers-reduced-motion:reduce){.vl-lang button{transition:none}}`;
  function selector() {
    const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
    const caja = document.createElement('div');
    caja.className = 'vl-lang'; caja.setAttribute('role', 'group'); caja.setAttribute('translate', 'no'); caja.setAttribute('aria-label', EN ? 'Language' : 'Idioma');
    caja.innerHTML = `<button type="button" data-l="es" aria-pressed="${!EN}" lang="es" aria-label="Español">ES</button><button type="button" data-l="en" aria-pressed="${EN}" lang="en" aria-label="English">EN</button>`;
    caja.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b && b.dataset.l !== lang) VL.setLang(b.dataset.l); });
    const nav = document.querySelector('header nav:not(.indice):not(.movil), header .tools, header');
    const cab = nav && nav.closest('header');
    // si el menú es hijo directo de una cabecera flex, el selector va a su lado (así el menú puede desplazarse sin esconderlo)
    if (nav && cab && nav !== cab && nav.parentElement === cab && getComputedStyle(cab).display === 'flex') { caja.classList.add('vl-lado'); nav.after(caja); }
    else if (nav) nav.append(caja); else { caja.classList.add('vl-flotante'); document.body.append(caja); }
  }
  // La portada ya tiene su pantalla de bienvenida (Kusi): el selector de idioma se coloca ahí, visible desde el primer segundo.
  function bienvenida() {
    const intro = document.getElementById('intro'); if (!intro) return;
    const c = document.createElement('div');
    c.className = 'vl-intro'; c.setAttribute('translate', 'no');
    c.innerHTML = `<span aria-hidden="true">Idioma · Language</span><div class="vl-lang" role="group" aria-label="Idioma / Language"><button type="button" data-l="es" aria-pressed="${!EN}" lang="es">Español</button><button type="button" data-l="en" aria-pressed="${EN}" lang="en">English</button></div>`;
    c.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) { if (b.dataset.l !== lang) VL.setLang(b.dataset.l); else try { localStorage.setItem(KEY, lang); } catch {} } });
    intro.append(c);
  }

  // Aviso honesto: la interfaz está traducida; el contenido largo (historias, capítulos, preguntas) sigue en español en estas páginas.
  const AVISOS = {
    legal: 'Courtesy translation. The Spanish version is the legally binding one.',
    temporada: 'The interface is in English. The story content of each role (scenes, emails, decisions) is still in Spanish.',
    capitulo: 'The interface is in English. The story and its dialogue are still in Spanish.',
    laboratorio: 'The interface is in English. Quiz, challenge and glossary details are partly in Spanish.',
  };
  function aviso() {
    const t = AVISOS[pagina]; if (!EN || !t) return;
    try { if (sessionStorage.getItem('vl-aviso-' + pagina)) return; } catch {}
    const d = document.createElement('div');
    d.className = 'vl-aviso'; d.setAttribute('role', 'note'); d.setAttribute('data-vl-skip', '');
    d.innerHTML = `<span></span><button type="button" aria-label="Dismiss">×</button>`; d.firstChild.textContent = t;
    d.querySelector('button').addEventListener('click', () => { d.remove(); try { sessionStorage.setItem('vl-aviso-' + pagina, '1'); } catch {} });
    const st = document.createElement('style');
    st.textContent = `.vl-aviso{display:flex;gap:10px;align-items:center;justify-content:center;background:#0F2A3D;color:#EEF7FC;font:500 13px/1.4 'Onest',system-ui,sans-serif;padding:6px 10px 6px 16px;text-align:center}.vl-aviso button{appearance:none;border:0;background:transparent;color:inherit;font:600 20px/1 system-ui;width:32px;height:32px;border-radius:50%;cursor:pointer;flex:none}.vl-aviso button:hover{background:rgba(255,255,255,.14)}.vl-aviso button:focus-visible{outline:2px solid #F2A900}`;
    document.head.append(st); const cab = document.querySelector('header'); if (cab) cab.after(d); else document.body.prepend(d);
  }

  /* ─────────── Arranque ─────────── */
  let pend = new Set(), prog = false;
  const vaciar = () => { prog = false; const lote = pend; pend = new Set(); obs?.disconnect(); lote.forEach(n => n.isConnected && traducir(n)); obs?.observe(document.documentElement, OPC); };
  const OPC = { childList: true, subtree: true, characterData: true };
  let obs = null;
  function iniciar() {
    selector(); bienvenida(); aviso();
    if (!EN) return;
    traducir(document.body); metas();
    obs = new MutationObserver(ms => {
      for (const m of ms) {
        if (m.type === 'characterData') { if (m.target.parentElement && !m.target.parentElement.closest('.vl-lang')) pend.add(m.target); }
        else m.addedNodes.forEach(n => { if (n.nodeType === 1 ? !n.closest('.vl-lang,.vl-bienv') : n.nodeType === 3) pend.add(n); });
      }
      if (pend.size && !prog) { prog = true; requestAnimationFrame(vaciar); }
    });
    obs.observe(document.documentElement, OPC);
    if (qs.has('vl-dump')) window.addEventListener('load', () => setTimeout(() => console.log('VL_FALTAN', JSON.stringify(VL.faltan())), 300));
  }
  // Se traduce en cuanto el HTML está analizado y ANTES de que corran los módulos diferidos
  // (así los scripts que parten el texto en palabras, p. ej. el manifiesto, ya reciben el texto en inglés).
  if (document.readyState === 'loading') document.addEventListener('readystatechange', function una() { if (document.readyState !== 'loading') { document.removeEventListener('readystatechange', una); iniciar(); } });
  else iniciar();
})();
