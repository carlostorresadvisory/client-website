/* Portada en los tres idiomas: menú compacto, conmutador empresario o inversor, entrada de las secciones y cabecera.
   Sin JavaScript la página se ve entera: todo lo que oculta algo lo pone este guion, nunca el HTML. */
(function () {
  'use strict';
  var raiz = document.documentElement;
  var todos = function (s, z) { return Array.prototype.slice.call((z || document).querySelectorAll(s)); };
  var QUIETO = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Reserva: el calendario de Google se inserta al pulsar, nunca al abrir la página (Google pone cookies en cuanto se le pide algo) ── */
  (function () {
    var marco = document.querySelector('[data-reserva]');
    if (!marco) return;
    var boton = marco.querySelector('[data-reserva-ver]');
    boton.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.className = 'reserva-iframe'; f.src = marco.getAttribute('data-src'); f.title = marco.getAttribute('data-titulo');
      marco.textContent = ''; marco.appendChild(f); f.focus();
    });
  })();

  /* ── Menú compacto (hasta 1000 px) ── */
  (function () {
    var boton = document.querySelector('.nav-toggle'), menu = document.getElementById('nav-menu'), reloj;
    if (!boton || !menu) return;
    var cerrar = function () { boton.setAttribute('aria-expanded', 'false'); menu.classList.remove('is-open'); };
    boton.addEventListener('click', function () {
      if (boton.getAttribute('aria-expanded') === 'true') return cerrar();
      boton.setAttribute('aria-expanded', 'true'); menu.classList.add('is-open');
    });
    todos('a', menu).forEach(function (a) { a.addEventListener('click', cerrar); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !menu.classList.contains('is-open')) return;
      cerrar(); boton.focus();
    });
    window.matchMedia('(min-width:1001px)').addEventListener('change', cerrar);
    window.addEventListener('resize', function () { clearTimeout(reloj); reloj = setTimeout(cerrar, 120); });
  })();

  /* ── Empresario o inversor ──
     El HTML trae el texto del empresario y, en data-inversor, el del inversor. La audiencia se anota en la raíz:
     la leen el CSS (preguntas que solo valen para uno) y servicios.js (qué botones y qué explicación tocan). */
  (function () {
    var botones = todos('.mode-opt[data-mode]'), textos = todos('[data-inversor]'), actual = 'sell', reloj;
    textos.forEach(function (el) { el.dataset.empresario = el.innerHTML; });
    function aplicar(modo) {
      if (modo === actual) return;
      actual = modo; raiz.setAttribute('data-audiencia', modo);
      botones.forEach(function (b) { var si = b.dataset.mode === modo; b.classList.toggle('is-active', si); b.setAttribute('aria-pressed', String(si)); });
      textos.forEach(function (el) { el.classList.add('is-out'); });
      clearTimeout(reloj);
      reloj = setTimeout(function () {
        textos.forEach(function (el) { el.innerHTML = modo === 'buy' ? el.dataset.inversor : el.dataset.empresario; el.classList.remove('is-out'); });
      }, QUIETO ? 0 : 280);
    }
    botones.forEach(function (b) { b.addEventListener('click', function () { aplicar(b.dataset.mode); }); });
  })();

  /* ── Entrada de las secciones: un solo observador ── */
  (function () {
    if (QUIETO || !('IntersectionObserver' in window)) return;
    /* [contenedor, retardo en ms entre hijos]. Por encima de 90 ms deja de leerse como un gesto y parece una espera. */
    var GRUPOS = [['.hero-inner', 70], ['.svc .wrap', 70], ['.about-in', 90], ['.intel .wrap', 70], ['.faq .wrap', 60], ['.faq-list', 55], ['.cont-in', 90], ['.pie .wrap', 60]];
    var obs = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) ver(e.target); }); }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    function ver(el) { el.classList.add('dentro'); obs.unobserve(el); }
    GRUPOS.forEach(function (g) {
      var caja = document.querySelector(g[0]); if (!caja) return;
      todos(':scope > *', caja).forEach(function (el, i) {
        /* La escena de servicios se abre al pulsar y tiene su propia entrada: aquí se quedaría invisible. */
        if (el.id === 'nec-escena') return;
        var titular = el.matches('h1, h2');
        /* El recorte va en un envoltorio: sobre el propio elemento, su área visible sería cero y el observador no lo vería. */
        if (titular && !el.hasAttribute('data-inversor')) {
          var env = document.createElement('span'); env.className = 'rev';
          while (el.firstChild) env.appendChild(el.firstChild);
          el.appendChild(env);
        }
        el.setAttribute('data-entra', titular ? 'titular' : ''); el.style.setProperty('--retardo', i * g[1] + 'ms'); obs.observe(el);
      });
    });
    /* Lo que queda por encima al entrar por un ancla, al fondo del todo o asomando en la primera pantalla no llega a cruzarla: se enseña sin esperar. */
    function rescatar() {
      var fondo = window.innerHeight + window.pageYOffset >= raiz.scrollHeight - 2, inicio = window.pageYOffset < 2;
      todos('[data-entra]:not(.dentro)').forEach(function (el) {
        var r = el.getBoundingClientRect(), pasado = r.bottom < 0;
        if (!pasado && !((fondo || inicio) && r.top < window.innerHeight)) return;
        if (pasado) el.style.setProperty('--retardo', '0ms');
        ver(el);
      });
    }
    var pedido = false;
    function alRodar() {
      if (pedido) return; pedido = true;
      requestAnimationFrame(function () { pedido = false; rescatar(); if (!document.querySelector('[data-entra]:not(.dentro)')) window.removeEventListener('scroll', alRodar); });
    }
    window.addEventListener('load', rescatar); window.addEventListener('hashchange', rescatar); window.addEventListener('scroll', alRodar, { passive: true }); setTimeout(rescatar, 400);
    /* La cabecera de la página entra cuando la tipografía está lista, para que no se vea el salto de letra. */
    var arranca = function () { requestAnimationFrame(function () { todos('.hero-inner > *').forEach(ver); }); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(arranca); else window.addEventListener('load', arranca);
    setTimeout(arranca, 1200);
  })();

  /* ── Cabecera: se asienta al bajar y su filete marca lo leído ── */
  (function () {
    var cab = document.querySelector('.site-header'), pendiente = false;
    function pintar() {
      pendiente = false;
      var y = window.scrollY, largo = raiz.scrollHeight - window.innerHeight;
      raiz.style.setProperty('--leido', largo > 0 ? Math.min(1, y / largo).toFixed(4) : '0');
      if (cab) cab.classList.toggle('asentada', y > 2);
    }
    window.addEventListener('scroll', function () { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } }, { passive: true });
    pintar();
  })();
})();
