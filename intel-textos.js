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
  var eur = function (n) { return (n < 0 && Math.round(Math.abs(n)) !== 0 ? F.neg : '') + plantilla(F.eur, miles(n)); };
  var dec = function (n, d) { return String(Number(n.toFixed(d))).replace('.', F.dec); };
  /* Decimales de una cifra en millones: dos por debajo de 10 M€, uno de 10 a 100 y ninguno desde 100 (340,31 M€ sería una precisión que el cálculo no tiene). */
  var decM = function (n) { var a = Math.abs(n) / 1e6; return a >= 100 ? 0 : a >= 10 ? 1 : 2; };
  /* Euros enteros a la misma precisión: a millones desde 100 M€, a cien mil euros de 10 a 100 M€; por debajo, tal cual. */
  var eurV = function (n) { var a = Math.abs(n); return eur(a >= 1e8 ? Math.round(n / 1e6) * 1e6 : a >= 1e7 ? Math.round(n / 1e5) * 1e5 : n); };
  var corto = function (n) { return Math.abs(n) >= 1e6 ? plantilla(F.m, dec(n / 1e6, decM(n))) : n === 0 ? plantilla(F.eur, '0') : plantilla(F.k, dec(n / 1e3, 0)); };
  /* Cifra corta de la cascada en pantalla estrecha: sin el símbolo del euro, que el título ya lleva. */
  var cortoM = function (n) { return n === 0 ? plantilla(F.eur, '0') : n >= 1e6 ? plantilla(F.m, dec(n / 1e6, decM(n))) : plantilla(F.kc, dec(n / 1e3, 0)); };
  var pc = function (n) { return plantilla(F.pc, dec(n, 1)); };
  var juntar = function (l) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + F.y + l[l.length - 1]; };
  return { T: T, miles: miles, eur: eur, eurV: eurV, decM: decM, dec: dec, corto: corto, cortoM: cortoM, pc: pc, juntar: juntar, locale: F.local, decimal: F.dec };
};
  var F = {"mil":".","dec":",","neg":"−","eur":"{n} €","m":"{n} M€","k":"{n} mil €","kc":"{n} mil","pc":"{n} %","y":" y ","local":"es-ES"}, H = crearT({ fmt: F }), dic = {}, FECHA = {"dias":["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],"meses":["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],"plantilla":"{d} de {mes} de {y}","conDia":"{dia} {d} de {mes} de {y}","primero":"1"};
  var plantilla = function (t, n) { return t.replace('{n}', n); };
  var fijo = function (n, d) { return Math.abs(n).toFixed(d).replace('.', F.dec); };
  /* El signo menos solo va si, redondeado a esos decimales, el valor no es cero: «−0,0 %» no existe. */
  var signo = function (n, d) { return n < 0 && Number(Math.abs(n).toFixed(d)) !== 0 ? F.neg : ''; };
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
    pct: function (n, d) { d = d == null ? 1 : d; return signo(n, d) + plantilla(F.pc, fijo(n, d)); },
    num: function (n, d) { return signo(n, d) + fijo(n, d); },
    /* La lectura del día la escribe el motor: brief.json en español y brief.fr.json / brief.en.json en cada idioma. La página pide siempre el suyo; si no está publicado (404) o no es válido, todo lo que depende de la lectura se retira sin dejar hueco. */
    lectura: { url: "/intel/brief.json", propia: true }
  };
})();
