// Gera o JSON-LD da home e o <lastmod> do sitemap a partir do data.js.
// Rodar depois de mudar o data.js (cardápio, preços, eventos) ou qualquer página:
//   node tools/gera-agentes.mjs
// Só usa dados que estão no data.js. Horários de funcionamento ficam de fora até a Carol confirmar.
import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";
import vm from "node:vm";

const raiz = new URL("../", import.meta.url);
const ler = (f) => readFileSync(new URL(f, raiz), "utf8");
const gravar = (f, t) => writeFileSync(new URL(f, raiz), t);

const ctx = { window: {} };
vm.runInNewContext(ler("data.js"), ctx);
const D = ctx.window.SB;

const SITE = "https://gruposorrisobaiano.com.br/";
const id = (s) => SITE + "#" + s;
const limpa = (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").trim();
const insta = (u) => `https://www.instagram.com/${u}/`;
const IMG = SITE + "assets/og.jpg";
const ORDEM = ["restaurante", "beach-club", "cafe-bistro"];
const tel = (n) => "+" + n.replace(/^(\d{2})(\d{2})(\d{5})(\d{4})$/, "$1-$2-$3-$4");
const TEL = tel(D.casas.restaurante.reserva.alvo);
const local = (rua) => ({ "@type": "PostalAddress", streetAddress: rua, addressLocality: "Prado", addressRegion: "BA", addressCountry: "BR" });
const ENDERECO = { restaurante: "Praia de Guaratiba", "beach-club": "Na areia da Praia de Guaratiba", "cafe-bistro": "Shopping Guaratiba" };
const TIPO = { restaurante: ["Restaurant", "LocalBusiness"], "beach-club": ["Restaurant", "LocalBusiness"], "cafe-bistro": ["CafeOrCoffeeShop", "LocalBusiness"] };
const FUNDACAO = { restaurante: "2013", "beach-club": "2025", "cafe-bistro": "2026" };

// Cardápios transcritos do menu impresso oficial (Verão 2027, dez/2026), com preços reais: as casas que têm "carta"
// (Restaurante e Beach Club). O do Café & Bistrô ainda é o da demo e fica de fora.
const menus = ORDEM.filter((k) => D.casas[k].carta).map((k) => {
  const c = D.casas[k], k2 = c.carta;
  return {
    "@type": "Menu", "@id": id("cardapio-" + k), name: "Menu · " + c.nomeCompleto, url: SITE + "#/" + k + "/cardapio",
    inLanguage: "pt-BR", description: k2.rodape.join(". ") + ".",
    hasMenuSection: k2.abas.map((a) => ({
      "@type": "MenuSection", name: a.nome,
      hasMenuItem: c.cardapio.filter((g) => g.aba === a.nome).flatMap((g) => g.itens).map(([nome, desc, preco, extra]) => {
        const it = { "@type": "MenuItem", name: limpa(nome) };
        if (limpa(desc)) it.description = limpa(desc);
        if (extra && extra.img) it.image = `${SITE}${k2.drinks || k2.pasta + "/drinks"}/${extra.img}.webp`;
        if (typeof preco === "number") it.offers = { "@type": "Offer", price: preco.toFixed(2), priceCurrency: "BRL" };
        return it;
      }),
    })),
  };
});

const casas = ORDEM.map((k) => {
  const c = D.casas[k];
  const n = {
    "@type": TIPO[k], "@id": id(k), name: c.nomeCompleto, url: SITE + "#/" + k, description: limpa(c.tagline),
    telephone: tel(c.reserva.alvo), address: local(ENDERECO[k]), hasMap: c.mapa,
    servesCuisine: ["Baiana", "Mediterrânea", "Italiana"], image: IMG, sameAs: [insta(c.instagram)],
    foundingDate: FUNDACAO[k], parentOrganization: { "@id": id("org") },
  };
  if (c.carta) n.hasMenu = { "@id": id("cardapio-" + k) };
  return n;
});

// Eventos com data marcada e que ainda não passaram
const eventos = (D.eventos || []).filter((e) => e.data && new Date(e.data) > new Date()).map((e) => {
  const ev = {
    "@type": "Event", "@id": id(e.id + "-" + (e.ano || "")), name: `${e.nome} ${e.ano || ""}`.trim(), url: SITE + "#/" + e.casa,
    description: limpa(e.resumo), startDate: e.data,
    eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@id": id(e.casa) }, organizer: { "@id": id("org") }, image: IMG,
  };
  const fim = /às (\d{1,2})h/.exec(e.quando || "");
  if (fim) { // "das 21h às 2h": termina no dia seguinte quando a hora final é menor que a inicial
    const h = +fim[1], dia = new Date(e.data.slice(0, 10) + "T12:00:00Z");
    if (h < +e.data.slice(11, 13)) dia.setUTCDate(dia.getUTCDate() + 1);
    ev.endDate = dia.toISOString().slice(0, 10) + "T" + String(h).padStart(2, "0") + ":00:00-03:00";
  }
  const preco = /R\$\s*([\d.]+)/.exec(limpa(e.preco));
  if (preco) ev.offers = { "@type": "Offer", price: preco[1].replace(/\./g, ""), priceCurrency: "BRL", url: "https://wa.me/" + e.whatsapp[0], availability: "https://schema.org/InStock" };
  return ev;
});

const grafo = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": id("org"), name: D.marca.nome, alternateName: D.marca.universo, url: SITE,
      logo: SITE + "icons/icone-512.png", image: IMG,
      description: "Três casas na Praia de Guaratiba, Prado–BA: Restaurante, Beach Club e Café & Bistrô. " + D.marca.essencia + ".",
      foundingDate: String(D.marca.desde), telephone: TEL, address: local("Praia de Guaratiba"),
      contactPoint: { "@type": "ContactPoint", telephone: TEL, contactType: "reservations", availableLanguage: "pt-BR", url: "https://wa.me/" + D.casas.restaurante.reserva.alvo },
      sameAs: ORDEM.map((k) => insta(D.casas[k].instagram)),
      subOrganization: ORDEM.map((k) => ({ "@id": id(k) })),
    },
    { "@type": "WebSite", "@id": id("site"), url: SITE, name: D.marca.nome, inLanguage: "pt-BR", publisher: { "@id": id("org") } },
    { "@type": "WebPage", "@id": id("home"), url: SITE, name: "Sorriso Baiano · Restaurante, Beach Club e Café & Bistrô em Guaratiba, Prado–BA", inLanguage: "pt-BR", isPartOf: { "@id": id("site") }, about: { "@id": id("org") }, primaryImageOfPage: IMG },
    { "@type": "AboutPage", "@id": SITE + "sobre.html", url: SITE + "sobre.html", name: "Sobre nós · Sorriso Baiano", inLanguage: "pt-BR", isPartOf: { "@id": id("site") }, about: { "@id": id("org") } },
    { "@type": "ContactPage", "@id": SITE + "contato.html", url: SITE + "contato.html", name: "Contato · Sorriso Baiano", inLanguage: "pt-BR", isPartOf: { "@id": id("site") }, about: { "@id": id("org") } },
    ...casas, ...menus, ...eventos,
  ],
};

