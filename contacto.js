/* Formulario de contacto. Lo recibe un programa propio en el servidor de CT Advisory (servidor/contacto.js), sin terceros. Los avisos vienen en los data-msg-* del formulario, en el idioma de la página.
   window.CT_ENVIAR(dirección, { origen, nombre, email, mensaje, mas_informacion }) lo usan también las herramientas. */
(function () {
  'use strict';
  window.CT_ENVIAR = function (url, datos) {
    var corte = window.AbortController ? new AbortController() : null, reloj = setTimeout(function () { if (corte) corte.abort(); }, 15000);
    return fetch(url, { method: 'POST', body: new URLSearchParams(datos), signal: corte ? corte.signal : undefined })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.ok) throw new Error('envío rechazado: ' + r.status + ' ' + (j.campo || '')); }); })
      .finally(function () { clearTimeout(reloj); });
  };
  /* Permisiva a propósito: vale más dejar pasar una rareza válida que rechazar a un cliente. */
  window.CT_CORREO = function (v) { return /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?(\.[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/.test(v); };

  var form = document.getElementById('contact-form');
  if (!form) return;
  var estado = document.getElementById('form-status'), boton = document.getElementById('submit-btn'), enviando = false;
  var M = function (k) { return form.getAttribute('data-msg-' + k) || ''; };
  var campo = function (id) { return form.querySelector('#' + id); };
  function fallo(id, aviso) {
    var c = campo(id), caja = c.closest('.campo, .consent');
    caja.classList.toggle('has-error', !!aviso); form.querySelector('.field-error[data-for="' + id + '"]').textContent = aviso;
    if (aviso) c.setAttribute('aria-invalid', 'true'); else c.removeAttribute('aria-invalid');
  }
  function decir(t, tipo) { estado.textContent = t; estado.classList.remove('is-ok', 'is-error'); if (tipo) estado.classList.add('is-' + tipo); }
  var CAMPOS = {
    nombre: function (c) { return c.value.trim() ? '' : M('nombre'); },
    email: function (c) { var v = c.value.trim(); return !v ? M('email') : window.CT_CORREO(v) ? '' : M('email2'); },
    mensaje: function (c) { return c.value.trim() ? '' : M('msg'); },
    consent: function (c) { return c.checked ? '' : M('consent'); }
  };
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (enviando) return;
    /* Campo trampa relleno: es un robot. Se le da por enviado y no se envía. */
    if (form.elements._honey.value) { decir(M('ok'), 'ok'); form.reset(); return; }
    var primero = null;
    Object.keys(CAMPOS).forEach(function (id) { var a = CAMPOS[id](campo(id)); fallo(id, a); if (a && !primero) primero = campo(id); });
    if (primero) { primero.focus(); decir(M('review'), 'error'); return; }
    enviando = true; boton.disabled = true; boton.setAttribute('aria-busy', 'true'); decir(M('sending'));
    window.CT_ENVIAR(form.action, new FormData(form)).then(function () {
      decir(M('ok'), 'ok'); form.reset(); estado.setAttribute('tabindex', '-1'); estado.focus();
    }).catch(function (err) { console.warn('contacto', err); decir(M('error'), 'error'); })
      .then(function () { enviando = false; boton.disabled = false; boton.removeAttribute('aria-busy'); });
  });
  Object.keys(CAMPOS).forEach(function (id) { campo(id).addEventListener('input', function () { fallo(id, ''); }); });
})();
