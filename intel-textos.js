/* Textos y formatos de CT Intelligence (es). Generado por sitio/construir.js a partir de sitio/textos/intel-es.js y herr-es.js. No se edita aquí. */
(function () {
  'use strict';
  var crearT = function crearT(D) {
  var buscar = function (k) { var x = D, p = k.split('.'); for (var i = 0; i < p.length; i++) { if (x === null || x === undefined) break; x = x[p[i]]; } return x; };
  /* Un texto con huecos {nombre}; una lista o un grupo de textos se devuelve tal cual. Una clave que falta o un hueco sin valor es un error, nunca un texto a medias. */
  var T = function (k, v) {
    var x = buscar(k);
    if (x === undefined || x === null) throw new Error('falta el texto «' + k + '»');
    if (typeof x !== 'string') return x;
    return x.replace(/\{(\w+)\}/g, function (m, n) { if (!v || !(n in v)) throw new Error('falta {' + n + '} en «' + k + '»'); return v[n]; });
  };
  var F = D.fmt, plantilla = function (t, n) { return t.replace('{n}', n); };
  /* Entero con separador de miles; los cuatro dígitos también lo llevan («1.800»). */
  var miles = function (n) { return String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, F.mil); };
  var eur = function (n) { return (n < 0 ? F.neg : '') + plantilla(F.eur, miles(n)); };
  var dec = function (n, d) { return String(Number(n.toFixed(d))).replace('.', F.dec); };
  var corto = function (n) { return Math.abs(n) >= 1e6 ? plantilla(F.m, dec(n / 1e6, 2)) : n === 0 ? plantilla(F.eur, '0') : plantilla(F.k, dec(n / 1e3, 0)); };
  /* Cifra corta de la cascada en pantalla estrecha: sin el símbolo del euro, que el título ya lleva. */
  var cortoM = function (n) { return n === 0 ? plantilla(F.eur, '0') : n >= 1e6 ? plantilla(F.m, dec(n / 1e6, 2)) : plantilla(F.kc, dec(n / 1e3, 0)); };
  var pc = function (n) { return plantilla(F.pc, dec(n, 1)); };
  var juntar = function (l) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + F.y + l[l.length - 1]; };
  return { T: T, miles: miles, eur: eur, dec: dec, corto: corto, cortoM: cortoM, pc: pc, juntar: juntar, locale: F.local, decimal: F.dec };
};
  var F = {"mil":".","dec":",","neg":"−","eur":"{n} €","m":"{n} M€","k":"{n} mil €","kc":"{n} mil","pc":"{n} %","y":" y ","local":"es-ES"}, H = crearT({ fmt: F }), dic = {}, FECHA = {"dias":["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],"meses":["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],"plantilla":"{d} de {mes} de {y}","conDia":"{dia} {d} de {mes} de {y}","primero":"1"};
  var plantilla = function (t, n) { return t.replace('{n}', n); };
  var fijo = function (n, d) { return Math.abs(n).toFixed(d).replace('.', F.dec); };
  /* Texto traducido con sus huecos {nombre}; sin traducción (español) devuelve el propio texto. Un hueco sin valor es un error, nunca un texto a medias. */
  var _ = function (s, v) {
    var t = Object.prototype.hasOwnProperty.call(dic, s) ? dic[s] : s;
    return t.replace(/\{(\w+)\}/g, function (m, n) { if (!v || !(n in v)) throw new Error('falta {' + n + '} en «' + s + '»'); return v[n]; });
  };
  /* Traduce en el sitio los textos de un objeto de datos (preguntas, nombres, notas): cada cadena que está en el diccionario. */
  var traducir = function (o) {
    if (!o || typeof o !== 'object' || o instanceof RegExp) return o;
    Object.keys(o).forEach(function (k) {
      var x = o[k];
      if (typeof x === 'string') { if (Object.prototype.hasOwnProperty.call(dic, x)) o[k] = dic[x]; } else traducir(x);
    });
    return o;
  };
  var dos = function (n) { return (n < 10 ? '0' : '') + n; };
  var fecha = function (iso, conDia) {
    var p = iso.split('-').map(Number);
    return (conDia ? FECHA.conDia : FECHA.plantilla)
      .replace('{dia}', FECHA.dias[new Date(p[0], p[1] - 1, p[2]).getDay()])
      .replace('{d}', p[2] === 1 ? FECHA.primero : String(p[2]))
      .replace('{mes}', FECHA.meses[p[1] - 1])
      .replace('{y}', String(p[0]));
  };
  window.CTI = {
    id: 'es', locale: F.local, _: _, traducir: traducir, fecha: fecha,
    hoy: function () { var d = new Date(); return d.getFullYear() + '-' + dos(d.getMonth() + 1) + '-' + dos(d.getDate()); },
    eur: H.eur, miles: H.miles,
    /* Importe abreviado de los ejes: 50 mil € / 1,50 M€ (sin quitar ceros finales). */
    eurK: function (n) { return n >= 1e6 ? plantilla(F.m, (n / 1e6).toFixed(2).replace('.', F.dec)) : plantilla(F.k, H.miles(Math.round(n / 1000))); },
    /* Porcentaje con los decimales pedidos (por defecto uno), con signo menos tipográfico. */
    pct: function (n, d) { return (n < 0 ? F.neg : '') + plantilla(F.pc, fijo(n, d == null ? 1 : d)); },
    num: function (n, d) { return (n < 0 ? F.neg : '') + fijo(n, d); },
    /* La lectura del día (brief.json) la escribe el motor en español: fuera del español solo se usa un brief ya escrito en ese idioma. Sin ese fichero publicado, url es null y la página no pide nada. */
    lectura: { url: "/intel/brief.json", propia: true }
  };
})();
