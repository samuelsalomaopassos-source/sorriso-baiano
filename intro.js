/* Abertura do Sorriso Baiano: o turbante se enrola.
   Três faixas de tecido (as três casas) entram, se enrolam e viram o turbante da baiana; o nome surge e o tecido abre para os lados.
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

  // o turbante passa pelas cores das três casas enquanto os nomes entram, e termina nas cores da marca
  var baiana = document.getElementById("introBaiana");
  var TB = [["#7d1e2c", "#e2a93b", "#e2a93b"], ["#22b0aa", "#12827d", "#0f6f6b"], ["#ec7a3f", "#2f6db5", "#c95a24"], ["#1fa7a2", "#e8743b", "#8e2233"]];
  function veste(c) { if (baiana) { baiana.style.setProperty("--tb1", c[0]); baiana.style.setProperty("--tb2", c[1]); baiana.style.setProperty("--tb3", c[2]); } }
  if (!visto && !reduz) [2450, 2600, 2750, 3150].forEach(function (t, k) { setTimeout(function () { veste(TB[k]); }, t); });

  var inicio = Date.now(), minimo = visto ? 350 : reduz ? 900 : 3700, limite = visto ? 3000 : 8000;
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
