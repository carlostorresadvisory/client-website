/* «¿Qué necesita?» en los tres idiomas: botones, perfil (empresa o inversor), servicios en desplegable y enlaces directos.
   Las herramientas (herramientas.js, herramientas-fr.js, herramientas-en.js) se apoyan en window.CT_NEC y en el aviso «ct-perfil». */
(function () {
  'use strict';
  var seccion = document.getElementById('servicios'), escena = document.getElementById('nec-escena'), fila = document.getElementById('nec-botones');
  if (!seccion || !escena) return;
  var todos = function (s, z) { return Array.prototype.slice.call((z || document).querySelectorAll(s)); };
  var VE = JSON.parse(seccion.dataset.ve), botones = todos('.nec-bot', seccion), tema = null;
  var QUIETO = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Movimiento ── */
  function animar(el, pasos, ms) { if (!QUIETO && el && el.animate) el.animate(pasos, { duration: ms, easing: 'cubic-bezier(.22,.61,.36,1)' }); }
  function entrar(el) { animar(el, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], 380); }
  var alto = function () { var z = document.querySelector('.site-header'); return z ? z.getBoundingClientRect().height : 0; };
  function ir(y, suave) { window.scrollTo({ top: y, behavior: suave && !QUIETO ? 'smooth' : 'auto' }); }
  /* Solo mueve la página si el principio de lo que se abre ha quedado fuera de la vista. */
  /* Dónde queda «el» bajo la cabecera. Con offsetTop y no con getBoundingClientRect: los botones entran con un fundido que los desplaza
     18 px y, medidos en mitad del fundido, la herramienta quedaba bajo la cabecera al acabar (equipo cargado, enlaces de comprador). */
  var sitio = function (el) { var y = 0; for (var e = el; e; e = e.offsetParent) y += e.offsetTop; return Math.round(y - alto() - 14); };
  var vigia = 0;
  /* Coloca la herramienta bajo la cabecera y la vigila mientras la página se asienta (fuentes, imágenes, el salto del navegador al ancla).
     Rueda, toque o tecla la paran: a partir de ahí manda el usuario. Con desplazamiento suave, se espera a que llegue. */
  function alPrincipio(el, seco) {
    var y = sitio(el), quietas = 0, fin = Date.now() + 10000;
    ir(y, !seco); clearInterval(vigia);
    vigia = setInterval(function () {
      if (Date.now() > fin || !el.getClientRects().length) { clearInterval(vigia); return; }
      var fuera = Math.abs(window.scrollY - y) >= 3;
      if (fuera && !seco) return;
      if (fuera || Math.abs(sitio(el) - y) > 2) { y = sitio(el); quietas = 0; ir(y, false); }
      else if (document.readyState === 'complete' && ++quietas >= 4) clearInterval(vigia);
    }, 200);
  }
  ['wheel', 'pointerdown', 'touchstart', 'keydown'].forEach(function (e) { window.addEventListener(e, function () { clearInterval(vigia); }, { passive: true, capture: true }); });
  function aLaVista(el) { var y = el.getBoundingClientRect().top; if (y < alto() || y > window.innerHeight * .6) alPrincipio(el); }
  /* ── Dónde va cada cosa ──
     Con herramienta, el HTML sale ya colocado para las preguntas: fila 1 = herramienta | titular, servicios y proceso; fila 2 (.nec-f2) = comparación | tarjeta de reserva.
     Con un resultado a la vista el panel ocupa todo el ancho y la explicación pasa debajo en dos columnas: .col-i = titular + comparación + servicios y .col-d = proceso + tarjeta.
     Solo se mueven nodos al entrar y salir del resultado; «restaurar» los devuelve siempre a su sitio de origen. */
  var f2i = escena.querySelector('.f2-i'), f2d = escena.querySelector('.f2-d');
  function restaurar() {
    if (!f2i) return;
    todos('.nec-exp', escena).forEach(function (e) {
      var ci = e.querySelector('.col-i'), cd = e.querySelector('.col-d'); if (!ci) return;
      f2i.appendChild(ci.querySelector('.nec-vs')); f2d.appendChild(cd.querySelector('.ven'));
      [ci.querySelector('.nec-a'), ci.querySelector('.nec-b'), cd.querySelector('.nec-c')].forEach(function (x) { e.appendChild(x); });
      ci.remove(); cd.remove();
    });
  }
  function colocar() {
    if (!f2i) return;
    restaurar();
    var e = escena.classList.contains('es-res') && escena.querySelector('.nec-exp:not([hidden])'); if (!e) return;
    var a = e.querySelector('.nec-a'), ci = document.createElement('div'), cd = document.createElement('div');
    ci.className = 'col-i'; cd.className = 'col-d';
    a.appendChild(f2i.querySelector('.nec-vs:not([hidden])')); ci.appendChild(a); ci.appendChild(e.querySelector('.nec-b'));
    cd.appendChild(e.querySelector('.nec-c')); cd.appendChild(f2d.querySelector('.ven:not([hidden])')); e.appendChild(ci); e.appendChild(cd);
  }
  /* Con un resultado a la vista, la herramienta ocupa todo el ancho y la explicación pasa debajo. No basta con mirar «hidden»: el reparto está listo, pero tapado por CSS, mientras se pide el correo. */
  function ajustar() {
    var antes = escena.classList.contains('es-res'), ahora = todos('.nec-tool:not([hidden]) .nec-res', escena).some(function (r) { return r.getClientRects().length > 0; });
    escena.classList.toggle('es-res', ahora); colocar(); if (antes !== ahora) reiniciar();
  }

  /* ── Quién mira y qué ve ── */
  var perfil = function () { return document.documentElement.getAttribute('data-audiencia') === 'buy' ? 'inversor' : 'empresa'; };
  function pintar() {
    var q = perfil(), ve = VE[q], clave = tema === 'plan' ? 'plan' : q + '-' + tema;
    fila.dataset.n = ve.length;
    botones.forEach(function (b) {
      var t = b.dataset.tema, i = ve.indexOf(t);
      b.hidden = i < 0; b.style.order = i; b.classList.toggle('sel', t === tema); b.setAttribute('aria-expanded', String(t === tema));
      b.querySelector('.nec-bot-s').textContent = JSON.parse(b.dataset.decir)[q] || '';
    });
    escena.hidden = !tema; seccion.classList.toggle('es-abierta', !!tema); seccion.dataset.abierta = tema || '';
    todos('.nec-tool', escena).forEach(function (z) { z.hidden = z.dataset.tool !== tema; });
    restaurar(); todos('.nec-exp, .nec-f2 [data-exp]', escena).forEach(function (z) { z.hidden = z.dataset.exp !== clave; });
    reiniciar(); ajustar();
  }
  function abrir(t, mover) { tema = t; pintar(); if (!t) return;
    /* Al abrir, la herramienta tiene que verse entera: si el final no cabe donde está, los botones suben arriba. */
    if (mover) { if (escena.getBoundingClientRect().bottom > window.innerHeight) alPrincipio(fila); else aLaVista(fila); }
    entrar(escena);
  }
  botones.forEach(function (b) { b.addEventListener('click', function () { abrir(b.dataset.tema === tema ? null : b.dataset.tema, true); }); });
  /* Al cambiar de perfil, si no hay una opción abierta que el nuevo perfil también tenga, se abre la primera suya (sin mover la página). */
  function otroPerfil() { if (!tema || VE[perfil()].indexOf(tema) < 0) tema = VE[perfil()][0]; pintar(); document.dispatchEvent(new Event('ct-perfil')); }
  var audiencia = perfil();
  new MutationObserver(function () { if (perfil() !== audiencia) { audiencia = perfil(); otroPerfil(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-audiencia'] });

  /* ── Servicios en desplegable: como mucho uno abierto; pulsar el abierto los pliega todos ──
     En escritorio, al plegar, el bloque «Los servicios» (.nec-b) guarda su alto en --svc-alto: las filas suben juntas y el aire sobrante queda bajo la lista, así nada de lo demás se mueve.
     En móvil el CSS no lo usa y lo de abajo sube. Al cambiar de tamaño solo se suelta esa reserva; al entrar en una opción, cambiar de perfil o entrar o salir del resultado,
     los servicios vuelven al inicio (el primero abierto, sin reserva), sin animación. */
  function soltar() { todos('.nec-b', escena).forEach(function (z) { z.style.removeProperty('--svc-alto'); }); }
  /* Deja abierto solo «este» (o ninguno) en un desplegable y pone aria-expanded en consecuencia; «seco» lo hace sin animar. */
  function poner(z, este, seco) {
    var pan = todos('.ac-p', z);
    if (seco) pan.forEach(function (x) { x.style.transition = 'none'; });
    todos('.ac', z).forEach(function (a) { var s = a === este; a.classList.toggle('es-act', s); a.querySelector('button').setAttribute('aria-expanded', String(s)); });
    if (seco) { void z.offsetHeight; pan.forEach(function (x) { x.style.transition = ''; }); }
  }
  function reiniciar() { soltar(); todos('.acor', escena).forEach(function (z) { poner(z, z.querySelector('.ac'), true); }); }
  window.addEventListener('resize', soltar);
  todos('.acor', escena).forEach(function (z) {
    z.addEventListener('click', function (e) {
      var b = e.target.closest('.ac button'); if (!b) return;
      var este = b.closest('.ac'), abierto = este.classList.contains('es-act'), bloque = z.closest('.nec-b');
      if (abierto) { z.getAnimations({ subtree: true }).forEach(function (x) { x.finish(); }); bloque.style.setProperty('--svc-alto', bloque.getBoundingClientRect().height + 'px'); }
      poner(z, abierto ? null : este);
    });
  });

  /* ── Enlaces directos, para un correo o para quien refiere: #valor, #ia, #planificacion, #comprar y #fondos ── */
  var DIRECTOS = { '#valor': ['empresa', 'corp'], '#ia': ['empresa', 'ia'], '#planificacion': [null, 'plan'], '#comprar': ['inversor', 'corp'], '#fondos': ['inversor', 'corp'] };
  function directo() {
    var x = DIRECTOS[location.hash]; if (!x || !Object.keys(VE).some(function (q) { return VE[q].indexOf(x[1]) >= 0; })) return;
    var modo = x[0] === 'empresa' ? 'sell' : x[0] ? 'buy' : null, b = modo && document.querySelector('.mode-opt[data-mode="' + modo + '"]');
    if (b) b.click();
    abrir(x[1], false);
    setTimeout(function () { alPrincipio(fila, true); }, 60);
  }
  /* «El proceso» (el pie y los enlaces antiguos) lleva al de la opción abierta; si no hay ninguna, abre la primera. */
  function irProceso(e) {
    if (e) e.preventDefault();
    if (!tema) abrir(VE[perfil()][0], false);
    ir(escena.querySelector('.nec-exp:not([hidden]) .pro').getBoundingClientRect().top + window.scrollY - alto() - 24, !!e);
  }
  todos('a[href$="#proceso"]').forEach(function (a) { a.addEventListener('click', irProceso); });
  window.addEventListener('hashchange', directo);

  /* ── Primera pantalla (solo ordenador) ──
     Cabecera, hero y las tres tarjetas llenan la primera pantalla y la escena empieza justo debajo, fuera de la vista. El hero crece (min-height, con su contenido centrado por CSS)
     lo que haga falta para que las tarjetas acaben a MARGEN px del borde inferior; nunca por debajo de su alto natural. Se mide al cargar, al cargar las fuentes y al cambiar el tamaño
     de la ventana; no al abrir o cerrar tarjetas, para que la página no se mueva mientras se usa. */
  var hero = document.querySelector('.hero'), MARGEN = 26;
  function pos(e) { var y = 0; for (; e; e = e.offsetParent) y += e.offsetTop; return y; } /* posición en la página sin transformaciones: las tarjetas entran con una animación que falsearía getBoundingClientRect */
  /* Al cambiar el ancho, la cabecera cambia de alto con una transición de .45 s (logo y min-height): medir con ella a medias deja las tarjetas 1-5 px más abajo de lo debido.
     Se rematan las transiciones de la cabecera antes de medir. */
  function llenarPliegue() {
    if (!hero) return;
    var cab = document.querySelector('.site-header');
    if (cab && cab.getAnimations) cab.getAnimations({ subtree: true }).forEach(function (x) { if (x.transitionProperty) x.finish(); });
    hero.style.minHeight = '';
    if (window.innerWidth < 901) return;
    var falta = window.innerHeight - MARGEN - (pos(fila) + fila.offsetHeight);
    if (falta > 0) hero.style.minHeight = (hero.offsetHeight + falta) + 'px';
  }
  var reloj = 0; window.addEventListener('resize', function () { clearTimeout(reloj); reloj = setTimeout(llenarPliegue, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(llenarPliegue);

  window.CT_NEC = { perfil: perfil, ajustar: ajustar, aLaVista: aLaVista, entrar: entrar, animar: animar, QUIETO: QUIETO };
  pintar(); directo();
  /* Sin enlace directo, al cargar queda abierta la primera opción del perfil, para no dejar tres tarjetas cerradas: sin desplazar la página. Se cierra pulsando la misma tarjeta. */
  if (!tema) abrir(VE[perfil()][0], false);
  llenarPliegue();
  if (location.hash === '#proceso') setTimeout(irProceso, 60);
})();
