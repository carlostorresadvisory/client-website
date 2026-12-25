/* Biblioteca: abre un área cada vez y recalcula su gráfico al mover los mandos. */
(function () {
  var sec = document.getElementById('guias'); if (!sec) return;
  var $ = function (id) { return document.getElementById(id); };
  var CTI = window.CTI, _ = CTI._;
  var eur = CTI.eur;
  var pct = function (n) { return CTI.pct(n, n % 1 ? 1 : 0); };
  var control = 0;
  // Cálculos, sin pantalla: la comprobación los llama aparte.
  var CALC = window.CT_BIB = {
    comision: function (c, n) { return { sin: 100000 * Math.pow(1.06, n), con: 100000 * Math.pow(1.06 - c, n) }; },
    descuento: function (r) { var l = []; for (var i = 1; i <= 10; i++) l.push(100000 / Math.pow(1 + r, i)); return l; },
    aciertos: function (p, n, conControl) { return Math.pow(conControl ? 1 - (1 - p) / 10 : p, n) * 100; }
  };
  var PINTA = {
    inversion: function (z, sale) {
      var c = +$('bib-com').value / 10, n = +$('bib-anos').value, r = CALC.comision(c / 100, n), max = CALC.comision(0, n).sin, lleva = r.sin - r.con;
      $('bib-com-v').textContent = pct(c); $('bib-anos-v').textContent = n; sale('fin', _('Año {n}', { n: n }));
      sale('cifra', eur(lleva)); sale('que', _('es lo que se lleva la comisión: acaba con {con} en lugar de {sin}', { con: eur(r.con), sin: eur(r.sin) }));
      sale('sig', c > 0 ? _('En el ejemplo, una comisión anual del {c} se queda con el {p} del capital final que habría sin ella.', { c: pct(c), p: CTI.pct(100 * lleva / r.sin, 0) }) : _('Sin comisión no hay diferencia: el capital crece con toda la rentabilidad.'));
      var linea = function (com) { var p = []; for (var i = 0; i <= 40; i++) { var v = CALC.comision(com, n * i / 40); p.push([i * 14, 214 - 206 * v.con / max]); } return p; };
      var a = linea(0), b = linea(c / 100), t = function (l) { return l.map(function (q) { return q[0] + ',' + q[1].toFixed(1); }).join(' L'); };
      z.querySelector('.bib-sin').setAttribute('d', 'M' + t(a)); z.querySelector('.bib-con').setAttribute('d', 'M' + t(b));
      z.querySelector('.bib-hueco').setAttribute('d', 'M' + t(a) + ' L' + t(b.slice().reverse()) + 'Z');
    },
    corporate: function (z, sale) {
      var r = +$('bib-tasa').value, l = CALC.descuento(r / 100), hoy = l.reduce(function (s, x) { return s + x; }, 0);
      $('bib-tasa-v').textContent = pct(r);
      sale('cifra', eur(hoy)); sale('que', _('es lo que valen hoy 1.000.000 € cobrados en diez años'));
      sale('sig', _('En el ejemplo, esperar y asumir riesgo hace perder {dif} de esos 1.000.000 €.', { dif: eur(1000000 - hoy) }));
      z.querySelectorAll('.bib-barras b').forEach(function (b, i) { b.style.height = l[i] / 1000 + '%'; });
    },
    ia: function (z, sale) {
      var n = +$('bib-pasos').value, p = +$('bib-acierto').value, bien = Math.min(99, Math.round(CALC.aciertos(p / 100, n, control))); // nunca «100 de 100»: siempre queda algún error
      $('bib-pasos-v').textContent = n; $('bib-acierto-v').textContent = pct(p);
      sale('cifra', _('{n} de 100', { n: bien })); sale('que', _('expedientes terminan sin ningún error'));
      sale('sig', control ? _('Aun con control, {m} de cada 100 expedientes terminan con algún error: el control detecta 9 de cada 10, no todos.', { m: 100 - bien }) : _('Sin control, {m} de cada 100 expedientes terminan con algún error.', { m: 100 - bien }));
      z.querySelectorAll('.bib-cien i').forEach(function (c, i) { c.className = i < bien ? 'bien' : ''; });
      z.querySelectorAll('[data-control]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.control === control)); });
    }
  };
  function pintar(id) {
    var z = $('biblioteca-' + id);
    /* La cifra grande va en una serif ligera donde el espacio fino de los millares del francés (U+202F) se pierde y «250 009» parece «250009»: ahí se usa el espacio duro normal. */
    PINTA[id](z, function (k, t) { z.querySelector('[data-sale="' + k + '"]').textContent = k === 'cifra' ? String(t).replace(/\u202f/g, '\u00a0') : t; });
  }
  function abrir(id) {
    sec.querySelectorAll('[data-abre]').forEach(function (b) { var s = b.dataset.abre === id; b.classList.toggle('sel', s); b.setAttribute('aria-expanded', String(s)); });
    sec.querySelectorAll('.bib-area').forEach(function (a) { a.hidden = a.dataset.area !== id; });
    pintar(id);
  }
  function desdeEnlace() {
    var m = location.hash.match(/^#biblioteca-(\w+)$/); if (!m || !PINTA[m[1]]) return false;
    abrir(m[1]); sec.scrollIntoView(); return true;
  }
  sec.addEventListener('click', function (e) {
    var b = e.target.closest('[data-abre]'), c = e.target.closest('[data-control]');
    if (b) abrir(b.dataset.abre);
    if (c) { control = +c.dataset.control; pintar('ia'); }
  });
  sec.addEventListener('input', function (e) { var a = e.target.closest('.bib-area'); if (a) pintar(a.dataset.area); });
  window.addEventListener('hashchange', desdeEnlace);
  if (!desdeEnlace()) abrir('inversion');
})();
