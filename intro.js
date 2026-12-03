/* Abertura do Sorriso Baiano: a baiana se veste.
   A baiana do logo aparece sem o turbante; o tecido é enrolado em três voltas, uma na cor de cada casa
   (Café & Bistrô, Restaurante, Beach Club), e o turbante termina nas cores da marca. Depois ela voa até o logo do topo.
   Espera o mapa carregar (evento "sb:mapa"); quem já viu nesta visita recebe só um respiro; "Pular" encerra. */
(function () {
  "use strict";
  var raiz = document.documentElement, intro = document.getElementById("intro");
  if (!intro) return;
  var visto = false;
  try { visto = sessionStorage.getItem("sbIntro") === "1"; } catch (_) {}
  var reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (visto) raiz.classList.add("intro-visto");
  raiz.classList.add("intro-on");

  // nome letra a letra
  var nome = document.getElementById("introNome");
  if (nome) {
    var i = 0;
    nome.setAttribute("aria-label", nome.textContent);
    nome.innerHTML = nome.textContent.split(" ").map(function (p) {
      return '<span class="pal">' + p.split("").map(function (c) { return '<span class="l" style="--i:' + i++ + '">' + c + "</span>"; }).join("") + "</span>";
    }).join(" ");
  }

  var baiana = document.getElementById("introBaiana");
  // as dobras do pano são desenhadas como um traço que corre
  if (baiana) [].forEach.call(baiana.querySelectorAll(".dobra path"), function (p) {
    try { p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 1); } catch (_) {}
  });
  var TB = {
    "cafe-bistro": ["#7d1e2c", "#e2a93b", "#e2a93b"],
    "restaurante": ["#22b0aa", "#12827d", "#0f6f6b"],
    "beach-club": ["#ec7a3f", "#2f6db5", "#c95a24"],
    "universo": ["#1fa7a2", "#e8743b", "#8e2233"],
  };
  function veste(id) {
    if (!baiana) return;
    baiana.style.setProperty("--tb1", TB[id][0]); baiana.style.setProperty("--tb2", TB[id][1]); baiana.style.setProperty("--tb3", TB[id][2]);
    [].forEach.call(intro.querySelectorAll(".intro-casas li"), function (li) {
      if (li.dataset.c === id) li.classList.add("on", "agora"); else li.classList.remove("agora");
      if (id === "universo") li.classList.add("on");
    });
  }
  function volta(n) { if (baiana) baiana.classList.add(n); }
  if (visto || reduz) { volta("v1"); volta("v2"); volta("v3"); veste("universo"); intro.classList.add("nome"); }
  else [
    [700, function () { volta("v1"); veste("cafe-bistro"); intro.classList.add("nome"); }],
    [1350, function () { volta("v2"); veste("restaurante"); }],
    [2000, function () { volta("v3"); veste("beach-club"); }],
    [2650, function () { veste("universo"); volta("pronta"); }],
  ].forEach(function (r) { setTimeout(r[1], r[0]); });

  var inicio = Date.now(), minimo = visto ? 350 : reduz ? 900 : 3500, limite = visto ? 3000 : 8000;
  var mapa = false, saiu = false;
  addEventListener("sb:mapa", function () { mapa = true; tenta(); }, { once: true });
  setTimeout(tenta, minimo);
  setTimeout(sai, limite);
  var pular = document.getElementById("introPular");
  if (pular) pular.addEventListener("click", sai);

  function tenta() { if (mapa && Date.now() - inicio >= minimo - 20) sai(); }
  function sai() {
    if (saiu) return;
    saiu = true;
    // a baiana voa até o logo do topo (o mesmo desenho, só que pequeno)
    var voo = document.getElementById("introVoo"), alvo = document.querySelector(".marca-baiana svg") || document.querySelector(".marca-baiana");
    if (voo && alvo && !reduz) {
      var a = voo.getBoundingClientRect(), b = alvo.getBoundingClientRect();
      if (b.width > 0) {
        // fixa o ponto de partida em pixels, sem animação
        voo.style.left = a.left + "px"; voo.style.top = a.top + "px"; voo.style.transform = "none";
        void voo.offsetWidth;
        // o logo usa o recorte "mini" (viewBox 36 26 172 192); a abertura, o corpo inteiro (34 20 176 284)
        var s = (b.width * 176 / 172) / a.width;
        var dx = b.left - a.left - (2 / 172) * b.width, dy = b.top - a.top - (6 / 192) * b.height;
        requestAnimationFrame(function () { voo.style.transform = "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px) scale(" + s.toFixed(4) + ")"; });
      }
    }
    raiz.classList.add("intro-sai");
    intro.classList.add("sai");
    raiz.classList.remove("intro-on");
    raiz.classList.add("intro-fim");
    try { sessionStorage.setItem("sbIntro", "1"); } catch (_) {}
    setTimeout(function () { intro.remove(); raiz.classList.remove("intro-sai"); }, 1300);
  }
})();