// 1. JSON-LD na home, entre os marcadores
const INI = "<!-- JSON-LD: gerado por tools/gera-agentes.mjs a partir do data.js; não editar à mão -->";
const FIM = "<!-- /JSON-LD -->";
let html = ler("index.html");
const bloco = `${INI}\n<script type="application/ld+json">\n${JSON.stringify(grafo).replace(/</g, "\\u003c")}\n</script>\n${FIM}`;
if (html.includes(INI)) html = html.replace(new RegExp(INI.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[\\s\\S]*?" + FIM), () => bloco);
else html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => bloco);
gravar("index.html", html);

// 2. lastmod do sitemap: a data do último commit de cada página (ou hoje, se ela mudou e ainda não foi para o commit)
const hoje = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Bahia" });
const sh = (c) => { try { return execSync(c, { cwd: raiz, encoding: "utf8" }).trim(); } catch { return ""; } };
const data = (arqs) => {
  const sujo = sh(`git status --porcelain -- ${arqs.join(" ")}`);
  if (sujo) return hoje;
  return arqs.map((a) => sh(`git log -1 --format=%cs -- ${a}`)).filter(Boolean).sort().pop() || hoje;
};
const PAGINAS = { "": ["index.html", "data.js", "app.js", "styles.css"], "privacidade.html": ["privacidade.html"], "sobre.html": ["sobre.html"], "contato.html": ["contato.html"], "termos.html": ["termos.html"] };
let mapa = ler("sitemap.xml");
for (const [url, arqs] of Object.entries(PAGINAS)) {
  const loc = `<loc>${SITE}${url}</loc><lastmod>`;
  mapa = mapa.replace(new RegExp(loc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[\\d-]+"), loc + data(arqs));
}
gravar("sitemap.xml", mapa);

const itens = menus.map((m) => m.name + ": " + m.hasMenuSection.reduce((s, x) => s + x.hasMenuItem.length, 0) + " itens").join("; ");
console.log(`JSON-LD: ${grafo["@graph"].length} nós; ${itens}; ${eventos.length} evento(s). Sitemap atualizado.`);
