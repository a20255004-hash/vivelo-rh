/* Analítica de visitas sin cookies (GoatCounter).
   1) Crea tu cuenta gratis en https://www.goatcounter.com/signup y elige un código (p. ej. "vivelo").
   2) Escribe ese código en CODIGO. Tu panel privado quedará en https://<código>.goatcounter.com
   Mientras CODIGO esté vacío no se carga nada ni se envía ningún dato.
   No usa cookies, no guarda IP ni crea perfiles. Para no contarte a ti: abre cualquier página con #toggle-goatcounter. */
(function () {
  var CODIGO = '';

  var cola = [];
  window.vlEvento = function (ruta, titulo) { cola.push([ruta, titulo]); vaciar(); };
  var vaciar = function () {
    if (!window.goatcounter || !window.goatcounter.count) return;
    while (cola.length) { var e = cola.shift(); try { window.goatcounter.count({ path: e[0], title: e[1] || e[0], event: true }); } catch (x) {} }
  };

  if (!CODIGO) return;
  // Sin datos desde equipos de desarrollo ni vistas previas.
  if (/^(localhost|127\.|0\.0\.0\.0)/.test(location.hostname) || /claude\.ai|claudeusercontent|claude\.site/.test(location.hostname)) return;

  window.goatcounter = window.goatcounter || {};
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + CODIGO + '.goatcounter.com/count');
  s.onload = function () { vaciar(); };
  document.head.appendChild(s);
})();
