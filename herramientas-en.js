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
  var H = crearT({"fmt":{"mil":",","dec":".","neg":"−","eur":"€{n}","m":"€{n}M","k":"€{n}k","kc":"{n}k","pc":"{n}%","y":" and ","local":"en-US"},"fuente":"Capittal, July 1, 2026","areas":{"cap":"Winning customers","ven":"Sales and customer service","adm":"Administration","dir":"Management and finance","alm":"Purchasing and warehouse","ope":"Operations","per":"Personnel","cum":"Regulation and quality"},"programas":{"comunes":["Excel and email","SAP","Sage","Business Central (Navision)","Odoo","Holded","a3","Factusol"],"sector":{"distribucion":["Shopify or WooCommerce"],"construccion_instalaciones":["Presto"],"industria":["ManWinWin"],"b2b_recurrente":["HubSpot"],"servicios_profesionales":["HubSpot"],"software_tecnologia":["HubSpot","Jira"]},"otro":"Other or custom software","ninguno":"None: paper or WhatsApp"},"c":{"contacto":{"enviando":"Sending your inquiry…","recibidoMensaje":"I have received your message. I will reply personally.","recibido":"I have received your inquiry.","error":"Your inquiry did not reach me. You can write to me at carlos@ctadvisory.es."},"menos":"Less: {nombre}","mas":"More: {nombre}","areas":"Areas","pregunta":"Question {n} of {total}","confirmaUna":"Confirm the figure","confirmaVarias":"Confirm each figure","sinConfirmar":"not confirmed"},"v":{"campos":{"ventas":"Revenue","margen":"EBITDA margin","deuda":"Financial debt","caja":"Available cash","local":"Property used by the business","otros":"Other assets"},"cas":{"negocio":"Business","activos":"Assets","deuda":"Debt","caja":"Cash","socios":"For the shareholders","pagar":"To pay","cajaNeta":"Net cash","deudaNeta":"Net debt"},"factores":{"crece":["Sales trend","Sales are growing.","Sales are flat or growing slowly.","Sales are falling. A buyer will ask for an explanation."],"solo":["Dependence on the owner","The company can run without its owner.","Important decisions go through the owner.","Day-to-day management depends on the owner.","It runs for a few weeks without its owner, with an occasional question."],"cliente":["Weight of the largest customer","The customer base is diversified.","The largest customer is significant, without being decisive.","The accounts depend on that customer."],"repite":["Recurring revenue","Most of it recurs every year.","Around half of it recurs every year.","A good part of sales has to be renewed every year."]},"cuantos":["","One factor","Two factors","Three factors","Four factors"],"resta":{"ninguno":"All four factors are favorable","empresaUno":"{cuantos} takes up to {total} off your value","empresaVarios":"{cuantos} take up to {total} off your value","compra":"{cuantos} to negotiate the price, up to {total}"},"hasta":"up to {importe}","favorable":"Favorable","veces":"{n} times EBITDA","obj":{"titulo":"Your objective","compraTitulo":"Your purchase","compra":["Review the accounts before agreeing a price.","The next step is a decision dossier, with a value range.","The next step is a map of candidate companies, with an anonymous profile of each."],"empresa":{"informe":"A full valuation report can be presented to a buyer, a partner or a bank.","cuaderno":"The next step is the information memorandum, the document that presents your company to buyers or investors.","banco":"The value serves as a reference with the bank or a partner. The next step is to prepare the accounts and decide what the financing is for.","negociarHay":"Net debt equals {veces}. It is the starting point for negotiating terms and amounts with the banks.","negociarSupera":"Net debt exceeds what the sector pays for the whole EBITDA ({max} times at most): earnings do not support it. It is the starting point for negotiating terms and amounts with the banks.","negociarNo":"Cash covers all bank debt: before negotiating, review the maturities.","gestion":"A monthly report with the figures explained, variances against plan and decisions pending."}},"activos":{"titulo":"Assets","local":"Includes {activos} of assets, at market value. To avoid counting the premises twice, estimated rent of {alquiler} a year is deducted from EBITDA.","ajenos":"Includes {activos} of assets unrelated to the business, at market value and before the taxes on a possible sale."},"negocio":{"titulo":"Business","sinAlquiler":"The result does not cover market rent: the value lies in the assets."},"plazo":{"empresa":["With less than a year, the first step is to put the accounts in order and choose a single factor.","One or two years allow you to correct what costs you most and reflect it in the accounts.","With that timeframe, everything that currently reduces value can be addressed.","With no fixed date, this figure is a starting point for measuring each improvement."],"compra":["With less than a year, request the accounts as soon as possible.","One or two years allow you to compare several companies before choosing.","With that timeframe, you can wait for the right company.","With no fixed date, this figure is a reference for comparison."]},"chica":"At this size, value depends above all on who runs the business.","falta":["which buyer would pay most, how to defend the figure and what to correct first","which buyer would pay most, how to defend the figure and what to correct first","how much debt your company can carry, what the bank will ask for and what to correct first","which payment schedule you can meet, what documents each bank will ask for and what to correct first","what drives the margin, what deviates from plan and what to correct first"],"rango":"{min} to {max}","titulo":{"empresa":"Indicative value of your business","compraBusca":"Indicative value of a business like the one you are looking for","compra":"Indicative value of the business"},"perfil":"{sector} · EBITDA {ebitda}","perfilAlquiler":" · {neto} after rent","neto":{"m":"€{min}M to €{max}M","mUno":"€{n}M","k":"€{min}k to €{max}k","kUno":"€{n}k","deudaSupera":{"empresa":"Debt exceeds the estimated value: restructure it before a sale","compra":"Debt exceeds the estimated value: it is the first thing to negotiate"},"conActivos":{"empresa":"For the shareholders, including assets, after debt and cash and before tax","compra":"For the shares, including assets, after debt and cash"},"sinActivos":{"empresa":"For the shareholders, after debt and cash and before tax","compra":"For the shares, after debt and cash"}},"punto":{"sin":"No effect while the result does not cover the rent","por":"For each extra point of margin"},"multiplo":"{n}×","mult":{"sin":"Sector multiple, no effect: the result does not cover the rent","veces":"Multiple of {base}. For {sector} at that size, between {min} and {max}","baseAlquiler":"EBITDA after rent","baseEbitda":"EBITDA","sectorDirecto":"that sector","sectorSimilar":"a similar sector"},"notas":{"plazo":"Your timeframe","advertencia":"A caveat"},"adv":{"base":"An estimate, not a valuation or appraisal. It refers to 100% of the company and excludes pending investment.","compra":"Reference range for the profile described: the price of a specific company comes from its analysis."},"sig":{"compraBusca":"Which companies fit, how to finance the purchase and what the reasonable maximum is.","compra":"How sound the accounts are, which risks affect the price and what the reasonable maximum is."},"como":{"base":"EBITDA is earnings before depreciation, interest and tax: revenue multiplied by margin. It is multiplied by a sector multiple, with a range of 20% above and below. Multiples: {fuente}. Sales trend, owner dependence, the largest customer and recurring revenue move that multiple within the sector range; how much each weighs is a CT Advisory criterion. “Up to” is the difference from the best possible answer.","sinMultiplo":"This sector has no published multiple: the closest one, specialized distribution, is used.","descuento":"Below one million euros of EBITDA, one point is deducted; this is also a CT Advisory criterion.","alquiler":"Property used by the business is added at market value, and rent of {pct}% of that value a year is deducted, a CT Advisory criterion.","activos":"Assets are added without deducting tax or the costs of a sale.","cierre":"The multiple already includes machinery and inventory."},"ia":{"prompt":"I used CT Advisory’s business valuation calculator. Sector: {sector}. Revenue: {ventas}. EBITDA margin: {margen}. Financial debt: {deuda}. Available cash: {caja}. Property used by the business: {local}. Other assets: {otros} (the assets are included in the value). Result: {resultado} before debt and cash, with a multiple of {veces} times EBITDA. {cierre}","entre":"between {min} and {max}","sinNegocio":"The business does not cover market rent: the value lies in the assets. Please explain what this means.","conNegocio":"{resta}. Please explain what this means and which factors raise or lower that value."},"q":{"buscaGenerica":"Describe the company you are looking for.","objetivo":{"dim":"Objective","t":{"empresa":"What is your objective for your company?","compra":"Where are you in the purchase?"},"ops":{"empresa":["Find out its value","Sell or bring in a partner","Obtain financing","Restructure debt","Improve financial management"],"compra":["In talks with the owner","With a candidate identified","Searching"]}},"sector":{"dim":"Sector","t":{"empresa":"What does your company do?","compra":"What does the company do?"},"ayudaBusca":"Indicate the sector you are looking for."},"ventas":{"dim":"Size","t":"What is the annual revenue?","ayudaBusca":"Indicate the size you are looking for.","ayuda":"An approximate figure is enough: the one from the last year-end."},"margen":{"dim":"Profitability","t":"What is your EBITDA margin?","tramo":"From €1M of annual earnings the market pays a higher multiple: near that figure, the range moves to a different band.","base":"€{n} of every €100 invoiced, before depreciation, interest and tax.","busca":"Describe the company you are looking for.","perdidas":"With losses, a multiple does not measure the company’s value. Enter the margin of a normal year or book a call.","alto":"This is an unusual margin for the sector. Check that it is EBITDA: earnings before depreciation, interest and tax.","sociedades":"With several companies, answer for the one being sold.","usted":"you","elPropietario":"the owner","sueldo":"Deduct a market salary for {quien}. If the premises belong to you and not to the company, also deduct whatever is needed to pay a market rent."},"crece":{"dim":"Sales","t":"How have sales developed over the last three years?","ops":["Grown by more than 15% a year","Grown by 5% to 15% a year","Flat, or grown by less than 5% a year","Fallen, by up to 10% in total","Fallen by more than 10% in total"]},"deuda":{"dim":"Debt and assets","t":"What debt, cash and assets does the company have?","ayuda":"Assets at market value, only those of this company. If the premises belong to you and not to the company, do not include them: they go in the margin. In debt, include leasing and shareholder loans; in cash, only what you do not need to operate.","otros":"Other assets: apartments, land, investments"},"solo":{"dim":"Team","t":{"empresa":"If you were away, how would the company run?","compra":"If the owner were away, how would the company run?"},"ops":["Normally, for months","Well for a few weeks, with an occasional question","A few days; important decisions would wait","With difficulty, including with the main customers","Today it would struggle to run"]},"cliente":{"dim":"Customers","t":"What share of sales comes from the largest customer?","ops":["Less than 10%","Between 10% and 20%","Between 20% and 35%","Between 35% and 50%","More than 50%"]},"repite":{"dim":"Revenue","t":"What share of revenue recurs every year?","ayuda":"By contract, or from customers who buy regularly.","ops":["More than 80%","Between 60% and 80%","Between 40% and 60%","Between 20% and 40%","Less than 20%"]},"cuando":{"dim":"Timeframe","empresa":["When do you expect to use this figure?","What timeframe have you set for selling or bringing in a partner?","What timeframe have you set for obtaining financing?","What timeframe have you set for restructuring debt?","What timeframe have you set for improving financial management?"],"defecto":"What timeframe have you set?","compra":"Within what timeframe do you expect to buy?","ops":["In less than a year","In one to two years","In three years or more","No date yet"]}}},"h":{"hora":{"uno":"{n} hour","otras":"{n} hours"},"jornada":{"uno":"{n} working day","otras":"{n} working days"},"minuto":{"uno":"{n} minute","otros":"{n} minutes"},"datos":[["They are re-entered by hand","Each item would be recorded only once."],["By exporting and importing files","File exchange is among the first things to automate."],["Through links between some of the software","What already works is kept and what is missing is completed."],["On paper or as PDF","There is a prior step: turning those documents into data."]],"meta":[["Grow without enlarging the team","Equivalent to {jornadas} a month to take on more work with the same team."],["Spend more time with customers","Equivalent to {jornadas} a month to spend with customers."],["Reduce errors and delays","The system checks each document against the order and the previous document; differences reach a person before they reach the customer."],["Have the figures on time","Figures update as each item is recorded, without waiting for the close."],["Reduce costs","Equivalent to {anual} a year, before the cost of building and maintaining the system."]],"punto":["You start with a single task, without changing software, and your team approves it before continuing.","The next step is a system connected to your software, with control over the data that is shared.","We start from what already works. This calculation covers only the tasks that are still manual.","First we review why it did not work. Then a single task, measured with real data."],"excelCorreo":["Excel","email"],"suyo":"your software","datosSector":{"sanidad":"patient data","servicios_profesionales":"client data subject to professional confidentiality"},"datosDefecto":"customer or staff data","prog":{"ninguno":"The first step is to receive orders and invoices in digital format.","permite":"{lista} allows you to connect or exchange files, depending on the version.","permiten":"{lista} allow you to connect or exchange files, depending on the version.","comprueba":"How it connects with {lista} is the first thing to check.","otro":"your other software"},"cierre":{"sinAhorro":"Below {min} hours a month, the saving does not justify the cost of building a system.","tituloSi":"Next step: getting started","tituloNo":"Next step: review other tasks","texto":"“{tarea}” can free up to {horas} a month. The cost, the payback period and the integration with {suyo} remain to be determined.","textoNo":"On the call we can look at whether a system pays off for other tasks."},"titulo":{"empresa":"Hours your team could recover","compra":"Hours your portfolio company could recover"},"noRentable":"Today a system does not pay off","alMes":"{horas} a month","diasPie":"Each square is one {horas}-hour working day that your team recovers each month.","comentario":"What you wrote in your comment is not included in this figure; we will go through it on the call.","unidadMes":"{unidad} a month","menos":"Fewer {unidad}","mas":"More {unidad}","eurAnio":"Per year, at {coste} an hour","masProgramas":"{primero} and {n} more","notas":{"empezar":"Where to start","programas":"Your software","datos":"Your data","objetivo":"Your objective","partida":"Your starting point","advertencia":"A caveat"},"adv":"This is an estimate. It is checked against one month of real data, and a member of your team always approves. Where {datos} are involved, we first decide where they are stored and who can see them.","como":{"tarea":"{titulo}: {volumen} {unidad} at {minutos} saved on {cada}","cierre":"The minutes are a CT Advisory assumption. Caps: {tarea} hours per task and {mes} in total, a prudent CT Advisory criterion, not a survey figure.","tope":"The calculation is capped at {tarea} hours per task and {mes} in total, and the cap has been applied here."},"ia":{"prompt":"I used CT Advisory’s hours calculator. Sector: {sector}. Manual tasks: {tareas}. Software: {programas}. Result: {horas} a month, {anual} a year. Please explain what I need to have ready to automate the first task.","tarea":"{titulo} ({volumen} {unidad} a month)"},"rotulo":"{titulo} · {unidad}","k":{"jornadas":"Working days a month","primera":"The task that frees the most hours","programas":"Systems to integrate"},"q":{"sector":{"dim":"Sector","t":{"empresa":"What does your company do?","compra":"What does your portfolio company do?"},"ayuda":{"compra":"Answer for one portfolio company. You can repeat it for the others."}},"equipo":{"dim":"Team","t":"How many people make up the team?","ops":["Fewer than 10","10 to 49","50 or more"]},"areas":{"dim":"Areas","t":"In which areas is there the most manual work?","ayuda":"Choose up to three."},"tareas":{"dim":"Tasks","t":"Which tasks are done manually today?","ayuda":"Choose up to five. If yours is missing, you can type it at the end."},"vol":{"dim":"Volume","t":"What monthly volume?","ayuda":"Estimated figures for a company of that size. Adjust them to your own."},"programas":{"dim":"Software","t":"What software do you use?","ayuda":"Choose up to four."},"datos":{"dim":"Data","t":"How does data reach your software?"},"coste":{"dim":"Cost","t":"What does an hour of that work cost?","ayuda":"Salary and social security contributions. If you do not have the figure, keep €20.","barra":"Cost per hour"},"meta":{"dim":"Objective","t":"What do you want to achieve with those hours?"},"uso":{"dim":"Experience with AI","t":{"empresa":"How does your company use artificial intelligence today?","compra":"How does your portfolio company use artificial intelligence today?"},"ops":["None yet","Individual use, with tools such as ChatGPT","Some tasks already automated","A previous project did not deliver"]}}},"d":{"proy":{"base":"With costs of 0.2%, after Spanish inflation, {propio} is equivalent to about {hoy} in today’s money. With costs of 2%, the result is {costes} lower over ten years.","uno":"After one year, with costs of 0.2% you would have {propio} and with costs of 2% {banco}: the difference is {costes}.","corto":"Your timeframe is shorter: {plazo} you would have {propio} with costs of 0.2% and {banco} with costs of 2%.","nota":"The projection does not use the {x}: it replays ten years with the real series of each decade since 2000 and averages the results.","notaUno":"The projection does not use the {x}: it replays one year with the real series of each year since 2000 and averages the results.","plazoVarios":"after {n} years"},"alMes":"{importe} a month","hoy":"{importe} today","cadaMes":"{importe} every month","pie":{"ejemplo":"Example with {importes}, with no interest and with Spanish inflation over the last ten years.","ilustracion":"Illustration with {importes}, with no interest and with Spanish inflation over the last ten years."},"metas":{"hipoteca":{"opcion":"A mortgage or other debts","nombre":"the mortgage and debts","analiza":"how your debts fit with your investment"},"vivienda":{"opcion":"Buying a home","nombre":"buying a home"},"hijos":{"opcion":"Children’s education","nombre":"children’s education"},"jubilacion":{"opcion":"Retirement","nombre":"retirement"},"inmuebles":{"opcion":"Property I own","nombre":"your property","analiza":"how much weight your property has in the whole","fuera":"your property","fueraPlural":false},"sociedad":{"opcion":"Capital in my own company","nombre":"the capital in your company","analiza":"how much capital to keep in the company and how much in your personal assets","fuera":"your company"},"negocio":{"opcion":"A business of my own","nombre":"your business"},"nada":{"opcion":"None of these, for now","nombre":""}},"fuera":{"forma":"{sujeto} is not part of this allocation.","forman":"{sujeto} are not part of this allocation."},"concreta":"the capital required, the timeframe and the savings","sig":{"aparte":"It also looks at {lista}.","analiza":"The personal plan looks at {lista}.","determina":"The personal plan determines {concreta}.","uno":"The personal plan determines whether this capital is enough for {fin} and sets out {concreta}.","varios":"The personal plan determines whether this capital is enough for {fines}. It sets out {concreta}."},"sigPlan":"With the average of the decades since 2000 and costs of 0.2%, the result would be {importe}. {frase}","sigPlanUno":"With the average of the years since 2000 and costs of 0.2%, after one year the result would be {importe}. {frase}","aporte":{"cabecera":"Capital I want to invest: {importes}.","hoy":"{importe} available today","mes":"{importe} every month","contemplar":"The plan must cover {metas}."},"clases":{"rentaVariableGlobal":"Equities (S&P 500)","inmobiliarioCotizado":"Real estate","materiasPrimas":"Commodities","rentaFija":"Fixed income","monetario":"Money market"},"q":{"origen":{"dim":"Your capital","t":"What capital do you want to invest?","ops":["Monthly contribution","Capital available","Both"],"inicial":"Capital available","mensual":"Monthly contribution"},"metas":{"dim":"Your plan","t":"What should your plan cover?","ayuda":"Choose up to three."}}},"doc":{"pendientes":"Outstanding matters","valor":{"catEmpresa":"Your company, in figures","catCompra":"Your purchase, in figures","negocio":"Business, central value","activos":"Plus assets","deuda":"Less financial debt","caja":"Plus available cash","sub":"{sector} · {ventas} revenue · {margen} EBITDA margin","pasoEmpresa":"From the value of the company to the amount for the shareholders","pasoCompra":"From the value of the company to the amount to pay","efecto":"Effect of a change in margin","cabTabla":["EBITDA margin","Company value"],"nota":"An estimate, not a valuation or appraisal: it starts from the data entered on the website, without any review of accounts. It refers to 100% of the company and excludes pending investment.","notaFuente":"Multiples: {fuente}. The weight of each factor is a CT Advisory criterion. “Up to” is the difference from the best possible answer.","notaFuenteDescuento":"Multiples: {fuente}. The weight of each factor and the point deducted below one million euros of EBITDA are CT Advisory criteria. “Up to” is the difference from the best possible answer."},"horas":{"cat":"Process optimization","equipo":["fewer than 10 people","10 to 49 people","50 people or more"],"sub":"{sector} · {equipo}","con":" · with {programas}","kJornadas":"One person’s working days, each month","porTarea":"Hours per task","h":"{n} h","detalle":"Calculation detail","cabTabla":["Task","Per month","Saving on each","Hours"],"min":"{n} min","nota":"An estimate. The volumes are those entered on the website; the minutes saved are a CT Advisory assumption and are checked before anything is built. Caps: {tarea} hours per task and {mes} in total."},"reparto":{"cat":"Financial planning","titulo":"The allocation that results from your answers","cifra":"{n}% in growth asset classes","peso":"Weight of each asset class","pct":"{n}%","proyeccion":"Ten-year projection using the average of the decades since 2000, with {importes}","proyeccionUno":"One-year projection using the average of the years since 2000, with {importes}","aportado":"Total contributed","banco":"With costs of 2%","propio":"With costs of 0.2%","nota":"Simulation using historical data, in euros, before tax and with the costs shown. Equities follow the S&P 500 with dividends: the 500 largest US companies, 64.7% of the MSCI ACWI global index on November 30, 2026. Real estate and fixed income also use US data. Past performance does not guarantee future results. For educational use: it is not advice or an investment recommendation, and it names no product or institution. CT Advisory is not registered with the CNMV."}}}), T = H.T, miles = H.miles, eur = H.eur, eurV = H.eurV, decM = H.decM, dec = H.dec, corto = H.corto, cortoM = H.cortoM, pc = H.pc, juntar = H.juntar;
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
  var NOMBRES = {"industria":["Industry","M3 20V10l6 4v-4l6 4V5h5v15z"],"distribucion":["Distribution and retail","M2 6h11v10H2zM13 10h5l3 3v3h-8M6 16v2.5M17 16v2.5"],"construccion_instalaciones":["Construction and installation","M4 20V9l8-5 8 5v11zM10 20v-6h4v6"],"alimentacion":["Food","M5 4v5a3 3 0 006 0V4M8 12v8M18 20V4c-2 1-3 4-3 8h3"],"servicios_profesionales":["Professional services","M3 8h18v11H3zM9 8V5h6v3M3 13h18"],"b2b_recurrente":["Contract-based services","M5 11a7 7 0 0112-4l2 2M19 4v5h-5M19 13a7 7 0 01-12 4l-2-2M5 20v-5h5"],"sanidad":["Healthcare","M9 4h6v5h5v6h-5v5H9v-5H4V9h5z"],"software_tecnologia":["Software","M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"],"otros":["Hospitality, education and other","M5 12h.01M12 12h.01M19 12h.01"]}, TAREAS = [{"id":"facturas","area":"adm","titulo":"Supplier invoices","minutos":4,"volumen":[40,120,400],"unidad":"invoices","cada":"each","como":"a system reads each invoice that arrives by email, records the supplier, date, amount and VAT, and leaves it posted","familias":null,"unidad1":"invoice"},{"id":"conciliacion","area":"adm","titulo":"Bank reconciliation","minutos":1,"volumen":[100,300,900],"unidad":"bank transactions","cada":"each","como":"a system matches each bank transaction with its invoice and sets aside only those it cannot find","familias":null,"unidad1":"bank transaction"},{"id":"pedidos","area":"ven","titulo":"Orders and packing slips","minutos":5,"volumen":[30,150,480],"unidad":"orders or packing slips","cada":"each","como":"a system enters each order received into your management software and prepares its packing slip","familias":["distribucion","industria","alimentacion"],"unidad1":"order or packing slip"},{"id":"presupuestos","area":"ven","titulo":"Quotes and work reports","minutos":15,"volumen":[15,40,120],"unidad":"quotes or reports","cada":"each","como":"a system prepares the quote from the customer’s request and turns the work report into an invoice","familias":["construccion_instalaciones","servicios_profesionales","b2b_recurrente"],"unidad1":"quote or report"},{"id":"cobros","area":"adm","titulo":"Chasing overdue payments","minutos":8,"volumen":[10,30,90],"unidad":"overdue invoices","cada":"each","como":"a system detects the overdue invoice, writes the reminder to the customer and keeps chasing until it is paid","familias":null,"unidad1":"overdue invoice"},{"id":"consultas","area":"ven","titulo":"Inquiries and appointments","minutos":4,"volumen":[60,200,600],"unidad":"inquiries or appointments","cada":"each","como":"a system answers repeated inquiries and enters each appointment in the calendar","familias":["industria","distribucion","construccion_instalaciones","alimentacion","servicios_profesionales","b2b_recurrente","software_tecnologia","otros"],"unidad1":"inquiry or appointment"},{"id":"ind-ordenes-fabricacion","area":"ope","titulo":"Production orders","minutos":18,"volumen":[8,30,100],"unidad":"orders","cada":"each","como":"a system creates each order, with its stages and materials, from the customer order","familias":["industria"],"unidad1":"order"},{"id":"ind-partes-produccion","area":"ope","titulo":"Production reports","minutos":8,"volumen":[45,150,300],"unidad":"reports","cada":"each","como":"a system collects machine and operator hours and assigns them to their order","familias":["industria"],"unidad1":"report"},{"id":"ind-recepcion-materia-prima","area":"alm","titulo":"Goods received","minutos":7,"volumen":[50,170,340],"unidad":"packing slips","cada":"each","como":"a system reads the supplier’s packing slip, checks it against the order and records the receipt","familias":["industria"],"unidad1":"packing slip"},{"id":"ind-expedicion-clientes","area":"alm","titulo":"Shipping and packing slips","minutos":6,"volumen":[60,200,400],"unidad":"shipments","cada":"each","como":"a system prepares the labels and packing slip and notifies the carrier","familias":["industria"],"unidad1":"shipment"},{"id":"ind-control-calidad","area":"cum","titulo":"Quality control sheets","minutos":10,"volumen":[35,120,240],"unidad":"sheets","cada":"each","como":"a system collects the measurements, flags those outside tolerance and prepares the sheet","familias":["industria"],"unidad1":"sheet"},{"id":"ind-certificados-conformidad","area":"cum","titulo":"Certificates of conformity","minutos":10,"volumen":[35,120,240],"unidad":"certificates","cada":"each","como":"a system prepares the certificate from the batch data","familias":["industria"],"unidad1":"certificate"},{"id":"dis-albaranes-proveedor","area":"alm","titulo":"Supplier packing slips","minutos":8,"volumen":[45,150,300],"unidad":"packing slips","cada":"each","como":"a system reads each packing slip, checks it against the order and records the receipt","familias":["distribucion"],"unidad1":"packing slip"},{"id":"dis-inventario-mermas","area":"alm","titulo":"Inventory counts, shrinkage and expiry dates","minutos":15,"volumen":[4,10,40],"unidad":"counts","cada":"each","como":"a system guides the count from a cell phone and flags the differences","familias":["distribucion"],"unidad1":"count"},{"id":"dis-arqueo-caja-tpv","area":"adm","titulo":"Cash register reconciliation","minutos":5,"volumen":[60,200,480],"unidad":"reconciliations","cada":"each","como":"a system compares sales with cash and card payments and flags the differences","familias":["distribucion"],"unidad1":"reconciliation"},{"id":"dis-cartas-porte-cmr","area":"ope","titulo":"Consignment notes","minutos":8,"volumen":[45,150,300],"unidad":"documents","cada":"each","como":"a system reads the signed document and prepares the freight invoice","familias":["distribucion"],"unidad1":"document"},{"id":"con-partes-obra","area":"ope","titulo":"Labor and materials reports","minutos":10,"volumen":[35,120,240],"unidad":"reports","cada":"each","como":"a system reads each report, assigns hours and materials to their site and updates the cost","familias":["construccion_instalaciones"],"unidad1":"report"},{"id":"con-partes-maquinaria","area":"ope","titulo":"Equipment reports","minutos":6,"volumen":[60,200,400],"unidad":"reports","cada":"each","como":"a system collects the hours of each machine and adds them to the cost of the site","familias":["construccion_instalaciones"],"unidad1":"report"},{"id":"con-certificaciones","area":"ven","titulo":"Progress certificates","minutos":15,"volumen":[10,40,150],"unidad":"certificates","cada":"each","como":"a system prepares the certificate from the measurements, in the customer’s format","familias":["construccion_instalaciones"],"unidad1":"certificate"},{"id":"con-albaranes-material-obra","area":"alm","titulo":"Site material packing slips","minutos":8,"volumen":[45,150,300],"unidad":"packing slips","cada":"each","como":"a system reads the signed packing slip and links it to its order and its site","familias":["construccion_instalaciones"],"unidad1":"packing slip"},{"id":"con-documentacion-calidad","area":"cum","titulo":"Quality documentation","minutos":10,"volumen":[35,120,240],"unidad":"checks","cada":"each","como":"a system collects each check from a cell phone and prepares the report","familias":["construccion_instalaciones"],"unidad1":"check"},{"id":"ali-trazabilidad-appcc","area":"cum","titulo":"Traceability and batches","minutos":4,"volumen":[90,300,600],"unidad":"records","cada":"each","como":"a system keeps the history of each batch and flags any deviation","familias":["alimentacion"],"unidad1":"record"},{"id":"ali-recepcion-materia-prima-alim","area":"alm","titulo":"Raw material receipt","minutos":8,"volumen":[45,150,300],"unidad":"packing slips","cada":"each","como":"a system reads the packing slip, records the actual weight and logs the receipt by batch","familias":["alimentacion"],"unidad1":"packing slip"},{"id":"ali-etiquetado-expedicion","area":"alm","titulo":"Labeling and shipping","minutos":6,"volumen":[60,200,400],"unidad":"shipments","cada":"each","como":"a system prepares the labels by batch and the outbound packing slip","familias":["alimentacion"],"unidad1":"shipment"},{"id":"ali-controles-elaboracion","area":"ope","titulo":"Production checks","minutos":8,"volumen":[45,150,300],"unidad":"checks","cada":"each","como":"a system collects each measurement and flags those outside tolerance","familias":["alimentacion"],"unidad1":"check"},{"id":"ser-parts-horas-proyectos","area":"ope","titulo":"Hours by project","minutos":7,"volumen":[50,170,340],"unidad":"timesheets","cada":"each","como":"a system collects each person’s hours and prepares the basis for the invoice","familias":["servicios_profesionales"],"unidad1":"timesheet"},{"id":"ser-revisiones-cliente","area":"ope","titulo":"Changes and approvals","minutos":8,"volumen":[45,150,300],"unidad":"reviews","cada":"each","como":"a system gathers the customer’s comments and notifies you when approval comes in","familias":["servicios_profesionales"],"unidad1":"review"},{"id":"ser-facturas-gastos-despacho","area":"ope","titulo":"Clients’ invoices to post","minutos":4,"volumen":[40,150,500],"unidad":"invoices","cada":"each","como":"a system reads each invoice received, extracts its data and leaves it ready to post","familias":["servicios_profesionales"],"unidad1":"invoice"},{"id":"ser-facturacion-hitos","area":"adm","titulo":"Milestone billing","minutos":15,"volumen":[10,30,80],"unidad":"invoices","cada":"each","como":"a system detects each completed milestone and prepares its invoice","familias":["servicios_profesionales"],"unidad1":"invoice"},{"id":"ser-licencias-tramites","area":"cum","titulo":"Licenses and filings","minutos":12,"volumen":[10,40,150],"unidad":"filings","cada":"each","como":"a system completes the official forms and monitors the deadlines","familias":["servicios_profesionales"],"unidad1":"filing"},{"id":"ser-presentacion-modelos","area":"cum","titulo":"Tax returns","minutos":3,"volumen":[120,400,800],"unidad":"returns","cada":"each","como":"a system prepares each return from the accounts and leaves it ready for review","familias":["servicios_profesionales"],"unidad1":"return"},{"id":"b2b-facturacion-periodica-recibos","area":"adm","titulo":"Recurring invoicing and direct debits","minutos":4,"volumen":[90,300,600],"unidad":"direct debits","cada":"each","como":"a system prepares the month’s direct debit batch and flags returned payments","familias":["b2b_recurrente"],"unidad1":"direct debit"},{"id":"b2b-contratos-altas-bajas","area":"ven","titulo":"Sign-ups, cancellations and renewals","minutos":12,"volumen":[30,100,200],"unidad":"contracts","cada":"each","como":"a system prepares the contract and warns you before each expiry","familias":["b2b_recurrente"],"unidad1":"contract"},{"id":"b2b-partes-servicio","area":"ope","titulo":"Service reports","minutos":5,"volumen":[70,240,480],"unidad":"reports","cada":"each","como":"a system collects the signed report and carries it into the month’s invoice","familias":["b2b_recurrente"],"unidad1":"report"},{"id":"b2b-contratos-mantenimiento-preventivos","area":"ope","titulo":"Scheduled inspections and notices","minutos":8,"volumen":[45,150,300],"unidad":"notices","cada":"each","como":"a system opens each inspection on its date, assigns it and notifies the customer","familias":["b2b_recurrente"],"unidad1":"notice"},{"id":"b2b-cuadrantes-turnos","area":"per","titulo":"Shift schedules","minutos":15,"volumen":[10,40,120],"unidad":"schedules","cada":"each","como":"a system proposes the shift schedule and flags gaps and changes","familias":["b2b_recurrente"],"unidad1":"schedule"},{"id":"san-citas-recordatorios","area":"ven","titulo":"Appointments and reminders","minutos":3,"volumen":[120,400,800],"unidad":"appointments","cada":"each","como":"a system reminds each patient and offers the slot when someone cancels","familias":["sanidad"],"unidad1":"appointment"},{"id":"san-historias-partes-informes","area":"ope","titulo":"Reports and consent forms","minutos":8,"volumen":[45,150,300],"unidad":"documents","cada":"each","como":"a system prepares each document from its template and files it after signing","familias":["sanidad"],"unidad1":"document"},{"id":"san-facturacion-mutuas-seguros","area":"adm","titulo":"Billing mutual insurance companies and insurers","minutos":10,"volumen":[35,120,240],"unidad":"invoices","cada":"each","como":"a system prepares the report and invoice for each insurer and monitors payment","familias":["sanidad"],"unidad1":"invoice"},{"id":"san-cuadrantes-personal","area":"per","titulo":"Shift schedules","minutos":20,"volumen":[4,10,30],"unidad":"schedules","cada":"each","como":"a system proposes the shift schedule and flags gaps and changes","familias":["sanidad"],"unidad1":"schedule"},{"id":"san-control-medicacion","area":"cum","titulo":"Medication control","minutos":2,"volumen":[180,600,1200],"unidad":"records","cada":"each","como":"a system records each dose and flags those missed","familias":["sanidad"],"unidad1":"record"},{"id":"sof-parts-horas-tickets","area":"ope","titulo":"Hours by project","minutos":6,"volumen":[60,200,400],"unidad":"timesheets","cada":"each","como":"a system collects the hours on each task and prepares the basis for the invoice","familias":["software_tecnologia"],"unidad1":"timesheet"},{"id":"sof-informes-automaticos-clientes","area":"ope","titulo":"Customer reports","minutos":15,"volumen":[15,60,160],"unidad":"reports","cada":"each","como":"a system gathers the data and leaves each report ready for review","familias":["software_tecnologia"],"unidad1":"report"},{"id":"sof-facturacion-hitos-recurrente","area":"adm","titulo":"Recurring and milestone billing","minutos":10,"volumen":[20,80,240],"unidad":"invoices","cada":"each","como":"a system prepares the month’s invoices and flags completed milestones","familias":["software_tecnologia"],"unidad1":"invoice"},{"id":"sof-contratos-sla-renovaciones","area":"ven","titulo":"Contracts and renewals","minutos":8,"volumen":[15,60,200],"unidad":"contracts","cada":"each","como":"a system warns you before each expiry and prepares the extension","familias":["software_tecnologia"],"unidad1":"contract"},{"id":"otr-importar-reservas-channel","area":"ven","titulo":"Bookings","minutos":5,"volumen":[70,240,480],"unidad":"bookings","cada":"each","como":"a system gathers bookings from all channels and flags conflicts","familias":["otros"],"unidad1":"booking"},{"id":"otr-matriculas-alumnos","area":"ven","titulo":"Enrollments","minutos":10,"volumen":[35,120,240],"unidad":"enrollments","cada":"each","como":"a system prepares the contract, collects the signature and records the payment","familias":["otros"],"unidad1":"enrollment"},{"id":"otr-cierre-caja-diario","area":"adm","titulo":"Cash register reconciliation","minutos":10,"volumen":[30,90,240],"unidad":"reconciliations","cada":"each","como":"a system compares sales with cash and card payments and flags the differences","familias":["otros"],"unidad1":"reconciliation"},{"id":"otr-gestion-alquileres","area":"adm","titulo":"Rent collection","minutos":5,"volumen":[50,240,480],"unidad":"rent invoices","cada":"each","como":"a system prepares the month’s rent invoices and flags unpaid ones","familias":["otros"],"unidad1":"rent invoice"},{"id":"otr-actualizar-escandallos","area":"ope","titulo":"Cost per dish or product","minutos":15,"volumen":[10,40,120],"unidad":"cost estimates","cada":"each","como":"a system recalculates each cost whenever a supplier’s price changes","familias":["otros"],"unidad1":"cost estimate"},{"id":"otr-cartas-porte-cmr","area":"ope","titulo":"Consignment notes","minutos":8,"volumen":[45,150,300],"unidad":"documents","cada":"each","como":"a system reads the signed document and prepares the freight invoice","familias":["otros"],"unidad1":"document"},{"id":"buscar","area":"cap","titulo":"Finding new customers","minutos":10,"volumen":[10,30,100],"unidad":"companies","cada":"each","familias":null,"como":"a system finds companies that fit, ranks them and prepares the first message","unidad1":"company"},{"id":"oportunidades","area":"cap","titulo":"Screening opportunities","minutos":5,"volumen":[20,60,200],"unidad":"requests received","cada":"each","familias":null,"como":"a system reads each request, sets aside those that do not fit and ranks the rest","unidad1":"request received"},{"id":"licitaciones","area":"cap","titulo":"Finding and reading bids","minutos":20,"volumen":[5,20,60],"unidad":"bid documents","cada":"each","familias":null,"como":"a system monitors the procurement portals, reads each bid document and summarizes requirements and deadlines","unidad1":"bid document"},{"id":"licitar","area":"cap","titulo":"Preparing bids","minutos":60,"volumen":[1,3,8],"unidad":"bids","cada":"each","familias":["industria","distribucion","construccion_instalaciones","servicios_profesionales","b2b_recurrente","software_tecnologia"],"como":"a system gathers the certificates and prepares a draft of the technical proposal and the bid","unidad1":"bid"},{"id":"redes","area":"cap","titulo":"Posts and newsletters","minutos":25,"volumen":[4,8,20],"unidad":"posts","cada":"each","familias":null,"como":"a system drafts texts with your latest news and leaves them for approval","unidad1":"post"},{"id":"competencia","area":"cap","titulo":"Competitor prices","minutos":3,"volumen":[20,80,250],"unidad":"prices","cada":"each","familias":null,"como":"a system checks competitors’ websites and flags every change","unidad1":"price"},{"id":"inactivos","area":"cap","titulo":"Customers who stopped buying","minutos":5,"volumen":[10,40,120],"unidad":"customers","cada":"each","familias":null,"como":"a system detects who has stopped buying and prepares the message","unidad1":"customer"},{"id":"catalogo","area":"cap","titulo":"Catalog and online store","minutos":10,"volumen":[10,40,120],"unidad":"product pages","cada":"each","familias":["industria","distribucion","alimentacion"],"como":"a system turns the supplier’s data into product pages for the catalog and the website","unidad1":"product page"},{"id":"resenas","area":"cap","titulo":"Reviews and feedback","minutos":4,"volumen":[5,20,60],"unidad":"reviews","cada":"each","familias":["sanidad","otros"],"como":"a system collects each review and prepares the reply for approval","unidad1":"review"},{"id":"correo","area":"ven","titulo":"Email sorting","minutos":1,"volumen":[300,1000,2000],"unidad":"emails","cada":"each","familias":null,"como":"a system reads each email, assigns it to the right person and prepares a draft reply","unidad1":"email"},{"id":"ofertas","area":"ven","titulo":"Quote follow-up","minutos":6,"volumen":[10,40,120],"unidad":"quotes","cada":"each","familias":null,"como":"a system flags quotes with no reply and prepares the follow-up message","unidad1":"quote"},{"id":"altas","area":"ven","titulo":"Registering new customers","minutos":10,"volumen":[5,20,60],"unidad":"customers","cada":"each","familias":null,"como":"a system collects the details once and records them in all your tools","unidad1":"customer"},{"id":"tarifas","area":"ven","titulo":"Price list updates","minutos":1,"volumen":[50,200,800],"unidad":"prices","cada":"each","familias":["industria","distribucion","alimentacion"],"como":"a system recalculates each selling price when cost changes and leaves the price list for approval","unidad1":"price"},{"id":"llamadas","area":"ven","titulo":"Unanswered calls","minutos":4,"volumen":[20,80,250],"unidad":"calls","cada":"each","familias":null,"como":"a system records the reason for each missed call and notifies the right person","unidad1":"call"},{"id":"reclamaciones","area":"ven","titulo":"Warranties and complaints","minutos":15,"volumen":[4,15,50],"unidad":"complaints","cada":"each","familias":["industria","distribucion","alimentacion","b2b_recurrente","sanidad","software_tecnologia","otros"],"como":"a system logs each complaint, checks the warranty and prepares the reply","unidad1":"complaint"},{"id":"emitidas","area":"adm","titulo":"Customer invoices","minutos":5,"volumen":[20,80,300],"unidad":"invoices","cada":"each","familias":["industria","distribucion","construccion_instalaciones","alimentacion","otros"],"como":"a system prepares each invoice from the order or work report and leaves it ready to send","unidad1":"invoice"},{"id":"pagos","area":"adm","titulo":"Supplier payments","minutos":4,"volumen":[20,80,250],"unidad":"payments","cada":"each","familias":["industria","distribucion","construccion_instalaciones","alimentacion","servicios_profesionales","b2b_recurrente","sanidad","software_tecnologia"],"como":"a system prepares the payment batch from approved invoices and leaves it ready for the bank","unidad1":"payment"},{"id":"documentos","area":"adm","titulo":"Contracts and documents","minutos":20,"volumen":[5,15,50],"unidad":"documents","cada":"each","familias":null,"como":"a system completes each document from its template and leaves it ready for signing","unidad1":"document"},{"id":"busqueda","area":"adm","titulo":"Document search","minutos":6,"volumen":[20,60,200],"unidad":"searches","cada":"each","familias":["industria","construccion_instalaciones","alimentacion","servicios_profesionales","b2b_recurrente","sanidad","software_tecnologia"],"como":"a system reads the whole archive and finds the contract or invoice you ask for","unidad1":"search"},{"id":"traducciones","area":"ope","titulo":"Document translation","minutos":20,"volumen":[2,8,25],"unidad":"documents","cada":"each","familias":["industria","alimentacion","software_tecnologia"],"como":"a system translates each document and flags doubtful sentences","unidad1":"document"},{"id":"copiar","area":"adm","titulo":"Copying data between systems","minutos":3,"volumen":[50,200,800],"unidad":"records","cada":"each","familias":null,"como":"a system moves each item of data from one tool to another and warns you if something does not match","unidad1":"record"},{"id":"informes","area":"dir","titulo":"Management reports","minutos":45,"volumen":[5,10,20],"unidad":"reports","cada":"each","familias":null,"como":"a system gathers the figures from each tool and leaves the report ready for review","unidad1":"report"},{"id":"prevision","area":"dir","titulo":"Cash receipts and payments forecast","minutos":45,"volumen":[2,4,8],"unidad":"forecasts","cada":"each","familias":null,"como":"a system gathers expected receipts and payments and warns you if cash will run short","unidad1":"forecast"},{"id":"cierre","area":"dir","titulo":"Monthly accounting close","minutos":120,"volumen":[1,1,2],"unidad":"closes","cada":"each","familias":null,"como":"a system flags discrepancies and unposted invoices before the close","unidad1":"close"},{"id":"gestoria","area":"dir","titulo":"Documents for your accountant","minutos":60,"volumen":[1,2,4],"unidad":"submissions","cada":"each","familias":null,"como":"a system gathers invoices and statements and delivers them to your accountant in order","unidad1":"submission"},{"id":"presupuesto","area":"dir","titulo":"Budget control","minutos":40,"volumen":[1,3,8],"unidad":"reviews","cada":"each","familias":null,"como":"a system compares actual spend with the plan and flags variances","unidad1":"review"},{"id":"margen","area":"dir","titulo":"Margin by customer or project","minutos":30,"volumen":[2,6,15],"unidad":"calculations","cada":"each","familias":null,"como":"a system allocates income and costs and shows where you make money and where you lose it","unidad1":"calculation"},{"id":"ayudas","area":"dir","titulo":"Grants and subsidies","minutos":25,"volumen":[4,8,20],"unidad":"calls for applications","cada":"each","familias":null,"como":"a system monitors the official gazettes, flags those that fit and prepares the paperwork","unidad1":"call for applications"},{"id":"actas","area":"dir","titulo":"Meeting minutes","minutos":25,"volumen":[4,10,40],"unidad":"meetings","cada":"each","familias":null,"como":"a system writes the minutes and assigns the agreed actions","unidad1":"meeting"},{"id":"compras","area":"alm","titulo":"Supplier orders","minutos":8,"volumen":[15,60,200],"unidad":"orders","cada":"each","familias":null,"como":"a system prepares each order from what is missing and leaves it ready for approval","unidad1":"order"},{"id":"comparar","area":"alm","titulo":"Supplier comparison","minutos":20,"volumen":[2,6,20],"unidad":"comparisons","cada":"each","familias":null,"como":"a system reads each supplier’s rates and prepares the comparison","unidad1":"comparison"},{"id":"existencias","area":"alm","titulo":"Inventory replenishment","minutos":2,"volumen":[50,200,800],"unidad":"items","cada":"each","familias":["industria","distribucion","construccion_instalaciones","alimentacion","sanidad","otros"],"como":"a system compares inventory with orders and prepares the purchase proposal","unidad1":"item"},{"id":"entregas","area":"alm","titulo":"Delivery tracking","minutos":3,"volumen":[20,80,300],"unidad":"shipments","cada":"each","familias":["industria","distribucion","construccion_instalaciones","alimentacion"],"como":"a system monitors each shipment and warns you if it is late","unidad1":"shipment"},{"id":"licencias","area":"alm","titulo":"Licenses and subscriptions","minutos":8,"volumen":[5,15,40],"unidad":"renewals","cada":"each","familias":["servicios_profesionales","software_tecnologia","b2b_recurrente"],"como":"a system monitors each renewal and flags what you pay for without using","unidad1":"renewal"},{"id":"partes","area":"ope","titulo":"Daily work reports","minutos":5,"volumen":[40,200,480],"unidad":"reports","cada":"each","familias":["distribucion","alimentacion","sanidad","otros"],"como":"a system collects each report from a cell phone and records it without retyping","unidad1":"report"},{"id":"incidencias","area":"ope","titulo":"Incident log","minutos":6,"volumen":[10,40,150],"unidad":"incidents","cada":"each","familias":null,"como":"a system logs each incident, assigns it to the person responsible and warns you if it is late","unidad1":"incident"},{"id":"planificar","area":"ope","titulo":"Weekly planning","minutos":45,"volumen":[4,4,8],"unidad":"plans","cada":"each","familias":null,"como":"a system proposes how to split the work according to orders and the people available","unidad1":"plan"},{"id":"rutas","area":"ope","titulo":"Routes and visits","minutos":10,"volumen":[10,30,80],"unidad":"routes","cada":"each","familias":["distribucion","construccion_instalaciones","b2b_recurrente","alimentacion"],"como":"a system orders the day’s visits and notifies the customer","unidad1":"route"},{"id":"equipos","area":"ope","titulo":"Equipment maintenance","minutos":8,"volumen":[5,20,60],"unidad":"inspections","cada":"each","familias":["industria","alimentacion","construccion_instalaciones","sanidad","otros"],"como":"a system warns you of each inspection and keeps its history","unidad1":"inspection"},{"id":"avance","area":"ope","titulo":"Progress reports for customers","minutos":30,"volumen":[2,8,25],"unidad":"reports","cada":"each","familias":["construccion_instalaciones","servicios_profesionales"],"como":"a system gathers what is done and what is pending and prepares the report for review","unidad1":"report"},{"id":"horarios","area":"per","titulo":"Time recording","minutos":2,"volumen":[100,400,1200],"unidad":"timesheets","cada":"each","familias":["industria","distribucion","construccion_instalaciones","alimentacion","b2b_recurrente","sanidad","otros"],"como":"a system collects each person’s hours and flags those missing or inconsistent","unidad1":"timesheet"},{"id":"nominas","area":"per","titulo":"Payroll data","minutos":6,"volumen":[8,30,120],"unidad":"pay stubs","cada":"each","familias":null,"como":"a system gathers hours, overtime and absences and prepares the sheet for your accountant","unidad1":"pay stub"},{"id":"personal","area":"per","titulo":"New hires, departures and vacations","minutos":10,"volumen":[3,10,30],"unidad":"requests","cada":"each","familias":null,"como":"a system collects each person’s details, prepares the document and warns you of the dates","unidad1":"request"},{"id":"gastos","area":"per","titulo":"Expense claims","minutos":4,"volumen":[10,60,250],"unidad":"receipts","cada":"each","familias":null,"como":"a system reads each receipt, assigns it to its project and sets aside those that break the rules","unidad1":"receipt"},{"id":"candidatos","area":"per","titulo":"Recruitment","minutos":5,"volumen":[10,30,100],"unidad":"résumés","cada":"each","familias":null,"como":"a system summarizes each résumé against the role; the decision is a person’s","unidad1":"résumé"},{"id":"cursos","area":"per","titulo":"Courses and health and safety","minutos":10,"volumen":[3,10,30],"unidad":"courses","cada":"each","familias":null,"como":"a system monitors each course’s expiry and gathers the certificates","unidad1":"course"},{"id":"turnos","area":"per","titulo":"Shifts and schedules","minutos":45,"volumen":[4,4,8],"unidad":"schedules","cada":"each","familias":["industria","distribucion","construccion_instalaciones","alimentacion","otros"],"como":"a system proposes the shift schedule based on availability, vacations and workload","unidad1":"schedule"},{"id":"vencimientos","area":"cum","titulo":"Expiries and renewals","minutos":10,"volumen":[5,20,60],"unidad":"documents","cada":"each","familias":null,"como":"a system monitors each date and prepares the renewal well in advance","unidad1":"document"},{"id":"inspecciones","area":"cum","titulo":"Inspections and audits","minutos":6,"volumen":[10,60,200],"unidad":"records","cada":"each","familias":null,"como":"a system collects each record and leaves the audit documentation ready","unidad1":"record"},{"id":"normativa","area":"cum","titulo":"Regulatory changes","minutos":20,"volumen":[4,8,20],"unidad":"notices","cada":"each","familias":null,"como":"a system reads the official gazettes and summarizes only what affects your business","unidad1":"notice"},{"id":"clausulas","area":"cum","titulo":"Review of contracts received","minutos":30,"volumen":[2,6,20],"unidad":"contracts","cada":"each","familias":null,"como":"a system flags deadlines, penalties and unusual clauses; the decision is a person’s","unidad1":"contract"},{"id":"cuestionarios","area":"cum","titulo":"Customer questionnaires","minutos":45,"volumen":[1,3,8],"unidad":"questionnaires","cada":"each","familias":null,"como":"a system answers using the data already supplied and sets aside the new questions","unidad1":"questionnaire"},{"id":"subcontratas","area":"cum","titulo":"Subcontractor documentation","minutos":12,"volumen":[5,20,80],"unidad":"documents","cada":"each","familias":["industria","construccion_instalaciones","b2b_recurrente"],"como":"a system requests, collects and checks each document and flags those missing","unidad1":"document"}], AREAS = T('areas'), PROGRAMAS = T('programas'), TOPES = {"mes":80,"tarea":40,"minimo":5,"jornada":8}, FUENTE = T('fuente');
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
