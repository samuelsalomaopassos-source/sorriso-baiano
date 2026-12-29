// Gera as versões em imagem (WebP) do mapa para tablet e celular, no Windows e sem Python: o desenho é feito pelo
// próprio navegador (Chrome ou Edge). Faz o mesmo que tools/rasteriza-mapa.py.
//
// uso: node tools/rasteriza-mapa.mjs   (depois de rodar node tools/build-map.mjs)
//      e abra http://localhost:6292/ no Chrome ou no Edge. A página desenha cada hora do dia em 4800x3300, reduz
//      para 2400 e devolve os WebP, que são gravados em assets/mapa/. O servidor fecha sozinho no fim.
import { createServer } from "node:http";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ASSETS = fileURLToPath(new URL("../assets/", import.meta.url));
const PORTA = 6292;
const ARQUIVOS = 10; // 4 horas x 2 tamanhos + a tarde em 1200 e 960 (a primeira imagem da página, no index.html)

const pagina = `<!doctype html><meta charset="utf-8"><title>Mapa em WebP</title><pre id="log">Gerando o mapa em WebP...</pre><script type="module">
const HORAS = { manha: "map-base-manha.svg", tarde: "map-base.svg", "por-do-sol": "map-base-por.svg", noite: "map-base-noite.svg" };
const W = 4800, H = 3300; // 3x o tamanho do desenho (1600x1100)
const log = (t) => (document.getElementById("log").textContent += "\\n" + t);
const webp = (c, q) => new Promise((ok) => c.toBlob(ok, "image/webp", q));
const grava = async (nome, b) => { const r = await fetch("/grava?nome=" + nome, { method: "POST", body: b }); log(nome + "  " + Math.round(b.size / 1024) + " KB" + (r.ok ? "" : "  ERRO")); };
for (const [hora, arq] of Object.entries(HORAS)) {
  const svg = (await (await fetch("/assets/" + arq)).text()).replace("<svg ", '<svg width="' + W + '" height="' + H + '" ');
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  const im = new Image();
  await new Promise((ok, erro) => { im.onload = ok; im.onerror = erro; im.src = url; });
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  c.getContext("2d").drawImage(im, 0, 0, W, H);
  URL.revokeObjectURL(url);
  await grava(hora + "-4800.webp", await webp(c, 0.86));
  const c2 = document.createElement("canvas"); c2.width = W / 2; c2.height = H / 2;
  const g2 = c2.getContext("2d"); g2.imageSmoothingQuality = "high";
  g2.drawImage(c, 0, 0, W / 2, H / 2);
  await grava(hora + "-2400.webp", await webp(c2, 0.88));
  if (hora === "tarde") for (const w of [1200, 960]) {
    const p = document.createElement("canvas"); p.width = w; p.height = w * H / W;
    const gp = p.getContext("2d"); gp.imageSmoothingQuality = "high"; gp.drawImage(c2, 0, 0, p.width, p.height);
    await grava(hora + "-" + w + ".webp", await webp(p, 0.72));
  }
}
log("Pronto. Pode fechar esta aba.");
</script>`;

let gravados = 0;
const servidor = createServer((req, res) => {
  const u = new URL(req.url, "http://localhost");
  if (req.method === "GET" && u.pathname === "/") { res.writeHead(200, { "content-type": "text/html; charset=utf-8" }); return res.end(pagina); }
  const svg = u.pathname.match(/^\/assets\/(map-base(?:-manha|-por|-noite)?\.svg)$/);
  if (req.method === "GET" && svg) { res.writeHead(200, { "content-type": "image/svg+xml", "cache-control": "no-store" }); return res.end(readFileSync(ASSETS + svg[1])); }
  const nome = u.searchParams.get("nome") || "";
  if (req.method === "POST" && u.pathname === "/grava" && /^(manha|tarde|por-do-sol|noite)-(960|1200|2400|4800)\.webp$/.test(nome)) {
    const partes = [];
    req.on("data", (p) => partes.push(p));
    req.on("end", () => {
      const b = Buffer.concat(partes);
      writeFileSync(ASSETS + "mapa/" + nome, b);
      console.log(`assets/mapa/${nome}  ${Math.round(b.length / 1024)} KB`);
      res.writeHead(204); res.end();
      if (++gravados === ARQUIVOS) { console.log("Pronto."); servidor.close(); process.exit(0); }
    });
    return;
  }
  res.writeHead(404); res.end();
});
servidor.listen(PORTA, "localhost", () => console.log(`Abra http://localhost:${PORTA}/ no Chrome ou no Edge para gerar os WebP do mapa.`));
