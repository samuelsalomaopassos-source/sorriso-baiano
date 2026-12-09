/* O app na tela de início (manifest.webmanifest + sw.js), no modelo do Boca do Mar.
   No navegador, o service worker já guarda o que a pessoa vê. Aberto pelo ícone, o app guarda também o mapa nas quatro
   horas do dia, no formato deste aparelho (imagens no toque, vetores no computador), para funcionar sem internet.
   Começa depois da abertura, um arquivo por vez, com um aviso discreto, e não baixa nada com a economia de dados ligada. */
(() => {
  "use strict";
  if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
  // no servidor local o app fica desligado (o guardado esconderia as mudanças); para testar: ?app=1 (e ?app=0 desliga)
  if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) {
    let ligado = false;
    try {
      const q = new URLSearchParams(location.search).get("app");
      if (q !== null) localStorage.setItem("sb-app-local", q);
      ligado = localStorage.getItem("sb-app-local") === "1";
    } catch (e) {}
    if (!ligado) {
      navigator.serviceWorker.getRegistrations().then((rs) => rs.forEach((r) => r.unregister())).catch(() => {});
      if ("caches" in window) caches.keys().then((ks) => ks.forEach((k) => k.startsWith("sb-") && caches.delete(k))).catch(() => {});
      return;
    }
  }
  const raiz = document.documentElement;
  const app = matchMedia("(display-mode: fullscreen), (display-mode: standalone), (display-mode: minimal-ui)").matches || navigator.standalone === true;
  raiz.classList.toggle("is-app", app);
  const CACHE = "sb-app-v1"; // o mesmo nome do sw.js

  const registrado = new Promise((ok) => {
    // já registrado de outra vez: confere logo se o sw.js mudou
    const vai = () => navigator.serviceWorker.register("sw.js").then((reg) => { if (reg.active) reg.update().catch(() => {}); ok(reg); }, () => ok(null));
    if (document.readyState === "complete") vai(); else addEventListener("load", vai, { once: true });
  });
  if (!app || !("caches" in window)) return;
  const conn = navigator.connection;
  if (conn && conn.saveData) return;
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

  // a abertura terminou (o intro.js tira o #intro da página)
  const abriu = new Promise((ok) => {
    const t0 = Date.now();
    (function olha() { if (!document.getElementById("intro") || Date.now() - t0 > 15000) ok(); else setTimeout(olha, 400); })();
  });
  const ui = aviso();
  let rodando = null, deNovo = false;

  // a página e o que ela puxa (o sw.js já guardou na instalação; aqui só confere) e o mapa das quatro horas (app.js)
  function lista() {
    const base = document.baseURI, urls = new Set([new URL("./", base).href]);
    document.querySelectorAll("link[href], script[src]").forEach((el) => {
      const u = new URL(el.getAttribute("href") || el.getAttribute("src"), base);
      if (u.origin === location.origin && /\.(css|js|svg|png|webp|woff2|json|webmanifest)$/i.test(u.pathname)) urls.add(u.href);
    });
    (window.SB_OFFLINE || []).forEach((p) => urls.add(new URL(p, base).href));
    return [...urls];
  }

  async function guarda() {
    const c = await caches.open(CACHE), quero = lista(), falta = [];
    for (const u of quero) if (!(await c.match(u, { ignoreVary: true }))) falta.push(u);
    if (!falta.length) return;
    let feito = quero.length - falta.length, erro = false;
    ui.passo(feito / quero.length);
    for (const u of falta) {
      if (!navigator.onLine) { erro = true; break; }
      // a própria pessoa pode ter aberto o arquivo enquanto isso (o service worker já guardou)
      if (!(await c.match(u, { ignoreVary: true }))) {
        try { await c.add(new Request(u, { cache: "no-cache" })); } catch (e) { erro = true; continue; }
      }
      feito++;
      ui.passo(feito / quero.length);
    }
    ui.fim(!erro);
  }

  function baixar() {
    if (rodando) { deNovo = true; return; }
    rodando = guarda().catch(() => ui.fim(false)).finally(() => {
      rodando = null;
      if (deNovo) { deNovo = false; baixar(); }
    });
  }

  Promise.all([registrado, abriu])
    .then(() => new Promise((ok) => setTimeout(ok, 3000)))
    .then(() => { if (navigator.onLine) baixar(); });
  // a internet voltou: guarda o que faltar
  addEventListener("online", () => baixar());

  // o aviso discreto no canto: o anel enche enquanto guarda; no fim diz que está pronto e sai
  function aviso() {
    let el = null, pct = null, txt = null, t = 0;
    const monta = () => {
      el = document.createElement("div");
      el.className = "app-off";
      el.setAttribute("role", "status");
      el.innerHTML = '<span class="app-off__anel" aria-hidden="true"></span><span class="app-off__txt">Guardando para usar sem internet</span><span class="app-off__pct" aria-hidden="true"></span>';
      pct = el.querySelector(".app-off__pct");
      txt = el.querySelector(".app-off__txt");
      document.body.appendChild(el);
      requestAnimationFrame(() => requestAnimationFrame(() => el && el.classList.add("is-on")));
    };
    return {
      passo(f) {
        clearTimeout(t);
        if (!el) monta();
        el.classList.remove("is-ok");
        txt.textContent = "Guardando para usar sem internet";
        el.style.setProperty("--p", Math.min(1, f).toFixed(3));
        pct.textContent = `${Math.floor(Math.min(1, f) * 100)}%`;
      },
      fim(ok) {
        if (!el) return;
        el.classList.toggle("is-ok", ok);
        txt.textContent = ok ? "Pronto: o app funciona sem internet" : "Sem internet agora: o resto fica para depois";
        pct.textContent = "";
        clearTimeout(t);
        t = setTimeout(() => {
          const e = el;
          el = null;
          e.classList.remove("is-on");
          setTimeout(() => e.remove(), 700);
        }, 4500);
      },
    };
  }
})();
