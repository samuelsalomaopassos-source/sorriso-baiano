/* Universo Sorriso Baiano — app */
(() => {
  "use strict";
  const CONFIG = {
    // Versão oficial: cole aqui o link CSV publicado da planilha Google (Arquivo > Compartilhar > Publicar na Web > CSV).
    // Colunas: casa | secao | turno | item | descricao | preco
    planilhaCsv: "",
    // Aba "fotos" publicada como CSV. Colunas: evento | data (AAAA-MM-DD) | casa | link | fotografo
    galeriasCsv: "",
    whatsapp: "5573999314391",
    reveillon: "2026-12-31T21:00:00-03:00",
  };
  const D = window.SB;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const CORES = { "cafe-bistro": "#8e2233", restaurante: "#1fa7a2", "beach-club": "#e8743b", universo: "#0f4c6e" };
  const TURBANTES = {
    universo: ["#1fa7a2", "#e8743b", "#8e2233"],
    restaurante: ["#22b0aa", "#12827d", "#0f6f6b"],
    "beach-club": ["#ec7a3f", "#2f6db5", "#c95a24"],
    "cafe-bistro": ["#7d1e2c", "#e2a93b", "#e2a93b"],
  };
  const ORDEM = ["cafe-bistro", "restaurante", "beach-club"];
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const brl = (v) => v == null ? "" : v.toLocaleString("pt-BR", { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 });

  /* ---------- a baiana (guardiã do universo) ---------- */
  // Baiana oficial (vetor reconstruído do manual da marca, SORRISO.pdf p.6). As cores do turbante vêm de variáveis CSS
  // (--bt1..3 turbante, --bf1..4 faixa dourada), definidas pelo tema da casa ou fixadas por "fixa".
  const BO_PARTES = [["pele", "M 124.13 120.45 C 122.30 120.33 121.11 120.84 120.20 121.74 C 115.62 126.22 115.16 135.98 118.14 142.39 C 119.15 144.57 121.39 147.68 123.05 148.35 C 124.41 147.80 126.30 145.39 127.12 143.96 C 131.37 136.53 130.48 129.77 126.98 122.95 C 128.13 123.42 131.70 127.10 132.52 128.26 C 134.78 131.43 133.51 133.32 134.24 137.25 C 134.82 140.35 135.75 142.62 137.23 145.01 C 139.23 148.23 141.12 149.53 142.12 150.92 C 135.14 150.26 133.49 152.72 130.45 155.31 C 125.05 159.91 123.38 170.48 122.09 177.24 C 121.42 180.72 120.68 181.75 121.98 182.52 C 124.65 180.71 123.34 160.85 134.71 153.67 C 137.01 152.21 139.75 151.45 142.81 152.28 C 147.80 153.62 151.14 158.13 153.84 162.17 C 154.73 163.52 157.05 167.48 157.18 169.36 C 156.42 170.00 155.41 170.62 154.62 171.17 L 146.71 176.67 C 143.13 179.01 139.48 181.21 135.76 183.41 C 130.14 186.73 125.15 190.35 120.15 194.34 C 118.69 195.50 116.76 197.94 116.21 198.46 C 115.97 198.69 115.99 198.67 115.71 198.88 C 116.42 190.56 114.87 182.97 112.45 175.66 C 110.47 169.68 109.28 171.11 112.64 166.73 C 115.73 162.70 119.60 162.67 120.33 161.05 C 118.44 160.84 116.97 162.07 115.64 162.59 C 118.38 156.28 118.61 156.39 115.90 149.43 C 114.06 144.71 112.41 141.15 110.05 137.19 C 111.21 135.98 114.09 135.39 114.72 133.95 C 113.55 134.07 108.41 136.51 106.39 137.17 C 103.91 137.98 98.82 139.26 96.18 138.33 C 94.61 137.78 94.23 136.78 94.14 134.77 C 93.99 131.52 93.96 132.55 91.62 131.37 C 90.38 130.75 89.83 128.76 91.67 128.07 C 93.44 127.42 95.08 128.65 96.68 127.20 C 94.94 126.29 92.24 128.46 90.37 126.20 C 90.18 123.76 92.14 124.26 92.17 121.93 C 90.96 121.13 88.90 120.66 89.38 118.55 C 89.64 117.41 91.41 115.60 92.01 114.73 C 96.75 108.02 87.91 104.95 94.41 94.62 C 98.31 88.44 98.41 88.96 104.36 94.76 L 110.46 101.54 C 113.33 105.17 115.81 109.13 118.33 112.97 C 120.29 115.97 123.84 119.91 124.13 120.45 ", "#5d3310"], ["faixa", "M 152.54 106.83 C 152.01 106.07 151.14 104.67 150.82 103.62 C 154.14 102.25 158.23 98.00 160.17 95.23 C 162.54 91.83 164.64 87.10 164.55 81.69 C 164.44 74.37 160.28 68.37 155.10 64.41 C 154.37 63.85 153.40 63.18 152.41 62.54 C 151.53 61.98 150.31 61.47 149.57 60.75 C 154.46 61.26 160.44 65.61 162.80 67.95 C 171.30 76.32 170.67 88.58 163.93 97.64 C 161.69 100.65 156.87 105.29 152.54 106.83 Z M 134.29 128.02 L 125.18 119.25 C 119.44 113.79 115.01 103.24 107.86 96.36 C 106.14 94.70 103.21 91.03 100.77 89.84 C 101.22 89.03 102.08 88.35 102.95 87.79 C 104.86 88.83 111.56 94.07 113.58 96.00 L 126.94 110.80 C 128.26 112.41 129.66 114.29 130.98 116.14 C 132.25 117.91 133.5 119.67 134.83 121.67 C 136.71 124.46 136.48 123.70 134.29 128.02 Z M 137.95 89.87 C 132.71 87.36 125.15 81.80 118.60 79.19 C 117.17 78.62 112.47 77.51 111.55 76.26 C 114.41 73.09 124.16 78.11 127.04 79.58 C 130.84 81.53 136.19 86.00 137.95 89.87 ", "url(#bF)"], ["tb tb-a", "M 134.69 129.06 C 134.87 128.32 135.71 127.42 136.23 126.52 C 139.28 121.23 140.39 115.26 138.96 109.23 L 136.35 102.84 C 137.38 106.47 138.21 108.35 138.25 112.80 C 138.27 115.65 137.80 120.81 136.50 122.90 C 132.94 118.13 130.71 113.76 125.87 107.83 L 117.81 98.74 C 112.25 93.03 109.73 91.77 103.62 87.16 C 106.06 86.76 112.16 89.26 114.01 90.21 C 115.61 91.03 116.86 91.95 118.25 92.92 C 120.13 94.24 121.06 95.69 121.97 96.12 C 119.57 92.16 111.31 87.03 104.15 86.58 C 107.70 80.53 115.72 84.80 123.32 84.41 C 123.26 84.37 123.17 84.25 123.14 84.31 L 118.76 83.60 C 111.85 82.48 108.07 79.84 102.82 86.11 C 102.46 86.55 100.92 88.63 100.29 88.93 C 99.09 89.51 98.85 88.01 96.56 90.05 C 95.55 90.95 94.96 92.08 93.87 92.90 C 92.83 91.52 90.80 88.90 90.62 86.50 C 90.41 83.76 92.66 81.41 93.86 79.86 C 97.84 74.74 99.39 73.90 107.45 76.10 L 121.69 81.44 C 124.84 82.83 130.19 86.59 133.95 88.76 C 138.94 91.63 141.87 93.15 144.86 97.43 C 147.48 101.17 150.27 104.86 152.12 109.75 C 156.98 122.60 148.84 120.19 146.05 120.78 C 142.25 121.58 138.06 129.07 134.69 129.06 ", "url(#bT0)"], ["tb tb-b", "M 150.40 102.89 C 150.03 102.63 150.38 103.00 149.83 102.37 C 149.62 102.13 149.53 101.96 149.39 101.75 C 147.41 98.78 145.12 96.01 142.60 93.52 C 139.24 90.19 141.89 93.75 138.67 88.87 C 134.96 83.27 131.71 80.05 124.77 77.04 C 122.82 76.20 120.58 75.28 118.48 74.76 C 114.87 73.86 114.03 73.81 111.17 75.21 C 113.51 66.35 125.28 61.26 135.87 65.38 C 140.60 67.22 144.18 70.48 146.35 73.70 C 147.60 75.56 148.62 77.60 149.20 80.21 C 149.55 81.75 149.61 82.81 149.57 84.39 C 149.52 86.60 148.87 87.69 149.42 88.50 C 150.32 84.74 151.62 82.60 149.65 77.35 C 149.03 75.71 148.15 74.25 147.24 73.06 C 146.65 72.29 146.43 71.90 145.82 71.26 C 142.75 68.08 140.11 66.21 135.58 64.63 C 131.16 63.09 128.33 63.36 123.65 63.16 C 125.76 61.70 129.78 60.55 132.69 60.17 L 135.08 59.68 C 138.00 59.38 140.71 59.45 143.58 60.11 C 159.49 63.73 168.90 81.08 156.67 96.81 C 156.16 97.48 155.84 98.02 155.40 98.5 C 154.45 99.50 151.65 102.20 150.40 102.89 ", "url(#bT1)"], ["pele", "M 123.05 143.91 C 119.73 140.32 119.95 126.87 123.05 123.18 C 126.61 126.71 126.03 139.99 123.05 143.91 ", "#5d3310"], ["joia", "M 123.71 145.85 C 125.38 141.84 126.72 141.01 127.00 134.79 C 127.27 128.87 126.08 127.26 124.61 122.60 C 125.03 122.89 124.77 122.67 125.12 123.03 C 128.78 126.73 129.19 135.18 127.01 140.87 C 126.45 142.32 125.08 145.03 123.71 145.85 ", "url(#bJ0)"], ["joia", "M 122.39 145.89 C 121.56 145.43 121.05 144.51 120.53 143.72 C 117.60 139.23 116.96 132.98 118.50 127.82 L 120.39 123.83 C 120.52 123.64 120.71 123.36 120.85 123.20 L 121.33 122.75 C 121.37 122.71 121.44 122.64 121.51 122.60 C 120.91 124.5 120.19 125.69 119.69 127.92 C 119.25 129.83 118.96 132.51 119.07 134.52 C 119.43 141.12 120.59 141.61 122.39 145.89 ", "url(#bJ1)"], ["labio", "M 90.91 131.41 C 90.60 131.22 90.32 130.86 90.01 130.05 C 89.98 129.97 89.96 129.89 89.94 129.82 C 89.68 128.56 90.86 128.02 90.86 128.02 C 90.53 127.88 90.28 127.69 90.09 127.46 C 89.48 126.71 89.58 125.57 89.70 124.95 C 89.76 124.67 89.82 124.48 89.82 124.48 C 89.83 124.48 90.16 124.37 90.71 124.44 C 91.17 124.50 91.79 124.69 92.48 125.20 C 93.58 126.00 94.95 126.55 96.14 126.71 C 96.61 126.77 97.05 126.78 97.44 126.71 C 97.44 126.71 95.20 128.98 93.58 130.08 C 92.09 131.11 91.48 131.45 90.91 131.41 Z M 91.38 128.67 C 91.15 128.64 90.90 128.96 90.81 129.14 C 90.68 129.36 90.65 129.65 90.76 129.88 C 90.81 129.97 90.88 130.05 90.97 130.09 C 91.00 130.10 91.03 130.12 91.06 130.12 C 91.13 130.13 91.20 130.12 91.25 130.07 C 91.39 129.97 91.38 129.77 91.44 129.62 C 91.50 129.46 91.64 129.35 91.69 129.19 C 91.74 129.00 91.59 128.70 91.38 128.67 ", "#750f12"], ["cilio", "M 96.01 106.40 C 95.88 106.01 95.89 105.57 96.03 105.15 C 96.17 104.73 96.48 104.33 96.87 104.08 C 97.26 103.82 97.72 103.71 98.15 103.70 C 98.26 103.69 98.36 103.71 98.47 103.71 C 98.57 103.72 98.68 103.73 98.78 103.74 L 99.35 103.81 C 99.73 103.86 100.11 103.92 100.49 103.99 C 100.86 104.07 101.23 104.16 101.60 104.25 C 102.34 104.45 103.07 104.68 103.76 104.98 L 103.73 105.07 C 103 104.94 102.25 104.83 101.51 104.76 C 101.14 104.72 100.77 104.69 100.40 104.67 C 100.03 104.65 99.66 104.64 99.30 104.64 C 99.11 104.63 98.93 104.64 98.75 104.65 C 98.66 104.66 98.58 104.67 98.5 104.68 C 98.41 104.69 98.33 104.69 98.25 104.72 C 98.10 104.76 97.94 104.78 97.80 104.83 C 97.73 104.85 97.65 104.87 97.59 104.90 L 97.49 104.94 C 97.45 104.95 97.42 104.96 97.39 104.98 C 97.12 105.09 96.89 105.26 96.67 105.50 C 96.46 105.74 96.28 106.05 96.12 106.40 Z M 96.01 106.40 ", "#1c0002"], ["labio", "M 91.69 129.19 C 91.74 129.00 91.59 128.70 91.38 128.67 C 91.15 128.64 90.90 128.96 90.81 129.14 C 90.68 129.36 90.65 129.65 90.76 129.88 C 90.81 129.97 90.88 130.05 90.97 130.09 C 91 130.10 91.03 130.12 91.06 130.12 C 91.13 130.13 91.20 130.12 91.25 130.07 C 91.39 129.97 91.38 129.77 91.44 129.62 C 91.50 129.46 91.64 129.35 91.69 129.19 ", "#640708"], ["olho", "M 103.24 109.60 C 103.24 109.60 101.31 113.35 95.09 110.94 C 95.98 110.48 96.60 110.00 96.60 110.00 C 96.60 110.00 99.64 111.39 103.24 109.60 ", "#000"]];
  const BO_DEFS = "<linearGradient id=\"bT0\" gradientUnits=\"userSpaceOnUse\" x1=\"89.521\" y1=\"171.382\" x2=\"160.521\" y2=\"165.294\" gradientTransform=\"matrix(0.996, 0, 0, -0.996, 0, 258.402)\"><stop offset=\"0\" style=\"stop-color:var(--bt1,#741624)\"/><stop offset=\"0.5\" style=\"stop-color:var(--bt1,#741624)\"/><stop offset=\"0.75\" style=\"stop-color:var(--bt2,#4b1215)\"/><stop offset=\"1\" style=\"stop-color:var(--bt3,#2b0e12)\"/></linearGradient><linearGradient id=\"bT1\" gradientUnits=\"userSpaceOnUse\" x1=\"110.643\" y1=\"189.359\" x2=\"171.830\" y2=\"184.163\" gradientTransform=\"matrix(0.996, 0, 0, -0.996, 0, 258.402)\"><stop offset=\"0\" style=\"stop-color:var(--bt1,#741624)\"/><stop offset=\"0.5\" style=\"stop-color:var(--bt1,#741624)\"/><stop offset=\"0.75\" style=\"stop-color:var(--bt2,#4b1215)\"/><stop offset=\"1\" style=\"stop-color:var(--bt3,#2b0e12)\"/></linearGradient><linearGradient id=\"bF\" gradientUnits=\"userSpaceOnUse\" x1=\"100\" y1=\"60\" x2=\"172\" y2=\"130\"><stop offset=\"0\" style=\"stop-color:var(--bf1,#e8a626)\"/><stop offset=\"0.22\" style=\"stop-color:var(--bf2,#fdb823)\"/><stop offset=\"0.6\" style=\"stop-color:var(--bf3,#e19428)\"/><stop offset=\"1\" style=\"stop-color:var(--bf4,#cd7a28)\"/></linearGradient><linearGradient id=\"bJ0\" gradientUnits=\"userSpaceOnUse\" x1=\"125.58\" y1=\"136.221\" x2=\"125.58\" y2=\"112.895\" gradientTransform=\"matrix(0.996, 0, 0, -0.996, 0, 258.402)\"><stop offset=\"0.0\" style=\"stop-color:#c16827\"/><stop offset=\"0.179\" style=\"stop-color:#c17a2a\"/><stop offset=\"0.285\" style=\"stop-color:#da9828\"/><stop offset=\"0.390\" style=\"stop-color:#eea725\"/><stop offset=\"0.496\" style=\"stop-color:#cb7727\"/><stop offset=\"0.601\" style=\"stop-color:#d28426\"/><stop offset=\"0.707\" style=\"stop-color:#f2b719\"/><stop offset=\"0.812\" style=\"stop-color:#d78624\"/><stop offset=\"0.921\" style=\"stop-color:#c05926\"/><stop offset=\"1.0\" style=\"stop-color:#c05926\"/></linearGradient><linearGradient id=\"bJ1\" gradientUnits=\"userSpaceOnUse\" x1=\"119.57\" y1=\"136.216\" x2=\"119.57\" y2=\"112.858\" gradientTransform=\"matrix(0.996, 0, 0, -0.996, 0, 258.402)\"><stop offset=\"0.0\" style=\"stop-color:#c16827\"/><stop offset=\"0.179\" style=\"stop-color:#c17a2a\"/><stop offset=\"0.285\" style=\"stop-color:#da9828\"/><stop offset=\"0.390\" style=\"stop-color:#eea725\"/><stop offset=\"0.496\" style=\"stop-color:#cb7727\"/><stop offset=\"0.601\" style=\"stop-color:#d28426\"/><stop offset=\"0.707\" style=\"stop-color:#f2b719\"/><stop offset=\"0.812\" style=\"stop-color:#d78624\"/><stop offset=\"0.921\" style=\"stop-color:#c05926\"/><stop offset=\"1.0\" style=\"stop-color:#c05926\"/></linearGradient>";
  const PALETAS = {
    "cafe-bistro": ["#741624", "#4b1215", "#2b0e12", "#e8a626", "#fdb823", "#e19428", "#cd7a28"],
    restaurante: ["#02babd", "#0d8e92", "#0b5b5f", "#15868c", "#1a9aa0", "#127479", "#0e5e62"],
    "beach-club": ["#f08a4b", "#d8692f", "#9c4318", "#3d7fcf", "#4a8ddb", "#2f6db5", "#1f4f8f"],
  };
  PALETAS.universo = PALETAS["cafe-bistro"];
  let boN = 0;
  function baiana({ corpo = true, fixa = null, cls = "", retrato = false } = {}) {
    const id = "bo" + (++boN), troca = (s) => s.replace(/id="(b[A-Z]\w*)"/g, `id="${id}$1"`).replace(/url\(#(b[A-Z]\w*)\)/g, `url(#${id}$1)`);
    const p = fixa ? PALETAS[fixa] : null;
    const st = p ? ` style="${["bt1", "bt2", "bt3", "bf1", "bf2", "bf3", "bf4"].map((k, i) => `--${k}:${p[i]}`).join(";")}"` : "";
    const vb = retrato ? "67 47 124 124" : corpo ? "86 57 87 145" : "84 55 92 94";
    const fundo = BO_PARTES.map(([, d]) => `<path d="${d}"/>`).join("");
    const formas = BO_PARTES.map(([c, d, f]) => `<path class="${c}" d="${d}" fill="${f}" fill-rule="evenodd"/>`).join("");
    return `<svg class="baiana ${corpo ? "" : "mini"} ${cls}" viewBox="${vb}" aria-hidden="true"${st}><defs>${troca(BO_DEFS)}</defs><g class="bo-fundo">${fundo}</g>${troca(formas)}</svg>`;
  }

  /* ---------- hora do dia ---------- */
  const HORAS = { manha: "de manhã", tarde: "à tarde", "por-do-sol": "ao pôr do sol", noite: "à noite" };
  function horaReal() {
    const h = Number(new Intl.DateTimeFormat("pt-BR", { hour: "numeric", hour12: false, timeZone: "America/Sao_Paulo" }).format(new Date()));
    if (h >= 5 && h < 11) return "manha";
    if (h >= 11 && h < 17) return "tarde";
    if (h >= 17 && h < 19) return "por-do-sol";
    return "noite";
  }
  let horaManual = null, horaAtual = "tarde";
  function aplicaHora(h) {
    horaAtual = h;
    document.body.dataset.hora = h;
    if (META) pintaMapa(h);
    $$(".hora-opcoes button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.hora === h)));
    const agora = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" }).format(new Date());
    $("#horaAgora").innerHTML = horaManual ? `Vendo Guaratiba <b>${HORAS[h]}</b>` : `Agora em Guaratiba · <b>${agora}</b>`;
    const r = $("#rodapeSaudacao");
    if (r) r.textContent = h === "noite" ? "Buona notte, Guaratiba." : h === "manha" ? "Buongiorno, Guaratiba." : "Dolce far niente.";
  }
  $$(".hora-opcoes button").forEach((b) => b.addEventListener("click", () => {
    horaManual = b.dataset.hora === horaReal() ? null : b.dataset.hora;
    aplicaHora(b.dataset.hora);
  }));
  setInterval(() => { if (!horaManual) aplicaHora(horaReal()); }, 60000);

  /* ---------- mapa ---------- */
  const mapa = $("#mapa"), janela = $("#mapaJanela");
  let foco = null, META = null, camera = { s: 1, x: 0, y: 0 }, pan = { x: 0, y: 0 }, tamMapa = "";
  const movel = () => innerWidth < 760;

  /* mapa pré-colorido por hora: troca com crossfade (sem filtro recalculado a cada quadro) */
  const VARIANTE = { manha: "map-base-manha.svg", tarde: "map-base.svg", "por-do-sol": "map-base-por.svg", noite: "map-base-noite.svg" };
  // Tablet e celular (tela de toque): o mapa vira imagem (WebP) em dois níveis de detalhe. O vetor tem ~4.200 formas e,
  // nesses aparelhos, cada voo, zoom ou arrasto obrigava o navegador a redesenhar tudo. A imagem só é deslocada pela GPU.
  // As imagens saem de tools/rasteriza-mapa.py (ou de rasteriza-mapa.mjs, pelo navegador). No computador com mouse continua o vetor (nítido em qualquer zoom).
  const LEVE = matchMedia("(pointer: coarse)").matches || matchMedia("(hover: none)").matches;
  const V_IMG = "20261216a";
  const V_MAPA = "20261216a"; // vetores do mapa, luzes, animação e posições (subir junto quando o mapa mudar)
  const ALT_MAPA = "Mapa ilustrado da Praia de Guaratiba com as três casas do Sorriso Baiano";
  const svgs = {};
  const svgDaHora = (h) => (svgs[h] ||= fetch(`assets/${VARIANTE[h]}?v=${V_MAPA}`).then((r) => r.text()));
  const imgDaHora = (h) => (svgs[h] ||= new Promise((ok) => {
    const im = new Image();
    im.className = "m-lo"; im.alt = ALT_MAPA; im.draggable = false; im.decoding = "async";
    im.src = `assets/mapa/${h}-2400.webp?v=${V_IMG}`;
    (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => ok(im));
  }));
  // o app na tela de início (pwa.js) guarda estes arquivos para o mapa abrir sem internet em qualquer hora do dia:
  // no toque, as imagens nos dois níveis de detalhe; no computador, os vetores
  window.SB_OFFLINE = [`assets/map-anim.svg?v=${V_MAPA}`, `assets/map-lights.svg?v=${V_MAPA}`, `assets/map-meta.json?v=${V_MAPA}`,
    ...Object.keys(VARIANTE).flatMap((h) => LEVE ? [`assets/mapa/${h}-2400.webp?v=${V_IMG}`, `assets/mapa/${h}-4800.webp?v=${V_IMG}`] : [`assets/${VARIANTE[h]}?v=${V_MAPA}`])];
  // nível de detalhe: a imagem de 4800 px só entra quando o zoom realmente pede (economiza memória no aparelho)
  function detalhe() {
    if (!LEVE || !META) return; // antes do enquadramento a escala ainda é 1 e a imagem de 4800 px vinha à toa
    const cam = $("#mapaBase").lastElementChild;
    if (!cam || cam.dataset.hi || 1600 * camera.s * (devicePixelRatio || 1) < 2400 * 1.15) return;
    // durante o voo da câmera não decodifica nada pesado: espera pousar
    if (mapa.classList.contains("voando")) { clearTimeout(detalhe.t); detalhe.t = setTimeout(detalhe, 1350); return; }
    cam.dataset.hi = "1";
    const hi = new Image();
    hi.className = "m-hi"; hi.alt = ""; hi.draggable = false; hi.decoding = "async";
    hi.src = `assets/mapa/${cam.dataset.h}-4800.webp?v=${V_IMG}`;
    (hi.decode ? hi.decode() : Promise.resolve()).catch(() => {}).then(() => { cam.appendChild(hi); requestAnimationFrame(() => hi.classList.add("pronta")); });
  }
  async function pintaMapa(h, imediato = false) {
    const conteudo = LEVE ? await imgDaHora(h) : await svgDaHora(h);
    if (horaAtual !== h) return;
    const box = $("#mapaBase");
    if (box.lastElementChild?.dataset.h === h) return;
    const nova = document.createElement("div");
    nova.className = "camada"; nova.dataset.h = h;
    if (LEVE) nova.appendChild(conteudo.cloneNode()); else nova.innerHTML = conteudo;
    box.appendChild(nova);
    detalhe();
    const antigas = [...box.children].filter((c) => c !== nova);
    if (imediato || reduz) { nova.classList.add("on"); antigas.forEach((c) => c.remove()); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => nova.classList.add("on")));
    setTimeout(() => antigas.forEach((c) => c.remove()), 1400);
  }

  async function carregaMapa() {
    const [, anim, luzes, meta] = await Promise.all([
      pintaMapa(horaAtual, true),
      fetch(`assets/map-anim.svg?v=${V_MAPA}`).then((r) => r.text()),
      fetch(`assets/map-lights.svg?v=${V_MAPA}`).then((r) => r.text()),
      fetch(`assets/map-meta.json?v=${V_MAPA}`).then((r) => r.json()),
    ]);
    setTimeout(() => $("#mapaChao")?.remove(), 1500); // fica por baixo, no mesmo enquadramento, até o quadro ser apresentado
    $("#mapaAnim").innerHTML = anim;
    $("#mapaLuzes").innerHTML = luzes;
    META = meta;
    // pinos
    $("#pinos").innerHTML = ORDEM.map((id) => {
      const c = D.casas[id], [x, y] = META[id].anchor;
      return `<button class="pino" type="button" data-ir="${id}" style="left:${x}%;top:${y}%;--pc:${CORES[id]}" aria-label="Entrar no ${c.nomeCompleto}">
        <span class="pino-tb"><span class="anel"></span>${baiana({ corpo: false, fixa: id, retrato: true })}</span><span>${c.nome}</span></button>`;
    }).join("");
    $$(".pino").forEach((p) => p.addEventListener("click", () => (location.hash = "#/" + p.dataset.ir)));
    // baleia — detalhe escondido
    const w = $("#whale");
    if (w) {
      const fala = () => avisa("<b>Uma jubarte!</b> De julho a novembro, as baleias passam pela Costa das Baleias, bem em frente a Guaratiba.");
      w.addEventListener("click", fala);
      w.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fala(); } });
    }
    enquadra(rota().casa, true);
    // deixa as outras horas do dia prontas no primeiro gesto da pessoa (no toque, só a versão leve de cada uma)
    const gestos = ["pointerdown", "pointermove", "scroll", "keydown"];
    const apronta = () => { gestos.forEach((g) => removeEventListener(g, apronta)); Object.keys(VARIANTE).forEach(LEVE ? imgDaHora : svgDaHora); };
    gestos.forEach((g) => addEventListener(g, apronta, { passive: true }));
  }

  function enquadra(casa, imediato = false) {
    if (!META) return;
    const W = janela.clientWidth, H = janela.clientHeight;
    tamMapa = W + "x" + H;
    let s, fx, fy, ax, ay;
    if (casa === "universo") {
      if (movel()) { s = (W / 1600) * 1.3; fx = 0.52; fy = 0.5; ax = 0.5; ay = 0.5; }
      else { s = Math.min(W / (1600 * 0.98), H / (1100 * 0.82)) * (W / H > 1.2 ? 0.94 : 1); fx = 0.5; fy = 0.5; ax = W / H > 1.2 ? 0.6 : 0.5; ay = W / H > 1.2 ? 0.45 : W / H < 0.85 ? 0.36 : 0.42; } // tablet em pé: a ilha sobe e deixa o pé da tela para o texto
    } else {
      const [px, py] = META[casa].focus;
      s = movel() ? (W / 1600) * 3.1 : Math.min(W / (1600 * 0.97), H / (1100 * 0.84)) * 2.35;
      fx = px / 100; fy = py / 100; ax = movel() ? 0.5 : 0.62; ay = movel() ? 0.55 : 0.5;
    }
    camera = { s, x: W * ax - fx * 1600 * s, y: H * ay - fy * 1100 * s };
    foco = { x: W * ax, y: H * ay };
    pan = { x: 0, y: 0 };
    mapa.classList.toggle("sem-anim", imediato || reduz);
    if (!imediato && !reduz) { mapa.classList.add("voando"); clearTimeout(enquadra.t); enquadra.t = setTimeout(() => mapa.classList.remove("voando"), 1300); }
    janela.classList.remove("movido");
    aplicaCamera();
    if (imediato) requestAnimationFrame(() => mapa.classList.remove("sem-anim"));
  }
  function aplicaCamera() {
    const W = janela.clientWidth, H = janela.clientHeight, w = 1600 * camera.s, h = 1100 * camera.s;
    let x = camera.x + pan.x, y = camera.y + pan.y;
    // passeio livre: o mapa pode ir até a borda, com uma folga para não "sumir" da tela
    const folga = Math.min(W, H) * 0.25;
    if (w > W) x = Math.min(folga, Math.max(W - w - folga, x)); else x = Math.min(W - w + folga, Math.max(-folga, x));
    if (h > H) y = Math.min(folga, Math.max(H - h - folga, y)); else y = Math.min(H - h + folga, Math.max(-folga, y));
    pan = { x: x - camera.x, y: y - camera.y };
    mapa.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${camera.s.toFixed(4)})`;
    const inv = ((movel() ? 0.74 : 1) / camera.s).toFixed(4);
    if (inv !== ultimoInv) { ultimoInv = inv; mapa.style.setProperty("--inv", inv); }
    detalhe();
  }
  let ultimoInv = "";
  // durante o arrasto, desenha no máximo uma vez por quadro
  let quadro = 0;
  const aplicaNoQuadro = () => { if (!quadro) quadro = requestAnimationFrame(() => { quadro = 0; aplicaCamera(); }); };
  // zoom em torno de um ponto da janela (cx, cy)
  const limites = () => { const W = janela.clientWidth, H = janela.clientHeight; const caber = Math.min(W / 1600, H / 1100); return [caber * 0.85, Math.max(caber * 5, (W / 1600) * 4.5)]; };
  function zoomEm(fator, cx, cy, suave = false) {
    const [mn, mx] = limites();
    const s0 = camera.s, s1 = Math.min(mx, Math.max(mn, s0 * fator));
    if (s1 === s0) return;
    const x0 = camera.x + pan.x, y0 = camera.y + pan.y;
    const wx = (cx - x0) / s0, wy = (cy - y0) / s0;
    camera = { s: s1, x: cx - wx * s1, y: cy - wy * s1 };
    pan = { x: 0, y: 0 };
    mapa.classList.toggle("sem-anim", !suave || reduz);
    aplicaCamera();
    marcaPasseio();
  }
  function marcaPasseio() { janela.classList.add("movido"); }
  // modo passeio: no toque, o dedo passa a mover o mapa em vez de rolar a página
  const btExplorar = $("#mapaExplorar");
  function modoPasseio(on) {
    janela.classList.toggle("explorando", on);
    btExplorar.querySelector("span").textContent = on ? "Pronto" : "Passear pelo mapa";
    btExplorar.setAttribute("aria-pressed", on ? "true" : "false");
  }
  btExplorar.addEventListener("click", () => modoPasseio(!janela.classList.contains("explorando")));
  $$(".mapa-zoom button").forEach((b) => b.addEventListener("click", () => {
    const z = +b.dataset.zoom, W = janela.clientWidth, H = janela.clientHeight;
    if (z === 0) { janela.classList.remove("movido"); enquadra(rota().casa); return; }
    const c = !janela.classList.contains("movido") && foco ? foco : { x: W / 2, y: H / 2 };
    zoomEm(z > 0 ? 1.4 : 1 / 1.4, c.x, c.y, true);
  }));
  // arrastar com mouse sempre; com o dedo, no modo passeio (ou com dois dedos para o zoom)
  (() => {
    const dedos = new Map();
    let ini = null, pinca = null, moveu = false;
    const toqueLivre = () => true; // no toque, o navegador fica com a rolagem vertical (touch-action: pan-y)
    janela.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".pino,#whale,.mapa-nav,.mapa-zoom,.mapa-explorar")) return;
      if (!toqueLivre(e)) return;
      dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
      moveu = false;
      if (dedos.size === 1) ini = { x: e.clientX - pan.x, y: e.clientY - pan.y };
      if (dedos.size === 2) { const [a, b] = [...dedos.values()]; pinca = Math.hypot(a.x - b.x, a.y - b.y); ini = null; }
      mapa.classList.add("sem-anim");
      janela.classList.add("arrastando");
    });
    addEventListener("pointermove", (e) => {
      if (!dedos.has(e.pointerId)) return;
      dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (dedos.size === 2 && pinca) {
        const [a, b] = [...dedos.values()], d = Math.hypot(a.x - b.x, a.y - b.y), r = janela.getBoundingClientRect();
        zoomEm(d / pinca, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
        pinca = d; return;
      }
      if (!ini) return;
      const nx = e.clientX - ini.x, ny = e.clientY - ini.y;
      if (!moveu && Math.hypot(nx - pan.x, ny - pan.y) < 4) return;
      moveu = true;
      pan = { x: nx, y: ny }; aplicaNoQuadro(); marcaPasseio();
    });
    const solta = (e) => {
      if (!dedos.has(e.pointerId)) return;
      dedos.delete(e.pointerId);
      if (dedos.size < 2) pinca = null;
      if (dedos.size === 1) { const [p] = [...dedos.values()]; ini = { x: p.x - pan.x, y: p.y - pan.y }; }
      if (dedos.size === 0) { ini = null; mapa.classList.remove("sem-anim"); janela.classList.remove("arrastando"); }
    };
    addEventListener("pointerup", solta); addEventListener("pointercancel", solta);
    // roda do mouse com Ctrl (ou pinça do trackpad) dá zoom sem atrapalhar a rolagem da página
    janela.addEventListener("wheel", (e) => {
      if (!e.ctrlKey && !janela.classList.contains("explorando")) return;
      e.preventDefault();
      const r = janela.getBoundingClientRect();
      zoomEm(Math.exp(-e.deltaY * 0.0022), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
  })();

  /* setas: passar de uma casa para a próxima */
  function atualizaSetas(casa) {
    const nav = $("#mapaNav");
    if (casa === "universo") { nav.hidden = true; return; }
    nav.hidden = false;
    const i = ORDEM.indexOf(casa), ant = ORDEM[(i + ORDEM.length - 1) % ORDEM.length], prox = ORDEM[(i + 1) % ORDEM.length];
    const a = $("#setaAnt"), p = $("#setaProx");
    a.dataset.ir = ant; p.dataset.ir = prox;
    a.querySelector("span").textContent = D.casas[ant].nome; p.querySelector("span").textContent = D.casas[prox].nome;
    a.style.setProperty("--pc", CORES[ant]); p.style.setProperty("--pc", CORES[prox]);
    a.setAttribute("aria-label", "Ir para " + D.casas[ant].nomeCompleto); p.setAttribute("aria-label", "Ir para " + D.casas[prox].nomeCompleto);
    $("#mapaNavMeio").innerHTML = ORDEM.map((id) => `<i class="${id === casa ? "on" : ""}" style="--pc:${CORES[id]}"></i>`).join("");
  }
  $$("#mapaNav .seta").forEach((b) => b.addEventListener("click", () => (location.hash = "#/" + b.dataset.ir)));
  addEventListener("keydown", (e) => {
    if (rota().casa === "universo" || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest("input,textarea,select,[contenteditable]") || !$("#folha").hidden) return;
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const r = $("#palco").getBoundingClientRect();
    if (r.bottom < 80) return; // só quando o mapa está na tela
    (e.key === "ArrowRight" ? $("#setaProx") : $("#setaAnt")).click();
  });
  // No iPad/iPhone, rolar a página mostra e esconde a barra do Safari e dispara "resize" sem o mapa mudar de tamanho.
  // Antes isso reenquadrava o mapa (e o redesenhava) a cada rolagem; agora só reenquadra se a janela do mapa mudou.
  let rt;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => {
    const t = janela.clientWidth + "x" + janela.clientHeight;
    if (t === tamMapa) return;
    tamMapa = t; enquadra(rota().casa, true);
  }, 120); });
  // animações do céu e do mapa param quando o mapa sai da tela (economiza bateria e deixa a rolagem leve)
  if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => document.body.classList.toggle("palco-fora", !e.isIntersecting)).observe($("#palco"));

  /* ---------- reservas ---------- */
  function linkReserva(id, ctx = "", numero = "") {
    const c = D.casas[id];
    if (c.reserva.tipo === "whatsapp" || numero) {
      const msg = encodeURIComponent(`Olá! Vim pelo site do Sorriso Baiano e quero reservar no ${c.nome}${ctx ? " — " + ctx : ""}.`);
      return `https://wa.me/${numero || c.reserva.alvo}?text=${msg}`;
    }
    return `https://ig.me/m/${c.reserva.alvo}`;
  }
  function abreFolha(primeira) {
    const ids = primeira ? [primeira, ...ORDEM.filter((i) => i !== primeira)] : ORDEM;
    $("#folhaLista").innerHTML = ids.map((id) => {
      const c = D.casas[id], wa = c.reserva.tipo === "whatsapp";
      return `<a class="folha-op" style="--pc:${CORES[id]}" href="${linkReserva(id)}" target="_blank" rel="noopener noreferrer">
        <span class="o-tb">${baiana({ corpo: false, fixa: id })}</span>
        <span><b>${c.nome}</b><span>${c.onde}</span></span>
        <em>WhatsApp →</em></a>`;
    }).join("") + `<a class="folha-evento" href="#/eventos" data-fechar>Vai fazer um evento ou festa? <b>Monte o seu aqui →</b></a>`;
    $("#folha").hidden = false;
    $(".folha-x").focus();
  }
  const fechaFolha = () => ($("#folha").hidden = true);
  document.addEventListener("click", (e) => {
    const r = e.target.closest("[data-reservar]");
    if (r) { e.preventDefault(); abreFolha(r.dataset.reservar || (rota().casa !== "universo" ? rota().casa : null)); }
    if (e.target.closest("[data-fechar]")) fechaFolha();
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape") fechaFolha(); });

  /* ---------- aviso ---------- */
  let ta;
  function avisa(html) { const a = $("#aviso"); a.innerHTML = html; a.classList.add("on"); clearTimeout(ta); ta = setTimeout(() => a.classList.remove("on"), 5200); }

  /* ---------- visor: o folder do camarote e as fotos dos eventos, em tela cheia ---------- */
  // Desliza para o lado (ou setas e teclado). Só a imagem atual e as vizinhas ficam carregadas, então um álbum
  // de 366 fotos não pesa a memória do celular. O "voltar" do celular fecha o visor em vez de sair da página.
  const ehIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const vs = { el: null, itens: [], i: -1, acoes: null, volta: null, arquivo: null, prep: 0 };
  function montaVisor() {
    if (vs.el) return;
    const el = document.createElement("div");
    el.className = "visor"; el.hidden = true;
    el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-labelledby", "vsTitulo");
    el.innerHTML = `<div class="vs-topo"><p class="vs-titulo" id="vsTitulo"></p><span class="vs-cont" id="vsCont"></span>
        <button class="vs-x" type="button" aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
      <div class="vs-trilho" id="vsTrilho"></div>
      <button class="vs-seta vs-ant" type="button" aria-label="Anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button class="vs-seta vs-prox" type="button" aria-label="Próxima"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
      <div class="vs-acoes" id="vsAcoes"></div>`;
    document.body.appendChild(el);
    vs.el = el;
    const t = $("#vsTrilho");
    let raf = 0;
    t.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => mostra(Math.round(t.scrollLeft / Math.max(1, t.clientWidth)))); }, { passive: true });
    $(".vs-x", el).addEventListener("click", () => fechaVisor());
    $(".vs-ant", el).addEventListener("click", () => passa(-1));
    $(".vs-prox", el).addEventListener("click", () => passa(1));
    el.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); passa(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); passa(-1); }
      else if (e.key === "Escape") { e.preventDefault(); fechaVisor(); }
      else if (e.key === "Tab") { // o foco não sai do visor enquanto ele está aberto
        const f = $$("button:not(:disabled), a[href]", el).filter((x) => x.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    addEventListener("resize", () => { if (!el.hidden) t.scrollLeft = vs.i * t.clientWidth; });
    addEventListener("popstate", () => { if (!el.hidden) fechaVisor(true); });
    // no iPhone e no iPad, "Baixar foto" abre o compartilhar, que tem "Salvar imagem" (vai direto para as Fotos)
    el.addEventListener("click", async (e) => {
      const a = e.target.closest("[data-baixar]");
      if (!a || !vs.arquivo || vs.arquivo.it !== vs.itens[vs.i]) return; // sem o arquivo pronto, segue o download normal
      e.preventDefault();
      try { await navigator.share({ files: [vs.arquivo.f] }); } catch (_) { /* cancelou */ }
    });
  }
  function abreVisor({ titulo, itens, i = 0, acoes }) {
    montaVisor();
    Object.assign(vs, { itens, acoes, i: -1, volta: document.activeElement, arquivo: null });
    $("#vsTitulo").textContent = titulo;
    const t = $("#vsTrilho");
    t.innerHTML = itens.map((it) => `<figure class="vs-slide"><img alt="${esc(it.alt || "")}" decoding="async"></figure>`).join("");
    vs.el.classList.toggle("so-uma", itens.length < 2);
    vs.el.hidden = false;
    document.documentElement.classList.add("visor-aberto");
    t.scrollLeft = i * t.clientWidth;
    mostra(i);
    $(".vs-x", vs.el).focus();
    history.pushState({ visor: 1 }, "");
  }
  function fechaVisor(peloVoltar) {
    if (!vs.el || vs.el.hidden) return;
    clearTimeout(vs.prep);
    vs.el.hidden = true;
    $("#vsTrilho").innerHTML = "";
    document.documentElement.classList.remove("visor-aberto");
    vs.volta?.focus?.({ preventScroll: true });
    if (!peloVoltar && history.state?.visor) history.back();
  }
  function passa(d) {
    const t = $("#vsTrilho"), alvo = Math.max(0, Math.min(vs.itens.length - 1, vs.i + d));
    t.scrollTo({ left: alvo * t.clientWidth, behavior: reduz ? "auto" : "smooth" });
  }
  function mostra(i) {
    i = Math.max(0, Math.min(vs.itens.length - 1, i));
    if (i === vs.i) return;
    vs.i = i;
    $$("#vsTrilho img").forEach((img, k) => {
      const perto = k >= i - 1 && k <= i + 2;
      if (perto && !img.getAttribute("src")) img.src = vs.itens[k].src;
      else if (!perto && img.getAttribute("src")) img.removeAttribute("src");
    });
    $("#vsCont").textContent = `${i + 1} de ${vs.itens.length}`;
    $(".vs-ant", vs.el).disabled = i === 0;
    $(".vs-prox", vs.el).disabled = i === vs.itens.length - 1;
    $("#vsAcoes").innerHTML = vs.acoes(vs.itens[i], i);
    clearTimeout(vs.prep); vs.arquivo = null;
    const it = vs.itens[i];
    if (ehIOS && it.baixar && navigator.canShare) vs.prep = setTimeout(async () => {
      try {
        const b = await (await fetch(it.baixar)).blob(), f = new File([b], it.nome, { type: b.type || "image/jpeg" });
        if (vs.itens[vs.i] === it && navigator.canShare({ files: [f] })) vs.arquivo = { it, f };
      } catch (_) { /* fica o download normal */ }
    }, 350);
  }
  // "Conhecer o camarote": o folder abre no visor; sem JavaScript, o link abre o PDF
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-folheto]"), id = a?.dataset.folheto;
    const ev = a && D.eventos.find((x) => x.id === id), casa = a && !ev && D.casas[id];
    const f = ev?.folheto || casa?.carta?.folheto;
    if (!f) return;
    e.preventDefault();
    abreVisor({
      titulo: f.titulo,
      itens: Array.from({ length: f.paginas }, (_, k) => ({ src: `${f.pasta}/${String(k + 1).padStart(2, "0")}.webp${f.v ? `?v=${f.v}` : ""}`, alt: f.alts?.[k] || `${f.titulo}, página ${k + 1}` })),
      acoes: () => ev
        ? `<a class="btn" href="${linkReserva(ev.casa, `${ev.nome} ${ev.ano}`, ev.whatsapp?.[0])}" target="_blank" rel="noopener noreferrer">${ev.cta} ${icoWa}</a><a class="btn btn-vidro" href="${f.pdf}" target="_blank" rel="noopener">Abrir o PDF</a>`
        : `<a class="btn" href="${linkReserva(id)}" target="_blank" rel="noopener noreferrer">Reservar uma mesa ${icoWa}</a><a class="btn btn-vidro" href="${f.pdf}" download="${f.arquivo || "menu-sorriso-baiano.pdf"}">Baixar o PDF</a>`,
    });
  });

  /* ---------- carta do Beach Club e do Restaurante: menu completo com abas, filtros e busca (na identidade do menu impresso) ---------- */
  const semAcento = (t) => String(t ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  // Os filtros saem sozinhos do nome, da descrição e do grupo de cada item (sem acento): a planilha não precisa marcar nada.
  const FILTROS = {
    cozinha: [
      ["baiano", "Bem baiano", "#c2410c", /acaraj|vatapa|moqueca|\bbobo\b|dende|\bsiri\b|carne de sol|carne seca|pirao|lambao|banana.da.terra|aipim|beiju|pimenta.de.cheiro|cocada|coalho|baiao|tropeiro|maria bonita|lampiao|baianinho/],
      ["italiano", "Sotaque italiano", "#3f7d3a", /italia|alla |insalata|di mare|espaguete|fettuccine|risott|parmegiana/],
      ["camarao", "Camarão", "#e8743b", /camarao/],
      ["peixe", "Peixe", "#1f4fa0", /peixe|bacalhau/],
      ["mar", "Frutos do mar", "#1b8f8a", /polvo|\blula\b|mexilh|\bsiri\b|vieira|lagosta|mariscada/],
      ["carne", "Carnes", "#8e2233", /mignon|picanha|carne|costela|medalh/],
      ["frango", "Frango", "#c98a2e", /frango/],
      ["vegano", "Vegano", "#5c8a2e", /vegan/],
    ],
    bar: [
      ["gin", "Gin", "#3f7d3a", /\bgin\b|g&t|tanqueray|beefeater|hendricks/],
      ["vodca", "Vodca", "#2f6db5", /vodca|vodka|smirnoff|absolut/],
      ["cachaca", "Cachaça", "#b58a1b", /cachaca|caipirinha|matriarca|seleta/],
      ["rum", "Rum", "#8b5a2b", /\brum\b|bacardi|zacapa|havana/],
      ["whisky", "Whisky", "#a8641c", /whisk|buchanan|old par|chivas|red label|black label|jameson/],
      ["aperol", "Aperol", "#e0662d", /aperol|campari|espumante|spritz/],
      ["licor", "Licores", "#7a4a9e", /licor|limoncello|triple sec|curacau|curacao|sambuca|ramazzotti/],
      ["cerveja", "Cerveja", "#c99a2e", /cerveja|long neck|corona|coronita|heineken|stella|amstel/],
      ["sem", "Sem álcool", "#d6457a", /sem alcool|soft drink|aguas e outras|^sucos|\bzero\b/],
    ],
  };
  const icoBusca = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>`;
  const icoTaca = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 3h10v5a5 5 0 0 1-4 4.9V16h3.5v2h-9v-2H11v-3.1A5 5 0 0 1 7 8V3Zm-3 1h2v4.2A3 3 0 0 1 4 5.6V4Zm14 0h2v1.6a3 3 0 0 1-2 2.6V4ZM6.5 19.5h11V21h-11z"/></svg>`;

  const cartaSecao = (id, c) => {
    const k = c.carta, f = k.folheto, enf = k.enfeites || `${k.pasta}/enfeites`;
    return `
    <section class="secao carta" id="cardapio" aria-labelledby="cbTitulo">
      <div class="cb-papel">
        <img class="cb-enf cb-limoes" src="${enf}/limoes-ramo.webp" alt="" width="281" height="401" loading="lazy" decoding="async">
        <img class="cb-enf cb-bug-canto" src="${enf}/buganvilia-canto.webp" alt="" width="554" height="384" loading="lazy" decoding="async">
        <img class="cb-enf cb-bug-lado" src="${enf}/buganvilia-lado.webp" alt="" width="162" height="662" loading="lazy" decoding="async">
        <img class="cb-enf cb-pincel" src="${enf}/pincelada.webp" alt="" width="413" height="228" loading="lazy" decoding="async">
        <header class="cb-topo">
          <p class="cb-orn rv" aria-hidden="true"><i></i><b></b><i></i></p>
          <h2 class="cb-menu rv" id="cbTitulo">Menu<span class="sr"> do ${esc(c.nomeCompleto)}</span></h2>
          <p class="cb-regua rv" aria-hidden="true"></p>
          <p class="cb-lema rv">${esc(k.lema || "Exclusivo como você")}</p>
          <p class="cb-intro rv">Gastronomia baiana com sotaque mediterrâneo. Escolha uma parte do menu, filtre pelo que tem no prato ou no copo, ou busque pelo nome.</p>
        </header>
        <span class="cb-ancora" id="cbControles"></span>
        <div class="cb-abas"><div class="cb-trilho" role="tablist" aria-label="Partes do menu"></div></div>
        <div class="cb-filtros">
          <div class="cb-chips" role="group" aria-label="Filtrar o menu"></div>
          <label class="cb-busca"><span class="sr">Buscar no menu</span>${icoBusca}<input type="search" id="cbBusca" placeholder="Buscar: gin, camarão, morango…" autocomplete="off" enterkeyhint="search"></label>
        </div>
        <div class="cb-painel" id="cbPainel" role="tabpanel" tabindex="-1"></div>
        <p class="sr" id="cbStatus" aria-live="polite"></p>
        <footer class="cb-pe">
          <p class="cb-taxas">${(k.rodape || []).map(esc).join('<span aria-hidden="true"> · </span>')}</p>
          <div class="cb-pe-acoes">
            <a class="ev-folheto cb-folheto" href="${f.pdf}" target="_blank" rel="noopener" data-folheto="${id}"><img src="${f.pasta}/capa-p.webp${f.v ? `?v=${f.v}` : ""}" alt="" width="40" height="57" loading="lazy"><span><b>Folhear o menu impresso</b><small>${f.paginas} páginas, como na mesa</small></span></a>
            <a class="cb-pdf" href="${f.pdf}" download="${f.arquivo || "menu-sorriso-baiano.pdf"}">Baixar o PDF</a>
          </div>
        </footer>
      </div>
    </section>`;
  };

  function montaCarta(id) {
    const c = D.casas[id], k = c.carta, raiz = $("#cardapio");
    if (!raiz) return;
    // blocos vindos da planilha sem "aba" viram uma aba cada (pelo nome da seção)
    const blocos = c.cardapio.map((b) => ({ ...b, aba: b.aba || b.secao || "Menu" }));
    const abas = (k.abas || []).filter((a) => blocos.some((b) => b.aba === a.nome));
    for (const b of blocos) if (!abas.some((a) => a.nome === b.aba)) abas.push({ nome: b.aba, parte: /drink|bebida|bar|bibit/i.test(b.aba) ? "bar" : "cozinha" });
    const parteDe = (aba) => abas.find((a) => a.nome === aba)?.parte === "bar" ? "bar" : "cozinha";
    const itens = blocos.flatMap((b, bi) => b.itens.map(([nome, desc, preco, extra]) => {
      const parte = parteDe(b.aba), txt = semAcento(`${b.secao} | ${nome} | ${desc}`);
      return { bi, aba: b.aba, parte, nome, desc, preco, img: extra?.img, selo: extra?.selo, busca: semAcento(`${b.aba} ${b.secao} ${nome} ${desc}`), tags: FILTROS[parte].filter((x) => x[3].test(txt)).map((x) => x[0]) };
    }));
    const filtro = (parte, cod) => FILTROS[parte].find((x) => x[0] === cod);
    const st = { aba: abas[0].nome, parte: parteDe(abas[0].nome), filtro: null, busca: "" };

    // abas (refeitas se a planilha trouxer outras)
    $(".cb-trilho", raiz).innerHTML = abas.map((a, i) => `<button type="button" role="tab" id="cbAba${i}" aria-controls="cbPainel" aria-selected="false" tabindex="-1" data-aba="${esc(a.nome)}">${esc(a.nome)}</button>`).join("");
    const botoesAba = $$(".cb-abas [role=tab]", raiz), painel = $("#cbPainel"), busca = $("#cbBusca");

    const marcas = (it) => it.parte === "bar" && it.tags.length ? `<span class="cb-marcas" aria-hidden="true">${it.tags.map((t) => { const x = filtro("bar", t); return `<i class="cb-flor" style="--fc:${x[2]}" title="${x[1]}"></i>`; }).join("")}</span>` : "";
    // a última palavra vai junto com as florzinhas, para elas nunca ficarem sozinhas numa linha
    const nome = (it) => { const m = marcas(it), n = esc(it.nome); if (!m) return n; const k = n.lastIndexOf(" "); return `${n.slice(0, k + 1)}<span class="cb-nw">${n.slice(k + 1)}${m}</span>`; };
    const preco = (p) => p == null || Number.isNaN(p) ? "" : `<span class="cb-pr"><small>R$</small>&nbsp;${brl(p)}</span>`;
    const itemHtml = (it) => it.img
      ? `<li class="cb-drink"><span class="cb-copo"><img src="${k.drinks || `${k.pasta}/drinks`}/${it.img}.webp" alt="" loading="lazy" decoding="async"></span><span class="cb-dt"><b class="cb-nome">${nome(it)}</b>${it.desc ? `<span class="cb-desc">${esc(it.desc)}</span>` : ""}${it.selo ? `<span class="cb-selo">${icoTaca}${esc(it.selo)}</span>` : ""}${preco(it.preco)}</span></li>`
      : `<li class="cb-item"><span class="cb-linha"><b class="cb-nome">${nome(it)}</b><i aria-hidden="true"></i>${preco(it.preco)}</span>${it.desc ? `<span class="cb-desc">${esc(it.desc)}</span>` : ""}</li>`;
    const grupos = (lista) => {
      const m = new Map();
      for (const it of lista) (m.get(it.bi) || m.set(it.bi, []).get(it.bi)).push(it);
      return [...m].map(([bi, its]) => ({ b: blocos[bi], its }));
    };
    const grupoHtml = ({ b, its }, comAba) => {
      const titulo = b.secao && b.secao !== b.aba ? b.secao : "";
      return `<section class="cb-grupo${titulo || comAba ? "" : " sem-titulo"}">
        ${comAba ? `<p class="cb-onde">${esc(b.aba)}</p>` : ""}${titulo || (comAba && b.secao) ? `<h3>${esc(b.secao)}</h3>` : ""}
        ${b.nota && !comAba ? `<p class="cb-nota">${esc(b.nota)}</p>` : ""}
        <ul class="${its.some((x) => x.img) ? "cb-drinks" : "cb-lista"}">${its.map(itemHtml).join("")}</ul>
      </section>`;
    };
    const conta = (n) => `${n} ${n === 1 ? "item" : "itens"}`;
    const cabResultado = (rot) => `<div class="cb-res"><p>${rot}</p><button type="button" class="cb-limpa" data-limpa>Ver o menu por partes <span aria-hidden="true">×</span></button></div>`;

    const desenhaChips = () => {
      $(".cb-chips", raiz).innerHTML = FILTROS[st.parte].map(([cod, nome, cor]) => {
        const n = itens.filter((x) => x.parte === st.parte && x.tags.includes(cod)).length;
        return n ? `<button type="button" class="cb-chip" data-filtro="${cod}" aria-pressed="false" style="--fc:${cor}"><i class="cb-flor" aria-hidden="true"></i>${nome}<small aria-label="${conta(n)}">${n}</small></button>` : "";
      }).join("");
    };
    const desenha = (anima = true) => {
      let html, status;
      if (st.busca) {
        // cada palavra digitada precisa começar uma palavra do item ("gin" acha Gin Tônica, mas não Cerveja Original)
        const termos = semAcento(st.busca).split(/\s+/).filter(Boolean).map((t) => new RegExp("(^|[^a-z0-9])" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
        const r = itens.filter((x) => termos.every((t) => t.test(x.busca)));
        status = r.length ? `${conta(r.length)} com “${esc(st.busca)}”` : `Nada com “${esc(st.busca)}”`;
        html = r.length ? cabResultado(status) + grupos(r).map((g) => grupoHtml(g, true)).join("")
          : `<div class="cb-vazio"><p>Nada com “${esc(st.busca)}” no menu.</p><p>Experimente ${["gin", "moqueca", "morango", "sem álcool"].map((s) => `<button type="button" data-sugere="${s}">${s}</button>`).join(", ")}.</p></div>`;
      } else if (st.filtro) {
        const x = filtro(st.parte, st.filtro), r = itens.filter((i) => i.parte === st.parte && i.tags.includes(st.filtro));
        status = `${x[1]}: ${conta(r.length)} ${st.parte === "bar" ? "no bar" : "na cozinha"}`;
        html = cabResultado(`<i class="cb-flor" style="--fc:${x[2]}" aria-hidden="true"></i>${status}`) + grupos(r).map((g) => grupoHtml(g, true)).join("");
      } else {
        const a = abas.find((x) => x.nome === st.aba), r = itens.filter((x) => x.aba === st.aba);
        status = `${a.nome}: ${conta(r.length)}`;
        html = `<header class="cb-cab-aba"><p class="cb-script">${esc(a.nome)}${a.it ? `<span aria-hidden="true">|</span><i lang="it">${esc(a.it)}</i>` : ""}</p>${a.sub ? `<p class="cb-sub-aba">${esc(a.sub)}</p>` : ""}</header>`
          + grupos(r).map((g) => grupoHtml(g, false)).join("");
      }
      painel.innerHTML = html;
      $("#cbStatus").textContent = status.replace(/<[^>]+>/g, "");
      const livre = !st.busca && !st.filtro;
      botoesAba.forEach((b) => { const esta = b.dataset.aba === st.aba; b.setAttribute("aria-selected", String(livre && esta)); b.tabIndex = esta ? 0 : -1; });
      const atual = botoesAba.find((b) => b.dataset.aba === st.aba);
      if (atual) painel.setAttribute("aria-labelledby", atual.id);
      $$(".cb-chip", raiz).forEach((b) => b.setAttribute("aria-pressed", String(!st.busca && b.dataset.filtro === st.filtro)));
      raiz.classList.toggle("filtrando", !livre);
      if (anima && !reduz) { painel.classList.remove("entra"); void painel.offsetWidth; painel.classList.add("entra"); }
    };
    // ao trocar de parte ou de filtro, a barra de abas encosta no topo e a lista aparece logo abaixo
    // (só rola se a pessoa já tinha descido pelo menu ou se a lista nova ficou fora da tela)
    const voltaAoTopo = () => {
      const abasEl = $(".cb-abas", raiz), margem = parseFloat(getComputedStyle(abasEl).marginTop) || 0;
      const dy = $("#cbControles").getBoundingClientRect().top + margem - $("#topo").offsetHeight;
      if (dy < -2 || painel.getBoundingClientRect().top > innerHeight * 0.62) scrollBy({ top: dy, behavior: reduz ? "auto" : "smooth" });
    };
    const centraAba = (b) => { const t = b.parentElement; t.scrollTo({ left: b.offsetLeft - (t.clientWidth - b.offsetWidth) / 2, behavior: reduz ? "auto" : "smooth" }); };
    const escolheAba = (nome, foco) => {
      const b = botoesAba.find((x) => x.dataset.aba === nome);
      const mudouParte = parteDe(nome) !== st.parte;
      Object.assign(st, { aba: nome, parte: parteDe(nome), filtro: null, busca: "" });
      busca.value = "";
      if (mudouParte) desenhaChips();
      desenha();
      if (b) { if (foco) b.focus({ preventScroll: true }); centraAba(b); }
      voltaAoTopo();
    };

    $(".cb-abas", raiz).addEventListener("click", (e) => { const b = e.target.closest("[role=tab]"); if (b) escolheAba(b.dataset.aba); });
    $(".cb-abas", raiz).addEventListener("keydown", (e) => {
      const i = botoesAba.findIndex((b) => b.dataset.aba === st.aba);
      const j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: botoesAba.length - 1 }[e.key];
      if (j == null) return;
      e.preventDefault();
      escolheAba(botoesAba[(j + botoesAba.length) % botoesAba.length].dataset.aba, true);
    });
    $(".cb-chips", raiz).addEventListener("click", (e) => {
      const b = e.target.closest("[data-filtro]");
      if (!b) return;
      st.filtro = st.filtro === b.dataset.filtro && !st.busca ? null : b.dataset.filtro;
      st.busca = ""; busca.value = "";
      desenha();
      voltaAoTopo();
    });
    let espera;
    busca.addEventListener("input", () => {
      clearTimeout(espera);
      espera = setTimeout(() => { st.busca = busca.value.trim(); if (st.busca) st.filtro = null; desenha(false); }, 140);
    });
    busca.addEventListener("keydown", (e) => { if (e.key === "Escape" && busca.value) { busca.value = ""; st.busca = ""; desenha(false); } });
    painel.addEventListener("click", (e) => {
      if (e.target.closest("[data-limpa]")) { st.filtro = null; st.busca = ""; busca.value = ""; desenha(); voltaAoTopo(); return; }
      const s = e.target.closest("[data-sugere]");
      if (s) { busca.value = s.dataset.sugere; st.busca = s.dataset.sugere; desenha(false); busca.focus(); }
    });

    desenhaChips();
    desenha(false);
  }

  /* ---------- vistas ---------- */
  const pratoCard = (id, i) => {
    const p = D.pratos[id], c = D.casas[p.casa];
    return `<article class="prato rv" style="--pc:${CORES[p.casa]}"><span class="p-num">${String(i + 1).padStart(2, "0")}</span>
      <div class="p-tipo">${p.tipo}</div><h3>${p.nome}</h3><p>${p.historia}</p>
      <a class="p-casa" href="#/${p.casa}"><i></i>${c.nomeCompleto}</a></article>`;
  };
  const foneBR = (n) => n.replace(/^55(\d\d)(\d{4,5})(\d{4})$/, "($1) $2-$3");
  const eventoCard = (ev) => {
    const c = D.casas[ev.casa];
    if (ev.destaque) {
      const ctx = `${ev.nome} ${ev.ano}`, f = ev.folheto, nums = ev.whatsapp || [];
      return `<article class="evento destaque rv" style="--pc:${CORES[ev.casa]}" id="reveillon">
      <div class="ev-casa"><i></i>${c.nomeCompleto}</div>
      <h3>${ev.nome}<small>${ev.chamada || `A virada para ${ev.ano}, de frente para o mar`}</small></h3>
      <div class="contagem" id="contagem" aria-label="Contagem regressiva para o Réveillon"></div>
      <div class="ev-quando">${ev.quando}</div>
      <p>${ev.resumo}</p>${(ev.texto || []).map((t) => `<p>${t}</p>`).join("")}
      <ul>${ev.itens.map((t) => `<li>${t}</li>`).join("")}</ul>
      <div class="preco">${ev.preco}<small>${ev.precoNota}</small></div>
      <div class="ev-acoes">
        <a class="btn" href="${linkReserva(ev.casa, ctx, nums[0])}" target="_blank" rel="noopener noreferrer">${ev.cta} ${icoWa}</a>${f ? `
        <a class="ev-folheto" href="${f.pdf}" target="_blank" rel="noopener" data-folheto="${ev.id}"><img src="${f.pasta}/capa-p.webp" alt="" width="40" height="50" loading="lazy"><span><b>Conhecer o camarote</b><small>${f.chamada}</small></span></a>` : ""}
      </div>${nums.length ? `
      <p class="ev-fones">Reservas pelo WhatsApp: ${nums.map((n) => `<a href="${linkReserva(ev.casa, ctx, n)}" target="_blank" rel="noopener noreferrer">${foneBR(n)}</a>`).join(" ou ")}</p>` : ""}${ev.frase ? `
      <blockquote class="ev-frase">${ev.frase}</blockquote>` : ""}
    </article>`;
    }
    const link = ev.id === "festival" ? `<a class="ev-link" href="#pratos">${ev.cta} →</a>` : `<a class="ev-link" href="${linkReserva(ev.casa, ev.nome)}" target="_blank" rel="noopener noreferrer">${ev.cta} →</a>`;
    const fotos = ev.fotos ? `<a class="ev-link" href="#/fotos">${ev.fotos} →</a>` : "";
    return `<article class="evento rv" style="--pc:${CORES[ev.casa]}"><div class="ev-casa"><i></i>${c.nome} · ${ev.ano}</div><h3>${ev.nome}</h3><div class="ev-quando">${ev.quando}</div><p>${ev.resumo}</p><div class="ev-links">${link}${fotos}</div></article>`;
  };
  const icoBaixar = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>`;
  const icoWa = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>`;

  function vistaUniverso(primeira) {
    // na primeira abertura o texto já está no index.html, igual a este (se mudar aqui, mudar lá)
    if (!primeira) $("#palcoTexto").innerHTML = `
      <p class="sobretitulo">${D.marca.lugar}</p>
      <h1 class="titulo-palco">Três casas.<br><em>Um só sorriso.</em></h1>
      <p class="lead">${D.marca.essencia} — do café da manhã ao luau, à beira-mar de Guaratiba.</p>
      <div class="palco-acoes"><a class="btn" href="#casas">Conhecer as casas</a><button class="btn btn-claro" type="button" data-reservar>Reservar</button></div>
      <div class="dica">↗ toque numa casa do mapa</div>`;
    const ag = D.eventos;
    $("#vista").innerHTML = `
    <div class="listra" aria-hidden="true"></div>
    <section class="secao estreita" id="casas">
      <p class="rotulo rv">O universo</p>
      <h2 class="grande rv">Uma baiana, <em>três jeitos</em> de receber.</h2>
      <p class="texto rv">Repare no turbante: em cada casa ele muda de cor. Turquesa no Restaurante, laranja e azul no Beach Club, vinho no Café. A mesma alma, o mesmo cuidado, nas três casas de Guaratiba.</p>
      <div class="casas">${ORDEM.map((id) => { const c = D.casas[id]; return `
        <a class="casa-card rv" href="#/${id}" style="--cc:${CORES[id]}">
          <div class="cc-topo"><div class="toldo"></div><span class="cc-disco" aria-hidden="true"></span><div class="cc-baiana">${baiana({ fixa: id })}</div></div>
          <div class="cc-corpo"><span class="cc-onde">${c.onde}</span><h3>${c.nome}</h3><p>${c.tagline}</p><span class="cc-ir">Entrar na casa <span>→</span></span></div>
        </a>`; }).join("")}</div>
    </section>

    <section class="secao pratos-wrap" id="pratos">
      <div style="max-width:1036px;margin:0 auto">
        <p class="rotulo rv">Histórias no prato</p>
        <h2 class="grande rv">Aqui, todo prato <em>tem nome</em> e uma história.</h2>
        <p class="texto rv">É assim que o Sorriso Baiano vai ao Festival Gastronômico de Prado todo ano: lendas, memórias e ingredientes da terra servidos à mesa. Algumas das histórias que já contamos:</p>
        <div class="pratos">${["naia", "morena-do-mar", "mamma-mia", "amana", "che-figata", "fettuccine"].map(pratoCard).join("")}</div>
      </div>
    </section>

    <section class="secao estreita" id="agenda">
      <p class="rotulo rv">Agenda</p>
      <h2 class="grande rv">Noites que <em>viram memória.</em></h2>
      <div class="agenda">${ag.map(eventoCard).join("")}</div>
    </section>

    <section class="secao estreita" id="celebre" style="padding-top:0">
      <p class="rotulo rv">Celebre com a gente</p>
      <h2 class="grande rv">A sua festa, <em>no nosso universo.</em></h2>
      <div class="celebre">
        <a class="celebre-card rv" href="#/eventos" style="--pc:#e8743b">
          <span class="ce-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 21h14M7 21V10l5-6 5 6v11M10 21v-5h4v5"/></svg></span>
          <span class="ce-txt"><small>Atendimento exclusivo</small><b>Monte o seu evento</b><span>Aniversário, casamento, confraternização: escolha a casa, o cardápio e os detalhes, e fale direto com a equipe.</span></span>
          <span class="ce-ir">Montar agora →</span></a>
        <a class="celebre-card rv" href="#/fotos" style="--pc:#1fa7a2">
          <span class="ce-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg></span>
          <span class="ce-txt"><small>Depois da festa</small><b>Fotos dos eventos</b><span>Esteve num evento nosso? As fotos do fotógrafo ficam aqui, separadas por evento.</span></span>
          <span class="ce-ir">Ver as fotos →</span></a>
      </div>
    </section>

    <div class="listra" aria-hidden="true"></div>
    <section class="secao estreita" id="historia">
      <div class="historia">
        <div>
          <p class="rotulo rv">Nossa história</p>
          <h2 class="grande rv">A Bahia que encontrou <em>a Itália.</em></h2>
          <p class="citacao rv">“Há histórias que mudam o rumo da nossa vida sem que a gente perceba.”</p>
          <p class="mao rv">— Carol, chef e fundadora</p>
          <p class="texto rv">Em 1999, uma entrevista de trabalho trouxe a Carol a Guaratiba e à cultura italiana. Dali nasceu o sotaque mediterrâneo que hoje mora em cada casa do Sorriso Baiano, ao lado do dendê, do coco e do peixe fresco da costa.</p>
          <div class="selo rv"><span class="selo-ico">1º</span><span><b>Melhor Atendimento</b><span>Festival Gastronômico de Prado, desde a primeira participação</span></span></div>
        </div>
        <ol class="linha-tempo">${D.historia.map(([a, t]) => `<li class="rv"><b>${a}</b><p>${t}</p></li>`).join("")}</ol>
      </div>
    </section>

    <section class="secao estreita" id="chegar" style="padding-top:0">
      <p class="rotulo rv">Como chegar</p>
      <h2 class="grande rv">Guaratiba, <em>Prado–BA.</em></h2>
      <p class="texto rv">Na Costa das Baleias, no extremo sul da Bahia. As três casas ficam a poucos passos umas das outras: o Café no Shopping Guaratiba, o Restaurante na beira da praia e o Beach Club na areia, ligados por uma passarela de madeira.</p>
      <div class="chegar">${ORDEM.map((id) => { const c = D.casas[id]; return `<a class="rv" style="--pc:${CORES[id]}" href="${c.mapa}" target="_blank" rel="noopener noreferrer"><b>${c.nome}</b><span>${c.onde}</span><em>Abrir no mapa →</em></a>`; }).join("")}</div>
    </section>`;
    iniciaContagem();
  }


  /* ---------- evento exclusivo: monte seu evento ---------- */
  const NOME_CASA = { "Beach Club": "beach-club", "Restaurante": "restaurante", "Café & Bistrô": "cafe-bistro" };
  const escolhas = {}; // sobrevive à troca de página dentro da visita
  function vistaEventos() {
    $("#palcoTexto").innerHTML = `
      <p class="sobretitulo">Atendimento exclusivo</p>
      <h1 class="titulo-palco">Seu evento.<br><em>Do seu jeito.</em></h1>
      <p class="lead">Aniversários, casamentos, confraternizações e festas nas três casas. Monte o seu em poucos toques e a nossa equipe continua com você no WhatsApp.</p>
      <div class="palco-acoes"><a class="btn" href="#montar">Montar meu evento</a><a class="btn btn-claro" href="#/fotos">Fotos dos eventos</a></div>`;
    const passos = D.montaEvento;
    const hoje = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    const chip = (p, op) => {
      const id = NOME_CASA[op];
      const sel = p.multi ? (escolhas[p.id] || []).includes(op) : escolhas[p.id] === op;
      return `<button type="button" class="chip${id ? " chip-casa" : ""}" data-passo="${p.id}" data-op="${esc(op)}" aria-pressed="${sel}" ${id ? `style="--pc:${CORES[id]}"` : ""}>${id ? `<span class="o-tb">${baiana({ corpo: false, fixa: id })}</span><span><b>${op}</b><small>${D.casas[id].onde}</small></span>` : op}</button>`;
    };
    $("#vista").innerHTML = `
    <div class="listra" aria-hidden="true"></div>
    <section class="secao montador-wrap" id="montar">
      <div class="montador">
        <div class="mv-passos">
          <p class="rotulo rv">Monte seu evento</p>
          <h2 class="grande rv">Conte como você <em>imagina.</em></h2>
          <p class="texto rv">Escolha o que fizer sentido para você. O que ficar em aberto, a gente decide junto. No final, a mensagem chega pronta no WhatsApp da equipe.</p>
          <ol class="mv-lista">
            ${passos.map((p, i) => `<li class="mv-passo rv" data-p="${p.id}">
              <div class="mv-cab"><span class="mv-n">${String(i + 1).padStart(2, "0")}</span><h3>${p.titulo}</h3>${p.multi ? `<span class="mv-dica">pode escolher mais de um</span>` : ""}</div>
              ${p.data ? `<label class="mv-data"><span>Data</span><input type="date" id="mvData" min="${hoje}" value="${esc(escolhas.data || "")}"></label>` : ""}
              <div class="chips${p.casas ? " chips-casas" : ""}">${p.ops.map((op) => chip(p, op)).join("")}</div>
            </li>`).join("")}
            <li class="mv-passo rv" data-p="contato">
              <div class="mv-cab"><span class="mv-n">${String(passos.length + 1).padStart(2, "0")}</span><h3>Para quem é o atendimento?</h3></div>
              <div class="mv-campos">
                <label><span>Seu nome</span><input type="text" id="mvNome" autocomplete="name" maxlength="60" placeholder="Como podemos te chamar?" value="${esc(escolhas.nome || "")}"></label>
                <label><span>Algum detalhe especial? <small>(opcional)</small></span><textarea id="mvObs" rows="3" maxlength="400" placeholder="Tema, restrições alimentares, uma surpresa...">${esc(escolhas.obs || "")}</textarea></label>
              </div>
            </li>
          </ol>
        </div>
        <aside class="mv-resumo" id="mvResumo" aria-live="polite"></aside>
      </div>
    </section>

    <section class="secao estreita" style="padding-top:0">
      <div class="celebre-faixa rv">
        <div><p class="rotulo">Depois da festa</p><h3>As fotos do seu evento ficam aqui no site.</h3><p>O fotógrafo entrega e os seus convidados encontram tudo em um só lugar.</p></div>
        <a class="btn btn-claro" href="#/fotos">Ver as fotos dos eventos →</a>
      </div>
    </section>`;

    const desenha = () => {
      const casaId = NOME_CASA[escolhas.casa] || null;
      const linhas = passos.map((p) => {
        let v = p.multi ? (escolhas[p.id] || []).join(", ") : escolhas[p.id];
        if (p.data) v = [escolhas.data ? new Date(escolhas.data + "T12:00").toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "long", year: "numeric" }) : "", escolhas.quando].filter(Boolean).join(" · ");
        return [p.rotulo, v];
      });
      const feitos = linhas.filter(([, v]) => v).length + (escolhas.nome ? 1 : 0), total = passos.length + 1;
      const falta = [!escolhas.ocasiao && "a ocasião", !escolhas.nome && "seu nome"].filter(Boolean);
      $("#mvResumo").style.setProperty("--pc", casaId ? CORES[casaId] : "var(--cor)");
      $("#mvResumo").innerHTML = `
        <div class="mv-convite">
          <div class="mv-topo"><span class="mv-tb">${baiana({ corpo: false, fixa: casaId || "universo" })}</span><div><small>Seu evento no</small><b>${casaId ? D.casas[casaId].nomeCompleto : "Sorriso Baiano"}</b></div></div>
          <div class="mv-barra" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${feitos}"><i style="width:${(feitos / total) * 100}%"></i></div>
          <p class="mv-cont">${feitos === total ? "Tudo pronto. É só enviar." : `${feitos} de ${total} escolhas`}</p>
          <dl>${linhas.map(([r, v]) => `<div class="${v ? "ok" : ""}"><dt>${r}</dt><dd>${v ? esc(v) : "a combinar"}</dd></div>`).join("")}
            ${escolhas.nome ? `<div class="ok"><dt>Nome</dt><dd>${esc(escolhas.nome)}</dd></div>` : ""}</dl>
          <button class="btn mv-enviar" type="button" id="mvEnviar" ${falta.length ? 'aria-disabled="true"' : ""}>Enviar pelo WhatsApp ${icoWa}</button>
          <p class="mv-nota">${falta.length ? `Falta só ${falta.join(" e ")}.` : "A mensagem abre pronta no WhatsApp. Você revisa e envia."}</p>
        </div>`;
      $("#mvEnviar").addEventListener("click", enviar);
      const be = $("#barraEnviar"); if (be) be.classList.toggle("pronto", !falta.length);
    };
    const mensagem = () => {
      const L = ["Olá! Vim pelo site do Sorriso Baiano e quero agendar um *atendimento exclusivo* para o meu evento.", ""];
      for (const p of passos) {
        let v = p.multi ? (escolhas[p.id] || []).join(", ") : escolhas[p.id];
        if (p.data) v = [escolhas.data ? escolhas.data.split("-").reverse().join("/") : "", escolhas.quando].filter(Boolean).join(" · ");
        if (v) L.push(`*${p.rotulo}:* ${v}`);
      }
      if (escolhas.obs) L.push(`*Detalhes:* ${escolhas.obs}`);
      L.push("", `Meu nome é ${escolhas.nome}. Podemos conversar?`);
      return L.join("\n");
    };
    function enviar() {
      if (!escolhas.ocasiao || !escolhas.nome) {
        const alvo = !escolhas.ocasiao ? $('[data-p="ocasiao"]') : $("#mvNome");
        alvo.scrollIntoView({ behavior: reduz ? "auto" : "smooth", block: "center" });
        if (alvo.focus) setTimeout(() => alvo.focus({ preventScroll: true }), 400);
        $(!escolhas.ocasiao ? '[data-p="ocasiao"]' : '[data-p="contato"]').classList.add("chama");
        setTimeout(() => $$(".mv-passo.chama").forEach((x) => x.classList.remove("chama")), 1600);
        return;
      }
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem())}`, "_blank", "noopener");
    }
    $$("#montar .chip").forEach((b) => b.addEventListener("click", () => {
      const p = passos.find((x) => x.id === b.dataset.passo), op = b.dataset.op;
      if (p.multi) {
        const l = escolhas[p.id] ||= [];
        const i = l.indexOf(op); if (i < 0) l.push(op); else l.splice(i, 1);
        b.setAttribute("aria-pressed", String(i < 0));
      } else {
        escolhas[p.id] = escolhas[p.id] === op ? undefined : op;
        $$(`#montar .chip[data-passo="${p.id}"]`).forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.op === escolhas[p.id])));
        if (p.casas) { const id = NOME_CASA[escolhas.casa]; if (id) enquadra(id); else enquadra("universo"); }
      }
      desenha();
    }));
    $("#mvData").addEventListener("change", (e) => { escolhas.data = e.target.value; desenha(); });
    $("#mvNome").addEventListener("input", (e) => { escolhas.nome = e.target.value.trim(); desenha(); });
    $("#mvObs").addEventListener("input", (e) => { escolhas.obs = e.target.value.trim(); desenha(); });
    desenha();
  }

  /* ---------- fotos dos eventos ---------- */
  const slug = (g) => (g.nome + " " + g.data).normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const dataBR = (d) => new Date(d + "T12:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
  const n3 = (k) => String(k + 1).padStart(3, "0");
  const albumSecao = (g) => `
    <section class="secao album" id="album" style="--pc:${CORES[D.casas[g.casa] ? g.casa : "beach-club"]}">
      <div class="al-cab">
        <div><p class="rotulo rv">${esc(g.nome)} · ${dataBR(g.data)}</p>
          <h2 class="grande rv">${g.fotos} fotos <em>para guardar.</em></h2>
          <p class="texto rv">Toque numa foto para ver em tela cheia e baixar.${g.drive ? ` As originais, em alta resolução, ficam no <a href="${esc(g.drive)}" target="_blank" rel="noopener noreferrer">Google Drive ↗</a>` : ""}</p></div>
        <button class="g-copiar rv" type="button" data-copiar="${slug(g)}" aria-label="Copiar o link deste álbum"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><span>Copiar o link do álbum</span></button>
      </div>
      <div class="al-grade" id="alGrade"></div>
      <div class="al-pe"><button class="btn btn-claro" type="button" id="alMais">Mostrar mais fotos</button><span id="alConta"></span></div>
    </section>`;
  function montaAlbum(g) {
    const grade = $("#alGrade"), LOTE = 48;
    let feitas = 0;
    const mais = () => {
      const ate = Math.min(g.fotos, feitas + LOTE);
      grade.insertAdjacentHTML("beforeend", Array.from({ length: ate - feitas }, (_, j) => {
        const k = feitas + j;
        return `<button class="al-foto" type="button" data-i="${k}" aria-label="Ver a foto ${k + 1} de ${g.fotos}"><img src="fotos/${g.album}/p/${n3(k)}.webp" alt="" loading="lazy" decoding="async"></button>`;
      }).join(""));
      feitas = ate;
      $("#alMais").hidden = feitas >= g.fotos;
      $("#alConta").textContent = feitas < g.fotos ? `${feitas} de ${g.fotos}` : "";
    };
    mais();
    $("#alMais").addEventListener("click", mais);
    grade.addEventListener("click", (e) => {
      const b = e.target.closest(".al-foto");
      if (!b) return;
      abreVisor({
        titulo: g.nome, i: +b.dataset.i,
        itens: Array.from({ length: g.fotos }, (_, k) => ({ src: `fotos/${g.album}/${n3(k)}.jpg`, baixar: `fotos/${g.album}/${n3(k)}.jpg`,
          nome: `sorriso-baiano-${g.album}-${n3(k)}.jpg`, alt: `${g.nome}, foto ${k + 1} de ${g.fotos}` })),
        acoes: (it) => `<a class="btn" href="${it.baixar}" download="${it.nome}" data-baixar>${icoBaixar} Baixar foto</a>`,
      });
    });
  }
  function vistaFotos(sub) {
    // evento sem álbum aqui e sem link de fora não aparece (não leva a lugar nenhum)
    const gal = [...(D.galerias || [])].filter((g) => g.album || g.link).sort((a, b) => b.data.localeCompare(a.data));
    const minha = sub ? gal.find((g) => slug(g) === sub) : null;
    const album = minha?.album ? minha : null;
    $("#palcoTexto").innerHTML = minha ? `
      <p class="sobretitulo">${D.casas[minha.casa]?.nomeCompleto || "Sorriso Baiano"} · ${dataBR(minha.data)}</p>
      <h1 class="titulo-palco">Suas fotos<br><em>chegaram.</em></h1>
      <p class="lead">As fotos do ${esc(minha.nome)} estão prontas${album ? `: ${album.fotos} fotos para ver e baixar` : ""}. Aproveite e dê uma volta pelo mapa: as três casas ficam a poucos passos.</p>
      <div class="palco-acoes"><a class="btn" href="${album ? "#album" : "#galerias"}">Ver minhas fotos</a><a class="btn btn-claro" href="#/">Conhecer as casas</a></div>` : `
      <p class="sobretitulo">Fotos dos eventos</p>
      <h1 class="titulo-palco">Cada festa,<br><em>uma memória.</em></h1>
      <p class="lead">Todo evento no Sorriso Baiano tem fotógrafo. Encontre o seu aqui e aproveite para conhecer as nossas casas.</p>
      <div class="palco-acoes"><a class="btn" href="#galerias">Encontrar meu evento</a><a class="btn btn-claro" href="#/eventos">Fazer meu evento</a></div>`;
    const card = (g, grande = false) => {
      const c = D.casas[g.casa] || D.casas["beach-club"], id = D.casas[g.casa] ? g.casa : "beach-club";
      const [a, m, d] = g.data.split("-");
      const mes = new Date(g.data + "T12:00").toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
      return `<article class="galeria${grande ? " grande" : ""} rv" style="--pc:${CORES[id]}" data-busca="${esc((g.nome + " " + dataBR(g.data) + " " + c.nome).toLowerCase())}">
        <div class="g-capa"><div class="g-data"><b>${d}</b><span>${mes}</span><small>${a}</small></div><span class="g-tb">${baiana({ corpo: false, fixa: id })}</span><svg class="g-camera" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg></div>
        <div class="g-corpo"><span class="g-casa"><i></i>${c.nome}</span><h3>${esc(g.nome)}</h3><p>${dataBR(g.data)}${g.album ? ` · ${g.fotos} fotos` : ""}${g.fotografo ? ` · Fotos: ${esc(g.fotografo)}` : ""}</p>
          <div class="g-acoes">${g.album ? `<a class="btn" href="#/fotos/${slug(g)}">Ver as fotos</a>` : `<a class="btn" ${g.link ? `href="${esc(g.link)}" target="_blank" rel="noopener noreferrer"` : `href="#" data-sem-link`}>Ver as fotos <span aria-hidden="true">↗</span></a>`}
          <button class="g-copiar" type="button" data-copiar="${slug(g)}" aria-label="Copiar o link desta galeria"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><span>Copiar link</span></button></div>
        </div></article>`;
    };
    $("#vista").innerHTML = `
    <div class="listra" aria-hidden="true"></div>
    ${album ? albumSecao(album) : ""}
    <section class="secao estreita" id="galerias">
      ${minha && !album ? `<p class="rotulo rv">Seu evento</p><div class="g-minha">${card(minha, true)}</div>` : ""}
      <p class="rotulo rv">${minha ? "Outros eventos" : "Galerias"}</p>
      <h2 class="grande rv">${minha ? "Mais noites <em>para lembrar.</em>" : "Encontre <em>o seu evento.</em>"}</h2>
      <label class="g-busca rv"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="gBusca" placeholder="Busque pelo nome, data ou casa" aria-label="Buscar evento"></label>
      <div class="galerias" id="galeriasLista">${gal.filter((g) => g !== minha).map((g) => card(g)).join("")}</div>
      <p class="g-vazio" id="gVazio" hidden>Nenhum evento com esse nome ainda. As fotos costumam chegar alguns dias depois da festa.</p>
    </section>

    <section class="secao estreita" style="padding-top:0">
      <p class="rotulo rv">Enquanto você está aqui</p>
      <h2 class="grande rv">Conheça <em>as três casas.</em></h2>
      <div class="outras tres">${ORDEM.map((o) => { const oc = D.casas[o]; return `<a class="outra rv" href="#/${o}" style="--pc:${CORES[o]}"><span class="o-tb">${baiana({ corpo: false, fixa: o })}</span><span><small>${oc.onde}</small><b>${oc.nomeCompleto}</b></span></a>`; }).join("")}</div>
      <div class="celebre-faixa rv" style="margin-top:28px">
        <div><p class="rotulo">Atendimento exclusivo</p><h3>Que tal o próximo evento ser o seu?</h3><p>Monte em poucos toques e fale direto com a equipe.</p></div>
        <a class="btn" href="#/eventos">Montar meu evento →</a>
      </div>
    </section>`;
    $("#gBusca").addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      let n = 0;
      $$("#galeriasLista .galeria").forEach((g) => { const ok = g.dataset.busca.normalize("NFD").replace(/[̀-ͯ]/g, "").includes(q); g.hidden = !ok; n += ok; });
      $("#gVazio").hidden = n > 0;
    });
    if (album) montaAlbum(album);
    $$("[data-sem-link]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); avisa("<b>Prévia.</b> Aqui abre a galeria do fotógrafo. A equipe coloca o link de cada evento pela planilha."); }));
    $$("[data-copiar]").forEach((b) => b.addEventListener("click", async () => {
      const url = location.origin + location.pathname + "#/fotos/" + b.dataset.copiar;
      try { await navigator.clipboard.writeText(url); avisa("<b>Link copiado.</b> É só colar no WhatsApp dos convidados."); }
      catch (_) { avisa(`Copie o link: <b>${esc(url)}</b>`); }
    }));
  }

  function vistaCasa(id) {
    const c = D.casas[id], idx = ORDEM.indexOf(id);
    $("#palcoTexto").innerHTML = `
      <p class="sobretitulo">${c.rotulo}</p>
      <h1 class="titulo-palco">${c.nome === "Café & Bistrô" ? `Café <em>&amp; Bistrô</em>` : c.nome === "Beach Club" ? `Beach <em>Club</em>` : `<em>Restaurante</em>`}</h1>
      <p class="lead">${c.tagline}</p>
      <div class="palco-acoes"><button class="btn" type="button" data-reservar="${id}">Reservar ${icoWa}</button><a class="btn btn-claro" href="#cardapio">Cardápio</a></div>`;

    const turnos = [...new Set(c.cardapio.map((s) => s.turno))];
    const eventos = D.eventos.filter((e) => e.casa === id);
    const outras = ORDEM.filter((o) => o !== id);
    $("#vista").innerHTML = `
    <div class="toldo" aria-hidden="true"></div>
    <section class="secao estreita">
      <div class="casa-intro">
        <div>
          <p class="rotulo rv">A casa</p>
          <h2 class="grande rv">${c.nomeCompleto.replace("Sorriso Baiano", "<em>Sorriso Baiano</em>")}</h2>
          ${c.sobre.map((p) => `<p class="texto rv">${p}</p>`).join("")}
          <p class="mao rv">${c.italiano}</p>
        </div>
        <aside class="rv">
          <dl class="info-lista">
            <div class="info-titulo">Horário</div>
            ${c.horario.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}
            <div class="info-titulo">Onde</div>
            <div><dt>${c.onde}</dt><dd><a href="${c.mapa}" target="_blank" rel="noopener noreferrer">Abrir no mapa</a></dd></div>
            <div><dt>Instagram</dt><dd><a href="https://www.instagram.com/${c.instagram}/" target="_blank" rel="noopener noreferrer">@${c.instagram}</a></dd></div>
          </dl>
          <div class="casa-acoes"><a class="btn" href="${linkReserva(id)}" target="_blank" rel="noopener noreferrer">Reservar no WhatsApp ${icoWa}</a></div>
        </aside>
      </div>
    </section>

    ${c.carta ? cartaSecao(id, c) : `<section class="secao cardapio-wrap" id="cardapio">
      <div style="max-width:1180px;margin:0 auto">
        <p class="rotulo rv">Cardápio</p>
        <h2 class="grande rv">${id === "cafe-bistro" ? "Do café à <em>trattoria.</em>" : id === "beach-club" ? "Sabores de <em>frente para o mar.</em>" : "Comida baiana, <em>sotaque mediterrâneo.</em>"}</h2>
        ${turnos.length > 1 ? `<div class="turnos" role="group" aria-label="Turno"><button type="button" data-turno="dia" aria-pressed="true">De dia · até 19h</button><button type="button" data-turno="noite" aria-pressed="false">À noite · a partir das 19h</button></div>` : ""}
        <div class="menu-grade" id="menuGrade"></div>
        ${c.cardapioNota ? `<div class="menu-nota rv"><span>ⓘ</span><span><b>Prévia.</b> ${c.cardapioNota}</span></div>` : ""}
      </div>
    </section>`}

    ${c.pratos?.length ? `<section class="secao estreita"><p class="rotulo rv">Histórias no prato</p><h2 class="grande rv">Criações <em>com nome próprio.</em></h2><div class="pratos">${c.pratos.map(pratoCard).join("")}</div></section>` : ""}

    ${eventos.length ? `<section class="secao estreita" style="padding-top:0"><p class="rotulo rv">Agenda da casa</p><div class="agenda" style="grid-template-columns:${eventos.some((e) => e.destaque) ? "1.25fr 1fr" : "1fr 1fr"}">${eventos.map(eventoCard).join("")}</div></section>` : ""}

    <section class="secao estreita" id="instagram" style="padding-top:0">
      <p class="rotulo rv">@${c.instagram}</p>
      <h2 class="grande rv">Direto do <em>nosso Instagram.</em></h2>
      <div class="insta" id="insta">${c.instagramPosts.map(() => `<div class="insta-item"><div class="insta-vazio">Carregando…</div></div>`).join("")}</div>
    </section>

    <section class="secao estreita" style="padding-top:0">
      <p class="rotulo rv">Atravesse a passarela</p>
      <div class="outras">${outras.map((o) => { const oc = D.casas[o]; return `<a class="outra rv" href="#/${o}" style="--pc:${CORES[o]}"><span class="o-tb">${baiana({ corpo: false, fixa: o })}</span><span><small>${oc.onde}</small><b>${oc.nomeCompleto}</b></span></a>`; }).join("")}</div>
    </section>`;

    const desenhaMenu = (turno) => {
      const secoes = c.cardapio.filter((s) => turnos.length < 2 || s.turno === turno);
      $("#menuGrade").innerHTML = secoes.map((s) => `<div class="menu-secao"><h3>${esc(s.secao)}</h3>${s.itens.map(([n, d, p]) => `<div class="menu-item"><b>${esc(n)}</b>${p != null && !Number.isNaN(p) ? `<span class="pr"><small>R$</small>${brl(p)}</span>` : "<i></i>"}${d ? `<span>${esc(d)}</span>` : ""}</div>`).join("")}</div>`).join("");
    };
    const turnoInicial = turnos.length > 1 && ["por-do-sol", "noite"].includes(horaAtual) ? "noite" : "dia";
    if (c.carta) montaCarta(id); else desenhaMenu(turnoInicial);
    $$(".turnos button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.turno === turnoInicial));
      b.addEventListener("click", () => { $$(".turnos button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); desenhaMenu(b.dataset.turno); });
    });
    iniciaContagem();
    observaInsta(c.instagramPosts);
  }

  /* ---------- instagram (carrega só quando aparece) ---------- */
  function observaInsta(posts) {
    const alvo = $("#insta");
    if (!alvo) return;
    const io = new IntersectionObserver((ents) => {
      if (!ents.some((e) => e.isIntersecting)) return;
      io.disconnect();
      alvo.innerHTML = posts.map((sc) => `<div class="insta-item"><blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/p/${sc}/" data-instgrm-version="14"><a href="https://www.instagram.com/p/${sc}/" target="_blank" rel="noopener noreferrer">Ver no Instagram</a></blockquote></div>`).join("");
      if (window.instgrm) window.instgrm.Embeds.process();
      else { const s = document.createElement("script"); s.async = true; s.src = "https://www.instagram.com/embed.js"; document.body.appendChild(s); }
    }, { rootMargin: "300px" });
    io.observe(alvo);
  }

  /* ---------- contagem regressiva ---------- */
  let tc;
  function iniciaContagem() {
    clearInterval(tc);
    const el = $("#contagem");
    if (!el) return;
    const alvo = new Date(CONFIG.reveillon).getTime();
    const tick = () => {
      let d = Math.max(0, alvo - Date.now());
      const dias = Math.floor(d / 864e5); d -= dias * 864e5;
      const h = Math.floor(d / 36e5); d -= h * 36e5;
      const m = Math.floor(d / 6e4); const s = Math.floor((d - m * 6e4) / 1000);
      el.innerHTML = [[dias, "dias"], [h, "horas"], [m, "min"], [s, "seg"]].map(([v, l]) => `<div><b>${String(v).padStart(2, "0")}</b><span>${l}</span></div>`).join("");
    };
    tick(); tc = setInterval(tick, 1000);
  }

  /* ---------- assinatura OFFSET studio ----------
     A lente da OFFSET tem o ponto fora do eixo ("fora do padrão"). Ao passar o mouse, ou na primeira vez
     que a assinatura aparece na tela (celular e tablet), o ponto vai para o centro ("dentro do foco")
     (a logo continua nas cores oficiais). */
  function assinaturaOffset() {
    const a = $(".offset-assina");
    if (!a || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      setTimeout(() => { a.classList.add("foco"); setTimeout(() => a.classList.remove("foco"), 2600); }, 450);
    }, { threshold: 1 });
    io.observe(a);
  }

  /* ---------- rodapé ---------- */
  function rodape() {
    $("#rodape").innerHTML = `<div class="rodape-grade">
      <div><div class="r-marca">Sorriso <em>Baiano</em></div><p style="color:#bdb3a2;max-width:30ch">${D.marca.essencia}. Praia de Guaratiba, Prado–BA, desde ${D.marca.desde}.</p><div class="r-it" id="rodapeSaudacao" tabindex="0">Dolce far niente.</div></div>
      <div><h4>As casas</h4><ul>${ORDEM.map((id) => `<li><a href="#/${id}">${D.casas[id].nomeCompleto}</a></li>`).join("")}<li><a href="#/eventos">Evento exclusivo</a></li><li><a href="#/fotos">Fotos dos eventos</a></li></ul></div>
      <div><h4>Instagram</h4><ul>${ORDEM.map((id) => `<li><a href="https://www.instagram.com/${D.casas[id].instagram}/" target="_blank" rel="noopener noreferrer">@${D.casas[id].instagram}</a></li>`).join("")}</ul></div>
      <div id="contato"><h4>Reservas</h4><ul><li><a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp · (73) 99931-4391</a></li><li><a href="tel:+5573999314391">Ligar · (73) 99931-4391</a></li><li>As três casas, um só número</li><li><button class="btn btn-claro" style="margin-top:8px;color:#e9dfcf" type="button" data-reservar>Escolher a casa</button></li></ul></div>
    </div>
    <div class="rodape-fim"><span>© ${new Date().getFullYear()} Universo Sorriso Baiano · Guaratiba, Prado–BA · <a href="sobre.html">Sobre nós</a> · <a href="contato.html">Contato</a> · <a href="privacidade.html">Privacidade</a> · <a href="termos.html">Termos de uso</a></span><a class="offset-assina" href="https://offsetstudio.com.br/?utm_source=sorriso-baiano&amp;utm_medium=rodape&amp;utm_campaign=assinatura" target="_blank" rel="noopener" aria-label="Site por OFFSET studio (abre o site da agência)"><span class="oa-frase" aria-hidden="true">Fora do padrão, dentro do foco.</span><span class="oa-by" aria-hidden="true">by</span><svg class="oa-logo" viewBox="368 92 464 412" aria-hidden="true"><g transform="translate(482 97) scale(2.36)"><circle class="oa-anel" cx="50" cy="50" r="43"/><circle class="oa-ponto" cx="61" cy="39" r="17"/></g><path transform="translate(373 455) scale(.897)" d="M48.5 1.7Q35 1.7 24.9 -3.2Q14.7 -8.1 9.1 -16.9Q3.4 -25.7 3.4 -37.5Q3.4 -49.3 9.1 -58.1Q14.7 -66.9 24.9 -71.8Q35 -76.7 48.5 -76.7Q62 -76.7 72.2 -71.8Q82.3 -66.9 88 -58.1Q93.6 -49.3 93.6 -37.5Q93.6 -25.7 88 -16.9Q82.3 -8.1 72.2 -3.2Q62 1.7 48.5 1.7ZM48.5 -19Q55.2 -19 60.1 -21.2Q64.9 -23.5 67.5 -27.6Q70.1 -31.8 70.1 -37.5Q70.1 -43.2 67.5 -47.4Q64.9 -51.5 60.1 -53.8Q55.2 -56 48.5 -56Q41.8 -56 37 -53.8Q32.1 -51.5 29.5 -47.4Q26.9 -43.2 26.9 -37.5Q26.9 -31.8 29.5 -27.6Q32.1 -23.5 37 -21.2Q41.8 -19 48.5 -19ZM115.8 -45H170.5V-25.5H115.8ZM172.4 -75V-55.5H116.9L127.8 -66.2V0H104.5V-75ZM194.9 -45H249.6V-25.5H194.9ZM251.5 -75V-55.5H196L206.9 -66.2V0H183.6V-75ZM259.8 -24.6H283.4Q283.8 -22 286 -20.1Q288.1 -18.1 291.8 -17.1Q295.5 -16 300.5 -16Q307.4 -16 311.2 -17.6Q315.1 -19.2 315.1 -22.5Q315.1 -24.8 312.9 -26.2Q310.7 -27.7 304.2 -28.2L291 -29.3Q274.8 -30.5 267.6 -36.4Q260.3 -42.2 260.3 -52.1Q260.3 -60.2 265 -65.7Q269.7 -71.1 278.1 -73.9Q286.5 -76.7 297.9 -76.7Q308.9 -76.7 317.5 -73.6Q326 -70.5 331.1 -64.8Q336.1 -59.2 336.6 -51.7H313Q312.6 -53.9 310.8 -55.6Q308.9 -57.2 305.5 -58.1Q302.1 -59 297.4 -59Q291.2 -59 287.6 -57.5Q283.9 -56 283.9 -53Q283.9 -50.8 286.1 -49.4Q288.2 -48 294 -47.5L308.5 -46.3Q319.3 -45.5 326 -43Q332.6 -40.4 335.6 -36.1Q338.6 -31.7 338.6 -25.1Q338.6 -17.1 333.8 -11.1Q329 -5 320.4 -1.6Q311.7 1.7 300.1 1.7Q288.2 1.7 279.2 -1.6Q270.2 -4.9 265.1 -10.9Q260 -16.8 259.8 -24.6ZM414.9 -45.7V-29.3H359.2V-45.7ZM375.1 -37.5 370.4 -8.5 361.3 -18.6H418.4V0H347.3L352.9 -37.5L347.3 -75H417.9V-56.4H361.3L370.4 -66.5ZM454 -64.9H477.3V0H454ZM426.2 -75H505.1V-54.3H426.2Z"/><path transform="translate(517 497) scale(.362)" d="M25.7 1.2Q20.4 1.2 16.2 -0.5Q12.1 -2.1 9.4 -5.2Q6.7 -8.4 5.7 -13L12.1 -14.5Q13.2 -9.6 16.7 -7.2Q20.2 -4.7 25.6 -4.7Q31.8 -4.7 35.6 -7.5Q39.3 -10.3 39.3 -14.5Q39.3 -17.8 37.1 -20Q34.9 -22.2 30.4 -23.2L21.5 -25.4Q14.5 -27.1 11 -30.7Q7.5 -34.4 7.5 -39.9Q7.5 -44.5 10 -47.9Q12.5 -51.4 16.8 -53.4Q21.1 -55.3 26.6 -55.3Q31.8 -55.3 35.5 -53.7Q39.2 -52.1 41.6 -49.3Q44 -46.4 45.3 -42.4L39.2 -40.9Q37.9 -44.6 35 -47.1Q32 -49.6 26.7 -49.6Q21.2 -49.6 17.7 -47Q14.2 -44.4 14.2 -40.3Q14.2 -36.8 16.6 -34.6Q18.9 -32.4 24 -31.2L32.3 -29.2Q39.3 -27.5 42.7 -23.9Q46.1 -20.3 46.1 -14.8Q46.1 -10.2 43.6 -6.5Q41 -2.9 36.4 -0.9Q31.7 1.2 25.7 1.2ZM113.4 -54.6V-48.8H87.4V-54.6ZM95.5 -67.6H102.2V-12.9Q102.2 -8.8 104 -6.9Q105.8 -5 109.5 -5.4Q110.2 -5.4 111.2 -5.6Q112.2 -5.8 113.1 -6L114.4 -0.2Q113.4 0.1 112.1 0.3Q110.8 0.5 109.5 0.5Q102.9 1 99.2 -2.6Q95.5 -6.1 95.5 -12.5ZM178.5 0.7Q173 0.7 168.8 -1.6Q164.5 -3.9 162.2 -8.4Q159.8 -12.8 159.8 -19.3V-54.6H166.4V-19.8Q166.4 -13.1 170.2 -9.2Q174 -5.3 180.3 -5.3Q184.6 -5.3 188 -7.2Q191.4 -9 193.4 -12.4Q195.3 -15.9 195.3 -20.6V-54.6H202V0H195.5V-12.7H196.5Q194.3 -5.5 189.4 -2.4Q184.6 0.7 178.5 0.7ZM273.2 1.2Q266.6 1.2 261.5 -2.4Q256.5 -5.9 253.7 -12.3Q250.8 -18.7 250.8 -27.1Q250.8 -35.6 253.7 -41.9Q256.5 -48.3 261.6 -51.8Q266.6 -55.3 273.3 -55.3Q278.2 -55.3 281.6 -53.5Q284.9 -51.8 286.9 -49.2Q288.9 -46.6 290 -44.1H290.5V-72.8H297.1V0H290.7V-10.2H290Q288.9 -7.7 286.9 -5Q284.8 -2.4 281.5 -0.6Q278.2 1.2 273.2 1.2ZM274.1 -4.8Q279.4 -4.8 283.1 -7.7Q286.7 -10.6 288.7 -15.6Q290.6 -20.7 290.6 -27.2Q290.6 -33.7 288.7 -38.7Q286.7 -43.7 283.1 -46.5Q279.4 -49.3 274.1 -49.3Q268.8 -49.3 265.1 -46.4Q261.3 -43.5 259.4 -38.5Q257.5 -33.4 257.5 -27.2Q257.5 -20.9 259.5 -15.9Q261.4 -10.8 265.1 -7.8Q268.8 -4.8 274.1 -4.8ZM348.9 0V-54.6H355.5V0ZM352.3 -64.7Q350.3 -64.7 348.8 -66.1Q347.4 -67.4 347.4 -69.3Q347.4 -71.3 348.8 -72.6Q350.3 -74 352.3 -74Q354.3 -74 355.7 -72.6Q357.1 -71.3 357.1 -69.3Q357.1 -67.4 355.7 -66.1Q354.3 -64.7 352.3 -64.7ZM428.5 1.2Q421.4 1.2 416 -2.4Q410.5 -6 407.5 -12.4Q404.4 -18.8 404.4 -27Q404.4 -35.4 407.5 -41.8Q410.5 -48.1 416 -51.7Q421.4 -55.3 428.5 -55.3Q435.6 -55.3 441 -51.7Q446.5 -48.1 449.6 -41.8Q452.6 -35.4 452.6 -27Q452.6 -18.8 449.6 -12.4Q446.5 -6 441.1 -2.4Q435.6 1.2 428.5 1.2ZM428.5 -4.8Q434.1 -4.8 438 -7.9Q441.9 -10.9 444 -15.9Q446 -20.9 446 -27Q446 -33.1 443.9 -38.2Q441.9 -43.2 438 -46.3Q434.1 -49.3 428.5 -49.3Q422.9 -49.3 419.1 -46.3Q415.2 -43.2 413.1 -38.2Q411.1 -33.1 411.1 -27Q411.1 -20.9 413.1 -15.9Q415.1 -10.9 419 -7.9Q422.9 -4.8 428.5 -4.8Z"/></svg></a></div>`;
    assinaturaOffset();
    $("#rodapeSaudacao").addEventListener("click", () => avisa("<b>Dolce far niente</b> — a doçura de não fazer nada. Em Guaratiba, a gente leva isso a sério."));
    aplicaHora(horaAtual);
  }

  /* ---------- barra fixa (celular) ---------- */
  function barra(id) {
    let b = $(".barra-mobile");
    if (!b) { b = document.createElement("div"); b.className = "barra-mobile"; document.body.appendChild(b); }
    b.innerHTML = id === "universo"
      ? `<a class="btn btn-claro" href="#casas">As casas</a><button class="btn" type="button" data-reservar>Reservar</button>`
      : id === "eventos"
      ? `<a class="btn btn-claro" href="#montar">Montar</a><button class="btn" type="button" id="barraEnviar">Enviar ${icoWa}</button>`
      : id === "fotos"
      ? `<a class="btn btn-claro" href="#/">Conhecer as casas</a><a class="btn" href="#/eventos">Fazer meu evento</a>`
      : `<a class="btn btn-claro" href="#cardapio">Cardápio</a><button class="btn" type="button" data-reservar="${id}">Reservar</button>`;
    $("#barraEnviar")?.addEventListener("click", () => $("#mvEnviar")?.click());
  }

  /* ---------- revelar ---------- */
  const rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("on"); rio.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  const revela = () => $$(".rv:not(.on)").forEach((el) => rio.observe(el));

  /* ---------- rotas ---------- */
  const PAGINAS = { eventos: "eventos", fotos: "fotos" };
  function rota() {
    const h = location.hash.replace(/^#\/?/, "");
    const [p, sub] = h.split("/");
    if (PAGINAS[p]) return { casa: "universo", pagina: p, sub: sub ? decodeURIComponent(sub) : null, ancora: null };
    if (D.casas[p] && sub) return { casa: p, pagina: null, ancora: sub, fixa: true }; // ex.: #/beach-club/cardapio (QR code das mesas)
    return { casa: D.casas[h] ? h : "universo", pagina: null, ancora: D.casas[h] || h === "" ? null : h };
  }
  let atual = null;
  function navega() {
    const { casa, ancora, pagina, sub, fixa } = rota();
    if (ancora && atual && (!fixa || casa === atual)) { const el = document.getElementById(ancora); if (el) el.scrollIntoView({ behavior: reduz ? "auto" : "smooth" }); return; }
    const chave = pagina ? pagina + (sub ? "/" + sub : "") : casa;
    const mudou = chave !== atual, primeira = atual === null;
    atual = chave;
    document.body.dataset.casa = casa;
    if (pagina) document.body.dataset.pagina = pagina; else delete document.body.dataset.pagina;
    $("#topo").classList.remove("aberto");
    $("#marcaSub").textContent = pagina === "eventos" ? "eventos" : pagina === "fotos" ? "fotos" : casa === "universo" ? "universo" : D.casas[casa].nome.toLowerCase();
    $$(".menu a").forEach((a) => a.toggleAttribute("aria-current", a.dataset.link === (pagina || casa)));
    if (!primeira) {
      const bs = $$(".baiana");
      bs.forEach((b) => b.classList.remove("troca"));
      void document.body.offsetWidth;
      bs.forEach((b) => b.classList.add("troca"));
    }
    document.title = pagina === "eventos" ? "Evento exclusivo · Sorriso Baiano · Guaratiba, Prado–BA"
      : pagina === "fotos" ? "Fotos dos eventos · Sorriso Baiano · Guaratiba, Prado–BA"
      : casa === "universo" ? "Sorriso Baiano · Restaurante, Beach Club e Café & Bistrô em Guaratiba, Prado–BA" : `${D.casas[casa].nomeCompleto} · Guaratiba, Prado–BA`;
    if (pagina === "eventos") vistaEventos(); else if (pagina === "fotos") vistaFotos(sub);
    else if (casa === "universo") vistaUniverso(primeira); else vistaCasa(casa);
    barra(pagina || casa);
    atualizaSetas(casa);
    if (mudou) { scrollTo({ top: 0, behavior: reduz ? "auto" : "smooth" }); setTimeout(() => enquadra(casa), 30); }
    revela();
    if (ancora) setTimeout(() => document.getElementById(ancora)?.scrollIntoView(), 60);
  }
  // links internos com âncora (#casas, #cardapio...) não trocam de rota
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const h = a.getAttribute("href");
    if (h.startsWith("#/")) return;
    const el = document.getElementById(h.slice(1));
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: reduz ? "auto" : "smooth" }); }
  });

  /* ---------- menu do celular ---------- */
  $("#menuBtn").addEventListener("click", () => {
    const ab = $("#topo").classList.toggle("aberto");
    $("#menuBtn").setAttribute("aria-expanded", String(ab));
  });
  document.addEventListener("click", (e) => { if (!e.target.closest("#topo")) $("#topo").classList.remove("aberto"); });

  /* ---------- topo sólido ao rolar ---------- */
  const topo = $("#topo");
  const solido = () => topo.classList.toggle("solido", scrollY > $("#palco").offsetHeight - 90 || movel());
  addEventListener("scroll", solido, { passive: true });

  /* ---------- planilha (versão oficial) ---------- */
  async function carregaPlanilha() {
    if (!CONFIG.planilhaCsv) return;
    try {
      const txt = await (await fetch(CONFIG.planilhaCsv)).text();
      const linhas = txt.trim().split(/\r?\n/).slice(1).map((l) => l.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map((c) => c.replace(/^"|"$/g, "").trim()));
      const porCasa = {};
      for (const [casa, secao, turno, item, desc, preco] of linhas) {
        if (!D.casas[casa]) continue;
        const sec = ((porCasa[casa] ||= {})[secao] ||= { secao, turno: turno || "dia", itens: [] });
        sec.itens.push([item, desc, preco ? Number(preco.replace(",", ".")) : null]);
      }
      for (const [casa, secs] of Object.entries(porCasa)) { D.casas[casa].cardapio = Object.values(secs); delete D.casas[casa].cardapioNota; }
    } catch (e) { console.warn("Planilha indisponível, usando o cardápio local.", e); }
  }

  async function carregaGalerias() {
    if (!CONFIG.galeriasCsv) return;
    try {
      const txt = await (await fetch(CONFIG.galeriasCsv)).text();
      const linhas = txt.trim().split(/\r?\n/).slice(1).map((l) => l.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map((c) => c.replace(/^"|"$/g, "").trim()));
      const g = linhas.filter(([nome, data, , link]) => nome && /^\d{4}-\d{2}-\d{2}$/.test(data) && /^https:\/\//.test(link || ""))
        .map(([nome, data, casa, link, fotografo]) => ({ nome, data, casa: D.casas[casa] ? casa : "beach-club", link, fotografo }));
      if (g.length) D.galerias = [...(D.galerias || []).filter((x) => x.album), ...g];
    } catch (e) { console.warn("Planilha de fotos indisponível, usando a lista local.", e); }
  }

  /* ---------- início ---------- */
  $$("[data-baiana]").forEach((el) => (el.innerHTML = baiana({ corpo: false })));
  aplicaHora(horaReal());
  rodape();
  console.log("%c OFFSET %c studio %c Fora do padrão, dentro do foco. · offsetstudio.com.br", "background:#0b0b0c;color:#e8e2d6;font-weight:800;padding:4px 2px 4px 8px;border-radius:4px 0 0 4px", "background:#0b0b0c;color:#a7a5a0;font-weight:300;letter-spacing:.2em;padding:4px 8px 4px 0;border-radius:0 4px 4px 0", "color:#a7a5a0");
  addEventListener("hashchange", navega);
  // deixa o primeiro mapa (o da página) aparecer antes do trabalho pesado; no máximo 1,2 s de espera
  const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const quadros = () => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
  const chao = $("#mapaChao");
  const pintou = Promise.race([(chao ? chao.decode().catch(() => {}) : Promise.resolve()).then(quadros), espera(1200)]);
  // SB_CSS (intro.js): o CSS completo chegou; antes dele só existe o crítico, embutido na página
  Promise.all([window.SB_CSS, pintou, carregaPlanilha(), carregaGalerias()]).then(() => {
    navega(); solido();
    carregaMapa().catch((e) => console.warn(e)).finally(() => dispatchEvent(new Event("sb:mapa")));
  });

  // quem chega pelo site do Shopping Guaratiba ganha um atalho de volta para a varanda
  try {
    const q = new URLSearchParams(location.search);
    if (q.get("de") === "shopping") sessionStorage.setItem("sb-de-shopping", "1");
    if (sessionStorage.getItem("sb-de-shopping")) {
      const a = document.createElement("a");
      a.className = "volta-shopping";
      a.href = "https://shoppingguaratiba.com/?em=sorriso-baiano";
      a.innerHTML = '<span aria-hidden="true">←</span> Shopping Guaratiba';
      document.body.appendChild(a);
      document.body.classList.add("de-shopping");
    }
  } catch (_) {}
})();
