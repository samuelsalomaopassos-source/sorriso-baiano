// O app do Sorriso Baiano sem internet (service worker). Sem lista para manter à mão:
// - na instalação, guarda a página e tudo o que ela e o CSS puxam (código, fonte, marca, ícones);
// - depois, guarda o que a pessoa abre. Arquivo com "?v=" não muda nunca (cada versão tem o seu endereço) e sai
//   direto do guardado; arquivo sem "?v=" sai do guardado e se atualiza por trás;
// - a página vem da rede primeiro (para pegar a versão nova); sem rede, ou se demorar, vem a guardada;
// - a planilha do cardápio (Google), quando estiver ligada, vem da rede e a última fica guardada para usar sem internet.
// Aberto como app (pelo ícone), o pwa.js guarda também o mapa nas quatro horas do dia.
// Fica de fora: as fotos dos eventos (fotos/, centenas de MB) e os PDFs; vêm sempre da rede.
// Só mude VERSAO quando mudar ESTE arquivo: a página, o CSS e o JS já se atualizam sozinhos pelo "?v=".
const VERSAO = "2026-12-10";
const APP = "sb-app-v1", DADOS = "sb-dados-v1";
const ESCOPO = new URL(self.registration.scope);
const DADOS_HOST = /(^|\.)docs\.google\.com$|\.googleusercontent\.com$/;
const ARQUIVO = /\.(css|js|svg|png|webp|jpe?g|woff2|json|webmanifest)$/i;

// endereço de um arquivo do site citado na página ou no CSS (ignora links externos, âncoras e data:)
function doSite(p, base) {
  if (!p || /^(#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(p.trim())) return null;
  const u = new URL(p.trim(), base);
  return u.origin === ESCOPO.origin && u.pathname.startsWith(ESCOPO.pathname) && ARQUIVO.test(u.pathname) ? u.href : null;
}

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    try {
      const c = await caches.open(APP), inicio = new URL("./", ESCOPO).href;
      const r = await fetch(inicio, { cache: "no-cache" });
      if (r.ok) {
        const html = await r.clone().text();
        await c.put(inicio, r);
        const lista = new Set();
        for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) { const u = doSite(m[1], inicio); if (u) lista.add(u); }
        for (const css of [...lista].filter((u) => /\.css(\?|$)/.test(u))) {
          const t = await fetch(css, { cache: "no-cache" }).then((x) => (x.ok ? x.text() : ""), () => "");
          for (const m of t.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) { const u = doSite(m[1], css); if (u) lista.add(u); }
        }
        await Promise.all([...lista].map((u) => c.add(new Request(u, { cache: "no-cache" })).catch(() => {})));
      }
    } catch (err) { /* sem rede na instalação: guarda o que a pessoa abrir */ }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("sb-") && k !== APP && k !== DADOS) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || req.headers.has("range")) return;
  const u = new URL(req.url);
  if (u.origin !== ESCOPO.origin) {
    if (DADOS_HOST.test(u.hostname) && u.search.includes("output=csv")) e.respondWith(planilha(req));
    return;
  }
  if (!u.pathname.startsWith(ESCOPO.pathname) || u.pathname === ESCOPO.pathname + "sw.js") return;
  if (u.pathname.startsWith(ESCOPO.pathname + "fotos/") || /\.pdf$/i.test(u.pathname)) return;
  if (req.mode === "navigate") { e.respondWith(pagina(req)); return; }
  e.respondWith(u.searchParams.has("v") ? fixo(req) : renova(req, e));
});

// a página: da rede; sem rede, ou se passar de 3,5 s, a guardada
async function pagina(req) {
  const c = await caches.open(APP), inicio = new URL("./", ESCOPO).href;
  const caminho = new URL(req.url).pathname;
  const raiz = caminho === ESCOPO.pathname || caminho === ESCOPO.pathname + "index.html";
  const rede = fetch(req, { cache: "no-cache" }).then((r) => {
    if (raiz && r.ok) c.put(inicio, r.clone()).catch(() => {});
    return r;
  });
  rede.catch(() => {}); // se a guardada já foi servida, a falha da rede não vira erro solto
  try {
    return await Promise.race([rede, new Promise((_, nao) => setTimeout(nao, 3500))]);
  } catch (err) {
    const g = await c.match(inicio, { ignoreVary: true });
    return g || rede;
  }
}

// arquivo com versão no endereço: o guardado vale; o novo entra e apaga as versões antigas do mesmo arquivo
async function fixo(req) {
  const c = await caches.open(APP);
  const g = await c.match(req, { ignoreVary: true });
  if (g) return g;
  const r = await fetch(req);
  if (r.status === 200 && r.type === "basic") guarda(c, req.url, r.clone());
  return r;
}

// arquivo sem versão (fonte, marca, ícones): sai o guardado e a cópia se atualiza por trás
async function renova(req, e) {
  const c = await caches.open(APP);
  const g = await c.match(req, { ignoreVary: true });
  const rede = fetch(req).then((r) => {
    if (r.status === 200 && r.type === "basic") return c.put(req.url, r.clone()).then(() => r, () => r);
    return r;
  });
  if (g) { e.waitUntil(rede.catch(() => {})); return g; }
  return rede;
}

async function guarda(c, url, r) {
  try {
    await c.put(url, r);
    const novo = new URL(url);
    for (const k of await c.keys()) {
      const v = new URL(k.url);
      if (v.pathname === novo.pathname && v.search !== novo.search && v.searchParams.has("v")) await c.delete(k);
    }
  } catch (err) { /* cheio ou sem permissão: segue sem guardar */ }
}

// a planilha do cardápio: da rede (sempre a mais nova); sem rede, a última que deu certo
async function planilha(req) {
  const c = await caches.open(DADOS);
  try {
    const r = await fetch(req);
    if (r.ok) c.put(req.url, r.clone()).catch(() => {});
    return r;
  } catch (err) {
    const g = await c.match(req.url, { ignoreVary: true });
    if (g) return g;
    throw err;
  }
}
