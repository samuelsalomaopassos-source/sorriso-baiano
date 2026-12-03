/* Abertura do Sorriso Baiano: pôr do sol em Guaratiba.
   O sol desce sobre o mar, o céu esquenta, o nome surge letra a letra e a câmera desce do céu até o mapa.
   Espera o mapa carregar (evento "sb:mapa"); quem já viu nesta visita recebe só um respiro; toque em "Pular" encerra. */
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
    nome.innerHTML = nome.textContent.split(" ").map(function (palavra) {
      return '<span class="pal">' + palavra.split("").map(function (c) {
        return '<span class="l" style="--i:' + i++ + '">' + c + "</span>";
      }).join("") + "</span>";
    }).join('<span class="esp"> </span>');
  }

  // a baiana do logo aparece em silhueta no sol e o turbante acende nas cores de cada casa
  var sol = document.getElementById("introSol"), baiana = document.getElementById("introBaiana");
  var TB = {
    "cafe-bistro": ["#7d1e2c", "#e2a93b", "#e2a93b"],
    "restaurante": ["#22b0aa", "#12827d", "#0f6f6b"],
    "beach-club": ["#ec7a3f", "#2f6db5", "#c95a24"],
    "universo": ["#1fa7a2", "#e8743b", "#8e2233"],
  };
  function veste(id) {
    if (!baiana) return;
    baiana.classList.add("acende");
    baiana.style.setProperty("--tb1", TB[id][0]); baiana.style.setProperty("--tb2", TB[id][1]); baiana.style.setProperty("--tb3", TB[id][2]);
    [].forEach.call(intro.querySelectorAll(".intro-casas li"), function (li) {
      if (li.dataset.c === id) li.classList.add("on", "agora"); else li.classList.remove("agora");
    });
  }
  var roteiro = [[1500, function () { sol && sol.classList.add("sil"); }],
    [2050, function () { veste("cafe-bistro"); }], [2600, function () { veste("restaurante"); }], [3150, function () { veste("beach-club"); }],
    [3700, function () { veste("universo"); intro.classList.add("fecha"); }]];
  if (visto || reduz) { if (sol) sol.classList.add("sil"); veste("universo"); [].forEach.call(intro.querySelectorAll(".intro-casas li"), function (li) { li.classList.add("on"); }); }
  else roteiro.forEach(function (r) { setTimeout(r[1], r[0]); });

  var inicio = Date.now(), minimo = visto ? 350 : reduz ? 900 : 4300, limite = visto ? 3000 : 8000;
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
    raiz.classList.add("intro-sai");
    intro.classList.add("sai");
    raiz.classList.remove("intro-on");
    raiz.classList.add("intro-fim");
    try { sessionStorage.setItem("sbIntro", "1"); } catch (_) {}
    setTimeout(function () { intro.remove(); raiz.classList.remove("intro-sai"); }, 1400);
  }
})();
