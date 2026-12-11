// Incorporamento dei grafici NRI, come fa Datawrapper.
// Nella pagina ospite va solo:
//   <div id="nri-reddito" style="min-height:660px"><script defer src="https://davidoffdado.github.io/nri/embed.js" data-g="reddito" data-target="#nri-reddito"></script></div>
// Questo file crea l'iframe nel browser: WordPress non lo vede e non lo chiude nel suo embed-container 16:9.
// Se qui si corregge qualcosa, vale subito per tutti gli articoli che usano il grafico, senza reincollare il codice.
(function () {
  var BASE = 'https://davidoffdado.github.io/nri/';
  var TITOLI = {
    reddito: 'Il rapporto con la natura dipende poco dalla ricchezza',
    gruppi: 'Paesi ricchi e paesi poveri hanno problemi opposti',
    fragile: 'Basta togliere un ingrediente e la classifica si rimescola',
    italia: "L'Italia può essere 19ª o 96ª",
    ue: "L'Italia è tra le ultime in Europa per aria e acqua pulite"
  };
  var s = document.currentScript;
  if (!s) return;
  var g = s.getAttribute('data-g');
  if (!TITOLI[g]) return;
  var box = document.querySelector(s.getAttribute('data-target') || '#nri-' + g) || s.parentNode;
  if (box.querySelector('iframe')) return;
  var f = document.createElement('iframe');
  f.src = BASE + '?g=' + g;
  f.title = TITOLI[g];
  f.setAttribute('scrolling', 'no');
  f.setAttribute('allowtransparency', 'true');
  f.style.cssText = 'display:block;border:0;width:100%;height:' + (parseInt(box.style.minHeight, 10) || 600) + 'px;background:transparent';
  box.appendChild(f);
  window.addEventListener('message', function (e) {
    if (e.source === f.contentWindow && e.data && e.data.nriGrafico === 'g-' + g) {
      f.style.height = e.data.nriAltezza + 'px';
      box.style.minHeight = '0';
    }
  });
})();
