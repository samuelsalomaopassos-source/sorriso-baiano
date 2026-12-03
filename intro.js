/* Abertura do Sorriso Baiano.
   A baiana nasce no horizonte; enquanto o mapa carrega, o turbante passa pelas cores das três casas
   (Café de manhã, Restaurante à tarde, Beach Club à noite) e a fitinha do Bonfim enche a linha.
   Quem já viu nesta visita recebe uma versão curta. */
(function () {
  "use strict";
  var raiz = document.documentElement, intro = document.getElementById("intro");
  if (!intro) return;
  var visto = false;
  try { visto = sessionStorage.getItem("sbIntro") === "1"; } catch (_) {}
  var reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (visto) raiz.classList.add("intro-visto");
  raiz.classList.add("intro-on");

  var inicio = Date.now(), minimo = visto || reduz ? 500 : 2900, limite = visto ? 4000 : 8000;
  var casas = [
    { tb: ["#7d1e2c", "#e2a93b", "#e2a93b"], txt: "Passando o café" },
    { tb: ["#22b0aa", "#12827d", "#0f6f6b"], txt: "Arrumando as mesas" },
    { tb: ["#ec7a3f", "#2f6db5", "#c95a24"], txt: "Acendendo as tochas na areia" },
    { tb: ["#1fa7a2", "#e8743b", "#8e2233"], txt: "Tudo pronto" },
  ];
  var baiana = intro.querySelector(".baiana"), txt = document.getElementById("introTxt"),
      pct = document.getElementById("introPct"), carga = document.getElementById("introCarga");
  var real = 0, mostrado = 0, pronto = false, saiu = false, fase = -1;

  function veste(i) {
    if (i === fase || !baiana) return;
    fase = i;
    var c = casas[i];
    baiana.style.setProperty("--tb1", c.tb[0]);
    baiana.style.setProperty("--tb2", c.tb[1]);
    baiana.style.setProperty("--tb3", c.tb[2]);
    if (txt) txt.textContent = c.txt;
  }
  veste(0);

  // progresso real: fontes, página e o mapa (o app avisa com o evento "sb:mapa")
  var etapas = 3, feitas = 0;
  function conta() { feitas++; real = Math.min(1, feitas / etapas); }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(conta, conta);
  if (document.readyState === "complete") conta(); else addEventListener("load", conta, { once: true });
  addEventListener("sb:mapa", conta, { once: true });

  (function passo() {
    if (saiu) return;
    var t = Math.min(1, (Date.now() - inicio) / minimo);
    var alvo = Math.min(real, 0.12 + t * 0.88);
    mostrado += (alvo - mostrado) * 0.14;
    if (alvo - mostrado < 0.004) mostrado = alvo;
    if (carga) carga.style.setProperty("--p", mostrado.toFixed(3));
    if (pct) pct.textContent = Math.round(mostrado * 100) + "%";
    veste(mostrado >= 0.99 ? 3 : mostrado > 0.62 ? 2 : mostrado > 0.3 ? 1 : 0);
    if (mostrado >= 1 && t >= 1) return sai();
    if (Date.now() - inicio > limite) return sai();
    requestAnimationFrame(passo);
  })();

  function sai() {
    if (saiu) return;
    saiu = true;
    veste(3);
    if (pct) pct.textContent = "100%";
    if (carga) carga.style.setProperty("--p", "1");
    setTimeout(function () {
      intro.classList.add("sai");
      raiz.classList.remove("intro-on");
      raiz.classList.add("intro-fim");
      try { sessionStorage.setItem("sbIntro", "1"); } catch (_) {}
      setTimeout(function () { intro.remove(); }, 1200);
    }, visto ? 120 : 420);
  }
})();
