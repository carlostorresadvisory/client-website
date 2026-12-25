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
  var H = crearT({"fmt":{"mil":" ","dec":",","neg":"−","eur":"{n} €","m":"{n} M€","k":"{n} k€","kc":"{n} k","pc":"{n} %","y":" et ","local":"fr-FR"},"fuente":"Capittal, 1er juillet 2026","areas":{"cap":"Acquisition de clients","ven":"Ventes et relation client","adm":"Administration","dir":"Direction et finance","alm":"Achats et stock","ope":"Opérations","per":"Personnel","cum":"Réglementation et qualité"},"programas":{"comunes":["Excel et e-mail","SAP","Sage","Business Central (Navision)","Odoo","Holded","a3","Factusol"],"sector":{"distribucion":["Shopify ou WooCommerce"],"construccion_instalaciones":["Presto"],"industria":["ManWinWin"],"b2b_recurrente":["HubSpot"],"servicios_profesionales":["HubSpot"],"software_tecnologia":["HubSpot","Jira"]},"otro":"Autre logiciel ou sur mesure","ninguno":"Aucun : papier ou WhatsApp"},"c":{"contacto":{"enviando":"Envoi de votre demande…","recibidoMensaje":"J’ai bien reçu votre message. Je vous répondrai personnellement.","recibido":"J’ai bien reçu votre demande.","error":"Votre demande ne m’est pas parvenue. Écrivez-moi à carlos@ctadvisory.es."},"menos":"Moins : {nombre}","mas":"Plus : {nombre}","areas":"Domaines","pregunta":"Question {n} sur {total}","confirmaUna":"Confirmez le chiffre","confirmaVarias":"Confirmez chaque chiffre","sinConfirmar":"non confirmé"},"v":{"campos":{"ventas":"Chiffre d’affaires","margen":"Marge d’EBITDA","deuda":"Dette financière","caja":"Trésorerie disponible","local":"Immobilier d’exploitation","otros":"Autres actifs"},"cas":{"negocio":"Activité","activos":"Actifs","deuda":"Dette","caja":"Trésorerie","socios":"Pour les associés","pagar":"À payer","cajaNeta":"Trésorerie nette","deudaNeta":"Dette nette"},"factores":{"crece":["Évolution du chiffre d’affaires","Le chiffre d’affaires progresse.","Le chiffre d’affaires se maintient ou progresse peu.","Le chiffre d’affaires recule. Un acquéreur demandera une explication."],"solo":["Dépendance vis-à-vis du dirigeant","L’entreprise peut fonctionner sans son dirigeant.","Les décisions importantes passent par le dirigeant.","La gestion quotidienne dépend du dirigeant.","Elle fonctionne quelques semaines sans son dirigeant, avec quelques sollicitations."],"cliente":["Poids du premier client","Le portefeuille de clients est diversifié.","Le premier client compte, sans être décisif.","Les comptes dépendent de ce client."],"repite":["Revenus récurrents","L’essentiel se répète chaque année.","Environ la moitié se répète chaque année.","Une bonne part du chiffre d’affaires doit être renouvelée chaque année."]},"cuantos":["","Un facteur","Deux facteurs","Trois facteurs","Quatre facteurs"],"resta":{"ninguno":"Les quatre facteurs sont favorables","empresaUno":"{cuantos} lui fait perdre jusqu’à {total}","empresaVarios":"{cuantos} lui font perdre jusqu’à {total}","compra":"{cuantos} à négocier sur le prix, jusqu’à {total}"},"hasta":"jusqu’à {importe}","favorable":"Favorable","veces":"{n} fois l’EBITDA","obj":{"titulo":"Votre objectif","compraTitulo":"Votre acquisition","compra":["Mieux vaut revoir les comptes avant de convenir d’un prix.","L’étape suivante est un dossier de décision, avec fourchette de valeur.","L’étape suivante est une cartographie des cibles, avec une fiche anonyme de chacune."],"empresa":{"informe":"Un rapport de valorisation complet peut être présenté à un acquéreur, un associé ou une banque.","cuaderno":"L’étape suivante est le dossier de cession, le document qui présente votre entreprise aux acquéreurs ou aux investisseurs.","banco":"La valeur sert de référence face à la banque ou à un associé. L’étape suivante est de préparer les comptes et la destination du financement.","negociarHay":"La dette nette équivaut à {veces}. C’est le point de départ pour négocier délais et montants avec les banques.","negociarSupera":"La dette nette dépasse ce que le secteur paie pour tout l’EBITDA ({max} fois au maximum) : le bénéfice ne la soutient pas. C’est le point de départ pour négocier délais et montants avec les banques.","negociarNo":"La trésorerie couvre toute la dette bancaire : avant de négocier, mieux vaut revoir les échéances.","gestion":"Un rapport mensuel avec les chiffres expliqués, les écarts par rapport au prévu et les décisions en attente."}},"activos":{"titulo":"Actifs","local":"Inclut {activos} d’actifs, à valeur de marché. Pour ne pas compter deux fois le local, un loyer estimé de {alquiler} par an est déduit de l’EBITDA.","ajenos":"Inclut {activos} d’actifs hors exploitation, à leur valeur de marché et avant l’impôt sur une éventuelle cession."},"negocio":{"titulo":"Activité","sinAlquiler":"Le résultat ne couvre pas un loyer de marché : la valeur est dans les actifs."},"plazo":{"empresa":["Avec moins d’un an, il faut d’abord mettre les comptes en ordre et choisir un seul facteur.","Un à deux ans permettent de corriger ce qui pèse le plus et de le faire apparaître dans les comptes.","Avec ce délai, tout ce qui retire aujourd’hui de la valeur peut être travaillé.","Sans date fixe, ce chiffre sert de point de départ pour mesurer chaque amélioration."],"compra":["Avec moins d’un an, mieux vaut demander les comptes sans attendre.","Un à deux ans permettent de comparer plusieurs sociétés avant de choisir.","Avec ce délai, vous pouvez attendre la société qui convient.","Sans date fixe, ce chiffre sert de référence pour comparer."]},"chica":"À cette taille, la valeur dépend surtout de la personne qui dirige l’entreprise.","falta":["quel acquéreur paierait le plus, comment défendre le chiffre et ce qu’il faut corriger avant","quel acquéreur paierait le plus, comment défendre le chiffre et ce qu’il faut corriger avant","quelle dette votre entreprise peut supporter, ce que demandera la banque et ce qu’il faut corriger avant","quel calendrier de paiements vous pouvez tenir, quels documents demandera chaque banque et ce qu’il faut corriger avant","ce qui génère la marge, ce qui s’écarte du prévu et ce qu’il faut corriger avant"],"rango":"{min} à {max}","titulo":{"empresa":"Valeur indicative de votre entreprise","compraBusca":"Valeur indicative d’une entreprise comme celle que vous cherchez","compra":"Valeur indicative de l’entreprise"},"perfil":"{sector} · EBITDA {ebitda}","perfilAlquiler":" · {neto} après loyer","neto":{"m":"{min} à {max} M€","mUno":"{n} M€","k":"{min} à {max} k€","kUno":"{n} k€","deudaSupera":{"empresa":"La dette dépasse la valeur estimée : mieux vaut la restructurer avant une cession","compra":"La dette dépasse la valeur estimée : c’est le premier point à négocier"},"conActivos":{"empresa":"Pour les associés, avec les actifs, après dette et trésorerie et avant impôts","compra":"Pour les parts, avec les actifs, après dette et trésorerie"},"sinActivos":{"empresa":"Pour les associés, après dette et trésorerie et avant impôts","compra":"Pour les parts, après dette et trésorerie"}},"punto":{"sin":"Sans effet tant que le résultat ne couvre pas le loyer","por":"Pour chaque point de marge en plus"},"multiplo":"{n} ×","mult":{"sin":"Multiple du secteur, sans effet : le résultat ne couvre pas le loyer","veces":"Multiple de {base}. Pour {sector} et cette taille, entre {min} et {max}","baseAlquiler":"l’EBITDA après loyer","baseEbitda":"l’EBITDA","sectorDirecto":"ce secteur","sectorSimilar":"un secteur similaire"},"notas":{"plazo":"Votre délai","advertencia":"Une mise en garde"},"adv":{"base":"Estimation : ce n’est ni une valorisation ni une expertise. Elle correspond à 100 % de l’entreprise et n’inclut pas les investissements en attente.","compra":"Fourchette de référence pour le profil décrit : le prix d’une entreprise précise ressort de son analyse."},"sig":{"compraBusca":"Quelles entreprises correspondent, comment financer l’acquisition et quel est le maximum raisonnable.","compra":"Quelle est la qualité des comptes, quels risques pèsent sur le prix et quel est le maximum raisonnable."},"como":{"base":"L’EBITDA est le bénéfice avant amortissements, intérêts et impôts : chiffre d’affaires multiplié par la marge. Il est multiplié par un multiple du secteur, avec 20 % de plus et de moins. Multiples : {fuente}. L’évolution du chiffre d’affaires, la dépendance, le premier client et les revenus récurrents font varier ce multiple dans la fourchette du secteur ; le poids de chacun est un critère de CT Advisory. « Jusqu’à » est l’écart avec la meilleure réponse possible.","sinMultiplo":"Ce secteur n’a pas de multiple publié : on utilise le plus proche, la distribution spécialisée.","descuento":"En dessous d’un million d’EBITDA, un point est retiré ; c’est aussi un critère de CT Advisory.","alquiler":"L’immobilier d’exploitation est ajouté à sa valeur de marché et un loyer de {pct} % de cette valeur par an est déduit, un critère de CT Advisory.","activos":"Les actifs sont ajoutés sans déduire les impôts ni les coûts d’une cession.","cierre":"Le multiple inclut déjà les machines et les stocks."},"ia":{"prompt":"J’ai utilisé le calculateur de valeur d’entreprise de CT Advisory. Secteur : {sector}. Chiffre d’affaires : {ventas}. Marge d’EBITDA : {margen}. Dette financière : {deuda}. Trésorerie disponible : {caja}. Immobilier d’exploitation : {local}. Autres actifs : {otros} (les actifs sont inclus dans la valeur). Résultat : {resultado} avant dette et trésorerie, avec un multiple de {veces} fois l’EBITDA. {cierre}","entre":"entre {min} et {max}","sinNegocio":"L’activité ne couvre pas un loyer de marché : la valeur est dans les actifs. Expliquez-moi ce que cela signifie.","conNegocio":"{resta}. Expliquez-moi ce que cela signifie et quels facteurs font monter ou baisser cette valeur."},"q":{"buscaGenerica":"Décrivez l’entreprise que vous recherchez.","objetivo":{"dim":"Objectif","t":{"empresa":"Quel objectif avez-vous pour votre entreprise ?","compra":"Où en est l’acquisition ?"},"ops":{"empresa":["Connaître sa valeur","Céder ou faire entrer un associé","Obtenir un financement","Restructurer la dette","Améliorer le pilotage financier"],"compra":["En discussion avec le propriétaire","Avec une cible identifiée","En recherche"]}},"sector":{"dim":"Secteur","t":{"empresa":"Quelle est l’activité de votre entreprise ?","compra":"Quelle est l’activité de l’entreprise ?"},"ayudaBusca":"Indiquez le secteur recherché."},"ventas":{"dim":"Taille","t":"Quel est le chiffre d’affaires annuel ?","ayudaBusca":"Indiquez la taille recherchée.","ayuda":"Un chiffre approximatif suffit, celui du dernier exercice."},"margen":{"dim":"Rentabilité","t":"Quelle est votre marge d’EBITDA ?","tramo":"À partir de 1 M€ de résultat annuel, le marché paie un multiple plus élevé : près de ce chiffre, la fourchette change de tranche.","base":"{n} € pour 100 € facturés, avant amortissements, intérêts et impôts.","busca":"Décrivez l’entreprise que vous recherchez.","perdidas":"Avec des pertes, un multiple ne mesure pas la valeur de l’entreprise. Indiquez la marge d’une année normale ou réservez un appel.","alto":"C’est une marge peu courante dans ce secteur. Vérifiez qu’il s’agit bien de l’EBITDA : bénéfice avant amortissements, intérêts et impôts.","sociedades":"Avec plusieurs sociétés, répondez pour celle qui est vendue.","usted":"vous","elPropietario":"le propriétaire","sueldo":"Déduisez un salaire de marché pour {quien}. Si le local n’appartient pas à l’entreprise mais à son dirigeant, déduisez aussi ce qui manque pour payer un loyer de marché."},"crece":{"dim":"Chiffre d’affaires","t":"Comment le chiffre d’affaires a-t-il évolué ces trois dernières années ?","ops":["Il a progressé de plus de 15 % par an","Il a progressé de 5 % à 15 % par an","Il s’est maintenu ou a progressé de moins de 5 % par an","Il a baissé, jusqu’à 10 % au total","Il a baissé de plus de 10 % au total"]},"deuda":{"dim":"Dette et actifs","t":"Quels sont la dette, la trésorerie et les actifs de l’entreprise ?","ayuda":"Actifs à valeur de marché, uniquement ceux de cette entreprise. Si le local n’appartient pas à l’entreprise mais à son dirigeant, ne l’incluez pas : il va dans la marge. Dans la dette, incluez crédit-bail et prêts d’associés ; dans la trésorerie, seulement celle dont l’entreprise n’a pas besoin pour fonctionner.","otros":"Autres actifs : appartements, terrains, placements"},"solo":{"dim":"Équipe","t":{"empresa":"Si vous vous absentiez, comment fonctionnerait l’entreprise ?","compra":"Si le propriétaire s’absentait, comment fonctionnerait l’entreprise ?"},"ops":["Normalement, pendant des mois","Bien pendant quelques semaines, avec quelques sollicitations","Quelques jours ; les décisions importantes attendraient","Difficilement, y compris avec les clients principaux","Aujourd’hui, elle aurait du mal à fonctionner"]},"cliente":{"dim":"Clients","t":"Quelle part du chiffre d’affaires représente le premier client ?","ops":["Moins de 10 %","Entre 10 % et 20 %","Entre 20 % et 35 %","Entre 35 % et 50 %","Plus de 50 %"]},"repite":{"dim":"Revenus","t":"Quelle part des revenus se répète chaque année ?","ayuda":"Par contrat, ou par des clients qui achètent de façon régulière.","ops":["Plus de 80 %","Entre 60 % et 80 %","Entre 40 % et 60 %","Entre 20 % et 40 %","Moins de 20 %"]},"cuando":{"dim":"Délai","empresa":["Quand prévoyez-vous d’utiliser ce chiffre ?","Quel délai vous êtes-vous fixé pour céder ou faire entrer un associé ?","Quel délai vous êtes-vous fixé pour obtenir le financement ?","Quel délai vous êtes-vous fixé pour restructurer la dette ?","Quel délai vous êtes-vous fixé pour améliorer le pilotage financier ?"],"defecto":"Quel délai vous êtes-vous fixé ?","compra":"Dans quel délai prévoyez-vous d’acheter ?","ops":["En moins d’un an","Dans un à deux ans","Dans trois ans ou plus","Pas encore de date"]}}},"h":{"hora":{"uno":"{n} heure","otras":"{n} heures"},"jornada":{"uno":"{n} journée","otras":"{n} journées"},"minuto":{"uno":"{n} minute","otros":"{n} minutes"},"datos":[["Saisies de nouveau, à la main","Chaque donnée serait enregistrée une seule fois."],["Par fichiers exportés et importés","L’échange de fichiers est l’une des premières choses que l’on automatise."],["Par connexion entre certains logiciels","On conserve ce qui fonctionne déjà et on complète ce qui manque."],["Sur papier ou en PDF","Il y a une étape préalable : transformer ces documents en données."]],"meta":[["Croître sans augmenter les effectifs","Cela représente {jornadas} par mois pour absorber plus de travail avec la même équipe."],["Consacrer plus de temps aux clients","Cela représente {jornadas} par mois à consacrer aux clients."],["Réduire erreurs et retards","Le système confronte chaque document à la commande et au précédent ; les écarts arrivent à une personne avant d’arriver au client."],["Avoir les chiffres à temps","Les chiffres se mettent à jour à chaque donnée enregistrée, sans attendre la clôture."],["Réduire les coûts","Cela représente {anual} par an, avant le coût de construire et d’entretenir le système."]],"punto":["On commence par une seule tâche, sans changer de logiciels, et votre équipe la valide avant de continuer.","L’étape suivante est un système connecté à vos logiciels, avec un contrôle sur les données partagées.","On part de ce qui fonctionne déjà. Ce calcul ne retient que les tâches qui restent manuelles.","On examine d’abord pourquoi cela n’a pas fonctionné. Ensuite, une seule tâche, mesurée sur des données réelles."],"excelCorreo":["Excel","la messagerie"],"suyo":"vos logiciels","datosSector":{"sanidad":"des données de patients","servicios_profesionales":"des données de clients soumises au secret professionnel"},"datosDefecto":"des données de clients ou de salariés","prog":{"ninguno":"La première étape est de recevoir commandes et factures en format numérique.","permite":"{lista} permet de se connecter ou d’échanger des fichiers, selon la version.","permiten":"{lista} permettent de se connecter ou d’échanger des fichiers, selon la version.","comprueba":"La connexion avec {lista} est la première chose vérifiée.","otro":"votre autre logiciel"},"cierre":{"sinAhorro":"En dessous de {min} heures par mois, l’économie ne compense pas le coût de construction d’un système.","tituloSi":"Étape suivante : la mise en service","tituloNo":"Étape suivante : revoir d’autres tâches","texto":"« {tarea} » peut libérer jusqu’à {horas} par mois. Reste à déterminer le coût, le délai de retour sur investissement et l’intégration avec {suyo}.","textoNo":"Lors de l’appel, nous pouvons analyser si un système est rentable pour d’autres tâches."},"titulo":{"empresa":"Heures que votre équipe pourrait récupérer","compra":"Heures récupérables dans votre société détenue"},"noRentable":"Aujourd’hui, un système n’est pas rentable","alMes":"{horas} par mois","diasPie":"Chaque case, une journée de {horas} heures que votre équipe récupère par mois.","comentario":"Ce que vous avez écrit dans votre commentaire n’entre pas dans ce chiffre ; nous le voyons lors de l’appel.","unidadMes":"{unidad} par mois","menos":"Moins : {unidad}","mas":"Plus : {unidad}","eurAnio":"Par an, à {coste} l’heure","masProgramas":"{primero} et {n} autres","notas":{"empezar":"Par où commencer","programas":"Vos logiciels","datos":"Vos données","objetivo":"Votre objectif","partida":"Votre point de départ","advertencia":"Une mise en garde"},"adv":"C’est une estimation. Elle se vérifie avec un mois de données réelles, et une personne de votre équipe valide toujours. Si {datos} interviennent, on décide d’abord où elles sont conservées et qui les voit.","como":{"tarea":"{titulo} : {volumen} {unidad}, {minutos} d’économie pour {cada}","cierre":"Les minutes sont une hypothèse de CT Advisory. Plafond : {tarea} heures par tâche et {mes} au total, un critère prudent de CT Advisory, et non le chiffre d’une enquête.","tope":"Le calcul est plafonné à {tarea} heures par tâche et {mes} au total, et le plafond a été appliqué ici."},"ia":{"prompt":"J’ai utilisé le calculateur d’heures de CT Advisory. Secteur : {sector}. Tâches manuelles : {tareas}. Logiciels : {programas}. Résultat : {horas} par mois, {anual} par an. Expliquez-moi ce que je dois avoir préparé pour automatiser la première tâche.","tarea":"{titulo} ({volumen} {unidad} par mois)"},"rotulo":"{titulo} · {unidad}","k":{"jornadas":"Journées par mois","primera":"La tâche qui libère le plus d’heures","programas":"Logiciels à intégrer"},"q":{"sector":{"dim":"Secteur","t":{"empresa":"Quelle est l’activité de votre entreprise ?","compra":"Quelle est l’activité de votre société détenue ?"},"ayuda":{"compra":"Pour une société détenue ; vous pouvez recommencer."}},"equipo":{"dim":"Équipe","t":"Combien de personnes composent l’équipe ?","ops":["Moins de 10","De 10 à 49","50 ou plus"]},"areas":{"dim":"Domaines","t":"Dans quels domaines y a-t-il le plus de travail manuel ?","ayuda":"Choisissez-en trois au maximum."},"tareas":{"dim":"Tâches","t":"Quelles tâches sont réalisées aujourd’hui à la main ?","ayuda":"Choisissez-en cinq au maximum. Si la vôtre manque, vous pourrez l’écrire à la fin."},"vol":{"dim":"Volume","t":"Avec quel volume mensuel ?","ayuda":"Chiffres estimés pour une entreprise de cette taille. Ajustez-les aux vôtres."},"programas":{"dim":"Logiciels","t":"Avec quels logiciels travaillez-vous ?","ayuda":"Choisissez-en quatre au maximum."},"datos":{"dim":"Données","t":"Comment les données arrivent-elles dans vos logiciels ?"},"coste":{"dim":"Coût","t":"Quel est le coût d’une heure de ce travail ?","ayuda":"Salaire et cotisations. Si vous n’avez pas la donnée, gardez 20 €.","barra":"Coût horaire"},"meta":{"dim":"Objectif","t":"Que voulez-vous obtenir avec ces heures ?"},"uso":{"dim":"Expérience de l’IA","t":{"empresa":"Quel usage votre entreprise fait-elle aujourd’hui de l’intelligence artificielle ?","compra":"Quel usage votre société détenue fait-elle aujourd’hui de l’intelligence artificielle ?"},"ops":["Aucun pour l’instant","Usage individuel, avec des outils comme ChatGPT","Des tâches sont déjà automatisées","Un projet précédent n’a pas abouti"]}}},"d":{"proy":{"base":"Avec des frais de 0,2 %, inflation espagnole déduite, {propio} équivalent à environ {hoy} d’aujourd’hui. Avec des frais de 2 %, le résultat est inférieur de {costes} en dix ans.","uno":"Au bout d’un an, avec des frais de 0,2 %, cela donnerait {propio} et avec des frais de 2 % {banco} : l’écart est de {costes}.","corto":"Votre horizon est plus court : {plazo}, cela donnerait {propio} avec des frais de 0,2 % et {banco} avec des frais de 2 %.","nota":"La projection n’utilise pas les {x} : elle rejoue dix ans avec la série réelle de chaque décennie depuis 2000 et fait la moyenne des résultats.","notaUno":"La projection n’utilise pas les {x} : elle rejoue un an avec la série réelle de chaque année depuis 2000 et fait la moyenne des résultats.","plazoVarios":"au bout de {n} ans"},"alMes":"{importe} par mois","hoy":"{importe} aujourd’hui","cadaMes":"{importe} chaque mois","pie":{"ejemplo":"Exemple avec {importes}, sans intérêts et avec l’inflation espagnole des dix dernières années.","ilustracion":"Illustration avec {importes}, sans intérêts et avec l’inflation espagnole des dix dernières années."},"metas":{"hipoteca":{"opcion":"Un prêt immobilier ou d’autres dettes","nombre":"le prêt immobilier et les dettes","analiza":"comment vos dettes s’articulent avec votre investissement"},"vivienda":{"opcion":"L’achat d’un logement","nombre":"l’achat d’un logement"},"hijos":{"opcion":"Les études des enfants","nombre":"les études des enfants"},"jubilacion":{"opcion":"La retraite","nombre":"la retraite"},"inmuebles":{"opcion":"Biens immobiliers détenus","nombre":"vos biens immobiliers","analiza":"quel poids ont vos biens immobiliers dans l’ensemble","fuera":"vos biens immobiliers","fueraPlural":true},"sociedad":{"opcion":"Capital dans une société que vous détenez","nombre":"le capital de votre société","analiza":"quel capital conserver dans la société et lequel dans votre patrimoine personnel","fuera":"votre société"},"negocio":{"opcion":"Une entreprise à vous","nombre":"votre entreprise"},"nada":{"opcion":"Aucun de ceux-ci, pour l’instant","nombre":""}},"fuera":{"forma":"{sujeto} ne fait pas partie de cette répartition.","forman":"{sujeto} ne font pas partie de cette répartition."},"concreta":"le capital nécessaire, le délai et l’épargne","sig":{"aparte":"Il analyse aussi {lista}.","analiza":"Le plan personnel analyse {lista}.","determina":"Le plan personnel détermine {concreta}.","uno":"Le plan personnel détermine si ce capital suffit pour {fin} et précise {concreta}.","varios":"Le plan personnel détermine si ce capital suffit pour {fines}. Il précise {concreta}."},"sigPlan":"Avec la moyenne des décennies depuis 2000 et des frais de 0,2 %, le résultat serait de {importe}. {frase}","sigPlanUno":"Avec la moyenne des années depuis 2000 et des frais de 0,2 %, au bout d’un an, le résultat serait de {importe}. {frase}","aporte":{"cabecera":"Capital que je veux investir : {importes}.","hoy":"{importe} disponibles aujourd’hui","mes":"{importe} chaque mois","contemplar":"Le plan doit prendre en compte {metas}."},"clases":{"rentaVariableGlobal":"Actions (S&P 500)","inmobiliarioCotizado":"Immobilier","materiasPrimas":"Matières premières","rentaFija":"Obligations","monetario":"Marché monétaire"},"q":{"origen":{"dim":"Votre capital","t":"Quel capital voulez-vous investir ?","ops":["Versement mensuel","Capital disponible","Les deux"],"inicial":"Capital disponible","mensual":"Versement mensuel"},"metas":{"dim":"Votre plan","t":"Que doit prendre en compte votre plan ?","ayuda":"Choisissez-en trois au maximum."}}},"doc":{"pendientes":"Questions en suspens","valor":{"catEmpresa":"Votre entreprise, en chiffres","catCompra":"Votre acquisition, en chiffres","negocio":"Activité, valeur centrale","activos":"Plus d’actifs","deuda":"Moins de dette financière","caja":"Plus de trésorerie disponible","sub":"{sector} · {ventas} de chiffre d’affaires · {margen} de marge d’EBITDA","pasoEmpresa":"De la valeur de l’entreprise au montant revenant aux associés","pasoCompra":"De la valeur de l’entreprise au montant à payer","efecto":"Effet d’une variation de la marge","cabTabla":["Marge d’EBITDA","Valeur de l’entreprise"],"nota":"Estimation : ce n’est ni une valorisation ni une expertise. Elle part des données indiquées sur le site, sans revue des comptes. Elle correspond à 100 % de l’entreprise et n’inclut pas les investissements en attente.","notaFuente":"Multiples : {fuente}. Le poids de chaque facteur est un critère de CT Advisory. « Jusqu’à » est l’écart avec la meilleure réponse possible.","notaFuenteDescuento":"Multiples : {fuente}. Le poids de chaque facteur et le point retiré en dessous d’un million d’EBITDA sont des critères de CT Advisory. « Jusqu’à » est l’écart avec la meilleure réponse possible."},"horas":{"cat":"Optimisation des processus","equipo":["moins de 10 personnes","de 10 à 49 personnes","50 personnes ou plus"],"sub":"{sector} · {equipo}","con":" · avec {programas}","kJornadas":"Journées d’une personne, chaque mois","porTarea":"Heures par tâche","h":"{n} h","detalle":"Détail du calcul","cabTabla":["Tâche","Par mois","Économie pour chacune","Heures"],"min":"{n} min","nota":"Estimation. Les volumes sont ceux indiqués sur le site ; les minutes économisées sont une hypothèse de CT Advisory et se vérifient avant de construire quoi que ce soit. Plafond : {tarea} heures par tâche et {mes} au total."},"reparto":{"cat":"Planification financière","titulo":"La répartition qui ressort de vos réponses","cifra":"{n} % en classes de croissance","peso":"Poids de chaque classe d’actifs","pct":"{n} %","proyeccion":"Projection à dix ans avec la moyenne des décennies depuis 2000, avec {importes}","proyeccionUno":"Projection à un an avec la moyenne des années depuis 2000, avec {importes}","aportado":"Total versé","banco":"Avec des frais de 2 %","propio":"Avec des frais de 0,2 %","nota":"Simulation sur données historiques, en euros, hors impôts et avec les frais indiqués. Les actions suivent le S&P 500 dividendes inclus : les 500 plus grandes entreprises des États-Unis, soit 64,7 % de l’indice mondial MSCI ACWI au 30 novembre 2026. Immobilier et obligations : aussi des données des États-Unis. Les performances passées ne garantissent pas les performances futures. Usage pédagogique : ce n’est pas un conseil en investissement et aucun produit ni établissement n’est nommé. CT Advisory n’est pas inscrite auprès de la CNMV."}}}), T = H.T, miles = H.miles, eur = H.eur, eurV = H.eurV, decM = H.decM, dec = H.dec, corto = H.corto, cortoM = H.cortoM, pc = H.pc, juntar = H.juntar;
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
  var NOMBRES = {"industria":["Industrie","M3 20V10l6 4v-4l6 4V5h5v15z"],"distribucion":["Distribution et commerce","M2 6h11v10H2zM13 10h5l3 3v3h-8M6 16v2.5M17 16v2.5"],"construccion_instalaciones":["Construction et installations","M4 20V9l8-5 8 5v11zM10 20v-6h4v6"],"alimentacion":["Alimentation","M5 4v5a3 3 0 006 0V4M8 12v8M18 20V4c-2 1-3 4-3 8h3"],"servicios_profesionales":["Services professionnels","M3 8h18v11H3zM9 8V5h6v3M3 13h18"],"b2b_recurrente":["Services sous contrat","M5 11a7 7 0 0112-4l2 2M19 4v5h-5M19 13a7 7 0 01-12 4l-2-2M5 20v-5h5"],"sanidad":["Santé","M9 4h6v5h5v6h-5v5H9v-5H4V9h5z"],"software_tecnologia":["Logiciels","M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"],"otros":["Hôtellerie, enseignement et autres","M5 12h.01M12 12h.01M19 12h.01"]}, TAREAS = [{"id":"facturas","area":"adm","titulo":"Factures fournisseurs","minutos":4,"volumen":[40,120,400],"unidad":"factures","cada":"chacune","como":"un système lit chaque facture reçue par e-mail, relève fournisseur, date, montant et TVA, et la comptabilise","familias":null,"unidad1":"facture"},{"id":"conciliacion","area":"adm","titulo":"Rapprochement bancaire","minutos":1,"volumen":[100,300,900],"unidad":"mouvements bancaires","cada":"chacun","como":"un système rapproche chaque mouvement bancaire de sa facture et ne met de côté que ceux qu’il ne retrouve pas","familias":null,"unidad1":"mouvement bancaire"},{"id":"pedidos","area":"ven","titulo":"Commandes et bons de livraison","minutos":5,"volumen":[30,150,480],"unidad":"commandes ou bons de livraison","cada":"chacun","como":"un système saisit chaque commande reçue dans le logiciel de gestion et prépare son bon de livraison","familias":["distribucion","industria","alimentacion"],"unidad1":"commande ou bon de livraison"},{"id":"presupuestos","area":"ven","titulo":"Devis et bons de travaux","minutos":15,"volumen":[15,40,120],"unidad":"devis ou bons de travaux","cada":"chacun","como":"un système prépare le devis à partir de la demande du client et transforme le bon de travaux en facture","familias":["construccion_instalaciones","servicios_profesionales","b2b_recurrente"],"unidad1":"devis ou bon de travaux"},{"id":"cobros","area":"adm","titulo":"Relance des impayés","minutos":8,"volumen":[10,30,90],"unidad":"factures échues","cada":"chacune","como":"un système repère la facture échue, rédige la relance au client et le relance jusqu’au paiement","familias":null,"unidad1":"facture échue"},{"id":"consultas","area":"ven","titulo":"Demandes et rendez-vous","minutos":4,"volumen":[60,200,600],"unidad":"demandes","cada":"chacun","como":"un système répond aux demandes récurrentes et inscrit chaque rendez-vous à l’agenda","familias":["industria","distribucion","construccion_instalaciones","alimentacion","servicios_profesionales","b2b_recurrente","software_tecnologia","otros"],"unidad1":"demande"},{"id":"ind-ordenes-fabricacion","area":"ope","titulo":"Ordres de fabrication","minutos":18,"volumen":[8,30,100],"unidad":"ordres","cada":"chacun","como":"un système crée chaque ordre avec ses phases et ses matières à partir de la commande","familias":["industria"],"unidad1":"ordre"},{"id":"ind-partes-produccion","area":"ope","titulo":"Relevés de production","minutos":8,"volumen":[45,150,300],"unidad":"relevés","cada":"chacun","como":"un système recueille les heures de machine et d’opérateur et les affecte à leur ordre","familias":["industria"],"unidad1":"relevé"},{"id":"ind-recepcion-materia-prima","area":"alm","titulo":"Réception des matières","minutos":7,"volumen":[50,170,340],"unidad":"bons de livraison","cada":"chacun","como":"un système lit le bon de livraison du fournisseur, le compare à la commande et enregistre l’entrée","familias":["industria"],"unidad1":"bon de livraison"},{"id":"ind-expedicion-clientes","area":"alm","titulo":"Expédition et bons de livraison","minutos":6,"volumen":[60,200,400],"unidad":"expéditions","cada":"chacune","como":"un système prépare étiquettes et bon de livraison et prévient le transporteur","familias":["industria"],"unidad1":"expédition"},{"id":"ind-control-calidad","area":"cum","titulo":"Fiches de contrôle qualité","minutos":10,"volumen":[35,120,240],"unidad":"fiches","cada":"chacune","como":"un système recueille les mesures, signale celles qui sortent des tolérances et prépare la fiche","familias":["industria"],"unidad1":"fiche"},{"id":"ind-certificados-conformidad","area":"cum","titulo":"Certificats de conformité","minutos":10,"volumen":[35,120,240],"unidad":"certificats","cada":"chacun","como":"un système prépare le certificat avec les données du lot","familias":["industria"],"unidad1":"certificat"},{"id":"dis-albaranes-proveedor","area":"alm","titulo":"Bons de livraison fournisseurs","minutos":8,"volumen":[45,150,300],"unidad":"bons de livraison","cada":"chacun","como":"un système lit chaque bon de livraison, le compare à la commande et enregistre l’entrée","familias":["distribucion"],"unidad1":"bon de livraison"},{"id":"dis-inventario-mermas","area":"alm","titulo":"Inventaires, démarque et dates limites","minutos":15,"volumen":[4,10,40],"unidad":"comptages","cada":"chacun","como":"un système guide le comptage depuis le mobile et signale les écarts","familias":["distribucion"],"unidad1":"comptage"},{"id":"dis-arqueo-caja-tpv","area":"adm","titulo":"Clôture de caisse","minutos":5,"volumen":[60,200,480],"unidad":"clôtures","cada":"chacune","como":"un système compare les ventes aux espèces et aux paiements par carte et signale les écarts","familias":["distribucion"],"unidad1":"clôture"},{"id":"dis-cartas-porte-cmr","area":"ope","titulo":"Documents de transport","minutos":8,"volumen":[45,150,300],"unidad":"documents","cada":"chacun","como":"un système lit le document signé et prépare la facture du transport","familias":["distribucion"],"unidad1":"document"},{"id":"con-partes-obra","area":"ope","titulo":"Relevés d’heures et de matériaux","minutos":10,"volumen":[35,120,240],"unidad":"relevés","cada":"chacun","como":"un système lit chaque relevé, affecte heures et matériaux à son chantier et met à jour le coût","familias":["construccion_instalaciones"],"unidad1":"relevé"},{"id":"con-partes-maquinaria","area":"ope","titulo":"Relevés d’engins","minutos":6,"volumen":[60,200,400],"unidad":"relevés","cada":"chacun","como":"un système recueille les heures de chaque engin et les ajoute au coût du chantier","familias":["construccion_instalaciones"],"unidad1":"relevé"},{"id":"con-certificaciones","area":"ven","titulo":"Situations de travaux","minutos":15,"volumen":[10,40,150],"unidad":"situations","cada":"chacune","como":"un système prépare la situation avec les métrés et le format du client","familias":["construccion_instalaciones"],"unidad1":"situation"},{"id":"con-albaranes-material-obra","area":"alm","titulo":"Bons de livraison de matériaux sur chantier","minutos":8,"volumen":[45,150,300],"unidad":"bons de livraison","cada":"chacun","como":"un système lit le bon signé et le rattache à sa commande et à son chantier","familias":["construccion_instalaciones"],"unidad1":"bon de livraison"},{"id":"con-documentacion-calidad","area":"cum","titulo":"Documentation qualité","minutos":10,"volumen":[35,120,240],"unidad":"contrôles","cada":"chacun","como":"un système recueille chaque contrôle depuis le mobile et prépare le rapport","familias":["construccion_instalaciones"],"unidad1":"contrôle"},{"id":"ali-trazabilidad-appcc","area":"cum","titulo":"Traçabilité et lots","minutos":4,"volumen":[90,300,600],"unidad":"relevés","cada":"chacun","como":"un système conserve l’historique de chaque lot et signale toute dérive","familias":["alimentacion"],"unidad1":"relevé"},{"id":"ali-recepcion-materia-prima-alim","area":"alm","titulo":"Réception des matières premières","minutos":8,"volumen":[45,150,300],"unidad":"bons de livraison","cada":"chacun","como":"un système lit le bon de livraison, note le poids réel et enregistre l’entrée par lot","familias":["alimentacion"],"unidad1":"bon de livraison"},{"id":"ali-etiquetado-expedicion","area":"alm","titulo":"Étiquetage et expédition","minutos":6,"volumen":[60,200,400],"unidad":"expéditions","cada":"chacune","como":"un système prépare les étiquettes par lot et le bon de sortie","familias":["alimentacion"],"unidad1":"expédition"},{"id":"ali-controles-elaboracion","area":"ope","titulo":"Contrôles de fabrication","minutos":8,"volumen":[45,150,300],"unidad":"contrôles","cada":"chacun","como":"un système recueille chaque mesure et signale celles qui sortent des tolérances","familias":["alimentacion"],"unidad1":"contrôle"},{"id":"ser-parts-horas-proyectos","area":"ope","titulo":"Heures par projet","minutos":7,"volumen":[50,170,340],"unidad":"relevés d’heures","cada":"chacun","como":"un système recueille les heures de chaque personne et prépare la base de la facture","familias":["servicios_profesionales"],"unidad1":"relevé d’heures"},{"id":"ser-revisiones-cliente","area":"ope","titulo":"Modifications et validations","minutos":8,"volumen":[45,150,300],"unidad":"retours","cada":"chacun","como":"un système réunit les commentaires du client et prévient dès qu’il y a validation","familias":["servicios_profesionales"],"unidad1":"retour"},{"id":"ser-facturas-gastos-despacho","area":"ope","titulo":"Factures des clients à comptabiliser","minutos":4,"volumen":[40,150,500],"unidad":"factures","cada":"chacune","como":"un système lit chaque facture reçue, en extrait les données et la prépare pour la comptabilisation","familias":["servicios_profesionales"],"unidad1":"facture"},{"id":"ser-facturacion-hitos","area":"adm","titulo":"Facturation par jalons","minutos":15,"volumen":[10,30,80],"unidad":"factures","cada":"chacune","como":"un système détecte chaque jalon terminé et prépare sa facture","familias":["servicios_profesionales"],"unidad1":"facture"},{"id":"ser-licencias-tramites","area":"cum","titulo":"Licences et démarches","minutos":12,"volumen":[10,40,150],"unidad":"démarches","cada":"chacune","como":"un système remplit les formulaires officiels et surveille les délais","familias":["servicios_profesionales"],"unidad1":"démarche"},{"id":"ser-presentacion-modelos","area":"cum","titulo":"Déclarations fiscales","minutos":3,"volumen":[120,400,800],"unidad":"déclarations","cada":"chacune","como":"un système prépare chaque déclaration à partir de la comptabilité et la laisse prête pour relecture","familias":["servicios_profesionales"],"unidad1":"déclaration"},{"id":"b2b-facturacion-periodica-recibos","area":"adm","titulo":"Facturation périodique et prélèvements","minutos":4,"volumen":[90,300,600],"unidad":"prélèvements","cada":"chacun","como":"un système prépare la remise de prélèvements du mois et signale les rejets","familias":["b2b_recurrente"],"unidad1":"prélèvement"},{"id":"b2b-contratos-altas-bajas","area":"ven","titulo":"Souscriptions, résiliations et renouvellements","minutos":12,"volumen":[30,100,200],"unidad":"contrats","cada":"chacun","como":"un système prépare le contrat et prévient avant chaque échéance","familias":["b2b_recurrente"],"unidad1":"contrat"},{"id":"b2b-partes-servicio","area":"ope","titulo":"Bons d’intervention","minutos":5,"volumen":[70,240,480],"unidad":"bons","cada":"chacun","como":"un système recueille le bon signé et le reporte sur la facture du mois","familias":["b2b_recurrente"],"unidad1":"bon"},{"id":"b2b-contratos-mantenimiento-preventivos","area":"ope","titulo":"Visites et rappels programmés","minutos":8,"volumen":[45,150,300],"unidad":"rappels","cada":"chacun","como":"un système ouvre chaque visite à sa date, l’affecte et prévient le client","familias":["b2b_recurrente"],"unidad1":"rappel"},{"id":"b2b-cuadrantes-turnos","area":"per","titulo":"Plannings d’équipes","minutos":15,"volumen":[10,40,120],"unidad":"plannings","cada":"chacun","como":"un système propose le planning et signale les trous et les changements","familias":["b2b_recurrente"],"unidad1":"planning"},{"id":"san-citas-recordatorios","area":"ven","titulo":"Rendez-vous et rappels","minutos":3,"volumen":[120,400,800],"unidad":"rendez-vous","cada":"chacun","como":"un système rappelle chaque rendez-vous et propose le créneau quand quelqu’un l’annule","familias":["sanidad"],"unidad1":"rendez-vous"},{"id":"san-historias-partes-informes","area":"ope","titulo":"Comptes rendus et consentements","minutos":8,"volumen":[45,150,300],"unidad":"documents","cada":"chacun","como":"un système prépare chaque document avec son modèle et l’archive après signature","familias":["sanidad"],"unidad1":"document"},{"id":"san-facturacion-mutuas-seguros","area":"adm","titulo":"Facturation aux mutuelles et assurances","minutos":10,"volumen":[35,120,240],"unidad":"factures","cada":"chacune","como":"un système prépare le dossier et la facture de chaque mutuelle et surveille l’encaissement","familias":["sanidad"],"unidad1":"facture"},{"id":"san-cuadrantes-personal","area":"per","titulo":"Plannings d’équipes","minutos":20,"volumen":[4,10,30],"unidad":"plannings","cada":"chacun","como":"un système propose le planning et signale les trous et les changements","familias":["sanidad"],"unidad1":"planning"},{"id":"san-control-medicacion","area":"cum","titulo":"Suivi des médicaments","minutos":2,"volumen":[180,600,1200],"unidad":"relevés","cada":"chacun","como":"un système note chaque prise et signale celles qui manquent","familias":["sanidad"],"unidad1":"relevé"},{"id":"sof-parts-horas-tickets","area":"ope","titulo":"Heures par projet","minutos":6,"volumen":[60,200,400],"unidad":"relevés d’heures","cada":"chacun","como":"un système recueille les heures de chaque tâche et prépare la base de la facture","familias":["software_tecnologia"],"unidad1":"relevé d’heures"},{"id":"sof-informes-automaticos-clientes","area":"ope","titulo":"Rapports pour les clients","minutos":15,"volumen":[15,60,160],"unidad":"rapports","cada":"chacun","como":"un système réunit les données et laisse chaque rapport prêt pour relecture","familias":["software_tecnologia"],"unidad1":"rapport"},{"id":"sof-facturacion-hitos-recurrente","area":"adm","titulo":"Facturation récurrente et par jalons","minutos":10,"volumen":[20,80,240],"unidad":"factures","cada":"chacune","como":"un système prépare les factures du mois et signale les jalons terminés","familias":["software_tecnologia"],"unidad1":"facture"},{"id":"sof-contratos-sla-renovaciones","area":"ven","titulo":"Contrats et renouvellements","minutos":8,"volumen":[15,60,200],"unidad":"contrats","cada":"chacun","como":"un système prévient avant chaque échéance et prépare la reconduction","familias":["software_tecnologia"],"unidad1":"contrat"},{"id":"otr-importar-reservas-channel","area":"ven","titulo":"Réservations","minutos":5,"volumen":[70,240,480],"unidad":"réservations","cada":"chacune","como":"un système réunit les réservations de tous les canaux et signale les conflits","familias":["otros"],"unidad1":"réservation"},{"id":"otr-matriculas-alumnos","area":"ven","titulo":"Inscriptions","minutos":10,"volumen":[35,120,240],"unidad":"inscriptions","cada":"chacune","como":"un système prépare le contrat, recueille la signature et enregistre le paiement","familias":["otros"],"unidad1":"inscription"},{"id":"otr-cierre-caja-diario","area":"adm","titulo":"Clôture de caisse","minutos":10,"volumen":[30,90,240],"unidad":"clôtures","cada":"chacune","como":"un système compare les ventes aux espèces et aux paiements par carte et signale les écarts","familias":["otros"],"unidad1":"clôture"},{"id":"otr-gestion-alquileres","area":"adm","titulo":"Encaissement des loyers","minutos":5,"volumen":[50,240,480],"unidad":"quittances","cada":"chacune","como":"un système prépare les quittances du mois et signale les impayés","familias":["otros"],"unidad1":"quittance"},{"id":"otr-actualizar-escandallos","area":"ope","titulo":"Coûts par plat ou produit","minutos":15,"volumen":[10,40,120],"unidad":"coûts","cada":"chacun","como":"un système recalcule chaque coût quand le prix d’un fournisseur change","familias":["otros"],"unidad1":"coût"},{"id":"otr-cartas-porte-cmr","area":"ope","titulo":"Documents de transport","minutos":8,"volumen":[45,150,300],"unidad":"documents","cada":"chacun","como":"un système lit le document signé et prépare la facture du transport","familias":["otros"],"unidad1":"document"},{"id":"buscar","area":"cap","titulo":"Recherche de nouveaux clients","minutos":10,"volumen":[10,30,100],"unidad":"entreprises","cada":"chacune","familias":null,"como":"un système cherche des entreprises qui conviennent, les classe et prépare le premier message","unidad1":"entreprise"},{"id":"oportunidades","area":"cap","titulo":"Tri des opportunités","minutos":5,"volumen":[20,60,200],"unidad":"demandes reçues","cada":"chacune","familias":null,"como":"un système lit chaque demande, écarte celles qui ne conviennent pas et classe les autres","unidad1":"demande reçue"},{"id":"licitaciones","area":"cap","titulo":"Veille et lecture des appels d’offres","minutos":20,"volumen":[5,20,60],"unidad":"cahiers des charges","cada":"chacun","familias":null,"como":"un système surveille les portails de marchés publics, lit chaque cahier des charges et résume exigences et délais","unidad1":"cahier des charges"},{"id":"licitar","area":"cap","titulo":"Préparation des appels d’offres","minutos":60,"volumen":[1,3,8],"unidad":"offres","cada":"chacune","familias":["industria","distribucion","construccion_instalaciones","servicios_profesionales","b2b_recurrente","software_tecnologia"],"como":"un système réunit les certificats et prépare le brouillon du mémoire technique et de l’offre","unidad1":"offre"},{"id":"redes","area":"cap","titulo":"Publications et lettres d’information","minutos":25,"volumen":[4,8,20],"unidad":"publications","cada":"chacune","familias":null,"como":"un système propose les textes avec les nouveautés et les laisse à valider","unidad1":"publication"},{"id":"competencia","area":"cap","titulo":"Prix de la concurrence","minutos":3,"volumen":[20,80,250],"unidad":"prix","cada":"chacun","familias":null,"como":"un système consulte les sites des concurrents et signale chaque changement","unidad1":"prix"},{"id":"inactivos","area":"cap","titulo":"Clients qui ont cessé d’acheter","minutos":5,"volumen":[10,40,120],"unidad":"clients","cada":"chacun","familias":null,"como":"un système repère qui a cessé d’acheter et prépare le message","unidad1":"client"},{"id":"catalogo","area":"cap","titulo":"Catalogue et boutique en ligne","minutos":10,"volumen":[10,40,120],"unidad":"fiches","cada":"chacune","familias":["industria","distribucion","alimentacion"],"como":"un système convertit les données du fournisseur en fiches pour le catalogue et le site","unidad1":"fiche"},{"id":"resenas","area":"cap","titulo":"Avis clients","minutos":4,"volumen":[5,20,60],"unidad":"avis","cada":"chacun","familias":["sanidad","otros"],"como":"un système recueille chaque avis et prépare la réponse à valider","unidad1":"avis"},{"id":"correo","area":"ven","titulo":"Tri des e-mails","minutos":1,"volumen":[300,1000,2000],"unidad":"e-mails","cada":"chacun","familias":null,"como":"un système lit chaque e-mail, l’attribue à la personne concernée et prépare un brouillon de réponse","unidad1":"e-mail"},{"id":"ofertas","area":"ven","titulo":"Suivi des devis","minutos":6,"volumen":[10,40,120],"unidad":"devis","cada":"chacun","familias":null,"como":"un système signale les devis sans réponse et prépare le message de relance","unidad1":"devis"},{"id":"altas","area":"ven","titulo":"Création des nouveaux clients","minutos":10,"volumen":[5,20,60],"unidad":"clients","cada":"chacun","familias":null,"como":"un système recueille les données une seule fois et les enregistre dans tous les outils","unidad1":"client"},{"id":"tarifas","area":"ven","titulo":"Mise à jour des tarifs","minutos":1,"volumen":[50,200,800],"unidad":"prix","cada":"chacun","familias":["industria","distribucion","alimentacion"],"como":"un système recalcule chaque prix de vente quand le coût change et laisse le tarif à valider","unidad1":"prix"},{"id":"llamadas","area":"ven","titulo":"Appels manqués","minutos":4,"volumen":[20,80,250],"unidad":"appels","cada":"chacun","familias":null,"como":"un système note le motif de chaque appel manqué et prévient la personne concernée","unidad1":"appel"},{"id":"reclamaciones","area":"ven","titulo":"Garanties et réclamations","minutos":15,"volumen":[4,15,50],"unidad":"réclamations","cada":"chacune","familias":["industria","distribucion","alimentacion","b2b_recurrente","sanidad","software_tecnologia","otros"],"como":"un système enregistre chaque réclamation, vérifie la garantie et prépare la réponse","unidad1":"réclamation"},{"id":"emitidas","area":"adm","titulo":"Factures clients","minutos":5,"volumen":[20,80,300],"unidad":"factures","cada":"chacune","familias":["industria","distribucion","construccion_instalaciones","alimentacion","otros"],"como":"un système prépare chaque facture à partir de la commande ou du bon de travaux et la laisse prête à envoyer","unidad1":"facture"},{"id":"pagos","area":"adm","titulo":"Paiements fournisseurs","minutos":4,"volumen":[20,80,250],"unidad":"paiements","cada":"chacun","familias":["industria","distribucion","construccion_instalaciones","alimentacion","servicios_profesionales","b2b_recurrente","sanidad","software_tecnologia"],"como":"un système prépare la remise avec les factures approuvées et la laisse prête pour la banque","unidad1":"paiement"},{"id":"documentos","area":"adm","titulo":"Contrats et documents","minutos":20,"volumen":[5,15,50],"unidad":"documents","cada":"chacun","familias":null,"como":"un système remplit chaque document à partir de son modèle et le laisse prêt pour la signature","unidad1":"document"},{"id":"busqueda","area":"adm","titulo":"Recherche de documents","minutos":6,"volumen":[20,60,200],"unidad":"recherches","cada":"chacune","familias":["industria","construccion_instalaciones","alimentacion","servicios_profesionales","b2b_recurrente","sanidad","software_tecnologia"],"como":"un système lit toutes les archives et retrouve le contrat ou la facture demandé","unidad1":"recherche"},{"id":"traducciones","area":"ope","titulo":"Traduction de documents","minutos":20,"volumen":[2,8,25],"unidad":"documents","cada":"chacun","familias":["industria","alimentacion","software_tecnologia"],"como":"un système traduit chaque document et signale les phrases douteuses","unidad1":"document"},{"id":"copiar","area":"adm","titulo":"Copie de données entre logiciels","minutos":3,"volumen":[50,200,800],"unidad":"enregistrements","cada":"chacun","familias":null,"como":"un système reporte chaque donnée d’un outil à l’autre et signale toute incohérence","unidad1":"enregistrement"},{"id":"informes","area":"dir","titulo":"Rapports pour la direction","minutos":45,"volumen":[5,10,20],"unidad":"rapports","cada":"chacun","familias":null,"como":"un système réunit les chiffres de chaque outil et laisse le rapport prêt pour relecture","unidad1":"rapport"},{"id":"prevision","area":"dir","titulo":"Prévision d’encaissements et de paiements","minutos":45,"volumen":[2,4,8],"unidad":"prévisions","cada":"chacune","familias":null,"como":"un système réunit les encaissements et les paiements prévus et prévient en cas de manque de trésorerie","unidad1":"prévision"},{"id":"cierre","area":"dir","titulo":"Clôture comptable du mois","minutos":120,"volumen":[1,1,2],"unidad":"clôtures","cada":"chacune","familias":null,"como":"un système signale les écarts et les factures non comptabilisées avant la clôture","unidad1":"clôture"},{"id":"gestoria","area":"dir","titulo":"Documents pour le cabinet comptable","minutos":60,"volumen":[1,2,4],"unidad":"envois","cada":"chacun","familias":null,"como":"un système réunit factures et relevés et les remet classés au cabinet comptable","unidad1":"envoi"},{"id":"presupuesto","area":"dir","titulo":"Suivi du budget","minutos":40,"volumen":[1,3,8],"unidad":"revues","cada":"chacune","familias":null,"como":"un système compare le réalisé au prévu et signale les écarts","unidad1":"revue"},{"id":"margen","area":"dir","titulo":"Marge par client ou projet","minutos":30,"volumen":[2,6,15],"unidad":"calculs","cada":"chacun","familias":null,"como":"un système répartit produits et coûts et montre où l’on gagne et où l’on perd","unidad1":"calcul"},{"id":"ayudas","area":"dir","titulo":"Aides et subventions","minutos":25,"volumen":[4,8,20],"unidad":"aides","cada":"chacune","familias":null,"como":"un système surveille les bulletins, signale celles qui conviennent et prépare le dossier","unidad1":"aide"},{"id":"actas","area":"dir","titulo":"Comptes rendus de réunion","minutos":25,"volumen":[4,10,40],"unidad":"réunions","cada":"chacune","familias":null,"como":"un système rédige le compte rendu et répartit les tâches convenues","unidad1":"réunion"},{"id":"compras","area":"alm","titulo":"Commandes fournisseurs","minutos":8,"volumen":[15,60,200],"unidad":"commandes","cada":"chacune","familias":null,"como":"un système prépare chaque commande selon les manques et la laisse prête à valider","unidad1":"commande"},{"id":"comparar","area":"alm","titulo":"Comparaison de fournisseurs","minutos":20,"volumen":[2,6,20],"unidad":"comparaisons","cada":"chacune","familias":null,"como":"un système lit les tarifs de chaque fournisseur et prépare la comparaison","unidad1":"comparaison"},{"id":"existencias","area":"alm","titulo":"Réapprovisionnement du stock","minutos":2,"volumen":[50,200,800],"unidad":"références","cada":"chacune","familias":["industria","distribucion","construccion_instalaciones","alimentacion","sanidad","otros"],"como":"un système compare le stock aux commandes et prépare la proposition d’achat","unidad1":"référence"},{"id":"entregas","area":"alm","titulo":"Suivi des livraisons","minutos":3,"volumen":[20,80,300],"unidad":"envois","cada":"chacun","familias":["industria","distribucion","construccion_instalaciones","alimentacion"],"como":"un système surveille chaque envoi et prévient en cas de retard","unidad1":"envoi"},{"id":"licencias","area":"alm","titulo":"Licences et abonnements","minutos":8,"volumen":[5,15,40],"unidad":"renouvellements","cada":"chacun","familias":["servicios_profesionales","software_tecnologia","b2b_recurrente"],"como":"un système surveille chaque renouvellement et signale ce qui est payé sans être utilisé","unidad1":"renouvellement"},{"id":"partes","area":"ope","titulo":"Bons de travail quotidiens","minutos":5,"volumen":[40,200,480],"unidad":"bons","cada":"chacun","familias":["distribucion","alimentacion","sanidad","otros"],"como":"un système recueille chaque bon depuis le mobile et l’enregistre sans le ressaisir","unidad1":"bon"},{"id":"incidencias","area":"ope","titulo":"Registre des incidents","minutos":6,"volumen":[10,40,150],"unidad":"incidents","cada":"chacun","familias":null,"como":"un système recueille chaque incident, l’attribue à son responsable et prévient en cas de retard","unidad1":"incident"},{"id":"planificar","area":"ope","titulo":"Planification de la semaine","minutos":45,"volumen":[4,4,8],"unidad":"plans","cada":"chacun","familias":null,"como":"un système propose la répartition du travail selon les commandes et les personnes disponibles","unidad1":"plan"},{"id":"rutas","area":"ope","titulo":"Tournées et visites","minutos":10,"volumen":[10,30,80],"unidad":"tournées","cada":"chacune","familias":["distribucion","construccion_instalaciones","b2b_recurrente","alimentacion"],"como":"un système ordonne les visites du jour et prévient le client","unidad1":"tournée"},{"id":"equipos","area":"ope","titulo":"Maintenance des équipements","minutos":8,"volumen":[5,20,60],"unidad":"révisions","cada":"chacune","familias":["industria","alimentacion","construccion_instalaciones","sanidad","otros"],"como":"un système prévient de chaque révision et conserve son historique","unidad1":"révision"},{"id":"avance","area":"ope","titulo":"Rapports d’avancement pour les clients","minutos":30,"volumen":[2,8,25],"unidad":"rapports","cada":"chacun","familias":["construccion_instalaciones","servicios_profesionales"],"como":"un système réunit ce qui est fait et ce qui reste à faire et prépare le rapport pour relecture","unidad1":"rapport"},{"id":"horarios","area":"per","titulo":"Saisie des heures","minutos":2,"volumen":[100,400,1200],"unidad":"relevés d’heures","cada":"chacun","familias":["industria","distribucion","construccion_instalaciones","alimentacion","b2b_recurrente","sanidad","otros"],"como":"un système recueille les heures de chaque personne et signale celles qui manquent ou ne concordent pas","unidad1":"relevé d’heures"},{"id":"nominas","area":"per","titulo":"Données pour la paie","minutos":6,"volumen":[8,30,120],"unidad":"bulletins de paie","cada":"chacun","familias":null,"como":"un système réunit heures, heures supplémentaires et absences et prépare la feuille pour le cabinet comptable","unidad1":"bulletin de paie"},{"id":"personal","area":"per","titulo":"Entrées, départs et congés","minutos":10,"volumen":[3,10,30],"unidad":"démarches","cada":"chacune","familias":null,"como":"un système recueille les données de chaque personne, prépare le document et prévient des échéances","unidad1":"démarche"},{"id":"gastos","area":"per","titulo":"Notes de frais","minutos":4,"volumen":[10,60,250],"unidad":"justificatifs","cada":"chacun","familias":null,"como":"un système lit chaque justificatif, l’affecte à son projet et met de côté ceux qui ne respectent pas les règles","unidad1":"justificatif"},{"id":"candidatos","area":"per","titulo":"Recrutement","minutos":5,"volumen":[10,30,100],"unidad":"CV","cada":"chacun","familias":null,"como":"un système résume chaque CV au regard du poste ; la décision revient à une personne","unidad1":"CV"},{"id":"cursos","area":"per","titulo":"Formations et prévention des risques","minutos":10,"volumen":[3,10,30],"unidad":"formations","cada":"chacune","familias":null,"como":"un système surveille l’expiration de chaque formation et réunit les certificats","unidad1":"formation"},{"id":"turnos","area":"per","titulo":"Équipes et plannings","minutos":45,"volumen":[4,4,8],"unidad":"plannings","cada":"chacun","familias":["industria","distribucion","construccion_instalaciones","alimentacion","otros"],"como":"un système propose le planning selon les horaires, les congés et la charge de travail","unidad1":"planning"},{"id":"vencimientos","area":"cum","titulo":"Échéances et renouvellements","minutos":10,"volumen":[5,20,60],"unidad":"documents","cada":"chacun","familias":null,"como":"un système surveille chaque date et prépare le renouvellement à temps","unidad1":"document"},{"id":"inspecciones","area":"cum","titulo":"Inspections et audits","minutos":6,"volumen":[10,60,200],"unidad":"relevés","cada":"chacun","familias":null,"como":"un système recueille chaque relevé et prépare la documentation d’un audit","unidad1":"relevé"},{"id":"normativa","area":"cum","titulo":"Évolutions réglementaires","minutos":20,"volumen":[4,8,20],"unidad":"alertes","cada":"chacune","familias":null,"como":"un système lit les bulletins officiels et ne résume que ce qui touche l’activité","unidad1":"alerte"},{"id":"clausulas","area":"cum","titulo":"Revue des contrats reçus","minutos":30,"volumen":[2,6,20],"unidad":"contrats","cada":"chacun","familias":null,"como":"un système signale délais, pénalités et clauses inhabituelles ; la décision revient à une personne","unidad1":"contrat"},{"id":"cuestionarios","area":"cum","titulo":"Questionnaires clients","minutos":45,"volumen":[1,3,8],"unidad":"questionnaires","cada":"chacun","familias":null,"como":"un système répond avec les données déjà fournies et met de côté les questions nouvelles","unidad1":"questionnaire"},{"id":"subcontratas","area":"cum","titulo":"Documents des sous-traitants","minutos":12,"volumen":[5,20,80],"unidad":"documents","cada":"chacun","familias":["industria","construccion_instalaciones","b2b_recurrente"],"como":"un système demande, recueille et vérifie chaque document et signale ceux qui manquent","unidad1":"document"}], AREAS = T('areas'), PROGRAMAS = T('programas'), TOPES = {"mes":80,"tarea":40,"minimo":5,"jornada":8}, FUENTE = T('fuente');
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
