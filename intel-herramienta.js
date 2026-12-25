/* intel-herramienta.js: la herramienta de reparto por clase de activo de CT Intelligence.
   Fuente: medianoche/intel/herramienta.js. Solo carga en /intelligence/herramienta/.

   Pinta el cuestionario del motor (intel-motor.js, MotorPerfil: preguntas, puntuaciones, límites y pesos,
   probado con 983.040 combinaciones), mantiene la rosca provisional mientras se responde y, al terminar,
   enseña el reparto con los textos de intel-plantillas.js. Las cifras de riesgo del reparto salen de las
   mismas series anuales en euros que la guía «Cinco clases de activo» (intel-series.js), con reequilibrio
   anual: peor año natural y mayor caída desde un máximo, 2000-2025. Nada sale del navegador. */
(function () {
  'use strict';
  const M = window.MotorPerfil, S = window.CT_SERIES, T = window.PlantillasPerfil, CTI = window.CTI, _ = CTI._;
  const raiz = document.getElementById('herr');
  if (!raiz || !M || !S || !T) return;

  /* Del id del motor al id de las series y a los nombres que ve el lector */
  const MAPA = { rentaVariableGlobal: 'rv', inmobiliarioCotizado: 'inm', materiasPrimas: 'mat', rentaFija: 'rf', monetario: 'mon' };
  const ORDEN = ['rentaVariableGlobal', 'inmobiliarioCotizado', 'materiasPrimas', 'rentaFija', 'monetario'];
  const NOMBRE = { rv: _('Renta variable (S&P 500)'), inm: _('Inmobiliario'), mat: _('Materias primas'), rf: _('Renta fija'), mon: _('Monetario') };
  const ICONOS = window.CT_ICONOS || {};
  const PLAZO = { menos2: _('menos de 2 años'), de2a5: _('de 2 a 5 años'), de5a10: _('de 5 a 10 años'), de10a20: _('de 10 a 20 años'), mas20: _('más de 20 años') };
  /* Para «un plazo de …»: con «de» delante en los cinco tramos («de menos de 2 años», «de 2 a 5 años»). */
  const PLAZO_DE = { menos2: _('de menos de 2 años'), de2a5: _('de 2 a 5 años'), de5a10: _('de 5 a 10 años'), de10a20: _('de 10 a 20 años'), mas20: _('de más de 20 años') };
  const ETIQUETA = { horizonte: _('Plazo'), objetivo: _('Objetivo'), emergencia: _('Reserva de gastos'), ahorro: _('Ahorro mensual (se supone entre un 10 % y un 25 %)'), ingresos: _('Ingresos (se supone que varían algo)'), proporcion: _('Parte del patrimonio'), liquidez: _('Necesidad de retirar capital'), reaccion: _('Reacción a una caída'), comportamiento: _('Lo que hizo en una caída'), experiencia: _('Experiencia') };
  const CAPITAL = 100000;
  const CLAVE_GUARDADO = 'ct-intelligence-reparto';

  const $ = (id) => document.getElementById(id);
  /* Punto de millar también en cifras de cuatro dígitos («1.800 €»): el locale es-ES no lo pone hasta cinco. */
  const eur = CTI.eur;
  const pct = CTI.pct;
  const an = (i) => (i ? 1999 + i : 2000);
  /* La parte de crecimiento se lee de los propios pesos, para que la rosca y el texto digan lo mismo que la lista. */
  const crecimientoDe = (pesos) => M.CLASES_CRECIMIENTO.reduce((s, id) => s + (pesos[id] || 0), 0);

  /* ── Rosca y lista de reparto ─────────────────────────────────────────── */
  function pintarDonut(svg, pesos) {
    const crecimiento = crecimientoDe(pesos);
    const C = 2 * Math.PI * 44; let off = 0; let arcos = '';
    ORDEN.forEach((id) => {
      const w = pesos[id] || 0; if (!w) return;
      const l = w / 100 * C;
      arcos += `<circle class="seg" cx="60" cy="60" r="44" stroke="var(--c-${MAPA[id]})" stroke-dasharray="${l.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 60 60)"/>`;
      off += l;
    });
    svg.innerHTML = arcos + `<text class="cen" x="60" y="62" text-anchor="middle">${pct(crecimiento, 0)}</text><text class="cen2" x="60" y="75" text-anchor="middle">${_('DE CRECIMIENTO')}</text>`;
    svg.setAttribute('aria-label', _('Reparto: {c} % en clases de crecimiento y {e} % en clases estables', { c: crecimiento, e: 100 - crecimiento }));
  }
  function pintarReparto(ul, pesos) {
    ul.innerHTML = ORDEN.map((id) => `<li style="--c:var(--c-${MAPA[id]})"><span class="rep-ico">${ICONOS[MAPA[id]] || '<i></i>'}</span>${NOMBRE[MAPA[id]]}<b>${pct(pesos[id] || 0, 0)}</b></li>`).join('');
  }

  /* ── Riesgo histórico del reparto, con las series de la guía (reequilibrio anual) ── */
  function riesgoHistorico(pesos) {
    const r = S.retornosEUR(CAPITAL);
    let v = CAPITAL, pico = v, iPico = 0;
    let peor = { a: null, r: Infinity }, dd = { r: 0, de: 0, a: 0 };
    const rets = [];
    S.ANOS.forEach((a, i) => {
      let ret = 0;
      ORDEN.forEach((id) => { ret += ((pesos[id] || 0) / 100) * r[MAPA[id]][i]; });
      rets.push(ret * 100);
      v *= 1 + ret;
      if (ret * 100 < peor.r) peor = { a: a, r: ret * 100 };
      if (v > pico) { pico = v; iPico = i + 1; }
      const d = (v / pico - 1) * 100;
      if (d < dd.r) dd = { r: d, de: iPico, a: i + 1 };
    });
    /* Rentabilidad anual media compuesta y volatilidad (desviación típica muestral de las rentabilidades
       anuales). La escala 1-7 sigue las bandas de volatilidad del indicador sintético de riesgo de los fondos
       (CESR/10-673: <0,5 · 2 · 5 · 10 · 15 · 25 %), calculada con cierres anuales: orientativa, no es el
       indicador de ningún producto (Carlos, 2-sep 19:09: «como los productos de verdad si es legal»). */
    const n = rets.length, media = rets.reduce((s, x) => s + x, 0) / n;
    const vol = Math.sqrt(rets.reduce((s, x) => s + (x - media) * (x - media), 0) / (n - 1));
    const anual = (Math.pow(v / CAPITAL, 1 / n) - 1) * 100;
    const escala = vol < 0.5 ? 1 : vol < 2 ? 2 : vol < 5 ? 3 : vol < 10 ? 4 : vol < 15 ? 5 : vol < 25 ? 6 : 7;
    return { peor: peor, dd: dd, fin: v, anual: anual, vol: vol, escala: escala, perdidas: rets.filter((x) => x < 0).length, total: n };
  }

  /* ── Estado ───────────────────────────────────────────────────────────── */
  const FIJAS = { ingresos: 'variables', ahorro: 'de10a25' };
  let respuestas = Object.assign({}, FIJAS);
  let paso = 0;
  const PREGUNTAS = M.PREGUNTAS.filter((p) => !(p.id in FIJAS));
  const N = PREGUNTAS.length;
  /* Reparto final tras editarlo a mano (Carlos, 3-sep-2026: además de moverse con el cuestionario, cada
     peso se puede escribir). null mientras no se ha tocado nada: el reparto vigente es el del cuestionario. */
  let pesosEditados = null;

  /* Reparto provisional mientras se responde. Con las tablas del motor, pero solo con lo contestado: cada
     dimensión puntúa por la fracción de puntos conseguidos sobre los posibles de las preguntas ya respondidas,
     así que cada respuesta mueve la rosca (Carlos, 2-sep-2026: «de las preguntas solo una parte afectan al
     piechart y actúa raro»). Los límites duros solo entran cuando su pregunta ya está contestada; el plazo,
     mientras no se conteste, se supone intermedio. El resultado final lo da el motor completo, no esto. */
  function provisional() {
    const fraccion = (tabla) => {
      let obtenidos = 0, posibles = 0;
      Object.keys(tabla).forEach((id) => { if (!(id in FIJAS) && respuestas[id] in tabla[id]) { obtenidos += tabla[id][respuestas[id]]; posibles += Math.max(...Object.values(tabla[id])); } });
      return posibles ? obtenidos / posibles * 100 : null;
    };
    const cap = fraccion(M.PUNTOS_CAPACIDAD), tol = fraccion(M.PUNTOS_TOLERANCIA);
    const base = cap === null && tol === null ? 0 : Math.min(cap === null ? 100 : cap, tol === null ? 100 : tol);
    let indice = M.bandaDePerfil(base);
    M.GATES.forEach((g) => { if (g.aplica(respuestas)) indice = Math.min(indice, g.techo); });
    const r = Object.assign({ horizonte: 'de5a10', emergencia: 'de3a6' }, respuestas);
    return M.redondearA100(M.pesosExactos(indice, r));
  }

  function pintarProvisional() {
    const pesos = provisional();
    pintarDonut($('donut1'), pesos);
    pintarReparto($('reparto1'), pesos);
  }

  /* Las opciones se construyen una vez por pregunta y se actualizan en el sitio: así el foco de teclado no se
     pierde al elegir, y las flechas mueven la selección como en un grupo de radios. */
  function marcarSeleccion() {
    const p = PREGUNTAS[paso];
    $('q-ops').querySelectorAll('.op').forEach((b) => {
      const sel = respuestas[p.id] === b.dataset.codigo;
      b.classList.toggle('sel', sel); b.setAttribute('aria-checked', String(sel)); b.tabIndex = sel || !respuestas[p.id] ? 0 : -1;
    });
    $('btn-sig').disabled = !respuestas[p.id];
  }
  function elegir(codigo) {
    const p = PREGUNTAS[paso];
    respuestas[p.id] = codigo;
    marcarSeleccion(); pintarProvisional();
    $('btn-guardar').querySelector('span').textContent = _('Guardar en este navegador');
  }
  function pintarPregunta() {
    const p = PREGUNTAS[paso];
    $('q-num').textContent = _('Pregunta {n} de {total}', { n: paso + 3, total: N + 2 });
    $('q-dim').textContent = ETIQUETA[p.id];
    $('q-prog').style.width = ((paso + 3) / (N + 2) * 100).toFixed(0) + '%';
    $('q-texto').textContent = p.texto;
    const ops = $('q-ops'); ops.innerHTML = '';
    p.opciones.forEach((o) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'op'; b.setAttribute('role', 'radio'); b.dataset.codigo = o.codigo;
      b.innerHTML = '<i></i><span></span>'; b.querySelector('span').textContent = o.texto;
      b.addEventListener('click', () => elegir(o.codigo));
      ops.appendChild(b);
    });
    const ayuda = $('q-ayuda');
    if (p.ayuda) { ayuda.textContent = p.ayuda; ayuda.hidden = false; } else { ayuda.hidden = true; }
    $('btn-ant').disabled = false;
    $('btn-sig').querySelector('span').textContent = paso === N - 1 ? _('Ver el reparto') : _('Siguiente');
    marcarSeleccion();
  }
  $('q-ops').addEventListener('keydown', (e) => {
    if (['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].indexOf(e.key) < 0) return;
    const botones = [...$('q-ops').querySelectorAll('.op')];
    const i = botones.indexOf(document.activeElement); if (i < 0) return;
    e.preventDefault();
    const j = (i + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : botones.length - 1)) % botones.length;
    botones[j].focus(); elegir(botones[j].dataset.codigo);
  });

  /* ── Resultado ────────────────────────────────────────────────────────── */

  /* Misma lista que pintarReparto, pero con el peso en un <input> en vez de un <b> fijo, y un botón
     de menos y otro de más a cada lado para subir y bajar sin teclear (Carlos, 3-sep-2026: «pon
     símbolo de más y menos para ajustar de forma más cómoda»), un punto porcentual por pulsación.

     La lista se construye UNA sola vez por elemento <ul> y `actualizarValores()` es lo único que se
     llama en cada cambio posterior: repintarla entera con innerHTML -- como hacía la versión
     anterior -- perdía el foco al editar, y con los botones de más/menos cada pulsación habría
     destruido el propio botón recién pulsado (hallazgo de la revisión adversarial del commit
     7501c93, 3-sep-2026).

     El estado vigente nunca se lee de un `pesos` capturado en el cierre del manejador: se pide
     siempre a `obtenerPesos()`, que da el reparto EN ESE INSTANTE. Si se capturara un valor fijo al
     construir la lista, dos cambios rápidos y seguidos -- la rueda del ratón sobre el campo, o
     pulsar los botones deprisa -- reequilibrarían el segundo sobre la base del primero y el total
     dejaría de sumar 100 (mismo hallazgo). */
  let listaReparto = null; // { ul, actualizarValores } una vez construida; se reutiliza siempre

  function pintarRepartoEditable(ul, pesos, obtenerPesos, onCambio) {
    if (listaReparto && listaReparto.ul === ul) { listaReparto.actualizarValores(pesos); return; }

    ul.innerHTML = ORDEN.map((id) => `<li style="--c:var(--c-${MAPA[id]})"><span class="rep-ico">${ICONOS[MAPA[id]] || '<i></i>'}</span>${NOMBRE[MAPA[id]]}<span class="rep-ctrl"><button type="button" class="rep-paso" data-id="${id}" data-paso="-1" aria-label="${_('Bajar un punto el peso de {n}', { n: NOMBRE[MAPA[id]] })}">&#8722;</button><b><input class="rep-input" type="number" inputmode="numeric" min="0" max="100" step="1" value="${pesos[id] || 0}" data-id="${id}" aria-label="${_('Peso de {n}, en por ciento', { n: NOMBRE[MAPA[id]] })}">${_('&nbsp;%')}</b><button type="button" class="rep-paso" data-id="${id}" data-paso="1" aria-label="${_('Subir un punto el peso de {n}', { n: NOMBRE[MAPA[id]] })}">&#43;</button></span></li>`).join('');

    /* Punto único de entrada para cualquier cambio (input o botón): recorta al rango 0-100 y deja
       el campo con ese valor válido SIEMPRE, aunque no haya cambiado nada que reequilibrar -- si no,
       un valor no numérico que se recupera al mismo número que ya había (p.ej. borrar el campo y
       salir) se queda vacío en pantalla, porque `actualizarValores()` solo se llama cuando de
       verdad cambia el reparto. Solo avisa a `onCambio` si el valor final es distinto del vigente. */
    const aplicar = (id, valorPropuesto) => {
      const anterior = obtenerPesos()[id] || 0;
      const v = Math.max(0, Math.min(100, Math.round(valorPropuesto)));
      const inp = ul.querySelector(`.rep-input[data-id="${id}"]`);
      if (inp) inp.value = String(v);
      if (v !== anterior) onCambio(id, v);
    };

    ul.querySelectorAll('.rep-input').forEach((inp) => {
      const confirmar = () => {
        let v = parseFloat(String(inp.value).replace(',', '.'));
        /* No numérico: no hay límite al que corregir, así que se recupera el valor vigente. */
        if (!isFinite(v)) v = obtenerPesos()[inp.dataset.id] || 0;
        aplicar(inp.dataset.id, v);
      };
      inp.addEventListener('change', confirmar);
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } });
    });
    ul.querySelectorAll('.rep-paso').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        aplicar(id, (obtenerPesos()[id] || 0) + Number(btn.dataset.paso));
      });
    });

    listaReparto = {
      ul: ul,
      actualizarValores: (pesosVigentes) => {
        ORDEN.forEach((id) => {
          const v = pesosVigentes[id] || 0;
          const inp = ul.querySelector(`.rep-input[data-id="${id}"]`);
          if (inp) inp.value = String(v);
          const botones = ul.querySelectorAll(`.rep-paso[data-id="${id}"]`);
          botones.forEach((b) => { b.disabled = Number(b.dataset.paso) < 0 ? v <= 0 : v >= 100; });
        });
      }
    };
    listaReparto.actualizarValores(pesos);
  }

  /* Reparte lo que deja libre la clase editada entre las otras cuatro, proporcional al peso que ya tenían
     (si no tenían nada, a partes iguales), con el método del resto mayor para que la suma cuadre siempre
     en 100 exacto — nunca 99 o 101 por redondeo. La cifra escrita se respeta tal cual. */
  function reequilibrar(pesos, idEditado, valor) {
    const otros = ORDEN.filter((id) => id !== idEditado);
    const restante = 100 - valor;
    const nuevos = {}; nuevos[idEditado] = valor;
    if (restante <= 0) { otros.forEach((id) => { nuevos[id] = 0; }); return nuevos; }
    const sumaOtros = otros.reduce((s, id) => s + (pesos[id] || 0), 0);
    const partes = otros.map((id) => ({ id: id, exacto: sumaOtros > 0 ? (pesos[id] || 0) / sumaOtros * restante : restante / otros.length }));
    let asignado = 0;
    partes.forEach((p) => { p.base = Math.floor(p.exacto); p.resto = p.exacto - p.base; asignado += p.base; });
    let sobra = restante - asignado;
    partes.slice().sort((a, b) => b.resto - a.resto).forEach((p, i) => { nuevos[p.id] = p.base + (i < sobra ? 1 : 0); });
    return nuevos;
  }

  /* Fuente única de verdad de lo que se ve ahora mismo en el resultado (rosca, lista editable y
     cifras de riesgo). `aplicarCambioReparto` la lee siempre a través de `pesosVigentes()`, nunca de
     un valor capturado al construir la lista -- ver la nota de `pintarRepartoEditable`. */
  let pesosVista = null;
  function pesosVigentes() { return pesosVista || {}; }
  function aplicarCambioReparto(id, valor) {
    pesosEditados = reequilibrar(pesosVigentes(), id, valor);
    refrescarResultado(pesosEditados);
  }

  /* Inflación media anual del mismo periodo que las series (compuesta), para compararla con lo que rindió el reparto. */
  const inflacionMedia = () => (Math.pow(S.ANOS.reduce((z, a) => z * (1 + S.INFL[a] / 100), 1), 1 / S.ANOS.length) - 1) * 100;
  /* «Qué esperar» y «Qué vigilar» de un reparto: la frase de su perfil (sin ninguna magnitud) y las cifras que la pantalla ya calcula con sus pesos: años en pérdidas, peor año y mayor caída, con su periodo.
     Se elige por el peso de crecimiento que se ve, no por el del cuestionario: si se edita un peso, la frase y las cifras siguen diciendo lo mismo que la lista. */
  function notasDeCifras(pesos, rh) {
    const c = crecimientoDe(pesos), perfil = M.PERFILES.filter((p) => p.crecimiento <= c).pop();
    const tx = T.PERFILES[c === 0 ? 'plazoCorto' : perfil ? perfil.clave : 'defensivo'];
    const v = { desde: S.ANOS[0], hasta: S.ANOS[S.ANOS.length - 1], anual: pct(rh.anual, 1), infl: pct(inflacionMedia(), 1), n: rh.perdidas, total: rh.total, peor: pct(rh.peor.r, Math.abs(rh.peor.r) < 5 ? 1 : 0), anio: rh.peor.a, dd: pct(rh.dd.r, Math.abs(rh.dd.r) < 5 ? 1 : 0) };
    const cifras = rh.perdidas
      ? _('Entre {desde} y {hasta}: rentabilidad media del {anual} al año; años en pérdidas: {n} de {total}; el peor, {peor} ({anio}), y la mayor caída desde un máximo, {dd}.', v)
      : _('Entre {desde} y {hasta}: rentabilidad media del {anual} al año; no hubo ningún año en pérdidas.', v);
    return { esperar: tx.queEsperar + ' ' + cifras, vigilar: _(c === 0 && rh.anual >= inflacionMedia() ? tx.queVigilarSube : tx.queVigilar, v) };
  }
  function pintarNotasDeCifras(pesos, rh) {
    const n = notasDeCifras(pesos, rh);
    [['esperar', n.esperar], ['vigilar', n.vigilar]].forEach((x) => { const el = $('res-notas').querySelector('[data-nota="' + x[0] + '"]'); if (el) el.textContent = x[1]; });
  }

  /* Repinta todo lo que depende solo de los pesos (rosca, lista editable y las cuatro cifras de riesgo
     histórico): se llama al mostrar el resultado y de nuevo cada vez que se edita un peso a mano. Lo que
     depende del cuestionario en sí —el nombre del perfil, el titular, las notas, el desglose— no se toca
     aquí: editar a mano no reclasifica el perfil, solo cambia el reparto y lo que de él se deriva. */
  function refrescarResultado(pesos) {
    pesosVista = pesos;
    window.CT_VISTA = { pesos: pesos, horizonte: respuestas.horizonte };
    pintarDonut($('donut2'), pesos);
    pintarRepartoEditable($('reparto2'), pesos, pesosVigentes, aplicarCambioReparto);
    const crecimiento = crecimientoDe(pesos);
    $('res-texto').textContent = _('{c} % en clases de crecimiento (renta variable del S&P 500, inmobiliario y materias primas) y {e} % en clases estables (renta fija y monetario).', { c: crecimiento, e: 100 - crecimiento });
    const rh = riesgoHistorico(pesos);
    $('kpi-anual').textContent = pct(rh.anual, 1);
    $('kpi-peor').textContent = pct(rh.peor.r, Math.abs(rh.peor.r) < 5 ? 1 : 0);
    $('kpi-peor-l').textContent = rh.peor.r < 0 ? _('Peor año de este reparto, en euros ({a})', { a: rh.peor.a }) : _('Año menos bueno de este reparto, en euros ({a})', { a: rh.peor.a });
    $('kpi-dd').textContent = pct(rh.dd.r, Math.abs(rh.dd.r) < 5 ? 1 : 0);
    $('kpi-dd-l').textContent = rh.dd.r < 0
      ? _('Mayor caída desde un máximo, con cierres anuales ({de} a {a})', { de: an(rh.dd.de), a: an(rh.dd.a) })
      : _('Sin caída entre cierres anuales en el periodo');
    $('kpi-riesgo').innerHTML = `${rh.escala} <small>${_('de 7')}</small>`;
    $('riesgo-escala').innerHTML = [1, 2, 3, 4, 5, 6, 7].map((k) => `<i${k <= rh.escala ? ' class="on"' : ''}></i>`).join('');
    $('kpi-riesgo-l').textContent = _('Escala de riesgo 1 a 7 por volatilidad histórica ({vol} anual), comparable con la de los fondos. Orientativa: no es el indicador de ningún producto', { vol: pct(rh.vol, 1) });
    pintarNotasDeCifras(pesos, rh);
    /* Al final, no al principio: la frase bajo la proyección cita la rentabilidad media que acaba de pintarse arriba. */
    document.dispatchEvent(new Event('ct-reparto'));
    return rh;
  }

  function pintarResultado() {
    const res = M.perfilar(respuestas);
    pesosEditados = null;
    const tx = T.PERFILES[crecimientoDe(res.pesos) === 0 ? 'plazoCorto' : res.perfilFinal.clave];
    const plazo = PLAZO[respuestas.horizonte];

    $('res-perfil').textContent = _('Reparto {perfil} · plazo {plazo}', { perfil: res.perfilFinal.nombre.toLowerCase(), plazo: plazo });
    $('res-titular').textContent = tx.titular;
    $('kpi-anual-l').textContent = _('Rentabilidad anual media de este reparto, del año 2000 a 2025, en euros y sin comisiones');
    const com = res.comisiones;

    /* Cuatro notas, siempre las mismas cuatro para que el bloque quede alineado: qué esperar, qué vigilar,
       qué ha limitado el reparto (plazo, límites duros, contradicción) y una advertencia. */
    const limites = [];
    /* Con menos de 2 años el plazo fija el reparto (todo a monetario): ni la tolerancia ni los demás límites lo mueven, y se dice. */
    const fijaElPlazo = res.limitadoPorPlazo && res.techoPorPlazo === 0;
    if (fijaElPlazo) limites.push(_('El plazo fija el reparto: con menos de 2 años todo el dinero va a monetario, por alta que sea la tolerancia a una caída, porque un dinero que se necesita pronto no tiene tiempo de recuperarse.'));
    else if (res.limitadoPorPlazo) limites.push(_('Con un plazo {plazo}, el peso de crecimiento no pasa del {techo} % por alta que sea la tolerancia a una caída: el dinero que se necesita pronto no tiene tiempo de recuperarse.', { plazo: PLAZO_DE[respuestas.horizonte], techo: res.techoPorPlazo }));
    /* Solo cuentan los límites que bajaron de verdad el reparto: los que quedan por encima del perfil sin límites no limitan nada. */
    if (!fijaElPlazo) res.limitesAplicados.filter((g) => g.techo < res.perfilSinLimites.indice).forEach((g) => limites.push(g.motivo));
    if (res.contradiccion && !fijaElPlazo) limites.push(T.COMUNES.contradiccion);
    /* Quien diría que vendería tras una caída ya ha bajado su tolerancia; si esa puntuación es la que manda (la más baja de las dos), el reparto lo refleja. */
    const venderia = !fijaElPlazo && (respuestas.reaccion === 'vendertodo' || respuestas.reaccion === 'venderparte') && res.tolerancia <= res.capacidad ? ' ' + _('Ha indicado que vendería tras una caída: el reparto ya lo tiene en cuenta.') : '';
    const notas = [
      [_('Qué esperar'), ''],
      [_('Qué vigilar'), ''],
      [_('Qué ha limitado el reparto'), (limites.length ? limites.join(' ') : _('Ninguna respuesta ha puesto techo al reparto: el peso de crecimiento es el que corresponde a la puntuación y a un plazo {plazo}.', { plazo: PLAZO_DE[respuestas.horizonte] })) + venderia],
      [_('Una advertencia'), _('Las caídas de arriba son cifras históricas, no un límite. El futuro puede ser peor.')],
    ];
    $('res-notas').innerHTML = notas.map((n, i) => '<div class="nota"><b></b><span' + (i < 2 ? ' data-nota="' + ['esperar', 'vigilar'][i] + '"' : '') + '></span></div>').join('');
    $('res-notas').querySelectorAll('.nota').forEach((el, i) => { el.querySelector('b').textContent = notas[i][0]; el.querySelector('span').textContent = notas[i][1]; });
    refrescarResultado(res.pesos); // pinta además las cifras de «Qué esperar» y «Qué vigilar» (las notas ya existen)

    /* Desglose: las dos puntuaciones, pregunta a pregunta */
    const fila = (d) => `<li><span>${ETIQUETA[d.pregunta] || d.pregunta}</span><b>${d.puntos}/${d.maximo}</b></li>`;
    $('res-desglose').innerHTML =
      `<p>${T.COMUNES.comoSeCalcula}</p>` +
      `<div class="it-desglose"><div><b>${_('Capacidad {n}/100', { n: res.capacidad })}</b><ul>${res.desgloseCapacidad.map(fila).join('')}</ul></div>` +
      `<div><b>${_('Tolerancia {n}/100', { n: res.tolerancia })}</b><ul>${res.desgloseTolerancia.map(fila).join('')}</ul></div></div>` +
      `<p>${T.COMUNES.porQueElMinimo} ${res.manda === 'capacidad' ? _('En este caso manda la capacidad. Versión del motor {version}.', { version: res.version }) : _('En este caso manda la tolerancia. Versión del motor {version}.', { version: res.version })}</p>` +
      `<p>${_('La escala de riesgo sigue las bandas de volatilidad del indicador sintético de riesgo de los fondos (1: menos del 0,5 % anual; 2: hasta el 2 %; 3: hasta el 5 %; 4: hasta el 10 %; 5: hasta el 15 %; 6: hasta el 25 %; 7: más), calculada con las rentabilidades anuales de este reparto entre el año 2000 y 2025, en euros. Es orientativa: no es el indicador de ningún producto. La diferencia entre una comisión del 2 % anual y otra del 0,2 % sobre {importe} es de {primer} el primer año.', { importe: eur(com.importe), primer: eur(com.primerAno) })}</p>`;

    /* Prompt para los asistentes de IA, con este reparto y sus cifras (intelligence.js rellena los enlaces).
       Se calcula al vuelo, no al pintar el resultado: si se ha editado un peso a mano, el prompt tiene que
       decir el reparto que se ve en pantalla en ese momento, no el que salió del cuestionario. */
    const promptResultado = () => {
      const pesos = pesosEditados || res.pesos;
      const rh = riesgoHistorico(pesos);
      const lineas = ORDEN.map((id) => `- ${NOMBRE[MAPA[id]]}: ${pct(pesos[id] || 0, 0)}`).join('\n');
      const peor = rh.peor.r < 0 ? _('su peor año fue {a}, con {r},', { a: rh.peor.a, r: pct(rh.peor.r, 1) }) : _('no tuvo ningún año en pérdidas');
      return _('He usado la herramienta de reparto de cartera de CT Intelligence (https://www.ctadvisory.es/#planificacion), material educativo de CT Advisory. Con diez preguntas sobre plazo, situación y tolerancia al riesgo devuelve un reparto orientativo por clase de activo, sin nombrar productos ni entidades.') + '\n\n' + (window.CT_APORTE ? window.CT_APORTE() : '') + _('Mi resultado: reparto {perfil}, plazo {plazo}.', { perfil: res.perfil.nombre.toLowerCase(), plazo: plazo }) + '\n' + lineas + '\n' + _('Según las series históricas del año 2000 a 2025 en euros, este reparto rindió un {anual} anual de media, {peor} y la mayor caída entre dos cierres anuales fue {dd}. En la escala de riesgo 1 a 7 de los fondos, por volatilidad histórica, queda en {escala}. La diferencia entre una comisión del 2 % anual y otra del 0,2 % sobre {importe} es de {primer} el primer año.', { anual: pct(rh.anual, 1), peor: peor, dd: pct(rh.dd.r, 1), escala: rh.escala, importe: eur(com.importe), primer: eur(com.primerAno) }) + '\n' + _('Cómo se calcula: dos puntuaciones de 0 a 100, situación {cap} y tolerancia al riesgo {tol}; se toma la más baja.', { cap: res.capacidad, tol: res.tolerancia }) + '\n\n' + _('Explica con claridad, en español y para alguien sin formación financiera, qué significa este reparto, y después pregúntame qué duda tengo.');
    };
    (window.CT_IA_COLA = window.CT_IA_COLA || []).push(['resultado', promptResultado]);

    $('resultado').hidden = false;
    return res;
  }

  /* ── Guardar en este navegador y empezar de nuevo ─────────────────────── */
  function guardar() {
    try {
      localStorage.setItem(CLAVE_GUARDADO, JSON.stringify({ respuestas: respuestas, version: M.VERSION, fecha: new Date().toISOString() }));
      $('btn-guardar').querySelector('span').textContent = _('Guardado en este navegador');
    } catch (e) { $('btn-guardar').querySelector('span').textContent = _('No se ha podido guardar en este navegador'); }
  }
  /* Solo se recupera un guardado de esta misma versión del motor: con otra, las respuestas podrían no
     significar lo mismo. */
  function recuperar() {
    try {
      const g = JSON.parse(localStorage.getItem(CLAVE_GUARDADO) || 'null');
      if (g && g.respuestas && g.version === M.VERSION && M.validar(g.respuestas).ok) return g;
      if (g) localStorage.removeItem(CLAVE_GUARDADO);
    } catch (e) { /* sin guardado o navegador sin almacenamiento */ }
    return null;
  }
  function reiniciar() {
    respuestas = Object.assign({}, FIJAS); paso = 0; pesosEditados = null;
    try { localStorage.removeItem(CLAVE_GUARDADO); } catch (e) { /* nada */ }
    $('resultado').hidden = true;
    $('btn-guardar').querySelector('span').textContent = _('Guardar en este navegador');
    pintarPregunta(); pintarProvisional();
    raiz.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  $('btn-ant').addEventListener('click', () => { if (paso > 0) { paso--; pintarPregunta(); } else document.dispatchEvent(new Event('ct-atras')); });
  $('btn-sig').addEventListener('click', () => {
    const p = PREGUNTAS[paso]; if (!respuestas[p.id]) return;
    if (paso < N - 1) { paso++; pintarPregunta(); return; }
    pintarResultado();
    $('resultado').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('btn-guardar').addEventListener('click', guardar);
  $('btn-reiniciar').addEventListener('click', reiniciar);

  /* Con un reparto guardado: el cuestionario arranca en la primera pregunta con las respuestas marcadas, para
     poder revisarlas, y el resultado ya está pintado debajo. */
  const guardado = recuperar();
  if (guardado) {
    respuestas = guardado.respuestas; paso = 0;
    pintarPregunta(); pintarProvisional(); pintarResultado();
    $('btn-guardar').querySelector('span').textContent = _('Guardado en este navegador');
  } else { pintarPregunta(); pintarProvisional(); }
})();
