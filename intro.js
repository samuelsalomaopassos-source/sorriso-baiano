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

  var inicio = Date.now(), minimo = visto ? 350 : reduz ? 900 : 3300, limite = visto ? 3000 : 7500;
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
