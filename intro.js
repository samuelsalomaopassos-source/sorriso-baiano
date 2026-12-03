/* Abertura do Sorriso Baiano, no mesmo estilo do site do Shopping Guaratiba.
   A baiana do logo nasce no horizonte, o turbante se pinta num giro (como quem enrola o pano) e o brinco brilha.
   A linha do horizonte é a barra de carregamento; o texto passa pelas três casas até o "Bem-vindo".
   Espera o mapa (evento "sb:mapa"); quem já viu nesta visita recebe só um respiro. */
(function () {
  "use strict";
  var raiz = document.documentElement, intro = document.getElementById("intro");
  if (!intro) return;
  var visto = false;
  try { visto = sessionStorage.getItem("sbIntro") === "1"; } catch (_) {}
  if (visto) raiz.classList.add("intro-visto");
  raiz.classList.add("intro-on");

  var carga = document.getElementById("introCarga"), pct = document.getElementById("introPct"), txt = document.getElementById("introTxt");
  var inicio = Date.now(), minimo = visto ? 500 : 2700, limite = visto ? 4000 : 7000;
  var etapas = 3, feitas = 0, real = 0, mostrado = 0, acabou = false;
  function conta() { feitas++; real = Math.min(1, feitas / etapas); }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(conta, conta);
  if (document.readyState === "complete") conta(); else addEventListener("load", conta, { once: true });
  var mapa = new Promise(function (ok) { addEventListener("sb:mapa", function () { conta(); ok(); }, { once: true }); });

  var frases = [[0.36, "Passando o café"], [0.72, "Pondo a mesa"], [1.01, "Acendendo o luau"]];
  (function passo() {
    if (acabou) return;
    mostrado += (real - mostrado) * 0.12;
    if (real - mostrado < 0.004) mostrado = real;
    var t = Math.min(1, (Date.now() - inicio) / minimo), p = Math.min(mostrado, 0.15 + t * 0.85);
    carga.style.setProperty("--p", p.toFixed(3));
    pct.textContent = Math.round(p * 100) + "%";
    for (var k = 0; k < frases.length; k++) if (p < frases[k][0]) { if (txt.textContent !== frases[k][1]) txt.textContent = frases[k][1]; break; }
    requestAnimationFrame(passo);
  })();

  var espera = function (ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); };
  Promise.race([Promise.all([mapa, espera(minimo)]), espera(limite)]).then(function () {
    acabou = true;
    carga.style.setProperty("--p", "1");
    pct.textContent = "100%";
    txt.textContent = "Bem-vindo";
    setTimeout(function () {
      intro.classList.add("sai");
      raiz.classList.remove("intro-on");
      raiz.classList.add("intro-fim");
      try { sessionStorage.setItem("sbIntro", "1"); } catch (_) {}
      setTimeout(function () { intro.remove(); }, 1100);
    }, visto ? 120 : 380);
  });
})();
