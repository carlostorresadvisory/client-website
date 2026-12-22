/* ── Preguntar a un asistente de IA y tarjetas plegables ──
   Cada página deja en CT_IA_COLA pares [clave, función que devuelve el prompt]; aquí se rellenan los
   enlaces (ChatGPT y Claude aceptan el texto en la URL) y el botón de copiar. Prompt neutro, sin
   instrucciones al asistente sobre qué puede o no responder (Carlos, 2-sep-2026, 18:19). */
(function(){
  var cola = window.CT_IA_COLA = window.CT_IA_COLA || [];
  var ctx = {};
  var bases = { chatgpt: 'https://chatgpt.com/?q=', claude: 'https://claude.ai/new?q=', gemini: 'https://www.google.com/search?udm=50&hl=' + (document.documentElement.lang || 'es') + '&q=' };
  function pintar(){
    var bloques = document.querySelectorAll('.it-ia');
    for (var i = 0; i < bloques.length; i++){
      var b = bloques[i], fn = ctx[b.getAttribute('data-ia')];
      if (!fn) continue;
      var texto = fn(), enlaces = b.querySelectorAll('[data-ia-ir]');
      for (var j = 0; j < enlaces.length; j++) enlaces[j].href = bases[enlaces[j].getAttribute('data-ia-ir')] + encodeURIComponent(texto);
    }
  }
  function registrar(par){ ctx[par[0]] = par[1]; pintar(); }
  for (var i = 0; i < cola.length; i++) registrar(cola[i]);
  cola.push = function(par){ registrar(par); return cola.length; };
  document.addEventListener('click', function(e){
    var c = e.target.closest('[data-ia-copiar]');
    if (c){
      var b = c.closest('.it-ia'), fn = ctx[b.getAttribute('data-ia')];
      if (!fn) return;
      var s = c.querySelector('span');
      var vuelve = function(t){ s.textContent = t; setTimeout(function(){ s.textContent = 'Copiar la pregunta'; }, 2400); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(fn()).then(function(){ vuelve('Pregunta copiada'); }, function(){ vuelve('No se ha podido copiar'); });
      else vuelve('No se ha podido copiar');
      return;
    }
    var t = e.target.closest('.it-saber');
    if (t){
      var m = document.getElementById(t.getAttribute('aria-controls'));
      var abierto = t.getAttribute('aria-expanded') === 'true';
      t.setAttribute('aria-expanded', String(!abierto));
      if (m) m.hidden = abierto;
      t.querySelector('span').textContent = abierto ? 'Saber más' : 'Mostrar menos';
    }
  });
})();
