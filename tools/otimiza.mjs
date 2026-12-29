// Deixa a página leve: minifica CSS e JS em *.min.*, embute no index.html o CSS da primeira tela e põe a versão (?v=) sozinho.
// Rodar depois de mudar styles.css, app.js, data.js, intro.js, webmcp.js ou pwa.js:
//   node tools/otimiza.mjs
// Editar sempre os arquivos originais, nunca os .min. O esbuild vem pelo npx (só para gerar; o site não depende dele).
import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const raiz = fileURLToPath(new URL("../", import.meta.url));
const ler = (f) => readFileSync(raiz + f, "utf8").replace(/\r\n/g, "\n");
const minifica = (txt, tipo) => execSync(`npx --yes esbuild@0.25.12 --minify --charset=utf8 --log-level=error --loader=${tipo}`, { input: txt, encoding: "utf8", cwd: raiz, maxBuffer: 1 << 26 }).trim();
const versao = (t) => createHash("sha256").update(t).digest("hex").slice(0, 8);

const html = ler("index.html");
const css = ler("styles.css");

/* ---------- CSS da primeira tela: as regras cujas classes e ids já existem no HTML (ou nascem logo no início) ---------- */
const corpo = html.slice(html.indexOf("<body")).replace(/<!--[\s\S]*?-->|<script[\s\S]*?<\/script>/g, "");
const usados = new Set("intro-on intro-visto intro-fim sai brilha rest beach baiana mini baiana-oficial ib ib-cor ib-base solido aberto on sem-anim barra-mobile rodape-grade rodape-fim r-marca".split(" "));
for (const m of corpo.matchAll(/\s(?:class|id)="([^"]+)"/g)) m[1].split(/\s+/).forEach((c) => usados.add(c));
const tags = new Set(["html", "body", "from", "to"]);
for (const m of corpo.matchAll(/<([a-z][a-z0-9]*)/g)) tags.add(m[1]);

function regras(t) { // separa em [prelúdio, corpo]; corpo null = @import e afins
  const r = []; let i = 0;
  t = t.replace(/\/\*[\s\S]*?\*\//g, "");
  while (i < t.length) {
    const a = t.indexOf("{", i); if (a < 0) break;
    let n = 1, j = a + 1;
    for (; n && j < t.length; j++) { if (t[j] === "{") n++; else if (t[j] === "}") n--; }
    r.push([t.slice(i, a).trim(), t.slice(a + 1, j - 1)]); i = j;
  }
  return r;
}
function separaVirgulas(s) { const p = []; let n = 0, u = 0; [...s].forEach((c, k) => { if (c === "(" || c === "[") n++; if (c === ")" || c === "]") n--; if (c === "," && !n) { p.push(s.slice(u, k)); u = k + 1; } }); p.push(s.slice(u)); return p.map((x) => x.trim()); }
function serve(sel) {
  const s = sel.replace(/:not\([^)]*\)/g, "").replace(/\[[^\]]*\]/g, "");
  if (![...s.matchAll(/[.#]([\w-]+)/g)].every((m) => usados.has(m[1]))) return false;
  return [...s.replace(/::?[\w-]+(\([^)]*\))?/g, "").replace(/[.#][\w-]+/g, "").matchAll(/[a-z][a-z0-9]*/g)].every((m) => tags.has(m[0]));
}
function filtra(t) {
  return regras(t).map(([p, c]) => {
    if (/^@(media|supports)/.test(p)) { const d = filtra(c); return d ? `${p}{${d}}` : ""; }
    if (p.startsWith("@")) return `${p}{${c}}`;
    const s = separaVirgulas(p).filter(serve);
    return s.length ? `${s.join(",")}{${c}}` : "";
  }).join("");
}
let critico = filtra(css);
critico = critico.replace(/@keyframes ([\w-]+)\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, (m, nome) => new RegExp(`animation[^;}]*\\b${nome}\\b`).test(critico) ? m : "");
critico = minifica(critico, "css");

/* ---------- arquivos minificados ---------- */
const gera = (f, tipo) => { const m = minifica(ler(f), tipo), nome = f.replace(/\.(css|js)$/, ".min.$1"); writeFileSync(raiz + nome, m + "\n"); return `${nome}?v=${versao(m)}`; };
const folha = gera("styles.css", "css");
const scripts = ["intro.js", "data.js", "app.js", "webmcp.js", "pwa.js"].map((f) => gera(f, "js"));
const vMapa = ler("app.js").match(/V_MAPA = "([^"]+)"/)[1];

/* ---------- index.html ---------- */
const troca = (h, nome, miolo) => { const re = new RegExp(`(<!-- ${nome}: gerado[^\\n]*-->\\n)[\\s\\S]*?(<!-- /${nome} -->)`); if (!re.test(h)) throw new Error("faltam os marcadores de " + nome); return h.replace(re, (_, a, b) => a + miolo + "\n" + b); };
let novo = troca(html, "CSS", `<style>${critico}</style>
<link rel="stylesheet" href="${folha}" media="print" data-css>
<noscript><link rel="stylesheet" href="${folha}"><style>.intro{display:none}</style></noscript>`);
novo = troca(novo, "JS", [...scripts.map((s, i) => `<script defer${i ? ' fetchpriority="low"' : ""} src="${s}"></script>`),
  ...["map-anim.svg", "map-lights.svg", "map-meta.json"].map((f) => `<link rel="preload" href="assets/${f}?v=${vMapa}" as="fetch" crossorigin fetchpriority="low">`)].join("\n"));
writeFileSync(raiz + "index.html", novo);
console.log(`CSS da primeira tela: ${(critico.length / 1024).toFixed(1)} KB embutidos. index.html com ${(novo.length / 1024).toFixed(1)} KB.`);
