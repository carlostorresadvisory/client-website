/* Tarjeta «Radar de mercado» de la portada. Lee /intel/brief.json, que escribe el motor, y enseña la última lectura publicada
   con su fecha. Si el fichero falta o no es válido, la tarjeta no aparece. El punto de directo solo se ve si la lectura es de hoy.
   Todo se pinta con textContent: el texto viene de un modelo.
   La lectura la escribe el motor en español: en francés o en inglés solo se enseña si existe su propio fichero (intel/brief.fr.json, brief.en.json; ver CTI.lectura en intel-textos.js); si no, la tarjeta no aparece. */
(function () {
  'use strict';
  var brf = document.querySelector('.intel-panel .brf');
  if (!brf || !window.fetch) return;
  var CTI = window.CTI;
  /* La fecha se compone por componentes (CTI.fecha): con new Date(iso) cae un día antes al oeste de Greenwich. */
  var fecha = function (iso) { return CTI.fecha(iso, true); };
  var texto = function (s, max) { return typeof s === 'string' && s.length > 0 && s.length <= max && !/<|https?:\/\//i.test(s); };
  function valido(b) {
    if (!b || typeof b !== 'object' || typeof b.fecha !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(b.fecha)) return false;
    if (!Array.isArray(b.cifras) || !b.cifras.length || b.cifras.length > 8 || !b.cifras.every(function (c) { return c && texto(c.etiqueta, 60) && texto(c.valor, 30); })) return false;
    return Array.isArray(b.horizontes) && b.horizontes.length > 0 && b.horizontes.length <= 3 && b.horizontes.every(function (h) { return h && typeof h.n === 'number' && h.n >= 0 && h.n === Math.floor(h.n); });
  }
  function pintar(b) {
    brf.querySelector('.brf-fecha').textContent = fecha(b.fecha);
    var ul = brf.querySelector('.brf-cifras'); ul.textContent = '';
    /* Cuatro cifras, ni una más (Carlos, 4-sep-2026). */
    b.cifras.slice(0, 4).forEach(function (c) {
      var li = document.createElement('li'), v = document.createElement('b'), e = document.createElement('span');
      v.textContent = c.valor; e.textContent = c.etiqueta; li.appendChild(v); li.appendChild(e); ul.appendChild(li);
    });
    var mapa = brf.querySelector('.brf-radar-mini');
    try {
      var lugares = window.CT_GEO.detectarLugares(b), svg = brf.querySelector('.brf-radar-svg');
      window.CT_RADAR.crear(svg).actualizar(lugares);
      window.CT_RADAR.pintarLista(brf.querySelector('.brf-lugares'), lugares);
      mapa.hidden = !lugares.length;
    } catch (e) { mapa.hidden = true; console.warn('radar de lugares', e); /* el mapa es opcional; las cifras, no */ }
    brf.querySelector('.brf-n').textContent = CTI._('{n} hallazgos de prensa económica, contrastados uno a uno.', { n: b.horizontes.reduce(function (s, h) { return s + h.n; }, 0) });
    var directo = b.fecha === CTI.hoy();
    Array.prototype.forEach.call(document.querySelectorAll('.live'), function (p) { p.hidden = !directo; });
    brf.hidden = false;
  }
  if (!CTI.lectura.url) return; /* francés o inglés sin brief propio: la tarjeta no se enseña */
  fetch(CTI.lectura.url, { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error('brief ' + r.status); return r.json(); })
    .then(function (b) { if (valido(b)) pintar(b); })
    .catch(function (e) { console.warn('sin lectura del radar', e); });
})();
