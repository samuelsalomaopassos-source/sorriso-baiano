/* Abertura do Sorriso Baiano (mesmo estilo do site do Shopping Guaratiba), com a marca oficial.
   A baiana do logo nasce no horizonte; o turbante ganha as cores oficiais num giro e passa pelas três casas
   (Café & Bistrô, Restaurante, Beach Club) antes de voltar ao vinho e dourado do manual.
   A linha do horizonte é a barra de carregamento. Espera o mapa (evento "sb:mapa"); quem já viu na visita recebe só um respiro. */
(function () {
  "use strict";
  var raiz = document.documentElement, intro = document.getElementById("intro");
  if (!intro) return;
  var visto = false;
  try { visto = sessionStorage.getItem("sbIntro") === "1"; } catch (_) {}
  var reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (visto) raiz.classList.add("intro-visto");
  raiz.classList.add("intro-on");

  var carga = document.getElementById("introCarga"), pct = document.getElementById("introPct"),
      txt = document.getElementById("introTxt"), baiana = document.getElementById("introBaiana");
  var inicio = Date.now(), minimo = visto ? 500 : reduz ? 900 : 3600, limite = visto ? 4000 : 7500;

  // carregamento real: fontes, página, imagens da marca e o mapa
  var etapas = 4, feitas = 0, real = 0, mostrado = 0, acabou = false;
  function conta() { feitas++; real = Math.min(1, feitas / etapas); }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(conta, conta);
  if (document.readyState === "complete") conta(); else addEventListener("load", conta, { once: true });
  Promise.all([].map.call(intro.querySelectorAll("img"), function (im) {
    return im.decode ? im.decode().catch(function () {}) : Promise.resolve();
  })).then(conta);
  var mapa = new Promise(function (ok) { addEventListener("sb:mapa", function () { conta(); ok(); }, { once: true }); });

  // o turbante passa pelas três casas depois do giro, e o texto acompanha
  var roteiro = [
    [0, "Passando o café", ""],
    [2250, "Pondo a mesa", "rest"],
    [2750, "Acendendo o luau", "beach"],
    [3250, "Bem-vindo", ""],
  ];
  if (!visto && !reduz) roteiro.forEach(function (r) {
    setTimeout(function () {
      if (acabou && r[0] < 3250) return;
      txt.textContent = r[1];
      baiana.classList.remove("rest", "beach");
      if (r[2]) baiana.classList.add(r[2]);
      if (r[0] === 3250) intro.classList.add("brilha");
    }, r[0]);
  });

  (function passo() {
    if (acabou) return;
    mostrado += (real - mostrado) * 0.12;
    if (real - mostrado < 0.004) mostrado = real;
    var t = Math.min(1, (Date.now() - inicio) / minimo), p = Math.min(mostrado, 0.12 + t * 0.88);
    carga.style.setProperty("--p", p.toFixed(3));
    pct.textContent = Math.round(p * 100) + "%";
    requestAnimationFrame(passo);
  })();

  var espera = function (ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); };
  Promise.race([Promise.all([mapa, espera(minimo)]), espera(limite)]).then(function () {
    acabou = true;
    baiana.classList.remove("rest", "beach");
    carga.style.setProperty("--p", "1");
    pct.textContent = "100%";
    txt.textContent = "Bem-vindo";
    setTimeout(function () {
      intro.classList.add("sai");
      raiz.classList.remove("intro-on");
      raiz.classList.add("intro-fim");
      try { sessionStorage.setItem("sbIntro", "1"); } catch (_) {}
      setTimeout(function () { intro.remove(); }, 1100);
    }, visto ? 120 : 450);
  });
})();
