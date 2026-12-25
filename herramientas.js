/* Generado por sitio/construir.js a partir de sitio/cliente/ y sitio/motor/. No se edita aquí. */
/* Las tres herramientas de «Servicios»: valor de una empresa, horas que puede liberar un sistema y reparto del dinero.
   Todo se calcula en el navegador: las cifras y las respuestas no se envían a ningún sitio.
   Los textos y el formato de las cifras salen del diccionario del idioma de la página (sitio/textos/herr-*.js): este código no lleva ningún texto visible. */
(function () {
  'use strict';
  function crearT(D) {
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
}
  var H = crearT({"fmt":{"mil":".","dec":",","neg":"−","eur":"{n} €","m":"{n} M€","k":"{n} mil €","kc":"{n} mil","pc":"{n} %","y":" y ","local":"es-ES"},"fuente":"Capittal, 1 de julio de 2026","areas":{"cap":"Captar clientes","ven":"Ventas y atención","adm":"Administración","dir":"Dirección y finanzas","alm":"Compras y almacén","ope":"Operaciones","per":"Personal","cum":"Normativa y calidad"},"programas":{"comunes":["Excel y correo","SAP","Sage","Business Central (Navision)","Odoo","Holded","a3","Factusol"],"sector":{"distribucion":["Shopify o WooCommerce"],"construccion_instalaciones":["Presto"],"industria":["ManWinWin"],"b2b_recurrente":["HubSpot"],"servicios_profesionales":["HubSpot"],"software_tecnologia":["HubSpot","Jira"]},"otro":"Otro programa o uno a medida","ninguno":"Ninguno: papel o WhatsApp"},"c":{"contacto":{"enviando":"Enviando su contacto…","recibidoMensaje":"He recibido su mensaje. Le responderé personalmente.","recibido":"He recibido su contacto.","error":"Su contacto no me ha llegado. Puede escribirme a carlos@ctadvisory.es."},"menos":"Menos: {nombre}","mas":"Más: {nombre}","areas":"Áreas","pregunta":"Pregunta {n} de {total}","confirmaUna":"Confirme la cifra","confirmaVarias":"Confirme cada cifra","sinConfirmar":"sin confirmar"},"v":{"campos":{"ventas":"Facturación","margen":"Margen EBITDA","deuda":"Deuda financiera","caja":"Caja disponible","local":"Inmuebles de la actividad","otros":"Otros activos"},"cas":{"negocio":"Negocio","activos":"Activos","deuda":"Deuda","caja":"Caja","socios":"Para los socios","pagar":"A pagar","cajaNeta":"Caja neta","deudaNeta":"Deuda neta"},"factores":{"crece":["Evolución de las ventas","Las ventas crecen.","Las ventas se mantienen o crecen poco.","Las ventas descienden. Un comprador pedirá una explicación."],"solo":["Dependencia del propietario","La empresa puede funcionar sin su propietario.","Las decisiones importantes pasan por el propietario.","La gestión diaria depende del propietario.","Funciona unas semanas sin su propietario, con alguna consulta."],"cliente":["Peso del mayor cliente","La cartera de clientes está diversificada.","El mayor cliente es relevante, sin ser decisivo.","Las cuentas dependen de ese cliente."],"repite":["Ingresos que se repiten","La mayor parte se repite cada año.","En torno a la mitad se repite cada año.","Buena parte de las ventas debe renovarse cada año."]},"cuantos":["","Un factor","Dos factores","Tres factores","Cuatro factores"],"resta":{"ninguno":"Los cuatro factores son favorables","empresaUno":"{cuantos} le resta hasta {total}","empresaVarios":"{cuantos} le restan hasta {total}","compra":"{cuantos} para negociar el precio, hasta {total}"},"hasta":"hasta {importe}","favorable":"Favorable","veces":"{n} veces el EBITDA","obj":{"titulo":"Su objetivo","compraTitulo":"Su compra","compra":["Conviene revisar las cuentas antes de acordar un precio.","El siguiente paso es un dossier de decisión, con rango de valor.","El siguiente paso es un mapa de candidatas, con una ficha anónima de cada una."],"empresa":{"informe":"Un informe de valoración completo puede presentarse a un comprador, un socio o un banco.","cuaderno":"El siguiente paso es el cuaderno de venta, el documento que presenta su empresa a compradores o inversores.","banco":"El valor sirve de referencia ante el banco o un socio. El siguiente paso es preparar las cuentas y el destino de la financiación.","negociarHay":"La deuda neta equivale a {veces}. Es el punto de partida para negociar plazos e importes con los bancos.","negociarSupera":"La deuda neta supera lo que paga el sector por todo el EBITDA ({max} veces como máximo): el beneficio no la sostiene. Es el punto de partida para negociar plazos e importes con los bancos.","negociarNo":"La caja cubre toda la deuda bancaria: antes de negociar conviene revisar los vencimientos.","gestion":"Un informe mensual con las cifras explicadas, las desviaciones sobre lo previsto y las decisiones pendientes."}},"activos":{"titulo":"Activos","local":"Incluye {activos} en activos, a valor de mercado. Para no contar dos veces el local, del EBITDA se descuenta un alquiler estimado de {alquiler} al año.","ajenos":"Incluye {activos} en activos ajenos a la actividad, a valor de mercado y antes de los impuestos de una posible venta."},"negocio":{"titulo":"Negocio","sinAlquiler":"El resultado no cubre un alquiler de mercado: el valor está en los activos."},"plazo":{"empresa":["Con menos de un año, lo primero es ordenar las cuentas y elegir un solo factor.","Uno o dos años permiten corregir lo que más resta y reflejarlo en las cuentas.","Con ese plazo puede trabajarse todo lo que hoy resta valor.","Sin fecha fija, esta cifra sirve de punto de partida para medir cada mejora."],"compra":["Con menos de un año, conviene pedir las cuentas cuanto antes.","Uno o dos años permiten comparar varias compañías antes de elegir.","Con ese plazo puede esperarse a la compañía adecuada.","Sin fecha fija, esta cifra sirve de referencia para comparar."]},"chica":"Con este tamaño, el valor depende sobre todo de quién dirige el negocio.","falta":["qué comprador pagaría más, cómo se defiende la cifra y qué conviene corregir antes","qué comprador pagaría más, cómo se defiende la cifra y qué conviene corregir antes","cuánta deuda admite su empresa, qué pedirá el banco y qué conviene corregir antes","qué calendario de pagos puede cumplir, qué documentación pedirá cada banco y qué conviene corregir antes","qué genera el margen, qué se desvía de lo previsto y qué conviene corregir antes"],"rango":"{min} a {max}","titulo":{"empresa":"Valor orientativo de su empresa","compraBusca":"Valor orientativo de una empresa como la que busca","compra":"Valor orientativo de la empresa"},"perfil":"{sector} · EBITDA {ebitda}","perfilAlquiler":" · {neto} tras el alquiler","neto":{"m":"{min} a {max} M€","mUno":"{n} M€","k":"{min} a {max} mil €","kUno":"{n} mil €","deudaSupera":{"empresa":"La deuda supera el valor estimado: conviene reestructurarla antes de una venta","compra":"La deuda supera el valor estimado: es lo primero que debe negociarse"},"conActivos":{"empresa":"Para los socios, con los activos, tras deuda y caja y antes de impuestos","compra":"Por las participaciones, con los activos, tras deuda y caja"},"sinActivos":{"empresa":"Para los socios, tras deuda y caja y antes de impuestos","compra":"Por las participaciones, tras deuda y caja"}},"punto":{"sin":"Sin efecto mientras el resultado no cubra el alquiler","por":"Por cada punto más de margen"},"multiplo":"{n} ×","mult":{"sin":"Múltiplo del sector, sin efecto: el resultado no cubre el alquiler","veces":"Veces {base}. Para {sector} y ese tamaño, entre {min} y {max}","baseAlquiler":"el EBITDA tras el alquiler","baseEbitda":"EBITDA","sectorDirecto":"ese sector","sectorSimilar":"un sector similar"},"notas":{"plazo":"Su plazo","advertencia":"Una advertencia"},"adv":{"base":"Estimación, no valoración ni tasación. Corresponde al 100 % de la empresa y no incluye inversiones pendientes.","compra":"Rango de referencia para el perfil descrito: el precio de una empresa concreta sale de su análisis."},"sig":{"compraBusca":"Qué empresas encajan, cómo se financia la compra y cuál es el máximo razonable.","compra":"Qué calidad tienen las cuentas, qué riesgos afectan al precio y cuál es el máximo razonable."},"como":{"base":"El EBITDA es el beneficio antes de amortizaciones, intereses e impuestos: facturación por margen. Se multiplica por un múltiplo del sector, con un 20 % arriba y abajo. Múltiplos: {fuente}. La evolución de las ventas, la dependencia, el mayor cliente y los ingresos que se repiten mueven ese múltiplo dentro del rango del sector; cuánto pesa cada uno es un criterio de CT Advisory. «Hasta» es la diferencia con la mejor respuesta posible.","sinMultiplo":"Este sector no tiene múltiplo publicado: se usa el más cercano, distribución especializada.","descuento":"Por debajo de un millón de EBITDA se resta un punto; también es un criterio de CT Advisory.","alquiler":"Los inmuebles de la actividad se suman a valor de mercado y se descuenta un alquiler del {pct} % de ese valor al año, un criterio de CT Advisory.","activos":"Los activos se suman sin descontar los impuestos ni los costes de una venta.","cierre":"El múltiplo ya incluye la maquinaria y las existencias."},"ia":{"prompt":"He usado la calculadora de valor de empresa de CT Advisory. Sector: {sector}. Facturación: {ventas}. Margen EBITDA: {margen}. Deuda financiera: {deuda}. Caja disponible: {caja}. Inmuebles de la actividad: {local}. Otros activos: {otros} (los activos están incluidos en el valor). Resultado: {resultado} antes de deuda y caja, con un múltiplo de {veces} veces EBITDA. {cierre}","entre":"entre {min} y {max}","sinNegocio":"El negocio no cubre un alquiler de mercado: el valor está en los activos. Explíqueme qué significa.","conNegocio":"{resta}. Explíqueme qué significa y qué factores suben o bajan ese valor."},"q":{"buscaGenerica":"Indique cómo es la empresa que busca.","objetivo":{"dim":"Objetivo","t":{"empresa":"¿Qué objetivo tiene para su empresa?","compra":"¿En qué punto se encuentra la compra?"},"ops":{"empresa":["Conocer su valor","Vender o dar entrada a un socio","Obtener financiación","Reestructurar la deuda","Mejorar la gestión financiera"],"compra":["En conversaciones con el propietario","Con una candidata identificada","En búsqueda"]}},"sector":{"dim":"Sector","t":{"empresa":"¿Cuál es la actividad de su empresa?","compra":"¿Cuál es la actividad de la empresa?"},"ayudaBusca":"Indique el sector que busca."},"ventas":{"dim":"Tamaño","t":"¿Cuál es la facturación anual?","ayudaBusca":"Indique el tamaño que busca.","ayuda":"Basta una cifra aproximada, la del último cierre."},"margen":{"dim":"Rentabilidad","t":"¿Qué margen EBITDA tiene?","tramo":"A partir de 1 M€ de resultado anual el mercado paga un múltiplo mayor: cerca de esa cifra, el rango cambia de tramo.","base":"{n} € de cada 100 facturados, antes de amortizaciones, intereses e impuestos.","busca":"Indique cómo es la empresa que busca.","perdidas":"Con pérdidas, un múltiplo no mide el valor de la empresa. Indique el margen de un año normal o reserve una llamada.","alto":"Es un margen poco habitual en ese sector. Compruebe que es el EBITDA: beneficio antes de amortizaciones, intereses e impuestos.","sociedades":"Con varias sociedades, responda por la que se vende.","usted":"usted","elPropietario":"el propietario","sueldo":"Descuente un sueldo de mercado para {quien}. Si el local es suyo y no de la empresa, descuente también lo que falte para pagar un alquiler de mercado."},"crece":{"dim":"Ventas","t":"¿Cómo han evolucionado las ventas en los tres últimos años?","ops":["Han crecido más de un 15 % al año","Han crecido entre un 5 % y un 15 % al año","Se han mantenido o han crecido menos de un 5 % al año","Han bajado, hasta un 10 % en total","Han bajado más de un 10 % en total"]},"deuda":{"dim":"Deuda y activos","t":"¿Qué deuda, caja y activos tiene la empresa?","ayuda":"Activos a valor de mercado, solo los de esta empresa. Si el local es suyo y no de la empresa, no lo incluya: va en el margen. En la deuda, incluya leasing y préstamos de socios; en la caja, solo la que no necesita para funcionar.","otros":"Otros activos: pisos, terrenos, inversiones"},"solo":{"dim":"Equipo","t":{"empresa":"Si usted se ausentara, ¿cómo funcionaría la empresa?","compra":"Si el propietario se ausentara, ¿cómo funcionaría la empresa?"},"ops":["Con normalidad, durante meses","Bien durante unas semanas, con alguna consulta","Unos días; las decisiones importantes esperarían","Con dificultad, también con los clientes principales","Hoy sería difícil que funcionara"]},"cliente":{"dim":"Clientes","t":"¿Qué parte de las ventas corresponde al mayor cliente?","ops":["Menos del 10 %","Entre el 10 % y el 20 %","Entre el 20 % y el 35 %","Entre el 35 % y el 50 %","Más del 50 %"]},"repite":{"dim":"Ingresos","t":"¿Qué parte de los ingresos se repite cada año?","ayuda":"Por contrato, o por clientes que compran de forma habitual.","ops":["Más del 80 %","Entre el 60 % y el 80 %","Entre el 40 % y el 60 %","Entre el 20 % y el 40 %","Menos del 20 %"]},"cuando":{"dim":"Plazo","empresa":["¿Cuándo prevé usar esta cifra?","¿Qué plazo se ha marcado para vender o dar entrada a un socio?","¿Qué plazo se ha marcado para obtener la financiación?","¿Qué plazo se ha marcado para reestructurar la deuda?","¿Qué plazo se ha marcado para mejorar la gestión financiera?"],"defecto":"¿Qué plazo se ha marcado?","compra":"¿En qué plazo prevé comprar?","ops":["En menos de un año","En uno o dos años","En tres años o más","Sin fecha todavía"]}}},"h":{"hora":{"uno":"{n} hora","otras":"{n} horas"},"jornada":{"uno":"{n} jornada","otras":"{n} jornadas"},"minuto":{"uno":"{n} minuto","otros":"{n} minutos"},"datos":[["Se introducen de nuevo, a mano","Cada dato se registraría una sola vez."],["Mediante ficheros que se exportan e importan","El intercambio de ficheros es de lo primero que se automatiza."],["Por conexión entre algunos programas","Se mantiene lo que ya funciona y se completa lo que falta."],["En papel o en PDF","Hay un paso previo: convertir esos documentos en datos."]],"meta":[["Crecer sin ampliar la plantilla","Equivale a {jornadas} al mes para atender más trabajo con el mismo equipo."],["Dedicar más tiempo a los clientes","Equivale a {jornadas} al mes para dedicar a los clientes."],["Reducir errores y retrasos","El sistema contrasta cada documento con el pedido y con el anterior; las diferencias llegan a una persona antes que al cliente."],["Tener las cifras a tiempo","Las cifras se actualizan al registrar cada dato, sin esperar al cierre."],["Reducir costes","Equivale a {anual} al año, antes del coste de construir y mantener el sistema."]],"punto":["Se empieza por una sola tarea, sin cambiar de programas, y su equipo la aprueba antes de continuar.","El paso siguiente es un sistema conectado con sus programas y con control sobre los datos que se comparten.","Se parte de lo que ya funciona. Este cálculo recoge solo las tareas que siguen siendo manuales.","Primero se revisa por qué no funcionó. Después, una sola tarea, medida con datos reales."],"excelCorreo":["Excel","el correo"],"suyo":"sus programas","datosSector":{"sanidad":"datos de pacientes","servicios_profesionales":"datos de clientes sujetos a secreto profesional"},"datosDefecto":"datos de clientes o de plantilla","prog":{"ninguno":"El primer paso es recibir los pedidos y las facturas en formato digital.","permite":"{lista} permite conectarse o intercambiar ficheros, según la versión.","permiten":"{lista} permiten conectarse o intercambiar ficheros, según la versión.","comprueba":"Cómo se conecta con {lista} es lo primero que se comprueba.","otro":"su otro programa"},"cierre":{"sinAhorro":"Por debajo de {min} horas al mes, el ahorro no compensa el coste de construir un sistema.","tituloSi":"Siguiente paso: la puesta en marcha","tituloNo":"Siguiente paso: revisar otras tareas","texto":"«{tarea}» puede liberar hasta {horas} al mes. Queda por determinar el coste, el plazo de recuperación y la integración con {suyo}.","textoNo":"En la llamada puede analizarse si un sistema resulta rentable en otras tareas."},"titulo":{"empresa":"Horas que su equipo podría recuperar","compra":"Horas que su participada podría recuperar"},"noRentable":"Hoy un sistema no resulta rentable","alMes":"{horas} al mes","diasPie":"Cada cuadro, una jornada de {horas} horas que su equipo recupera al mes.","comentario":"Lo que ha escrito en su comentario no entra en esta cifra; lo vemos en la llamada.","unidadMes":"{unidad} al mes","menos":"Menos {unidad}","mas":"Más {unidad}","eurAnio":"Al año, a {coste} la hora","masProgramas":"{primero} y {n} más","notas":{"empezar":"Por dónde empezar","programas":"Sus programas","datos":"Sus datos","objetivo":"Su objetivo","partida":"Su punto de partida","advertencia":"Una advertencia"},"adv":"Es una estimación. Se comprueba con un mes de datos reales, y una persona de su equipo aprueba siempre. Si intervienen {datos}, antes se decide dónde se guardan y quién los ve.","como":{"tarea":"{titulo}: {volumen} {unidad} por {minutos} de ahorro en {cada}","cierre":"Los minutos son una suposición de CT Advisory. Tope: {tarea} horas por tarea y {mes} en total, un criterio prudente de CT Advisory, no el dato de una encuesta.","tope":"El cálculo tiene un tope de {tarea} horas por tarea y {mes} en total, y aquí se ha aplicado."},"ia":{"prompt":"He usado la calculadora de horas de CT Advisory. Sector: {sector}. Tareas manuales: {tareas}. Programas: {programas}. Resultado: {horas} al mes, {anual} al año. Explíqueme qué necesito tener preparado para automatizar la primera tarea.","tarea":"{titulo} ({volumen} {unidad} al mes)"},"rotulo":"{titulo} · {unidad}","k":{"jornadas":"Jornadas al mes","primera":"La tarea que más horas libera","programas":"Programas por integrar"},"q":{"sector":{"dim":"Sector","t":{"empresa":"¿Cuál es la actividad de su empresa?","compra":"¿Cuál es la actividad de su participada?"},"ayuda":{"compra":"Responda por una participada. Puede repetirlo con las demás."}},"equipo":{"dim":"Equipo","t":"¿Cuántas personas forman el equipo?","ops":["Menos de 10","De 10 a 49","50 o más"]},"areas":{"dim":"Áreas","t":"¿En qué áreas hay más trabajo manual?","ayuda":"Elija hasta tres."},"tareas":{"dim":"Tareas","t":"¿Qué tareas se realizan hoy de forma manual?","ayuda":"Elija hasta cinco. Si falta la suya, podrá escribirla al final."},"vol":{"dim":"Volumen","t":"¿Con qué volumen mensual?","ayuda":"Cifras estimadas para una empresa de ese tamaño. Ajústelas a las suyas."},"programas":{"dim":"Programas","t":"¿Con qué programas trabajan?","ayuda":"Elija hasta cuatro."},"datos":{"dim":"Datos","t":"¿Cómo llegan los datos a sus programas?"},"coste":{"dim":"Coste","t":"¿Qué coste tiene una hora de ese trabajo?","ayuda":"Salario y cotizaciones. Si no dispone del dato, mantenga 20 €.","barra":"Coste por hora"},"meta":{"dim":"Objetivo","t":"¿Qué quiere conseguir con esas horas?"},"uso":{"dim":"Experiencia con IA","t":{"empresa":"¿Qué uso hace hoy su empresa de la inteligencia artificial?","compra":"¿Qué uso hace hoy su participada de la inteligencia artificial?"},"ops":["Ninguno todavía","Uso individual, con herramientas como ChatGPT","Ya hay tareas automatizadas","Un proyecto anterior no dio resultado"]}}},"d":{"proy":{"base":"Con costes del 0,2 %, descontada la inflación, {propio} equivalen a unos {hoy} de hoy. Con costes del 2 %, el resultado es {costes} menor en diez años.","uno":"Al cabo de un año, con costes del 0,2 % serían {propio} y con costes del 2 %, {banco}: la diferencia es de {costes}.","corto":"Su plazo es más corto: {plazo} serían {propio} con costes del 0,2 % y {banco} con costes del 2 %.","nota":"La proyección no usa el {x}: repite diez años con la serie real de cada década desde 2000 y promedia los resultados.","notaUno":"La proyección no usa el {x}: repite un año con la serie real de cada año desde 2000 y promedia los resultados.","plazoVarios":"a los {n} años"},"alMes":"{importe} al mes","hoy":"{importe} hoy","cadaMes":"{importe} cada mes","pie":{"ejemplo":"Ejemplo con {importes}, sin intereses y con la inflación de los diez últimos años.","ilustracion":"Ilustración con {importes}, sin intereses y con la inflación de los diez últimos años."},"metas":{"hipoteca":{"opcion":"Una hipoteca u otras deudas","nombre":"la hipoteca y las deudas","analiza":"cómo encajan sus deudas con su inversión"},"vivienda":{"opcion":"La compra de una vivienda","nombre":"la compra de una vivienda"},"hijos":{"opcion":"Los estudios de los hijos","nombre":"los estudios de los hijos"},"jubilacion":{"opcion":"La jubilación","nombre":"la jubilación"},"inmuebles":{"opcion":"Inmuebles en propiedad","nombre":"sus inmuebles","analiza":"qué peso tienen sus inmuebles en el conjunto","fuera":"sus inmuebles","fueraPlural":true},"sociedad":{"opcion":"Capital en una sociedad propia","nombre":"el capital de su sociedad","analiza":"qué capital mantener en la sociedad y cuál en su patrimonio personal","fuera":"su sociedad"},"negocio":{"opcion":"Un negocio propio","nombre":"su negocio"},"nada":{"opcion":"Ninguno de estos, por ahora","nombre":""}},"fuera":{"forma":"{sujeto} no forma parte de este reparto.","forman":"{sujeto} no forman parte de este reparto."},"concreta":"el capital necesario, el plazo y el ahorro","sig":{"aparte":"Analiza también {lista}.","analiza":"El plan personal analiza {lista}.","determina":"El plan personal determina {concreta}.","uno":"El plan personal determina si este capital es suficiente para {fin} y concreta {concreta}.","varios":"El plan personal determina si este capital es suficiente para {fines}. Concreta {concreta}."},"sigPlan":"Con la media de las décadas desde 2000 y costes del 0,2 %, el resultado sería de {importe}. {frase}","sigPlanUno":"Con la media de los años desde 2000 y costes del 0,2 %, al cabo de un año el resultado sería de {importe}. {frase}","aporte":{"cabecera":"Capital que quiero invertir: {importes}.","hoy":"{importe} disponibles hoy","mes":"{importe} cada mes","contemplar":"El plan debe contemplar {metas}."},"clases":{"rentaVariableGlobal":"Renta variable (S&P 500)","inmobiliarioCotizado":"Inmobiliario","materiasPrimas":"Materias primas","rentaFija":"Renta fija","monetario":"Monetario"},"q":{"origen":{"dim":"Su capital","t":"¿Qué capital quiere invertir?","ops":["Aportación mensual","Capital disponible","Ambos"],"inicial":"Capital disponible","mensual":"Aportación mensual"},"metas":{"dim":"Su plan","t":"¿Qué debe contemplar su plan?","ayuda":"Elija hasta tres."}}},"doc":{"pendientes":"Cuestiones pendientes","valor":{"catEmpresa":"Su empresa, en cifras","catCompra":"Su compra, en cifras","negocio":"Negocio, valor central","activos":"Más activos","deuda":"Menos deuda financiera","caja":"Más caja disponible","sub":"{sector} · {ventas} de facturación · {margen} de margen EBITDA","pasoEmpresa":"Del valor de la empresa al importe para los socios","pasoCompra":"Del valor de la empresa al importe a pagar","efecto":"Efecto de un cambio en el margen","cabTabla":["Margen EBITDA","Valor de la empresa"],"nota":"Estimación, no valoración ni tasación: parte de los datos indicados en la web, sin revisión de cuentas. Corresponde al 100 % de la empresa y no incluye inversiones pendientes.","notaFuente":"Múltiplos: {fuente}. El peso de cada factor es un criterio de CT Advisory. «Hasta» es la diferencia con la mejor respuesta posible.","notaFuenteDescuento":"Múltiplos: {fuente}. El peso de cada factor y el punto que se resta por debajo de un millón de EBITDA son criterios de CT Advisory. «Hasta» es la diferencia con la mejor respuesta posible."},"horas":{"cat":"Optimización de procesos","equipo":["menos de 10 personas","de 10 a 49 personas","50 personas o más"],"sub":"{sector} · {equipo}","con":" · con {programas}","kJornadas":"Jornadas de una persona, cada mes","porTarea":"Horas por tarea","h":"{n} h","detalle":"Detalle del cálculo","cabTabla":["Tarea","Al mes","Ahorro en cada una","Horas"],"min":"{n} min","nota":"Estimación. Los volúmenes son los indicados en la web; los minutos de ahorro son una suposición de CT Advisory y se comprueban antes de construir nada. Tope: {tarea} horas por tarea y {mes} en total."},"reparto":{"cat":"Planificación financiera","titulo":"El reparto que resulta de sus respuestas","cifra":"{n} % en clases de crecimiento","peso":"Peso de cada clase de activo","pct":"{n} %","proyeccion":"Proyección a diez años con la media de las décadas desde 2000, con {importes}","proyeccionUno":"Proyección a un año con la media de los años desde 2000, con {importes}","aportado":"Total aportado","banco":"Con costes del 2 %","propio":"Con costes del 0,2 %","nota":"Simulación con datos históricos, en euros, sin impuestos y con los costes indicados. La renta variable sigue el S&P 500 con dividendos: las 500 mayores empresas de EE. UU., el 64,7 % del índice mundial MSCI ACWI a 30 de noviembre de 2026. Inmobiliario y renta fija, también con datos de EE. UU. La rentabilidad pasada no garantiza la futura. Uso educativo: no es asesoramiento ni una recomendación de inversión, y no nombra ningún producto ni entidad. CT Advisory no está inscrita en la CNMV."}}}), T = H.T, miles = H.miles, eur = H.eur, eurV = H.eurV, decM = H.decM, dec = H.dec, corto = H.corto, cortoM = H.cortoM, pc = H.pc, juntar = H.juntar;
  var CLASE = {"rentaVariableGlobal":"rv","inmobiliarioCotizado":"inm","materiasPrimas":"mat","rentaFija":"rf","monetario":"mon"}, COSTE = {"banco":0.02,"propio":0.002}, FACTORES = {"crece":{"peso":0.2,"p":[2,1,0,-1,-2]},"solo":{"peso":0.3,"p":[2,1,0,-1,-2]},"cliente":{"peso":0.25,"p":[1,0,-1,-1.5,-2]},"repite":{"peso":0.25,"p":[2,1,0,-1,-2]}};
function unAno(saldo, mensual, r) { return saldo * (1 + r) + 12 * mensual * (1 + r / 2); }
function parado(S, x) {
  var precios = 1;
  return S.ANOS.slice(-10).map(function (a, i) { precios *= 1 + S.INFL[a] / 100; var hay = x.inicial + 12 * x.mensual * (i + 1); return { hay: hay, compra: hay / precios }; });
}
function anualDe(S, pesos) {
  var r = S.retornosEUR(100000);
  return S.ANOS.map(function (a, i) { return Object.keys(CLASE).reduce(function (s, k) { return s + (pesos[k] || 0) / 100 * r[CLASE[k]][i]; }, 0); });
}
function proyeccion(S, x, pesos) {
  var n = S.ANOS.length - 9, anual = anualDe(S, pesos);
  var media = function (c) {
    var m = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    for (var s = 0; s < n; s++) { var v = [x.inicial]; for (var j = 0; j < 10; j++) v.push(unAno(v[j], x.mensual, anual[s + j] - c)); for (var k = 0; k <= 10; k++) m[k] += v[k] / n; }
    return m;
  };
  var precios = 0;
  for (var s = 0; s < n; s++) precios += S.ANOS.slice(s, s + 10).reduce(function (z, a) { return z * (1 + S.INFL[a] / 100); }, 1) / n;
  var propio = media(COSTE.propio), banco = media(COSTE.banco);
  return { decadas: n, de: S.ANOS[0], a: S.ANOS[S.ANOS.length - 1], aportado: propio.map(function (z, i) { return x.inicial + 12 * x.mensual * i; }), propio: propio, banco: banco, hoy: propio[10] / precios };
}
function proyeccionUno(S, x, pesos) {
  var anual = anualDe(S, pesos);
  var media = function (c) { return anual.reduce(function (s, r) { return s + unAno(x.inicial, x.mensual, r - c); }, 0) / anual.length; };
  return { anos: anual.length, de: S.ANOS[0], a: S.ANOS[S.ANOS.length - 1], aportado: x.inicial + 12 * x.mensual, propio: media(COSTE.propio), banco: media(COSTE.banco) };
}
function ajustarMultiplo(m, x) {
  var mitad = (m.max - m.min) / 2, central = m.central, resta = [];
  Object.keys(FACTORES).forEach(function (k) {
    if (x[k] === null || x[k] === undefined) return;
    var f = FACTORES[k], s = f.p[x[k]];
    central += mitad * f.peso * s / 2;
    resta.push({ id: k, puntos: s, veces: s >= 1 ? 0 : mitad * f.peso * (f.p[0] - s) / 2 });
  });
  return { central: central, resta: resta };
}
var DATOS = {"_meta":{"descuento_pyme":{"ebitda_menor_de_eur":1000000,"puntos_de_multiplo":1}},"familias":{"software_tecnologia":{"nombre":"software y tecnología","min":6,"max":10,"directo":true},"sanidad":{"nombre":"sanidad","min":6,"max":10,"directo":true},"servicios_profesionales":{"nombre":"servicios profesionales","min":5,"max":8,"directo":true},"b2b_recurrente":{"nombre":"servicios a empresas con ingresos recurrentes","min":4.5,"max":7,"directo":true},"distribucion":{"nombre":"distribución","min":4,"max":6,"directo":true},"industria":{"nombre":"industria","min":4,"max":6,"directo":false},"construccion_instalaciones":{"nombre":"construcción e instalaciones","min":4,"max":6,"directo":false},"alimentacion":{"nombre":"alimentación","min":4,"max":6,"directo":false},"otros":{"nombre":"otros sectores","min":4,"max":6,"directo":false}}};
var FAMILIAS = DATOS.familias, OTROS = "otros", TOPE_ANCHO_RANGO = 0.2, REDONDEO_PUBLICADO = 10000, REDONDEO_PUBLICADO_PEQUENO = 1000, EPS_REDONDEO = 1e-9;
function pasoPublicado(central) {
  return Math.abs(central) >= 10 * REDONDEO_PUBLICADO ? REDONDEO_PUBLICADO : REDONDEO_PUBLICADO_PEQUENO;
}
function rangoPublicado(min, central, max) {
  const paso = pasoPublicado(central);
  const alza = (v) => Math.ceil(v / paso - EPS_REDONDEO) * paso;
  const baja = (v) => Math.floor(v / paso + EPS_REDONDEO) * paso;
  const c = Math.round(central / paso) * paso;
  const holgura = Math.abs(c) * TOPE_ANCHO_RANGO;
  const pubMin = Math.min(Math.max(alza(min), alza(c - holgura)), c);
  const pubMax = Math.max(Math.min(baja(max), baja(c + holgura)), c);
  return { min: pubMin + 0, central: c + 0, max: pubMax + 0 };
}
function multiploSector(familia, ebitdaEur) {
  const f = FAMILIAS[familia] || FAMILIAS[OTROS];
  const id = FAMILIAS[familia] ? familia : OTROS;
  const d = DATOS._meta.descuento_pyme;
  const descuento = Number.isFinite(ebitdaEur) && ebitdaEur < d.ebitda_menor_de_eur;
  const mitad = (f.max - f.min) / 2;
  const base = (f.min + f.max) / 2;
  const central = base - (descuento ? d.puntos_de_multiplo : 0);
  return {
    familia: id, nombre: f.nombre, min: f.min, max: f.max, directo: f.directo !== false, capittal: f.capittal,
    equivalenteA: f.equivalente_a || null, descuento, puntosDescuento: descuento ? d.puntos_de_multiplo : 0,
    central, dispersion: mitad / central,    dispersionAlta: mitad / central > TOPE_ANCHO_RANGO,
  };
}
function rangoDeValor(ebitdaEur, m) {
  if (!Number.isFinite(ebitdaEur) || ebitdaEur <= 0) return null;
  const centro = ebitdaEur * m.central;
  const r = rangoPublicado(centro * (1 - TOPE_ANCHO_RANGO), centro, centro * (1 + TOPE_ANCHO_RANGO));  const paso = pasoPublicado(centro);
  const aPaso = (v) => Math.round(v / paso) * paso;
  const extremos = { min: aPaso(ebitdaEur * (m.min - m.puntosDescuento)), max: aPaso(ebitdaEur * (m.max - m.puntosDescuento)) };
  return { ...r, centroExacto: centro, extremosCapittal: extremos };
}
  var NOMBRES = {"industria":["Industria","M3 20V10l6 4v-4l6 4V5h5v15z"],"distribucion":["Distribución y comercio","M2 6h11v10H2zM13 10h5l3 3v3h-8M6 16v2.5M17 16v2.5"],"construccion_instalaciones":["Construcción e instalaciones","M4 20V9l8-5 8 5v11zM10 20v-6h4v6"],"alimentacion":["Alimentación","M5 4v5a3 3 0 006 0V4M8 12v8M18 20V4c-2 1-3 4-3 8h3"],"servicios_profesionales":["Servicios profesionales","M3 8h18v11H3zM9 8V5h6v3M3 13h18"],"b2b_recurrente":["Servicios con contrato","M5 11a7 7 0 0112-4l2 2M19 4v5h-5M19 13a7 7 0 01-12 4l-2-2M5 20v-5h5"],"sanidad":["Sanidad","M9 4h6v5h5v6h-5v5H9v-5H4V9h5z"],"software_tecnologia":["Software","M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"],"otros":["Hostelería, educación y otros","M5 12h.01M12 12h.01M19 12h.01"]}, TAREAS = [{"id":"facturas","area":"adm","titulo":"Facturas de proveedores","minutos":4,"volumen":[40,120,400],"unidad":"facturas","cada":"cada una","como":"un programa lee cada factura que llega por correo, apunta proveedor, fecha, importe e IVA y la deja contabilizada","familias":null,"unidad1":"factura"},{"id":"conciliacion","area":"adm","titulo":"Conciliación bancaria","minutos":1,"volumen":[100,300,900],"unidad":"movimientos bancarios","cada":"cada uno","como":"un programa cruza cada movimiento del banco con su factura y deja aparte solo los que no encuentra","familias":null,"unidad1":"movimiento bancario"},{"id":"pedidos","area":"ven","titulo":"Pedidos y albaranes","minutos":5,"volumen":[30,150,480],"unidad":"pedidos o albaranes","cada":"cada uno","como":"un programa pasa cada pedido recibido al programa de gestión y prepara su albarán","familias":["distribucion","industria","alimentacion"],"unidad1":"pedido o albarán"},{"id":"presupuestos","area":"ven","titulo":"Presupuestos y partes de trabajo","minutos":15,"volumen":[15,40,120],"unidad":"presupuestos o partes","cada":"cada uno","como":"un programa prepara el presupuesto a partir de la petición del cliente y pasa el parte de trabajo a factura","familias":["construccion_instalaciones","servicios_profesionales","b2b_recurrente"],"unidad1":"presupuesto o parte"},{"id":"cobros","area":"adm","titulo":"Reclamación de cobros pendientes","minutos":8,"volumen":[10,30,90],"unidad":"facturas vencidas","cada":"cada una","como":"un programa detecta la factura vencida, escribe el aviso al cliente y le recuerda hasta que se cobra","familias":null,"unidad1":"factura vencida"},{"id":"consultas","area":"ven","titulo":"Consultas y citas","minutos":4,"volumen":[60,200,600],"unidad":"consultas o citas","cada":"cada una","como":"un programa contesta las consultas repetidas y anota cada cita en la agenda","familias":["industria","distribucion","construccion_instalaciones","alimentacion","servicios_profesionales","b2b_recurrente","software_tecnologia","otros"],"unidad1":"consulta o cita"},{"id":"ind-ordenes-fabricacion","area":"ope","titulo":"Órdenes de fabricación","minutos":18,"volumen":[8,30,100],"unidad":"órdenes","cada":"cada una","como":"un programa crea cada orden con sus fases y materiales a partir del pedido","familias":["industria"],"unidad1":"orden"},{"id":"ind-partes-produccion","area":"ope","titulo":"Partes de producción","minutos":8,"volumen":[45,150,300],"unidad":"partes","cada":"cada uno","como":"un programa recoge las horas de máquina y de operario y las asigna a su orden","familias":["industria"],"unidad1":"parte"},{"id":"ind-recepcion-materia-prima","area":"alm","titulo":"Recepción de material","minutos":7,"volumen":[50,170,340],"unidad":"albaranes","cada":"cada uno","como":"un programa lee el albarán del proveedor, lo compara con el pedido y registra la entrada","familias":["industria"],"unidad1":"albarán"},{"id":"ind-expedicion-clientes","area":"alm","titulo":"Expedición y albaranes","minutos":6,"volumen":[60,200,400],"unidad":"expediciones","cada":"cada una","como":"un programa prepara etiquetas y albarán y avisa al transportista","familias":["industria"],"unidad1":"expedición"},{"id":"ind-control-calidad","area":"cum","titulo":"Fichas de control de calidad","minutos":10,"volumen":[35,120,240],"unidad":"fichas","cada":"cada una","como":"un programa recoge las mediciones, señala las que se salen de lo admitido y prepara la ficha","familias":["industria"],"unidad1":"ficha"},{"id":"ind-certificados-conformidad","area":"cum","titulo":"Certificados de conformidad","minutos":10,"volumen":[35,120,240],"unidad":"certificados","cada":"cada uno","como":"un programa prepara el certificado con los datos del lote","familias":["industria"],"unidad1":"certificado"},{"id":"dis-albaranes-proveedor","area":"alm","titulo":"Albaranes de proveedor","minutos":8,"volumen":[45,150,300],"unidad":"albaranes","cada":"cada uno","como":"un programa lee cada albarán, lo compara con el pedido y registra la entrada","familias":["distribucion"],"unidad1":"albarán"},{"id":"dis-inventario-mermas","area":"alm","titulo":"Recuentos, mermas y caducidades","minutos":15,"volumen":[4,10,40],"unidad":"recuentos","cada":"cada uno","como":"un programa guía el recuento desde el móvil y señala las diferencias","familias":["distribucion"],"unidad1":"recuento"},{"id":"dis-arqueo-caja-tpv","area":"adm","titulo":"Cierre de caja","minutos":5,"volumen":[60,200,480],"unidad":"cierres","cada":"cada uno","como":"un programa compara las ventas con el efectivo y los cobros con tarjeta y señala las diferencias","familias":["distribucion"],"unidad1":"cierre"},{"id":"dis-cartas-porte-cmr","area":"ope","titulo":"Albaranes de transporte","minutos":8,"volumen":[45,150,300],"unidad":"documentos","cada":"cada uno","como":"un programa lee el documento firmado y prepara la factura del porte","familias":["distribucion"],"unidad1":"documento"},{"id":"con-partes-obra","area":"ope","titulo":"Partes de horas y materiales","minutos":10,"volumen":[35,120,240],"unidad":"partes","cada":"cada uno","como":"un programa lee cada parte, asigna horas y materiales a su obra y actualiza el coste","familias":["construccion_instalaciones"],"unidad1":"parte"},{"id":"con-partes-maquinaria","area":"ope","titulo":"Partes de maquinaria","minutos":6,"volumen":[60,200,400],"unidad":"partes","cada":"cada uno","como":"un programa recoge las horas de cada máquina y las suma al coste de la obra","familias":["construccion_instalaciones"],"unidad1":"parte"},{"id":"con-certificaciones","area":"ven","titulo":"Certificaciones de obra","minutos":15,"volumen":[10,40,150],"unidad":"certificaciones","cada":"cada una","como":"un programa prepara la certificación con las mediciones y el formato del cliente","familias":["construccion_instalaciones"],"unidad1":"certificación"},{"id":"con-albaranes-material-obra","area":"alm","titulo":"Albaranes de material en obra","minutos":8,"volumen":[45,150,300],"unidad":"albaranes","cada":"cada uno","como":"un programa lee el albarán firmado y lo une a su pedido y a su obra","familias":["construccion_instalaciones"],"unidad1":"albarán"},{"id":"con-documentacion-calidad","area":"cum","titulo":"Documentación de calidad","minutos":10,"volumen":[35,120,240],"unidad":"comprobaciones","cada":"cada una","como":"un programa recoge cada comprobación desde el móvil y prepara el informe","familias":["construccion_instalaciones"],"unidad1":"comprobación"},{"id":"ali-trazabilidad-appcc","area":"cum","titulo":"Trazabilidad y lotes","minutos":4,"volumen":[90,300,600],"unidad":"registros","cada":"cada uno","como":"un programa guarda el historial de cada lote y avisa de cualquier desviación","familias":["alimentacion"],"unidad1":"registro"},{"id":"ali-recepcion-materia-prima-alim","area":"alm","titulo":"Recepción de materia prima","minutos":8,"volumen":[45,150,300],"unidad":"albaranes","cada":"cada uno","como":"un programa lee el albarán, anota el peso real y registra la entrada por lote","familias":["alimentacion"],"unidad1":"albarán"},{"id":"ali-etiquetado-expedicion","area":"alm","titulo":"Etiquetado y expedición","minutos":6,"volumen":[60,200,400],"unidad":"expediciones","cada":"cada una","como":"un programa prepara las etiquetas por lote y el albarán de salida","familias":["alimentacion"],"unidad1":"expedición"},{"id":"ali-controles-elaboracion","area":"ope","titulo":"Controles de elaboración","minutos":8,"volumen":[45,150,300],"unidad":"controles","cada":"cada uno","como":"un programa recoge cada medición y avisa de las que se salen de lo admitido","familias":["alimentacion"],"unidad1":"control"},{"id":"ser-parts-horas-proyectos","area":"ope","titulo":"Horas por proyecto","minutos":7,"volumen":[50,170,340],"unidad":"partes de horas","cada":"cada uno","como":"un programa recoge las horas de cada persona y prepara la base de la factura","familias":["servicios_profesionales"],"unidad1":"parte de horas"},{"id":"ser-revisiones-cliente","area":"ope","titulo":"Cambios y aprobaciones","minutos":8,"volumen":[45,150,300],"unidad":"revisiones","cada":"cada una","como":"un programa reúne los comentarios del cliente y avisa cuando hay aprobación","familias":["servicios_profesionales"],"unidad1":"revisión"},{"id":"ser-facturas-gastos-despacho","area":"ope","titulo":"Facturas de clientes por contabilizar","minutos":4,"volumen":[40,150,500],"unidad":"facturas","cada":"cada una","como":"un programa lee cada factura recibida, extrae sus datos y la deja preparada para contabilizar","familias":["servicios_profesionales"],"unidad1":"factura"},{"id":"ser-facturacion-hitos","area":"adm","titulo":"Facturación por hitos","minutos":15,"volumen":[10,30,80],"unidad":"facturas","cada":"cada una","como":"un programa detecta cada hito terminado y prepara su factura","familias":["servicios_profesionales"],"unidad1":"factura"},{"id":"ser-licencias-tramites","area":"cum","titulo":"Licencias y trámites","minutos":12,"volumen":[10,40,150],"unidad":"trámites","cada":"cada uno","como":"un programa rellena los modelos oficiales y vigila los plazos","familias":["servicios_profesionales"],"unidad1":"trámite"},{"id":"ser-presentacion-modelos","area":"cum","titulo":"Modelos tributarios","minutos":3,"volumen":[120,400,800],"unidad":"modelos","cada":"cada uno","como":"un programa prepara cada modelo con la contabilidad y lo deja listo para su revisión","familias":["servicios_profesionales"],"unidad1":"modelo"},{"id":"b2b-facturacion-periodica-recibos","area":"adm","titulo":"Facturación periódica y recibos","minutos":4,"volumen":[90,300,600],"unidad":"recibos","cada":"cada uno","como":"un programa prepara la remesa del mes y avisa de las devoluciones","familias":["b2b_recurrente"],"unidad1":"recibo"},{"id":"b2b-contratos-altas-bajas","area":"ven","titulo":"Altas, bajas y renovaciones","minutos":12,"volumen":[30,100,200],"unidad":"contratos","cada":"cada uno","como":"un programa prepara el contrato y avisa antes de cada vencimiento","familias":["b2b_recurrente"],"unidad1":"contrato"},{"id":"b2b-partes-servicio","area":"ope","titulo":"Partes de servicio","minutos":5,"volumen":[70,240,480],"unidad":"partes","cada":"cada uno","como":"un programa recoge el parte firmado y lo lleva a la factura del mes","familias":["b2b_recurrente"],"unidad1":"parte"},{"id":"b2b-contratos-mantenimiento-preventivos","area":"ope","titulo":"Revisiones y avisos programados","minutos":8,"volumen":[45,150,300],"unidad":"avisos","cada":"cada uno","como":"un programa abre cada revisión en su fecha, la asigna y avisa al cliente","familias":["b2b_recurrente"],"unidad1":"aviso"},{"id":"b2b-cuadrantes-turnos","area":"per","titulo":"Cuadrantes de turnos","minutos":15,"volumen":[10,40,120],"unidad":"cuadrantes","cada":"cada uno","como":"un programa propone el cuadrante y avisa de los huecos y de los cambios","familias":["b2b_recurrente"],"unidad1":"cuadrante"},{"id":"san-citas-recordatorios","area":"ven","titulo":"Citas y recordatorios","minutos":3,"volumen":[120,400,800],"unidad":"citas","cada":"cada una","como":"un programa recuerda cada cita y ofrece el hueco cuando alguien la anula","familias":["sanidad"],"unidad1":"cita"},{"id":"san-historias-partes-informes","area":"ope","titulo":"Informes y consentimientos","minutos":8,"volumen":[45,150,300],"unidad":"documentos","cada":"cada uno","como":"un programa prepara cada documento con su plantilla y lo archiva tras la firma","familias":["sanidad"],"unidad1":"documento"},{"id":"san-facturacion-mutuas-seguros","area":"adm","titulo":"Facturación a mutuas y seguros","minutos":10,"volumen":[35,120,240],"unidad":"facturas","cada":"cada una","como":"un programa prepara el parte y la factura de cada mutua y vigila el cobro","familias":["sanidad"],"unidad1":"factura"},{"id":"san-cuadrantes-personal","area":"per","titulo":"Cuadrantes de turnos","minutos":20,"volumen":[4,10,30],"unidad":"cuadrantes","cada":"cada uno","como":"un programa propone el cuadrante y avisa de los huecos y de los cambios","familias":["sanidad"],"unidad1":"cuadrante"},{"id":"san-control-medicacion","area":"cum","titulo":"Control de medicación","minutos":2,"volumen":[180,600,1200],"unidad":"registros","cada":"cada uno","como":"un programa anota cada toma y avisa de las que faltan","familias":["sanidad"],"unidad1":"registro"},{"id":"sof-parts-horas-tickets","area":"ope","titulo":"Horas por proyecto","minutos":6,"volumen":[60,200,400],"unidad":"partes de horas","cada":"cada uno","como":"un programa recoge las horas de cada tarea y prepara la base de la factura","familias":["software_tecnologia"],"unidad1":"parte de horas"},{"id":"sof-informes-automaticos-clientes","area":"ope","titulo":"Informes para clientes","minutos":15,"volumen":[15,60,160],"unidad":"informes","cada":"cada uno","como":"un programa reúne los datos y deja cada informe preparado para su revisión","familias":["software_tecnologia"],"unidad1":"informe"},{"id":"sof-facturacion-hitos-recurrente","area":"adm","titulo":"Facturación recurrente y por hitos","minutos":10,"volumen":[20,80,240],"unidad":"facturas","cada":"cada una","como":"un programa prepara las facturas del mes y avisa de los hitos terminados","familias":["software_tecnologia"],"unidad1":"factura"},{"id":"sof-contratos-sla-renovaciones","area":"ven","titulo":"Contratos y renovaciones","minutos":8,"volumen":[15,60,200],"unidad":"contratos","cada":"cada uno","como":"un programa avisa antes de cada vencimiento y prepara la prórroga","familias":["software_tecnologia"],"unidad1":"contrato"},{"id":"otr-importar-reservas-channel","area":"ven","titulo":"Reservas","minutos":5,"volumen":[70,240,480],"unidad":"reservas","cada":"cada una","como":"un programa reúne las reservas de todos los canales y avisa de los conflictos","familias":["otros"],"unidad1":"reserva"},{"id":"otr-matriculas-alumnos","area":"ven","titulo":"Matrículas","minutos":10,"volumen":[35,120,240],"unidad":"matrículas","cada":"cada una","como":"un programa prepara el contrato, recoge la firma y registra el cobro","familias":["otros"],"unidad1":"matrícula"},{"id":"otr-cierre-caja-diario","area":"adm","titulo":"Cierre de caja","minutos":10,"volumen":[30,90,240],"unidad":"cierres","cada":"cada uno","como":"un programa compara las ventas con el efectivo y los cobros con tarjeta y señala las diferencias","familias":["otros"],"unidad1":"cierre"},{"id":"otr-gestion-alquileres","area":"adm","titulo":"Cobros de alquileres","minutos":5,"volumen":[50,240,480],"unidad":"recibos","cada":"cada uno","como":"un programa prepara los recibos del mes y avisa de los impagados","familias":["otros"],"unidad1":"recibo"},{"id":"otr-actualizar-escandallos","area":"ope","titulo":"Costes por plato o producto","minutos":15,"volumen":[10,40,120],"unidad":"costes","cada":"cada uno","como":"un programa recalcula cada coste cuando cambia el precio de un proveedor","familias":["otros"],"unidad1":"coste"},{"id":"otr-cartas-porte-cmr","area":"ope","titulo":"Albaranes de transporte","minutos":8,"volumen":[45,150,300],"unidad":"documentos","cada":"cada uno","como":"un programa lee el documento firmado y prepara la factura del porte","familias":["otros"],"unidad1":"documento"},{"id":"buscar","area":"cap","titulo":"Búsqueda de clientes nuevos","minutos":10,"volumen":[10,30,100],"unidad":"empresas","cada":"cada una","familias":null,"como":"un programa busca empresas que encajan, las ordena y prepara el primer mensaje","unidad1":"empresa"},{"id":"oportunidades","area":"cap","titulo":"Filtro de oportunidades","minutos":5,"volumen":[20,60,200],"unidad":"solicitudes recibidas","cada":"cada una","familias":null,"como":"un programa lee cada solicitud, aparta las que no encajan y ordena el resto","unidad1":"solicitud recibida"},{"id":"licitaciones","area":"cap","titulo":"Búsqueda y lectura de licitaciones","minutos":20,"volumen":[5,20,60],"unidad":"pliegos","cada":"cada uno","familias":null,"como":"un programa vigila los portales de contratación, lee cada pliego y resume requisitos y plazos","unidad1":"pliego"},{"id":"licitar","area":"cap","titulo":"Preparación de licitaciones","minutos":60,"volumen":[1,3,8],"unidad":"ofertas","cada":"cada una","familias":["industria","distribucion","construccion_instalaciones","servicios_profesionales","b2b_recurrente","software_tecnologia"],"como":"un programa reúne los certificados y prepara el borrador de la memoria técnica y de la oferta","unidad1":"oferta"},{"id":"redes","area":"cap","titulo":"Publicaciones y boletines","minutos":25,"volumen":[4,8,20],"unidad":"publicaciones","cada":"cada una","familias":null,"como":"un programa propone los textos con las novedades y los deja para aprobar","unidad1":"publicación"},{"id":"competencia","area":"cap","titulo":"Precios de la competencia","minutos":3,"volumen":[20,80,250],"unidad":"precios","cada":"cada uno","familias":null,"como":"un programa revisa las webs de la competencia y avisa de cada cambio","unidad1":"precio"},{"id":"inactivos","area":"cap","titulo":"Clientes que dejaron de comprar","minutos":5,"volumen":[10,40,120],"unidad":"clientes","cada":"cada uno","familias":null,"como":"un programa detecta quién ha dejado de comprar y prepara el mensaje","unidad1":"cliente"},{"id":"catalogo","area":"cap","titulo":"Catálogo y tienda en línea","minutos":10,"volumen":[10,40,120],"unidad":"fichas","cada":"cada una","familias":["industria","distribucion","alimentacion"],"como":"un programa convierte los datos del proveedor en fichas para el catálogo y la web","unidad1":"ficha"},{"id":"resenas","area":"cap","titulo":"Reseñas y opiniones","minutos":4,"volumen":[5,20,60],"unidad":"reseñas","cada":"cada una","familias":["sanidad","otros"],"como":"un programa recoge cada reseña y prepara la respuesta para aprobar","unidad1":"reseña"},{"id":"correo","area":"ven","titulo":"Clasificación del correo","minutos":1,"volumen":[300,1000,2000],"unidad":"correos","cada":"cada uno","familias":null,"como":"un programa lee cada correo, lo asigna a la persona que corresponde y prepara un borrador de respuesta","unidad1":"correo"},{"id":"ofertas","area":"ven","titulo":"Seguimiento de presupuestos","minutos":6,"volumen":[10,40,120],"unidad":"presupuestos","cada":"cada uno","familias":null,"como":"un programa avisa de los presupuestos sin respuesta y prepara el mensaje de seguimiento","unidad1":"presupuesto"},{"id":"altas","area":"ven","titulo":"Registro de clientes nuevos","minutos":10,"volumen":[5,20,60],"unidad":"clientes","cada":"cada uno","familias":null,"como":"un programa recoge los datos una sola vez y los registra en todas las herramientas","unidad1":"cliente"},{"id":"tarifas","area":"ven","titulo":"Actualización de tarifas","minutos":1,"volumen":[50,200,800],"unidad":"precios","cada":"cada uno","familias":["industria","distribucion","alimentacion"],"como":"un programa recalcula cada precio de venta cuando cambia el coste y deja la tarifa para aprobar","unidad1":"precio"},{"id":"llamadas","area":"ven","titulo":"Llamadas sin atender","minutos":4,"volumen":[20,80,250],"unidad":"llamadas","cada":"cada una","familias":null,"como":"un programa recoge el motivo de cada llamada perdida y avisa a quien corresponde","unidad1":"llamada"},{"id":"reclamaciones","area":"ven","titulo":"Garantías y reclamaciones","minutos":15,"volumen":[4,15,50],"unidad":"reclamaciones","cada":"cada una","familias":["industria","distribucion","alimentacion","b2b_recurrente","sanidad","software_tecnologia","otros"],"como":"un programa registra cada reclamación, comprueba la garantía y prepara la respuesta","unidad1":"reclamación"},{"id":"emitidas","area":"adm","titulo":"Facturas a clientes","minutos":5,"volumen":[20,80,300],"unidad":"facturas","cada":"cada una","familias":["industria","distribucion","construccion_instalaciones","alimentacion","otros"],"como":"un programa prepara cada factura a partir del pedido o del parte de trabajo y la deja lista para enviar","unidad1":"factura"},{"id":"pagos","area":"adm","titulo":"Pagos a proveedores","minutos":4,"volumen":[20,80,250],"unidad":"pagos","cada":"cada uno","familias":["industria","distribucion","construccion_instalaciones","alimentacion","servicios_profesionales","b2b_recurrente","sanidad","software_tecnologia"],"como":"un programa prepara la remesa con las facturas aprobadas y la deja lista para el banco","unidad1":"pago"},{"id":"documentos","area":"adm","titulo":"Contratos y documentos","minutos":20,"volumen":[5,15,50],"unidad":"documentos","cada":"cada uno","familias":null,"como":"un programa rellena cada documento a partir de su plantilla y lo deja listo para la firma","unidad1":"documento"},{"id":"busqueda","area":"adm","titulo":"Búsqueda de documentos","minutos":6,"volumen":[20,60,200],"unidad":"búsquedas","cada":"cada una","familias":["industria","construccion_instalaciones","alimentacion","servicios_profesionales","b2b_recurrente","sanidad","software_tecnologia"],"como":"un programa lee el archivo entero y encuentra el contrato o la factura que se le pide","unidad1":"búsqueda"},{"id":"traducciones","area":"ope","titulo":"Traducción de documentos","minutos":20,"volumen":[2,8,25],"unidad":"documentos","cada":"cada uno","familias":["industria","alimentacion","software_tecnologia"],"como":"un programa traduce cada documento y señala las frases dudosas","unidad1":"documento"},{"id":"copiar","area":"adm","titulo":"Copia de datos entre programas","minutos":3,"volumen":[50,200,800],"unidad":"registros","cada":"cada uno","familias":null,"como":"un programa pasa cada dato de una herramienta a otra y avisa si algo no cuadra","unidad1":"registro"},{"id":"informes","area":"dir","titulo":"Informes para dirección","minutos":45,"volumen":[5,10,20],"unidad":"informes","cada":"cada uno","familias":null,"como":"un programa reúne las cifras de cada herramienta y deja el informe preparado para su revisión","unidad1":"informe"},{"id":"prevision","area":"dir","titulo":"Previsión de cobros y pagos","minutos":45,"volumen":[2,4,8],"unidad":"previsiones","cada":"cada una","familias":null,"como":"un programa reúne los cobros y los pagos previstos y avisa si va a faltar dinero","unidad1":"previsión"},{"id":"cierre","area":"dir","titulo":"Cierre contable del mes","minutos":120,"volumen":[1,1,2],"unidad":"cierres","cada":"cada uno","familias":null,"como":"un programa señala los descuadres y las facturas sin contabilizar antes del cierre","unidad1":"cierre"},{"id":"gestoria","area":"dir","titulo":"Documentación para la gestoría","minutos":60,"volumen":[1,2,4],"unidad":"envíos","cada":"cada uno","familias":null,"como":"un programa reúne facturas y extractos y los entrega ordenados a la gestoría","unidad1":"envío"},{"id":"presupuesto","area":"dir","titulo":"Control del presupuesto","minutos":40,"volumen":[1,3,8],"unidad":"revisiones","cada":"cada una","familias":null,"como":"un programa compara lo gastado con lo previsto y señala las desviaciones","unidad1":"revisión"},{"id":"margen","area":"dir","titulo":"Margen por cliente o proyecto","minutos":30,"volumen":[2,6,15],"unidad":"cálculos","cada":"cada uno","familias":null,"como":"un programa reparte ingresos y costes y muestra dónde se gana y dónde se pierde","unidad1":"cálculo"},{"id":"ayudas","area":"dir","titulo":"Ayudas y subvenciones","minutos":25,"volumen":[4,8,20],"unidad":"convocatorias","cada":"cada una","familias":null,"como":"un programa vigila los boletines, avisa de las que encajan y prepara la documentación","unidad1":"convocatoria"},{"id":"actas","area":"dir","titulo":"Actas de reuniones","minutos":25,"volumen":[4,10,40],"unidad":"reuniones","cada":"cada una","familias":null,"como":"un programa redacta el acta y reparte las tareas acordadas","unidad1":"reunión"},{"id":"compras","area":"alm","titulo":"Pedidos a proveedores","minutos":8,"volumen":[15,60,200],"unidad":"pedidos","cada":"cada uno","familias":null,"como":"un programa prepara cada pedido a partir de lo que falta y lo deja listo para su aprobación","unidad1":"pedido"},{"id":"comparar","area":"alm","titulo":"Comparación de proveedores","minutos":20,"volumen":[2,6,20],"unidad":"comparaciones","cada":"cada una","familias":null,"como":"un programa lee las tarifas de cada proveedor y prepara la comparación","unidad1":"comparación"},{"id":"existencias","area":"alm","titulo":"Reposición de existencias","minutos":2,"volumen":[50,200,800],"unidad":"referencias","cada":"cada una","familias":["industria","distribucion","construccion_instalaciones","alimentacion","sanidad","otros"],"como":"un programa compara las existencias con los pedidos y prepara la propuesta de compra","unidad1":"referencia"},{"id":"entregas","area":"alm","titulo":"Seguimiento de entregas","minutos":3,"volumen":[20,80,300],"unidad":"envíos","cada":"cada uno","familias":["industria","distribucion","construccion_instalaciones","alimentacion"],"como":"un programa vigila cada envío y avisa si se retrasa","unidad1":"envío"},{"id":"licencias","area":"alm","titulo":"Licencias y suscripciones","minutos":8,"volumen":[5,15,40],"unidad":"renovaciones","cada":"cada una","familias":["servicios_profesionales","software_tecnologia","b2b_recurrente"],"como":"un programa vigila cada renovación y señala lo que se paga sin usarse","unidad1":"renovación"},{"id":"partes","area":"ope","titulo":"Partes de trabajo diarios","minutos":5,"volumen":[40,200,480],"unidad":"partes","cada":"cada uno","familias":["distribucion","alimentacion","sanidad","otros"],"como":"un programa recoge cada parte desde el móvil y lo registra sin volver a escribirlo","unidad1":"parte"},{"id":"incidencias","area":"ope","titulo":"Registro de incidencias","minutos":6,"volumen":[10,40,150],"unidad":"incidencias","cada":"cada una","familias":null,"como":"un programa recoge cada incidencia, la asigna a su responsable y avisa si se retrasa","unidad1":"incidencia"},{"id":"planificar","area":"ope","titulo":"Planificación de la semana","minutos":45,"volumen":[4,4,8],"unidad":"planes","cada":"cada uno","familias":null,"como":"un programa propone el reparto del trabajo según los pedidos y las personas disponibles","unidad1":"plan"},{"id":"rutas","area":"ope","titulo":"Rutas y visitas","minutos":10,"volumen":[10,30,80],"unidad":"rutas","cada":"cada una","familias":["distribucion","construccion_instalaciones","b2b_recurrente","alimentacion"],"como":"un programa ordena las visitas del día y avisa al cliente","unidad1":"ruta"},{"id":"equipos","area":"ope","titulo":"Mantenimiento de equipos","minutos":8,"volumen":[5,20,60],"unidad":"revisiones","cada":"cada una","familias":["industria","alimentacion","construccion_instalaciones","sanidad","otros"],"como":"un programa avisa de cada revisión y guarda su historial","unidad1":"revisión"},{"id":"avance","area":"ope","titulo":"Informes de avance para clientes","minutos":30,"volumen":[2,8,25],"unidad":"informes","cada":"cada uno","familias":["construccion_instalaciones","servicios_profesionales"],"como":"un programa reúne lo hecho y lo pendiente y prepara el informe para su revisión","unidad1":"informe"},{"id":"horarios","area":"per","titulo":"Registro de horas","minutos":2,"volumen":[100,400,1200],"unidad":"partes de horas","cada":"cada uno","familias":["industria","distribucion","construccion_instalaciones","alimentacion","b2b_recurrente","sanidad","otros"],"como":"un programa recoge las horas de cada persona y avisa de las que faltan o no cuadran","unidad1":"parte de horas"},{"id":"nominas","area":"per","titulo":"Datos para las nóminas","minutos":6,"volumen":[8,30,120],"unidad":"nóminas","cada":"cada una","familias":null,"como":"un programa reúne horas, extras y bajas y prepara la hoja para la gestoría","unidad1":"nómina"},{"id":"personal","area":"per","titulo":"Altas, bajas y vacaciones","minutos":10,"volumen":[3,10,30],"unidad":"gestiones","cada":"cada una","familias":null,"como":"un programa recoge los datos de cada persona, prepara el documento y avisa de las fechas","unidad1":"gestión"},{"id":"gastos","area":"per","titulo":"Notas de gastos","minutos":4,"volumen":[10,60,250],"unidad":"justificantes","cada":"cada uno","familias":null,"como":"un programa lee cada justificante, lo asigna a su proyecto y deja aparte los que no cumplen las normas","unidad1":"justificante"},{"id":"candidatos","area":"per","titulo":"Selección de personal","minutos":5,"volumen":[10,30,100],"unidad":"currículums","cada":"cada uno","familias":null,"como":"un programa resume cada currículum frente al puesto; la decisión es de una persona","unidad1":"currículum"},{"id":"cursos","area":"per","titulo":"Cursos y prevención de riesgos","minutos":10,"volumen":[3,10,30],"unidad":"cursos","cada":"cada uno","familias":null,"como":"un programa vigila la caducidad de cada curso y reúne los certificados","unidad1":"curso"},{"id":"turnos","area":"per","titulo":"Turnos y cuadrantes","minutos":45,"volumen":[4,4,8],"unidad":"cuadrantes","cada":"cada uno","familias":["industria","distribucion","construccion_instalaciones","alimentacion","otros"],"como":"un programa propone el cuadrante según horarios, vacaciones y carga de trabajo","unidad1":"cuadrante"},{"id":"vencimientos","area":"cum","titulo":"Caducidades y renovaciones","minutos":10,"volumen":[5,20,60],"unidad":"documentos","cada":"cada uno","familias":null,"como":"un programa vigila cada fecha y prepara la renovación con tiempo","unidad1":"documento"},{"id":"inspecciones","area":"cum","titulo":"Inspecciones y auditorías","minutos":6,"volumen":[10,60,200],"unidad":"registros","cada":"cada uno","familias":null,"como":"un programa recoge cada registro y deja preparada la documentación de una auditoría","unidad1":"registro"},{"id":"normativa","area":"cum","titulo":"Cambios de normativa","minutos":20,"volumen":[4,8,20],"unidad":"avisos","cada":"cada uno","familias":null,"como":"un programa lee los boletines oficiales y resume solo lo que afecta a la actividad","unidad1":"aviso"},{"id":"clausulas","area":"cum","titulo":"Revisión de contratos recibidos","minutos":30,"volumen":[2,6,20],"unidad":"contratos","cada":"cada uno","familias":null,"como":"un programa señala plazos, penalizaciones y cláusulas poco habituales; la decisión es de una persona","unidad1":"contrato"},{"id":"cuestionarios","area":"cum","titulo":"Cuestionarios de clientes","minutos":45,"volumen":[1,3,8],"unidad":"cuestionarios","cada":"cada uno","familias":null,"como":"un programa responde con los datos ya entregados y deja aparte las preguntas nuevas","unidad1":"cuestionario"},{"id":"subcontratas","area":"cum","titulo":"Documentación de subcontratas","minutos":12,"volumen":[5,20,80],"unidad":"documentos","cada":"cada uno","familias":["industria","construccion_instalaciones","b2b_recurrente"],"como":"un programa pide, recoge y revisa cada documento y avisa de los que faltan","unidad1":"documento"}], AREAS = T('areas'), PROGRAMAS = T('programas'), TOPES = {"mes":80,"tarea":40,"minimo":5,"jornada":8}, FUENTE = T('fuente');
  var NEC = window.CT_NEC, perfil = NEC.perfil, ajustar = NEC.ajustar, aLaVista = NEC.aLaVista, entrar = NEC.entrar;
  var $ = function (id) { return document.getElementById(id); };
  var todos = function (s, z) { return Array.prototype.slice.call((z || document).querySelectorAll(s)); };
  var texto = function (id, t) { $(id).textContent = t; };

  /* ── Números y listas ── */
  var serie = function (tramos) { var r = []; tramos.forEach(function (t) { for (var v = t[0]; v <= t[1]; v += t[2]) r.push(v); }); return r; };
  var mayuscula = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
  /* Un texto puede tener versión para el empresario y para quien compra. */
  /* El texto de cada perfil; si es una función, el que resulta de las respuestas. */
  var segun = function (x) { x = x && typeof x === 'object' && !Array.isArray(x) ? (perfil() === 'empresa' ? x.empresa : x.compra) : x; return typeof x === 'function' ? x() : x; };

  var comentarioPuerta = '';
  /* ── Puerta: nombre y correo antes del resultado; el comentario es opcional ──
     Se envía el contacto, el comentario y el nombre de la herramienta (siempre en español: es lo que lee quien recibe el aviso). El resultado no espera al envío ni depende de él. */
  function enviarContacto(f, cual) {
    var com = f.elements.comentario.value.trim();
    var datos = { origen: cual, nombre: f.elements.nombre.value.trim(), email: f.elements.correo.value.trim(), mensaje: com, mas_informacion: f.elements.seguir.checked ? 'Sí' : 'No' };
    var decir = function (t) { todos('[data-llega]').forEach(function (p) { p.textContent = t; }); };
    decir(T('c.contacto.enviando'));
    window.CT_ENVIAR($('contact-form').action, datos).then(function () { decir(T(com ? 'c.contacto.recibidoMensaje' : 'c.contacto.recibido')); })
      .catch(function (e) { console.warn('contacto de la herramienta', e); decir(T('c.contacto.error')); });
  }
  function puerta(id, cual, alPasar) {
    var c = $(id), f = c.querySelector('form'), aviso = f.querySelector('.cap-error');
    if (c.dataset.pasada) return alPasar();
    c.hidden = false; c.focus({ preventScroll: true });
    f.onsubmit = function (e) {
      e.preventDefault();
      var malo = !f.elements.nombre.value.trim() ? f.elements.nombre : !window.CT_CORREO(f.elements.correo.value.trim()) ? f.elements.correo : null;
      [f.elements.nombre, f.elements.correo].forEach(function (x) { if (x === malo) x.setAttribute('aria-invalid', 'true'); else x.removeAttribute('aria-invalid'); });
      aviso.hidden = !malo;
      if (malo) { malo.focus(); return; }
      comentarioPuerta = f.elements.comentario.value.trim();
      if (!f.elements._honey.value) enviarContacto(f, cual);
      /* Una vez basta: las otras dos herramientas ya no lo vuelven a pedir. */
      todos('.cap').forEach(function (x) { x.dataset.pasada = '1'; x.hidden = true; });
      alPasar();
    };
  }

  /* ── El cambio de pregunta funde, y el panel crece o encoge sin saltos ── */
  var ESPERA = 340;
  function suave(caja, fn) {
    var antes = caja.offsetHeight; fn(); var despues = caja.offsetHeight;
    if (antes && despues && Math.abs(antes - despues) > 2) NEC.animar(caja, [{ height: antes + 'px', overflow: 'hidden' }, { height: despues + 'px', overflow: 'hidden' }], 320);
  }
  var verEscena = function () { aLaVista($('nec-escena')); };

  /* ── Cuestionario común. Una pregunta lleva «ops» (una respuesta), «varias» (varias, con «max») o «barras». ──
     «inicio» es el objeto de arranque de la herramienta, escrito una sola vez: «Empezar de nuevo» (reiniciar) repone en «d» todas las respuestas a ese valor, cifras incluidas. */
  var copia = function (x) { return JSON.parse(JSON.stringify(x)); };
  function cuestionario(o) {
    var pre = o.pre, d = o.d, paso = 0, reloj = 0, e = function (s) { return $(pre + '-' + s); };
    /* Cifras tocadas: «Siguiente» espera a que se toque cada cifra de la pantalla (deslizador, − o +, o teclado sobre él), aunque no cambie su valor: así una cifra que coincide con la del ejemplo no queda sin confirmar.
       Se recuerdan al volver atrás y «Empezar de nuevo» las borra. «cifras» son las barras de la pantalla actual. */
    var tocadas = {}, cifras = [];
    var faltan = function () { return cifras.filter(function (z) { return !z.hidden && !tocadas[z.dataset.id]; }); };
    function base() { var p = o.preguntas[paso]; return p.listo ? p.listo() : p.varias ? d[p.id].length > 0 : p.barras && !p.ops ? true : d[p.id] !== null; }
    function listo() { return base() && !faltan().length; }
    function cambio() {
      var p = o.preguntas[paso], a = typeof p.ayuda === 'function' ? p.ayuda() : segun(p.ayuda);
      todos('.bar', e('cuerpo')).forEach(function (z) { z.hidden = !!z.si && !z.si(); });
      e('ayuda').textContent = a || ''; e('ayuda').hidden = !a;
      o.lado(); e('sig').disabled = !listo() && !sinVer(); e('ant').disabled = paso === 0;
      /* Con la pregunta contestada y alguna cifra sin tocar, el botón dice por qué no avanza. */
      var s = e('sig').querySelector('span'), f = base() ? faltan() : []; s.dataset.t = s.dataset.t || s.textContent; s.textContent = f.length ? T(f.length > 1 ? 'c.confirmaVarias' : 'c.confirmaUna') : s.dataset.t;
    }
    function barra(f) {
      var z = document.createElement('div'); z.className = 'bar'; z.si = f.si;
      z.dataset.id = f.id; cifras.push(z);
      z.innerHTML = (f.rotulo ? '<p class="bar-l">' + f.rotulo + '</p>' : '') + '<div class="bar-n"><button type="button" class="rep-paso" aria-label="' + T('c.menos', { nombre: f.nombre }) + '">−</button><output></output><button type="button" class="rep-paso" aria-label="' + T('c.mas', { nombre: f.nombre }) + '">+</button></div><input type="range" min="0" max="' + (f.escala.length - 1) + '" aria-label="' + f.nombre + '" data-campo="' + f.id + '">';
      var r = z.querySelector('input'), s = z.querySelector('output'), b = z.querySelectorAll('button');
      var ver = function () { r.value = f.escala.indexOf(f.leer()); s.textContent = f.ver(f.leer()); r.setAttribute('aria-valuetext', s.textContent + (tocadas[f.id] ? '' : ', ' + T('c.sinConfirmar'))); z.classList.toggle('sin-tocar', !tocadas[f.id]); cambio(); };
      var poner = function (i) { tocadas[f.id] = true; f.poner(f.escala[Math.max(0, Math.min(f.escala.length - 1, i))]); ver(); };
      var tocar = function () { if (!tocadas[f.id]) { tocadas[f.id] = true; ver(); } };
      r.addEventListener('input', function () { poner(Number(r.value)); });
      r.addEventListener('pointerdown', tocar);
      r.addEventListener('keydown', function (ev) { if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'].indexOf(ev.key) >= 0) tocar(); });
      b[0].addEventListener('click', function () { poner(Number(r.value) - 1); }); b[1].addEventListener('click', function () { poner(Number(r.value) + 1); });
      e('cuerpo').appendChild(z); ver();
    }
    /* Varias respuestas en varios grupos: una pestaña por grupo, para que quepa sin deslizar. «Siguiente» pasa antes por las que faltan por ver. */
    var grupos = [], vistos = {}, verGrupo = null;
    var sinVer = function () { var p = o.preguntas[paso]; return p.varias && d[p.id].length < p.max ? grupos.filter(function (g) { return !vistos[g]; })[0] : null; };
    function opciones(p) {
      var g = document.createElement('div'), varias = !!p.varias, tabs = null;
      g.setAttribute('role', varias ? 'group' : 'radiogroup'); g.setAttribute('aria-label', segun(p.t));
      var ops = p.id === 'sector' ? Object.keys(NOMBRES).map(function (k) { return [k, '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + NOMBRES[k][1] + '"/></svg><span>' + NOMBRES[k][0] + '</span>']; })
        : (varias ? p.varias() : segun(p.ops).map(function (t, i) { return [i, t]; })).map(function (x) { return [x[0], '<i' + (varias ? ' class="cuad"' : '') + '></i><span>' + x[1] + '</span>', x[2]]; });
      /* Con más de diez opciones (seis filas en dos columnas), se aprieta el alto de cada fila para que la pregunta quepa. */
      g.className = 'ops' + (p.id === 'sector' ? ' ops-sec' : varias ? ' ops-dos' : p.fila ? ' ops-fila' : '') + (ops.length > 10 ? ' ops-muchas' : '');
      var elegido = function (v) { return varias ? d[p.id].indexOf(v) >= 0 : d[p.id] === v; };
      grupos = ops.reduce(function (l, x) { return x[2] && l.indexOf(x[2]) < 0 ? l.concat(x[2]) : l; }, []); vistos = {};
      function contar() { if (tabs) todos('button', tabs).forEach(function (b) { var n = ops.filter(function (x) { return x[2] === b.dataset.g && elegido(x[0]); }).length; b.querySelector('em').textContent = n ? n : ''; }); }
      verGrupo = function (cual) {
        vistos[cual] = true;
        todos('button', tabs).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.g === cual)); });
        todos('.op', g).forEach(function (b) { b.hidden = b.dataset.g !== cual; }); entrar(g);
      };
      if (grupos.length > 1) {
        tabs = document.createElement('div'); tabs.className = 'ops-tabs'; tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', T('c.areas')); tabs.style.setProperty('--n', grupos.length);
        grupos.forEach(function (x) { var b = document.createElement('button'); b.type = 'button'; b.dataset.g = x; b.innerHTML = x + ' <em></em>'; b.addEventListener('click', function () { verGrupo(x); cambio(); }); tabs.appendChild(b); });
        e('cuerpo').appendChild(tabs);
      }
      ops.forEach(function (x) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'op'; b.setAttribute('role', varias ? 'checkbox' : 'radio'); b.innerHTML = x[1]; b.dataset.v = x[0]; if (x[2]) b.dataset.g = x[2];
        b.marca = function () { b.classList.toggle('sel', elegido(x[0])); b.setAttribute('aria-checked', String(elegido(x[0]))); };
        b.addEventListener('click', function () {
          if (!varias) d[p.id] = x[0];
          else if (elegido(x[0])) d[p.id].splice(d[p.id].indexOf(x[0]), 1);
          else if (d[p.id].length < p.max) d[p.id].push(x[0]);
          if (p.alElegir) p.alElegir(x[0]);
          todos('.op', g).forEach(function (y) { y.marca(); }); contar(); cambio();
          /* Con una sola respuesta posible se pasa a la siguiente pregunta; la última se confirma. */
          clearTimeout(reloj); if (!varias && !p.barras && paso < o.preguntas.length - 1) reloj = setTimeout(function () { ir(1); }, ESPERA);
        });
        b.marca(); g.appendChild(b);
      });
      e('cuerpo').appendChild(g);
      if (tabs) { contar(); verGrupo(grupos[0]); } else grupos = [];
    }
    function pintar() {
      var p = o.preguntas[paso], total = o.total || o.preguntas.length, l = p.barras ? p.barras() : []; e('cuerpo').innerHTML = ''; grupos = []; cifras = [];
      if (o.titulo) e('tit').textContent = segun(o.titulo); /* el mismo título que el resultado, según el perfil */
      e('num').textContent = T('c.pregunta', { n: paso + 1, total: total }); e('dim').textContent = p.dim;
      e('prog').style.width = (paso + 1) / total * 100 + '%'; e('texto').textContent = segun(p.t);
      if (p.ops || p.varias || p.id === 'sector') opciones(p);
      /* Con cifras de siete dígitos, en pantallas estrechas la barra pasa debajo de su rótulo: si no, no cabe. */
      e('cuerpo').className = l.length > 2 ? 'bar-muchas' + (l.some(function (f) { return f.escala[f.escala.length - 1] >= 1e6; }) ? ' bar-ancha' : '') : l.length > 1 ? 'bar-dos' : ''; l.forEach(barra);
      cambio();
    }
    function ir(n) { clearTimeout(reloj); suave(e('panel'), function () { paso += n; pintar(); }); entrar(e('texto')); entrar(e('cuerpo')); aLaVista(e('panel')); }
    function reiniciar() { clearTimeout(reloj); tocadas = {}; Object.keys(o.inicio).forEach(function (k) { d[k] = copia(o.inicio[k]); }); empezar(); }
    function empezar() { paso = 0; if (o.puerta) $(o.puerta).hidden = true; if (e('resultado')) e('resultado').hidden = true; e('panel').hidden = false; pintar(); ajustar(); }
    e('ant').addEventListener('click', function () { if (paso) ir(-1); });
    e('sig').addEventListener('click', function () {
      clearTimeout(reloj);
      if (sinVer()) { verGrupo(sinVer()); return cambio(); }
      if (!listo()) return;
      if (paso < o.preguntas.length - 1) return ir(1);
      if (o.alAcabar) return o.alAcabar();
      e('panel').hidden = true;
      puerta(o.puerta, o.nombre, function () { o.resultado(); e('resultado').hidden = false; ajustar(); entrar(e('resultado')); verEscena(); });
      if (!$(o.puerta).hidden) { entrar($(o.puerta)); aLaVista($(o.puerta)); }
    });
    if (e('otra')) e('otra').addEventListener('click', function () { reiniciar(); verEscena(); });
    pintar();
    return { empezar: empezar, reiniciar: reiniciar, repintar: function () { if (!e('resultado').hidden) o.resultado(); else pintar(); } };
  }
  var preguntarIa = function (clave, fn) { (window.CT_IA_COLA = window.CT_IA_COLA || []).push([clave, fn]); };
  var notas = function (el, filas) { el.innerHTML = filas.map(function (n) { return '<div class="nota"><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join(''); };

  /* ── Documento de una página: se compone aquí y se guarda como PDF o se imprime desde el navegador ── */
  var DOCUMENTO = {};
  function barrasDoc(filas, alto) {
    var max = Math.max.apply(null, filas.map(function (f) { return f[1]; }).concat(1));
    return '<svg class="h-graf" viewBox="0 0 674 ' + filas.length * alto + '" aria-hidden="true">' + filas.map(function (f, i) {
      var ancho = Math.max(2, f[1] / max * 320).toFixed(1);
      return '<text x="0" y="' + (i * alto + 18) + '">' + f[0] + '</text><rect x="240" y="' + (i * alto + 5) + '" width="' + ancho + '" height="17" fill="' + (i % 2 ? '#A7BAD2' : '#3A5A82') + '"/><text x="' + (250 + Number(ancho)) + '" y="' + (i * alto + 18) + '">' + f[2] + '</text>';
    }).join('') + '</svg>';
  }
  var listaDoc = function (l) { return '<ul class="h-lista">' + l.map(function (x) { return '<li><b>' + x[0] + '.</b> ' + x[1] + '</li>'; }).join('') + '</ul>'; };
  var tablaDoc = function (cab, filas) { return '<table><tr>' + cab.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr>' + filas.map(function (f) { return '<tr>' + f.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; };
  function imprimir(x) {
    var h = $('documento'), antes = document.title, f = new Date();
    if (!h) { h = document.createElement('article'); h.id = 'documento'; h.className = 'hoja'; document.body.appendChild(h); }
    h.innerHTML = '<div class="h-cab"><b>CT Advisory</b><span>' + x.cat + '</span></div><h2>' + x.titulo + '</h2><p class="h-sub">' + x.sub + '</p><p class="h-cifra">' + x.cifra + '</p><div class="h-kpis">'
      + x.kpis.map(function (k) { return '<div><b>' + k[0] + '</b>' + k[1] + '</div>'; }).join('') + '</div>' + x.cuerpo + '<p class="h-nota">' + x.nota + '</p><div class="h-pie"><span>Carlos Torres · carlos@ctadvisory.es · ctadvisory.es</span><span>' + f.toLocaleDateString(H.locale) + '</span></div>';
    /* El nombre de la página es el que el navegador propone para el fichero. */
    document.title = x.titulo + ' · CT Advisory';
    window.addEventListener('afterprint', function volver() { window.removeEventListener('afterprint', volver); document.title = antes; });
    window.print();
  }
  todos('[data-documento]').forEach(function (b) { b.addEventListener('click', function () { imprimir(DOCUMENTO[b.dataset.documento]()); }); });


  /* ═════════ Valor de una empresa ═════════ */
  var DINERO = serie([[0, 200000, 10000], [250000, 950000, 50000], [1000000, 4900000, 100000], [5000000, 20000000, 500000]]);
  var INICIO_V = { objetivo: null, sector: null, ventas: 2000000, margen: 10, crece: null, deuda: 0, caja: 0, local: 0, otros: 0, solo: null, cliente: null, repite: null, cuando: null }, v = copia(INICIO_V);
  var CAMPOS = {
    ventas: { nombre: T('v.campos.ventas'), escala: serie([[100000, 290000, 10000], [300000, 950000, 50000], [1000000, 9900000, 100000], [10000000, 50000000, 1000000]]), ver: eur },
    margen: { nombre: T('v.campos.margen'), escala: serie([[0, 49.5, 0.5], [50, 80, 1]]), ver: pc },
    deuda: { nombre: T('v.campos.deuda'), escala: DINERO, ver: eur },
    caja: { nombre: T('v.campos.caja'), escala: DINERO, ver: eur },
    local: { nombre: T('v.campos.local'), escala: DINERO, ver: eur },
    otros: { nombre: T('v.campos.otros'), escala: DINERO, ver: eur }
  };
  /* A partir de aquí el margen es poco habitual en el sector: se avisa, no se impide. Es un criterio de CT Advisory. */
  var MARGEN_ALTO = { distribucion: 25, alimentacion: 25, industria: 30, construccion_instalaciones: 30, servicios_profesionales: 45, b2b_recurrente: 45, software_tecnologia: 60, sanidad: 60, otros: 60 };
  /* Alquiler anual de mercado, sobre el valor del local: el punto medio entre una nave logística bien situada (en torno al 5 %) y un local comercial (9,9 % bruto). Es un criterio de CT Advisory. */
  var ALQUILER = 0.075;
  var campo = function (id, rotulo) { var f = CAMPOS[id]; return { id: id, nombre: f.nombre, rotulo: rotulo, escala: f.escala, ver: f.ver, leer: function () { return v[id]; }, poner: function (x) { v[id] = x; } }; };
  /* El negocio vale su EBITDA menos el alquiler que pagaría por el local, por el múltiplo del sector; el múltiplo y el descuento por tamaño salen del EBITDA entero, porque tener el local en propiedad no cambia el tamaño de la empresa.
     La empresa vale el negocio más los activos (el local a valor de mercado y los otros activos); después se resta la deuda y se suma la caja. */
  function valorar(x) {
    var ebitda = Math.round(x.ventas * x.margen / 100), local = x.local || 0, activos = local + (x.otros || 0), alquiler = Math.round(local * ALQUILER), negocio = Math.max(0, ebitda - alquiler);
    var m = multiploSector(x.sector || 'otros', ebitda), a = ajustarMultiplo(m, x), neta = x.deuda - x.caja;
    var r = rangoDeValor(negocio, Object.assign({}, m, { central: a.central })), veces = a.central;
    /* El rango nunca se sale de los múltiplos del sector que se enseñan al lado. */
    if (r) { var p = rangoPublicado(Math.max(r.min, (m.min - m.puntosDescuento) * negocio), r.centroExacto, Math.min(r.max, (m.max - m.puntosDescuento) * negocio)); r = { min: p.min + activos, max: p.max + activos, centroExacto: r.centroExacto + activos }; }
    else if (activos) r = { min: activos, max: activos, centroExacto: activos };
    /* Múltiplo, rango y valor del negocio salen de una sola fuente: el rango publicado. Ese rango se redondea a miles o a decenas de miles de euros y, con un negocio pequeño (sobre todo con el local en propiedad, que le resta el alquiler), el redondeo puede dejar el múltiplo ajustado fuera: 4,00 × frente a un rango que, dividido entre la base, da 4,15-4,53 ×.
       Si el múltiplo queda fuera por más de media centésima (los múltiplos se leen con dos decimales como mucho), se lleva al extremo más cercano de ese rango y el valor central se recalcula con él. Así dividir los extremos del valor del negocio entre la base declarada (el EBITDA, o el EBITDA tras el alquiler) da siempre un rango que contiene el múltiplo que se enseña, y lo que ya cabía no se mueve. */
    if (r && negocio > 0) {
      var piso = (r.min - activos) / negocio, techo = (r.max - activos) / negocio;
      if (veces < piso - 0.005 || veces > techo + 0.005) { veces = Math.min(Math.max(veces, piso), techo); r.centroExacto = veces * negocio + activos; }
    }
    var valorNegocio = r && negocio > 0 ? veces * negocio : 0;
    /* Lo que separa cada respuesta de la mejor, a miles de euros. */
    var resta = a.resta.map(function (f) { return { id: f.id, puntos: f.puntos, eur: Math.round(f.veces * negocio / 1000) * 1000 }; }).sort(function (p, q) { return q.eur - p.eur; });
    return { ebitda: ebitda, m: m, ajustado: a.central, veces: veces, r: r, neta: neta, negocio: valorNegocio, sinNegocio: !valorNegocio && activos > 0, activos: activos, alquiler: alquiler, centro: r ? r.centroExacto : 0, queda: r ? { min: Math.max(0, r.min - neta), max: Math.max(0, r.max - neta) } : null, punto: x.ventas * 0.01 * veces, resta: resta, total: resta.reduce(function (s, f) { return s + f.eur; }, 0) };
  }
  window.CT_VALOR = valorar;
  /* Cinco columnas: negocio, activos, deuda, caja y lo que queda. La de activos solo sale si los hay.
     En pantalla estrecha las cifras van cortas y sin signo, y con activos deuda y caja se funden en «Deuda neta»: así caben sin pisarse. */
  var ESTRECHO = window.matchMedia('(max-width:520px)');
  function cascada(el, x, c, velo) {
    el._ult = [x, c, velo];
    el.innerHTML = el.innerHTML || [[T('v.cas.negocio'), 'var(--c-inm)'], [T('v.cas.activos'), 'var(--c-rv)'], [T('v.cas.deuda'), 'var(--c-mat)'], [T('v.cas.caja'), 'var(--c-rf)'], ['', 'var(--accent)']].map(function (k) {
      return '<div class="cas-c"><b' + (velo ? ' class="velo" aria-hidden="true"' : '') + '></b><div class="cas-z"><i style="--c:' + k[1] + '"></i></div><span>' + k[0] + '</span></div>';
    }).join('');
    var corta = ESTRECHO.matches, junta = corta && c.activos > 0, f = corta ? cortoM : corto, sg = function (s) { return corta ? '' : s; };
    el.children[4].querySelector('span').textContent = segun({ empresa: T('v.cas.socios'), compra: T('v.cas.pagar') });
    el.children[1].hidden = !c.activos; el.children[3].hidden = junta; el.children[2].querySelector('span').textContent = junta ? (c.neta < 0 ? T('v.cas.cajaNeta') : T('v.cas.deudaNeta')) : T('v.cas.deuda');
    var tras = Math.max(0, c.centro - x.deuda), fin = Math.max(0, c.centro - c.neta), tope = Math.max(c.centro, fin, 1);
    [[0, c.negocio, f(c.negocio)], [c.negocio, c.centro, sg('+') + f(c.activos)],
      junta ? [Math.min(c.centro, fin), Math.max(c.centro, fin), (c.neta > 0 ? sg('−') : c.neta < 0 ? sg('+') : '') + f(Math.abs(c.neta))] : [tras, c.centro, x.deuda ? sg('−') + f(x.deuda) : f(0)],
      [Math.min(tras, fin), fin, x.caja ? sg('+') + f(x.caja) : f(0)], [0, fin, f(fin)]].forEach(function (t, i) {
      var b = el.children[i].querySelector('i');
      b.style.bottom = t[0] / tope * 100 + '%'; b.style.height = Math.max(0, t[1] - t[0]) / tope * 100 + '%'; el.children[i].querySelector('b').textContent = t[2];
    });
  }
  ESTRECHO.addEventListener('change', function () { todos('.cas').forEach(function (e) { if (e._ult) cascada(e, e._ult[0], e._ult[1], e._ult[2]); }); });
  /* Nombre de cada factor y qué significa una respuesta buena, intermedia o mala. */
  var TEXTO_F = T('v.factores');
  var CUANTOS = T('v.cuantos');
  function pintarResta(c) {
    /* Sin negocio no hay sobre qué restar: los factores no cambian el resultado y el bloque no se enseña. */
    $('resta').parentNode.hidden = c.sinNegocio;
    var n = c.resta.filter(function (f) { return f.eur > 0; }).length, tope = c.resta[0].eur || 1;
    texto('resta-t', !n ? T('v.resta.ninguno') : segun({ empresa: T(n === 1 ? 'v.resta.empresaUno' : 'v.resta.empresaVarios', { cuantos: CUANTOS[n], total: eur(c.total) }), compra: T('v.resta.compra', { cuantos: CUANTOS[n], total: eur(c.total) }) }));
    $('resta').innerHTML = c.resta.map(function (f) {
      var t = TEXTO_F[f.id], nivel = f.puntos >= 1 ? 1 : f.puntos >= 0 ? 2 : 3, frase = f.puntos === 1 && t[4] ? t[4] : t[nivel];
      return '<li data-factor="' + f.id + '"><span>' + t[0] + '<small>' + frase + '</small></span><i><b style="width:' + f.eur / tope * 100 + '%"></b></i><em>' + (f.eur ? T('v.hasta', { importe: eur(f.eur) }) : T('v.favorable')) + '</em></li>';
    }).join('');
  }
  /* Lo que ha venido a resolver, con sus cifras: la herramienta no se queda en el valor. */
  function notaObjetivo(c) {
    var O = T('v.obj'), hay = c.neta > 0;
    var banco = O.empresa.banco;
    /* El cociente deuda neta / EBITDA solo se dice si cabe en la banda de múltiplos del sector que se enseña al lado (su máximo, con el descuento por tamaño ya restado): por encima, la deuda vale más que todo el EBITDA al mejor múltiplo y el cociente (con el EBITDA a cero, ni existe) no informa. */
    var maximo = c.m.max - c.m.puntosDescuento, cabe = c.ebitda > 0 && c.neta / c.ebitda <= maximo;
    var negociar = !hay ? O.empresa.negociarNo : cabe ? T('v.obj.empresa.negociarHay', { veces: T('v.veces', { n: dec(c.neta / c.ebitda, 1) }) }) : T('v.obj.empresa.negociarSupera', { max: dec(maximo, 1) });
    if (perfil() !== 'empresa') return [O.compraTitulo, O.compra[v.objetivo]];
    return [O.titulo, [O.empresa.informe, O.empresa.cuaderno, banco, negociar, O.empresa.gestion][v.objetivo]];
  }
  /* Los activos, solo si los hay, y el aviso de que el negocio no cubre un alquiler de mercado. */
  function notasActivos(c) {
    var l = [];
    if (c.activos) l.push([T('v.activos.titulo'), v.local > 0 ? T('v.activos.local', { activos: eur(c.activos), alquiler: eur(c.alquiler) }) : T('v.activos.ajenos', { activos: eur(c.activos) })]);
    if (c.activos && !c.negocio) l.push([T('v.negocio.titulo'), T('v.negocio.sinAlquiler')]);
    return l;
  }
  var PLAZO_V = T('v.plazo');
  /* La pregunta del plazo nombra el objetivo elegido en la primera. */
  var PLAZO_T = T('v.q.cuando.empresa');
  var CHICA = T('v.chica');
  var FALTA = T('v.falta');
  /* Una sola cifra cuando el valor es el de los activos y no hay rango. */
  var cifraV = function (r) { return r.min === r.max ? eurV(r.min) : T('v.rango', { min: eurV(r.min), max: eurV(r.max) }); };
  /* El título es el mismo en las preguntas y en el resultado. */
  var TITULO_V = { empresa: T('v.titulo.empresa'), compra: function () { return busca() ? T('v.titulo.compraBusca') : T('v.titulo.compra'); } };
  function resultadoValor() {
    var c = valorar(v), s = NOMBRES[v.sector][0], q = c.queda, millon = q && q.max >= 1e6, menos = c.m.puntosDescuento, uno = !c.r || c.r.min === c.r.max;
    texto('r-titulo', segun(TITULO_V)); texto('r-perfil', T('v.perfil', { sector: s, ebitda: corto(c.ebitda) }) + (c.alquiler ? T('v.perfilAlquiler', { neto: corto(Math.max(0, c.ebitda - c.alquiler)) }) : ''));
    texto('r-a', T('v.rango', { min: '', max: '' }).trim()); texto('r-min', c.r ? eurV(c.r.min) : '—'); texto('r-max', c.r ? eurV(c.r.max) : '—'); $('r-max').hidden = uno; $('r-max').previousElementSibling.hidden = uno;
    cascada($('val-cas2'), v, c, false);
    Object.keys(CAMPOS).forEach(function (k) { texto('r-' + k, CAMPOS[k].ver(v[k])); });
    var tramo = function (n) { return millon ? (n / 1e6).toFixed(decM(q.max)).replace('.', H.decimal) : dec(n / 1e3, 0); };
    texto('k-neto', !q || q.max === 0 ? eur(0) : q.min === q.max ? T(millon ? 'v.neto.mUno' : 'v.neto.kUno', { n: tramo(q.min) }) : T(millon ? 'v.neto.m' : 'v.neto.k', { min: tramo(q.min), max: tramo(q.max) }));
    texto('k-neto-l', segun(T(q && q.max === 0 ? 'v.neto.deudaSupera' : v.local + v.otros > 0 ? 'v.neto.conActivos' : 'v.neto.sinActivos')));
    texto('k-punto', c.sinNegocio ? eur(0) : '+' + corto(c.punto)); texto('k-punto-l', c.sinNegocio ? T('v.punto.sin') : T('v.punto.por')); texto('k-mult', T('v.multiplo', { n: dec(c.veces, 1) }));
    texto('k-mult-l', c.sinNegocio ? T('v.mult.sin') : T('v.mult.veces', { base: c.alquiler ? T('v.mult.baseAlquiler') : T('v.mult.baseEbitda'), sector: c.m.directo ? T('v.mult.sectorDirecto') : T('v.mult.sectorSimilar'), min: dec(c.m.min - menos, 1), max: dec(c.m.max - menos, 1) }));
    pintarResta(c);
    notas($('r-notas'), [notaObjetivo(c), [T('v.notas.plazo'), segun(PLAZO_V)[v.cuando]]].concat(notasActivos(c), [[T('v.notas.advertencia'), T('v.adv.base') + (c.ebitda < 100000 ? ' ' + CHICA : '') + (perfil() === 'empresa' ? '' : ' ' + T('v.adv.compra'))]]));
    texto('sig-corp', segun({ empresa: mayuscula(FALTA[v.objetivo]) + '.', compra: busca() ? T('v.sig.compraBusca') : T('v.sig.compra') }));
    texto('r-como', T('v.como.base', { fuente: FUENTE })
      + (c.m.directo ? '' : ' ' + T('v.como.sinMultiplo')) + (c.m.descuento ? ' ' + T('v.como.descuento') : '')
      + (v.local > 0 ? ' ' + T('v.como.alquiler', { pct: dec(ALQUILER * 100, 1) }) : '') + (v.local + v.otros > 0 ? ' ' + T('v.como.activos') : '') + ' ' + T('v.como.cierre'));
    preguntarIa('valor', function () {
      return T('v.ia.prompt', { sector: s, ventas: eur(v.ventas), margen: pc(v.margen), deuda: eur(v.deuda), caja: eur(v.caja), local: eur(v.local), otros: eur(v.otros),
        resultado: uno ? $('r-min').textContent : T('v.ia.entre', { min: $('r-min').textContent, max: $('r-max').textContent }), veces: dec(c.veces, 1),
        cierre: c.sinNegocio ? T('v.ia.sinNegocio') : T('v.ia.conNegocio', { resta: $('resta-t').textContent }) });
    });
  }
  DOCUMENTO.valor = function () {
    var c = valorar(v), de = perfil() === 'empresa', otro = function (m) { var y = valorar(Object.assign({}, v, { margen: m })).r; return [pc(m), y ? cifraV(y) : '—']; };
    var fin = Math.max(0, c.centro - c.neta), redondear = function (n) { return eurV(Math.round(n / 1000) * 1000); };
    var pasos = [[T('doc.valor.negocio'), c.negocio, redondear(c.negocio)], c.activos ? [T('doc.valor.activos'), c.activos, redondear(c.activos)] : null, [T('doc.valor.deuda'), v.deuda, eur(v.deuda)], [T('doc.valor.caja'), v.caja, eur(v.caja)], [de ? T('v.cas.socios') : T('v.cas.pagar'), fin, redondear(fin)]].filter(Boolean);
    return {
      cat: de ? T('doc.valor.catEmpresa') : T('doc.valor.catCompra'), titulo: $('r-titulo').textContent,
      sub: T('doc.valor.sub', { sector: NOMBRES[v.sector][0], ventas: eur(v.ventas), margen: pc(v.margen) }), cifra: cifraV(c.r),
      kpis: [[$('k-neto').textContent, $('k-neto-l').textContent], [$('k-punto').textContent, $('k-punto-l').textContent], [$('k-mult').textContent, $('k-mult-l').textContent]],
      cuerpo: '<h3>' + (de ? T('doc.valor.pasoEmpresa') : T('doc.valor.pasoCompra')) + '</h3>'
        + barrasDoc(pasos, 28)
        + (c.sinNegocio ? '' : '<h3>' + $('resta-t').textContent + '</h3>' + barrasDoc(c.resta.map(function (f) { return [TEXTO_F[f.id][0], f.eur, f.eur ? T('v.hasta', { importe: eur(f.eur) }) : T('v.favorable')]; }), 28))
        + '<h3>' + T('doc.valor.efecto') + '</h3>' + tablaDoc(T('doc.valor.cabTabla'), [Math.max(0.5, v.margen - 2), v.margen, v.margen + 2].map(otro))
        + '<h3>' + T('doc.pendientes') + '</h3><p>' + $('sig-corp').textContent + '</p>' + notasActivos(c).map(function (n) { return '<p><b>' + n[0] + '.</b> ' + n[1] + '</p>'; }).join(''),
      nota: T('doc.valor.nota') + (c.ebitda < 100000 ? ' ' + CHICA : '') + ' ' + T(c.m.descuento ? 'doc.valor.notaFuenteDescuento' : 'doc.valor.notaFuente', { fuente: FUENTE })
    };
  };
  /* Quien compra y aún busca no tiene una empresa concreta: las preguntas de sector y tamaño piden lo que busca. */
  var busca = function () { return perfil() !== 'empresa' && v.objetivo === 2; };
  var Q = T('v.q');
  var qValor = cuestionario({
    pre: 'val', d: v, inicio: INICIO_V, titulo: TITULO_V, puerta: 'puerta-corp', nombre: 'Valor de una empresa', resultado: resultadoValor,
    lado: function () { var c = valorar(v); cascada($('val-cas1'), v, c, true); },
    preguntas: [
      { id: 'objetivo', dim: Q.objetivo.dim, t: Q.objetivo.t, ops: Q.objetivo.ops },
      { id: 'sector', dim: Q.sector.dim, t: Q.sector.t, ayuda: function () { return busca() ? Q.sector.ayudaBusca : ''; } },
      { id: 'ventas', dim: Q.ventas.dim, t: Q.ventas.t, ayuda: function () { return busca() ? Q.ventas.ayudaBusca : Q.ventas.ayuda; }, barras: function () { return [campo('ventas')]; } },
      { id: 'margen', dim: Q.margen.dim, t: Q.margen.t, listo: function () { return v.margen > 0; }, barras: function () { return [campo('margen')]; },
        /* Primero, por qué no se puede seguir o la cifra es dudosa; después, cómo leer la pregunta según quién responde. */
        ayuda: function () {
          var M = Q.margen, base = T('v.q.margen.base', { n: dec(v.margen, 1) }), empresa = perfil() === 'empresa';
          var aviso = v.margen <= 0 ? M.perdidas : v.margen > (MARGEN_ALTO[v.sector] || 60) ? M.alto : '';
          if (busca()) return M.busca + ' ' + (aviso || base) + ' ' + M.tramo;
          var socs = empresa ? ' ' + M.sociedades : '';
          return (aviso || base + ' ' + T('v.q.margen.sueldo', { quien: empresa ? M.usted : M.elPropietario })) + socs + ' ' + M.tramo;
        } },
      { id: 'crece', dim: Q.crece.dim, t: Q.crece.t, ayuda: function () { return busca() ? Q.buscaGenerica : ''; }, ops: Q.crece.ops },
      { id: 'deuda', dim: Q.deuda.dim, t: Q.deuda.t, ayuda: function () { return busca() ? Q.buscaGenerica : Q.deuda.ayuda; }, barras: function () { return [campo('deuda', CAMPOS.deuda.nombre), campo('caja', CAMPOS.caja.nombre), campo('local', CAMPOS.local.nombre), campo('otros', Q.deuda.otros)]; } },
      { id: 'solo', dim: Q.solo.dim, t: Q.solo.t, ayuda: function () { return busca() ? Q.buscaGenerica : ''; }, ops: Q.solo.ops },
      { id: 'cliente', dim: Q.cliente.dim, t: Q.cliente.t, ayuda: function () { return busca() ? Q.buscaGenerica : ''; }, ops: Q.cliente.ops },
      { id: 'repite', dim: Q.repite.dim, t: Q.repite.t, ayuda: function () { return (busca() ? Q.buscaGenerica + ' ' : '') + Q.repite.ayuda; }, ops: Q.repite.ops },
      { id: 'cuando', dim: Q.cuando.dim, t: { empresa: function () { return PLAZO_T[v.objetivo] || Q.cuando.defecto; }, compra: Q.cuando.compra }, ops: Q.cuando.ops }
    ]
  });
  $('r-ventas').closest('ul').addEventListener('click', function (e) {
    var b = e.target.closest('[data-mover]'); if (!b) return;
    var k = b.dataset.mover, s = CAMPOS[k].escala; v[k] = s[Math.max(k === 'margen' ? 1 : 0, Math.min(s.length - 1, s.indexOf(v[k]) + Number(b.dataset.n)))]; resultadoValor();
  });

  /* ═════════ Horas que puede liberar un sistema ═════════ */
  var INICIO_H = { sector: null, equipo: null, areas: [], tareas: [], vol: {}, programas: [], datos: null, coste: 20, meta: null, uso: null }, h = copia(INICIO_H);
  var VOL = serie([[1,9,1],[10,200,5],[210,500,10],[550,2000,50]]), DIAS_MES = 22, COLOR = ['inm', 'rv', 'mat', 'rf', 'mon'];
  var tarea = function (id) { return TAREAS.filter(function (t) { return t.id === id; })[0]; };
  var posibles = function () { return Object.keys(AREAS).filter(function (a) { return h.areas.indexOf(a) >= 0; }).reduce(function (l, a) { return l.concat(TAREAS.filter(function (t) { return t.area === a && (!t.familias || t.familias.indexOf(h.sector) >= 0); })); }, []); };
  var volumen = function (t) { return h.vol[t.id] || t.volumen[h.equipo === null ? 1 : h.equipo]; };
  /* La unidad con su número: «1 factura», «2 facturas» (unidad1 es el singular, que pone construir.js desde sitio/motor/singular.js). */
  var uni = function (t, n) { return n === 1 ? t.unidad1 : t.unidad; };
  /* Hasta dónde llega la barra de cada tarea: cinco veces su volumen alto (el tercero de su trío del catálogo), con un mínimo de 10.
     Una sola escala para todas dejaba pedir 310 cierres contables al mes o 370 convocatorias; así una tarea de 1-2 al mes llega a 10 y una de 300 facturas, a 1.500. */
  var TOPE_VOL = { veces: 5, minimo: 10 };
  var escalaDe = function (t) { var tope = Math.max(TOPE_VOL.minimo, TOPE_VOL.veces * t.volumen[2]); return VOL.filter(function (v) { return v <= tope; }); };
  function contar(x) {
    var filas = x.tareas.map(function (t) { return { id: t.id, horas: Math.min(TOPES.tarea, t.vol * t.minutos / 60), sinTope: t.vol * t.minutos / 60 }; });
    var bruto = filas.reduce(function (s, f) { return s + f.horas; }, 0), total = Math.round(Math.min(TOPES.mes, bruto));
    /* «tope» es verdadero si se aplicó alguno de los dos: el de una tarea o el total. */
    return { filas: filas, total: total, tope: bruto > TOPES.mes || filas.some(function (f) { return f.sinTope > TOPES.tarea; }), jornadas: Math.round(total / TOPES.jornada * 10) / 10, anual: total * 12 * x.coste };
  }
  window.CT_HORAS = contar;
  var ahora = function () { return contar({ coste: h.coste, tareas: h.tareas.map(function (id) { var t = tarea(id); return { id: id, minutos: t.minutos, vol: volumen(t) }; }) }); };
  function dias(el, n) {
    if (!el.children.length) for (var i = 0; i < DIAS_MES; i++) el.appendChild(document.createElement('i'));
    todos('i', el).forEach(function (c, j) { c.style.setProperty('--lleno', Math.max(0, Math.min(1, n - j)) * 100 + '%'); });
  }
  var horas = function (n) { return T(Math.round(n) === 1 ? 'h.hora.uno' : 'h.hora.otras', { n: dec(n, 0) }); }, jornadas = function (n) { return T(n === 1 ? 'h.jornada.uno' : 'h.jornada.otras', { n: dec(n, 1) }); };
  var DATOS_H = T('h.datos');
  var META = T('h.meta');
  var notaMeta = function (i, c) { return T('h.meta.' + i + '.1', { jornadas: jornadas(c.jornadas), anual: eur(c.anual) }); };
  /* Punto de partida según el uso que ya se hace de la inteligencia artificial. */
  var PUNTO_H = T('h.punto');
  /* Programas: solo se dice que pueden conectarse los que lo documentan. */
  var programas = function () { return h.programas.filter(function (p) { return p !== PROGRAMAS.otro && p !== PROGRAMAS.ninguno; }); };
  /* «Excel y correo» son dos programas: en una lista se nombran los dos, para que la coma y la «y» solo separen elementos. */
  var nombres = function (l) { return l.reduce(function (r, p) { return r.concat(p === PROGRAMAS.comunes[0] ? T('h.excelCorreo') : [p]); }, []); };
  var elSuyo = function () { var l = nombres(programas()); return l.length ? juntar(l) : T('h.suyo'); };
  /* Qué datos se protegen depende del sector: sanidad, pacientes; servicios profesionales, clientes con secreto profesional; el resto, clientes y plantilla. */
  var DATOS_SECTOR = T('h.datosSector');
  function notaProgramas() {
    if (h.programas.indexOf(PROGRAMAS.ninguno) >= 0) return T('h.prog.ninguno');
    var si = nombres(programas().filter(function (p) { return PROGRAMAS.comunes.indexOf(p) >= 0; })), no = nombres(h.programas.filter(function (p) { return PROGRAMAS.comunes.indexOf(p) < 0; })).map(function (p) { return p === PROGRAMAS.otro ? T('h.prog.otro') : p; });
    return (si.length ? T(si.length === 1 ? 'h.prog.permite' : 'h.prog.permiten', { lista: juntar(si) }) + ' ' : '') + (no.length ? T('h.prog.comprueba', { lista: juntar(no) }) : '');
  }
  /* Siguiente paso del resultado: título y frase, para el caso rentable y para el que no lo es. La frase se lee entera por sí sola (el documento la reutiliza). */
  function cierreHoras(c) {
    var si = c.total >= TOPES.minimo, orden = c.filas.slice().sort(function (a, b) { return b.horas - a.horas; }), primera = tarea(orden[0].id);
    var sinAhorro = T('h.cierre.sinAhorro', { min: TOPES.minimo });
    return si
      ? { si: true, aviso: '', titulo: T('h.cierre.tituloSi'), texto: T('h.cierre.texto', { tarea: primera.titulo, horas: horas(orden[0].horas), suyo: elSuyo() }) }
      : { si: false, aviso: sinAhorro, titulo: T('h.cierre.tituloNo'), texto: T('h.cierre.textoNo') };
  }
  /* El título es el mismo en las preguntas y en el resultado rentable. */
  var TITULO_H = T('h.titulo');
  function resultadoHoras() {
    var c = ahora(), s = NOMBRES[h.sector][0], cierre = cierreHoras(c), si = cierre.si;
    var orden = c.filas.slice().sort(function (a, b) { return b.horas - a.horas; }), primera = tarea(orden[0].id), l = programas();
    texto('h-titulo', si ? segun(TITULO_H) : T('h.noRentable')); texto('h-perfil', s);
    texto('h-total', T('h.alMes', { horas: horas(c.total) })); dias($('hor-dias2'), c.jornadas); texto('h-dias-l', T('h.diasPie', { horas: TOPES.jornada }) + (comentarioPuerta ? ' ' + T('h.comentario') : ''));
    $('h-tareas').innerHTML = h.tareas.map(function (id, i) { var t = tarea(id); return '<li style="--c:var(--c-' + COLOR[i] + ')"><i></i><span>' + t.titulo + '<small>' + T('h.unidadMes', { unidad: t.unidad }) + '</small></span><span class="rep-ctrl"><button type="button" class="rep-paso" data-t="' + id + '" data-n="-1" aria-label="' + T('h.menos', { unidad: t.unidad }) + '">−</button><b class="val-v">' + miles(volumen(t)) + '</b><button type="button" class="rep-paso" data-t="' + id + '" data-n="1" aria-label="' + T('h.mas', { unidad: t.unidad }) + '">+</button></span></li>'; }).join('');
    texto('h-jor', dec(c.jornadas, 1)); texto('h-eur', eur(c.anual)); texto('h-eur-l', T('h.eurAnio', { coste: eur(h.coste) }));
    texto('h-pri', primera.titulo); var nl = nombres(l); texto('h-fac', !nl.length ? T('h.notas.programas') : nl.length < 3 ? juntar(nl) : T('h.masProgramas', { primero: nl[0], n: nl.length - 1 }));
    /* Sin horas suficientes no hay por dónde empezar ni plazo que valga: solo lo que sigue siendo cierto. */
    notas($('h-notas'), si ? [
      [T('h.notas.empezar'), mayuscula(primera.como) + '.'],
      [T('h.notas.programas'), notaProgramas()],
      [T('h.notas.datos'), DATOS_H[h.datos][1]],
      [T('h.notas.objetivo'), notaMeta(h.meta, c)],
      [T('h.notas.partida'), PUNTO_H[h.uso]],
      [T('h.notas.advertencia'), T('h.adv', { datos: DATOS_SECTOR[h.sector] || T('h.datosDefecto') })]
    ] : [[T('h.notas.programas'), notaProgramas()], [T('h.notas.advertencia'), cierre.aviso]]);
    texto('sig-ia-t', cierre.titulo); texto('sig-ia', cierre.texto);
    texto('h-como', h.tareas.map(function (id) { var t = tarea(id); return T('h.como.tarea', { titulo: t.titulo, volumen: miles(volumen(t)), unidad: uni(t, volumen(t)), minutos: T(t.minutos === 1 ? 'h.minuto.uno' : 'h.minuto.otros', { n: t.minutos }), cada: t.cada }); }).join('. ')
      + '. ' + T('h.como.cierre', { tarea: TOPES.tarea, mes: TOPES.mes }));
    /* Junto a la cifra, no solo en «Cómo se calcula»: quien lee el resultado ve que se ha recortado. */
    texto('h-tope', c.tope ? T('h.como.tope', { tarea: TOPES.tarea, mes: TOPES.mes }) : ''); $('h-tope').hidden = !c.tope;
    preguntarIa('horas', function () {
      return T('h.ia.prompt', { sector: s, tareas: h.tareas.map(function (id) { var t = tarea(id); return T('h.ia.tarea', { titulo: t.titulo, volumen: miles(volumen(t)), unidad: uni(t, volumen(t)) }); }).join(', '),
        programas: juntar(nombres(h.programas)), horas: horas(c.total), anual: eur(c.anual) });
    });
  }
  DOCUMENTO.horas = function () {
    var c = ahora(), orden = c.filas.slice().sort(function (a, b) { return b.horas - a.horas; }), primera = tarea(orden[0].id), cierre = cierreHoras(c);
    return {
      cat: T('doc.horas.cat'), titulo: $('h-titulo').textContent, sub: T('doc.horas.sub', { sector: NOMBRES[h.sector][0], equipo: T('doc.horas.equipo')[h.equipo] }) + (programas().length ? T('doc.horas.con', { programas: juntar(nombres(programas())) }) : ''),
      cifra: T('h.alMes', { horas: horas(c.total) }), kpis: [[dec(c.jornadas, 1), T('doc.horas.kJornadas')], [eur(c.anual), T('h.eurAnio', { coste: eur(h.coste) })], [primera.titulo, T('h.k.primera')]],
      cuerpo: '<h3>' + T('doc.horas.porTarea') + '</h3>' + barrasDoc(orden.map(function (f) { return [tarea(f.id).titulo, f.horas, T('doc.horas.h', { n: dec(f.horas, 1) })]; }), 28)
        + '<h3>' + T('doc.horas.detalle') + '</h3>' + tablaDoc(T('doc.horas.cabTabla'), orden.map(function (f) { var t = tarea(f.id); return [t.titulo, miles(volumen(t)) + ' ' + uni(t, volumen(t)), T('doc.horas.min', { n: dec(t.minutos, 1) }), dec(f.horas, 1)]; }))
        + (cierre.si ? '<h3>' + T('h.notas.empezar') + '</h3>' + listaDoc([[primera.titulo, mayuscula(primera.como) + '.'], [T('h.notas.programas'), notaProgramas()], [T('h.notas.datos'), DATOS_H[h.datos][1]]]) : '')
        + '<h3>' + T('doc.pendientes') + '</h3><p>' + (cierre.aviso ? cierre.aviso + ' ' : '') + cierre.texto + '</p>',
      nota: T('doc.horas.nota', { tarea: TOPES.tarea, mes: TOPES.mes })
    };
  };
  var QH = T('h.q');
  var qHoras = cuestionario({
    pre: 'hor', d: h, inicio: INICIO_H, titulo: TITULO_H, puerta: 'puerta-ia', nombre: 'Horas que puede liberar un sistema', resultado: resultadoHoras,
    lado: function () { var c = ahora(); dias($('hor-dias1'), c.jornadas); $('hor-velo').textContent = h.tareas.length ? horas(c.total) : ''; },
    preguntas: [
      { id: 'sector', dim: QH.sector.dim, t: QH.sector.t, ayuda: QH.sector.ayuda, alElegir: function () { h.areas = []; h.tareas = []; h.vol = {}; h.programas = []; } },
      { id: 'equipo', dim: QH.equipo.dim, t: QH.equipo.t, ops: QH.equipo.ops, alElegir: function () { h.vol = {}; } },
      { id: 'areas', dim: QH.areas.dim, t: QH.areas.t, ayuda: QH.areas.ayuda, max: 3, varias: function () { return Object.keys(AREAS).map(function (a) { return [a, AREAS[a]]; }); },
        alElegir: function () { h.tareas = h.tareas.filter(function (id) { return h.areas.indexOf(tarea(id).area) >= 0; }); } },
      { id: 'tareas', dim: QH.tareas.dim, t: QH.tareas.t, ayuda: QH.tareas.ayuda, max: 5, varias: function () { return posibles().map(function (t) { return [t.id, t.titulo, AREAS[t.area]]; }); } },
      { id: 'vol', dim: QH.vol.dim, t: QH.vol.t, ayuda: QH.vol.ayuda, barras: function () { return h.tareas.map(function (id) { var t = tarea(id); return { id: id, nombre: t.titulo, rotulo: T('h.rotulo', { titulo: t.titulo, unidad: t.unidad }), escala: escalaDe(t), ver: miles, leer: function () { return volumen(t); }, poner: function (x) { h.vol[id] = x; } }; }); } },
      { id: 'programas', dim: QH.programas.dim, t: QH.programas.t, ayuda: QH.programas.ayuda, max: 4, varias: function () { return PROGRAMAS.comunes.concat(PROGRAMAS.sector[h.sector] || [], [PROGRAMAS.otro, PROGRAMAS.ninguno]).map(function (p) { return [p, p]; }); },
        alElegir: function (x) { if (h.programas.indexOf(PROGRAMAS.ninguno) >= 0) h.programas = x === PROGRAMAS.ninguno ? [x] : h.programas.filter(function (p) { return p !== PROGRAMAS.ninguno; }); } },
      { id: 'datos', dim: QH.datos.dim, t: QH.datos.t, ops: DATOS_H.map(function (x) { return x[0]; }) },
      { id: 'coste', dim: QH.coste.dim, t: QH.coste.t, ayuda: QH.coste.ayuda, barras: function () { return [{ id: 'coste', nombre: QH.coste.barra, escala: serie([[10, 80, 1]]), ver: eur, leer: function () { return h.coste; }, poner: function (x) { h.coste = x; } }]; } },
      { id: 'meta', dim: QH.meta.dim, t: QH.meta.t, ops: META.map(function (x) { return x[0]; }) },
      { id: 'uso', dim: QH.uso.dim, t: QH.uso.t, ops: QH.uso.ops }
    ]
  });
  $('h-tareas').addEventListener('click', function (e) {
    var b = e.target.closest('[data-t]'); if (!b) return;
    var t = tarea(b.dataset.t); var esc = escalaDe(t); h.vol[t.id] = esc[Math.max(0, Math.min(esc.length - 1, esc.indexOf(volumen(t)) + Number(b.dataset.n)))]; resultadoHoras();
  });

  /* ═════════ Qué capital: aportación mensual, capital disponible o ambos ═════════ */
  var S = window.CT_SERIES, INICIO_D = { origen: null, inicial: 20000, mensual: 300, metas: [] }, din = copia(INICIO_D), GUARDADO = 'ct-intelligence-importes';
  var ESCALA = { inicial: serie([[1000, 20000, 1000], [25000, 100000, 5000], [110000, 500000, 10000], [550000, 2000000, 50000]]), mensual: serie([[50, 1000, 50], [1100, 5000, 100]]) };
  var hayInicial = function () { return din.origen === 1 || din.origen === 2; }, hayMensual = function () { return din.origen === 0 || din.origen === 2; };
  var importe = function () { return { inicial: hayInicial() ? din.inicial : 0, mensual: hayMensual() ? din.mensual : 0 }; };
  /* A cientos de euros: más detalle sería falsa precisión. */
  var cien = function (n) { return Math.round(n / 100) * 100; }, redondo = function (n) { return eur(cien(n)); };
  /* A un año las diferencias son pequeñas (a veces de decenas de euros): se redondea a decenas, y la resta de los costes sale de las dos cifras que se enseñan. */
  var diez = function (n) { return Math.round(n / 10) * 10; }, redondoUno = function (n) { return eur(diez(n)); };
  /* Con menos de 2 años de plazo (un año) la proyección es solo a ese año; con los demás, a diez. */
  var aUnAno = function () { return window.MotorPerfil.ANOS_DEL_TRAMO[window.CT_VISTA.horizonte] === 1; };
  /* Lo que restan los costes es la resta de las dos cifras que se enseñan, ya redondeadas (114.500 − 104.500 = 10.000): restar primero y redondear después daba 10.100 y la cuenta no cuadraba a la vista. */
  /* Bajo la proyección, una frase dice que no usa la rentabilidad media que la herramienta acaba de enseñar (la de «kpi-anual»): repite cada década real desde 2000 y promedia. */
  function fraseProyeccion(p, n) {
    if (n === 1) return T('d.proy.uno', { propio: redondoUno(p.propio), banco: redondoUno(p.banco), costes: eur(diez(p.propio) - diez(p.banco)) }) + ' ' + T('d.proy.notaUno', { x: $('kpi-anual').textContent });
    return T('d.proy.base', { propio: redondo(p.propio[10]), hoy: redondo(p.hoy), costes: eur(cien(p.propio[10]) - cien(p.banco[10])) })
      + (n < 10 ? ' ' + T('d.proy.corto', { plazo: T('d.proy.plazoVarios', { n: n }), propio: redondo(p.propio[n]), banco: redondo(p.banco[n]) }) : '') + ' ' + T('d.proy.nota', { x: $('kpi-anual').textContent });
  }
  /* Barras con su cifra al lado. Cada fila: [id, importe, lo que falta hasta la mayor]. */
  function barrasH(filas, ver) {
    var tope = Math.max.apply(null, filas.map(function (f) { return f[1]; }));
    filas.forEach(function (f) { var z = $(f[0]); z.querySelector('i').style.width = f[1] / tope * 100 + '%'; z.querySelector('b').textContent = ver(f[1]); z.querySelector('em').textContent = f[2] || ''; });
  }
  /* Diez barras dobles, una por año: el saldo y el poder adquisitivo. Antes de contestar, con un ejemplo. */
  function ladoInicio() {
    var ejemplo = din.origen === null, x = ejemplo ? { inicial: din.inicial, mensual: 0 } : importe(), l = parado(S, x), f = l[9];
    todos('#ini-apo > div').forEach(function (z, i) { z.querySelector('i').style.height = l[i].hay / f.hay * 100 + '%'; z.querySelector('b').style.height = l[i].compra / f.hay * 100 + '%'; });
    /* Antes de contestar, el título dice que es un ejemplo; con una respuesta pasa al del reparto de referencia. */
    var tit = $('ini-tit'); tit.dataset.ej = tit.dataset.ej || tit.textContent; tit.textContent = ejemplo ? tit.dataset.ej : tit.dataset.resp;
    texto('ini-hay', redondo(f.hay)); texto('ini-compra', redondo(f.compra)); texto('ini-falta', '−' + eur(Math.round(f.hay / 100) * 100 - Math.round(f.compra / 100) * 100));
    texto('ini-pie', T(ejemplo ? 'd.pie.ejemplo' : 'd.pie.ilustracion', { importes: juntar([x.inicial ? eur(x.inicial) : '', x.mensual ? T('d.alMes', { importe: eur(x.mensual) }) : ''].filter(Boolean)) }));
  }
  /* Lo que el plan debe contemplar: no cambia el reparto; abre la conversación del plan personal. */
  /* [opción, cómo se nombra, fin o situación, qué analiza el plan]. Un fin se mide con el capital; una situación se analiza aparte. */
  var MT = T('d.metas');
  var METAS = {
    hipoteca: [MT.hipoteca.opcion, MT.hipoteca.nombre, false, MT.hipoteca.analiza],
    vivienda: [MT.vivienda.opcion, MT.vivienda.nombre, true],
    hijos: [MT.hijos.opcion, MT.hijos.nombre, true],
    jubilacion: [MT.jubilacion.opcion, MT.jubilacion.nombre, true],
    inmuebles: [MT.inmuebles.opcion, MT.inmuebles.nombre, false, MT.inmuebles.analiza, [MT.inmuebles.fuera, MT.inmuebles.fueraPlural]],
    sociedad: [MT.sociedad.opcion, MT.sociedad.nombre, false, MT.sociedad.analiza, [MT.sociedad.fuera, false]],
    negocio: [MT.negocio.opcion, MT.negocio.nombre, true],
    nada: [MT.nada.opcion, MT.nada.nombre, false]
  };
  var elegidas = function () { return din.metas.filter(function (m) { return m !== 'nada'; }); };
  var paraQue = function () { return juntar(elegidas().map(function (m) { return METAS[m][1]; })); };
  /* Frase del siguiente paso, en pantalla y en el documento. Con varios fines, la lista cierra antes de lo que el plan concreta. */
  function fraseSiguiente() {
    var fines = elegidas().filter(function (m) { return METAS[m][2]; }).map(function (m) { return METAS[m][1]; }), sit = elegidas().filter(function (m) { return !METAS[m][2]; }).map(function (m) { return METAS[m][3]; });
    /* Lo que no entra en el reparto (la sociedad y los inmuebles) se dice aparte, para que quien lo marcó vea que se ha leído. */
    /* Lo que el reparto no incluye, en una sola frase: «Su sociedad y sus inmuebles no forman parte de este reparto.» */
    var ex = elegidas().filter(function (m) { return METAS[m][4]; }).map(function (m) { return METAS[m][4]; }), sujeto = juntar(ex.map(function (e) { return e[0]; }));
    var fuera = ex.length ? ' ' + T(ex.length > 1 || ex[0][1] ? 'd.fuera.forman' : 'd.fuera.forma', { sujeto: mayuscula(sujeto) }) : '';
    var concreta = T('d.concreta'), lista = sit.join('; '), aparte = sit.length ? ' ' + T('d.sig.aparte', { lista: lista }) : '';
    if (!fines.length) return (sit.length ? T('d.sig.analiza', { lista: lista }) : T('d.sig.determina', { concreta: concreta })) + fuera;
    return (fines.length === 1 ? T('d.sig.uno', { fin: fines[0], concreta: concreta }) + aparte : T('d.sig.varios', { fines: juntar(fines), concreta: concreta }) + aparte) + fuera;
  }
  var campoDin = function (id, rotulo, si) { return { id: id, nombre: rotulo, rotulo: rotulo, si: si, escala: ESCALA[id], ver: eur, leer: function () { return din[id]; }, poner: function (x) { din[id] = x; } }; };
  /* Dentro de diez años (o de un año, con un plazo de menos de 2), con su reparto: tres barras de menos a más y lo que falta por saber. */
  function pintarProyeccion() {
    var vista = window.CT_VISTA; if (!vista || din.origen === null) return;
    var uno = aUnAno(), p = uno ? proyeccionUno(S, importe(), vista.pesos) : proyeccion(S, importe(), vista.pesos), tit = $('pro-tit');
    tit.dataset.diez = tit.dataset.diez || tit.textContent; tit.textContent = uno ? tit.dataset.uno : tit.dataset.diez;
    if (uno) barrasH([['pro-apo', p.aportado], ['pro-banco', p.banco], ['pro-propio', p.propio]], redondoUno);
    else barrasH([['pro-apo', p.aportado[10]], ['pro-banco', p.banco[10]], ['pro-propio', p.propio[10]]], redondo);
    texto('pro-texto', fraseProyeccion(p, window.MotorPerfil.ANOS_DEL_TRAMO[vista.horizonte]));
    texto('sig-plan', uno ? T('d.sigPlanUno', { importe: redondoUno(p.propio), frase: fraseSiguiente() }) : T('d.sigPlan', { importe: redondo(p.propio[10]), frase: fraseSiguiente() }));
    ['inicial', 'mensual'].forEach(function (k) { texto('apo-' + k, eur(din[k])); document.querySelector('[data-apo-fila="' + k + '"]').hidden = !importe()[k]; });
  }
  document.addEventListener('ct-reparto', pintarProyeccion);
  $('apo-lista').addEventListener('click', function (e) { var b = e.target.closest('[data-apo]'); if (!b) return; var k = b.dataset.apo, s = ESCALA[k]; din[k] = s[Math.max(0, Math.min(s.length - 1, s.indexOf(din[k]) + Number(b.dataset.n)))]; pintarProyeccion(); });
  window.CT_APORTE = function () { var x = importe(), l = []; if (x.inicial) l.push(T('d.aporte.hoy', { importe: eur(x.inicial) })); if (x.mensual) l.push(T('d.aporte.mes', { importe: eur(x.mensual) })); return l.length ? T('d.aporte.cabecera', { importes: juntar(l) }) + '\n' + (paraQue() ? T('d.aporte.contemplar', { metas: paraQue() }) + '\n' : '') : ''; };

  DOCUMENTO.reparto = function () {
    var vista = window.CT_VISTA, uno = aUnAno(), p = uno ? proyeccionUno(S, importe(), vista.pesos) : proyeccion(S, importe(), vista.pesos), x = importe(), t = function (id) { return $(id).textContent; };
    var fila = function (clave, v) { return [T('doc.reparto.' + clave), v, (uno ? redondoUno : redondo)(v)]; };
    var NC = T('d.clases'), CLASES = [['rentaVariableGlobal', NC.rentaVariableGlobal], ['inmobiliarioCotizado', NC.inmobiliarioCotizado], ['materiasPrimas', NC.materiasPrimas], ['rentaFija', NC.rentaFija], ['monetario', NC.monetario]];
    return {
      cat: T('doc.reparto.cat'), titulo: T('doc.reparto.titulo'), sub: t('res-perfil'),
      cifra: T('doc.reparto.cifra', { n: CLASES.slice(0, 3).reduce(function (s, k) { return s + (vista.pesos[k[0]] || 0); }, 0) }),
      kpis: [[t('kpi-anual'), t('kpi-anual-l')], [t('kpi-peor'), t('kpi-peor-l')], [t('kpi-dd'), t('kpi-dd-l')]],
      cuerpo: '<h3>' + T('doc.reparto.peso') + '</h3>' + barrasDoc(CLASES.map(function (k) { var n = vista.pesos[k[0]] || 0; return [k[1], n, T('doc.reparto.pct', { n: n })]; }), 25)
        + '<h3>' + T(uno ? 'doc.reparto.proyeccionUno' : 'doc.reparto.proyeccion', { importes: juntar([x.inicial ? T('d.hoy', { importe: eur(x.inicial) }) : '', x.mensual ? T('d.cadaMes', { importe: eur(x.mensual) }) : ''].filter(Boolean)) }) + '</h3>'
        + barrasDoc(uno ? [fila('aportado', p.aportado), fila('banco', p.banco), fila('propio', p.propio)] : [fila('aportado', p.aportado[10]), fila('banco', p.banco[10]), fila('propio', p.propio[10])], 25) + '<p>' + t('pro-texto') + '</p>'
        + '<h3>' + T('doc.pendientes') + '</h3><p>' + fraseSiguiente() + '</p>',
      nota: T('doc.reparto.nota')
    };
  };

  /* ═════════ Reparto: ocho preguntas del motor; enseña #resultado al contestar la última y la puerta lo tapa ═════════ */
  (function () {
    var r = $('resultado'), p = $('herr'), sig = $('btn-sig'), ini = $('ini-panel'), reloj = 0, pasada = false, q, QD = T('d.q');
    function mostrar(a) { [ini, p].forEach(function (z) { z.hidden = z !== a; }); if (a) { entrar(a); aLaVista(a); } }
    /* Quien guardó su reparto y sus importes vuelve a verlos; con el reparto solo, empieza por la primera pregunta. */
    if (!r.hidden) {
      try { var g = JSON.parse(localStorage.getItem(GUARDADO) || 'null'); if (g && [0, 1, 2].indexOf(g.origen) >= 0 && ESCALA.inicial.indexOf(g.inicial) >= 0 && ESCALA.mensual.indexOf(g.mensual) >= 0 && Array.isArray(g.metas) && g.metas.every(function (m) { return METAS[m]; })) { din.origen = g.origen; din.inicial = g.inicial; din.mensual = g.mensual; din.metas = g.metas; pasada = true; } } catch (e) { /* sin almacenamiento: se empieza de nuevo */ }
      r.hidden = !pasada;
    }
    document.body.classList.toggle('sin-contacto', !pasada);
    q = cuestionario({ pre: 'ini', d: din, inicio: INICIO_D, total: 10, lado: ladoInicio, alAcabar: function () { mostrar(p); }, preguntas: [
      { id: 'origen', dim: QD.origen.dim, t: QD.origen.t, fila: true, ops: QD.origen.ops, barras: function () { return [campoDin('inicial', QD.origen.inicial, hayInicial), campoDin('mensual', QD.origen.mensual, hayMensual)]; } },
      { id: 'metas', dim: QD.metas.dim, t: QD.metas.t, ayuda: QD.metas.ayuda, max: 3, varias: function () { return Object.keys(METAS).map(function (m) { return [m, METAS[m][0]]; }); },
        alElegir: function (x) { if (din.metas.indexOf('nada') >= 0) din.metas = x === 'nada' ? [x] : din.metas.filter(function (m) { return m !== 'nada'; }); } }
    ] });
    p.hidden = true; ini.hidden = pasada; if (pasada) pintarProyeccion();
    $('btn-guardar').addEventListener('click', function () { try { localStorage.setItem(GUARDADO, JSON.stringify(din)); } catch (e) { /* el aviso lo da el propio botón */ } });
    $('btn-reiniciar').addEventListener('click', function () { try { localStorage.removeItem(GUARDADO); } catch (e) { /* nada que borrar */ } q.reiniciar(); });
    document.addEventListener('ct-atras', function () { mostrar(ini); });
    /* La última pregunta se confirma con el botón: «10 … 10» vale en cualquier idioma («Pregunta 10 de 10», «Question 10 sur 10»). */
    $('q-ops').addEventListener('click', function (e) { if (e.target.closest('.op') && !/\b10\D+10\b/.test($('q-num').textContent)) { clearTimeout(reloj); reloj = setTimeout(function () { sig.click(); }, ESPERA); } });
    p.addEventListener('click', function (e) { if (e.target.closest('#btn-sig,#btn-ant')) clearTimeout(reloj); }, true);
    new MutationObserver(function () { if (p.hidden) return; entrar($('q-ops')); aLaVista(p); }).observe($('q-num'), { childList: true, characterData: true, subtree: true });
    new MutationObserver(function () {
      if (r.hidden) { mostrar(ini); ajustar(); return; }
      mostrar(null);
      if (pasada) { ajustar(); return; }
      puerta('puerta-plan', 'Planificación financiera', function () { pasada = true; document.body.classList.remove('sin-contacto'); ajustar(); entrar(r); verEscena(); });
      if (!$('puerta-plan').hidden) { entrar($('puerta-plan')); aLaVista($('puerta-plan')); }
    }).observe(r, { attributes: true, attributeFilter: ['hidden'] });
  })();


  /* Empresario e inversor no tienen los mismos objetivos: al cambiar de lado, la calculadora de valor vuelve a empezar. */
  var vendia = perfil() === 'empresa';
  document.addEventListener('ct-perfil', function () {
    var vende = perfil() === 'empresa';
    if (vende !== vendia) { vendia = vende; v.objetivo = null; qValor.empezar(); } else qValor.repintar();
    qHoras.repintar(); ajustar();
  });
})();
