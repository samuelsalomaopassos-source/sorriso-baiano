/* Universo Sorriso Baiano — app */
(() => {
  "use strict";
  const CONFIG = {
    // Versão oficial: cole aqui o link CSV publicado da planilha Google (Arquivo > Compartilhar > Publicar na Web > CSV).
    // Colunas: casa | secao | turno | item | descricao | preco
    planilhaCsv: "",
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
  function baiana({ corpo = true, fixa = null, cls = "" } = {}) {
    // Redesenho fiel ao logo: perfil voltado à esquerda, turbante alto com faixa e dobras, argola oval.
    // fixa: força as cores de uma casa (cards, pinos); null = segue o tema da página
    const st = fixa ? ` style="--tb1:${TURBANTES[fixa][0]};--tb2:${TURBANTES[fixa][1]};--tb3:${TURBANTES[fixa][2]}"` : "";
    const vb = corpo ? "34 20 176 284" : "36 26 172 192";
    return `<svg class="baiana ${corpo ? "" : "mini"} ${cls}" viewBox="${vb}" aria-hidden="true"${st}>
  <defs><linearGradient id="sb-pele" x1="0" y1="0" x2="1" y2="0.25"><stop offset="0" stop-color="#8b5131"/><stop offset=".45" stop-color="#6e3d22"/><stop offset="1" stop-color="#55301b"/></linearGradient></defs>
  <g class="cabeca">
    <path class="pele" fill="url(#sb-pele)" d="M72 100 C66 108 62 116 62 124 C62 128 60 131 58 134 C55 140 50 145 47.5 150 C46.5 153 49 155.5 53 155.5 C52 158 50.5 159.5 50.8 162 C51 164.2 54 165 56.2 165.4 C53 167 52.4 169.6 53.2 171.6 C54.2 173.6 57 174.4 58.6 174.6 C57.6 177.4 57 181 58.6 184 C60.6 187.4 66 189 72 189.6 C76 190 79 191 81 193 C86 200 89 212 90 226 C91 238 91 250 87 262 L82 304 L206 304 C204 288 194 276 180 268 C168 262 157 258 148 252 C142 240 138 222 136 204 C135 190 130 178 124 168 Z"/>
    <path d="M66 121 C71 118.5 78 118.5 84 121.5" fill="none" stroke="#2a140a" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
    <path d="M69 130 C72.5 133.5 78 133.6 82 130.2" fill="none" stroke="#1f0f07" stroke-width="2" stroke-linecap="round"/>
    <path d="M71.5 132.2 l-2 2.6 M74.6 133.4 l-1.2 3 M77.8 133.4 l-.4 3" stroke="#1f0f07" stroke-width="1.1" stroke-linecap="round"/>
    <path d="M52.5 165.2 C54 165.6 55.6 165.6 57.4 165.3" fill="none" stroke="#3a190c" stroke-width="1.2" stroke-linecap="round" opacity=".75"/>
    <path class="alca" d="M153 255 C142 264 118 268 94 259" fill="none" stroke="#efd9a8" stroke-width="2.8" stroke-linecap="round"/>
    <path class="alca" d="M150 252 C160 262 168 276 172 304" fill="none" stroke="#efd9a8" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>
    <ellipse class="brinco" cx="109" cy="199" rx="8.6" ry="15.5"/>
    <ellipse cx="109" cy="199" rx="8.6" ry="15.5" fill="none" stroke="#a77b2c" stroke-width="1" stroke-opacity=".55" transform="translate(1.4 1)"/>
    <path class="tb1" d="M70 100 C65 84 73 66 90 56 C104 44 124 34 146 32 C172 30 192 46 194 70 C196 96 184 118 168 132 C156 146 144 160 128 170 C112 152 92 118 70 100 Z"/>
    <path class="sombra" d="M146 32 C172 30 192 46 194 70 C196 96 184 118 168 132 C156 146 144 160 128 170 C140 150 160 128 168 104 C176 80 168 50 146 32 Z"/>
    <path class="camada" d="M73 98 C68 82 77 66 93 57 C109 48 127 44 141 48 C122 55 105 69 97 88 C93 97 84 102 73 98 Z"/>
    <path class="tb3" d="M150 33 C174 33 192 48 194 70 C196 96 184 118 168 132 L161 125 C175 110 184 92 182 72 C180 52 168 40 150 33 Z"/>
    <path class="tb2" d="M70 100 C92 118 112 150 128 170 L137 163 C122 140 100 106 79 91 C75 93 72 96 70 100 Z"/>
    <g class="dobra">
      <path d="M86 70 C104 58 128 52 154 56"/>
      <path d="M90 86 C112 74 138 72 162 80"/>
      <path d="M100 106 C120 96 146 96 166 106"/>
      <path d="M116 128 C132 120 150 120 160 126"/>
      <path d="M120 40 C130 46 136 56 136 66"/>
    </g>
  </g>
</svg>`;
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
  let foco = null, META = null, camera = { s: 1, x: 0, y: 0 }, pan = { x: 0, y: 0 };
  const movel = () => innerWidth < 760;

  /* mapa pré-colorido por hora: troca com crossfade (sem filtro recalculado a cada quadro) */
  const VARIANTE = { manha: "map-base-manha.svg", tarde: "map-base.svg", "por-do-sol": "map-base-por.svg", noite: "map-base-noite.svg" };
  const svgs = {};
  const svgDaHora = (h) => (svgs[h] ||= fetch(`assets/${VARIANTE[h]}?v=20261202a`).then((r) => r.text()));
  async function pintaMapa(h, imediato = false) {
    const txt = await svgDaHora(h);
    if (horaAtual !== h) return;
    const box = $("#mapaBase");
    if (box.lastElementChild?.dataset.h === h) return;
    const nova = document.createElement("div");
    nova.className = "camada"; nova.dataset.h = h; nova.innerHTML = txt;
    box.appendChild(nova);
    const antigas = [...box.children].filter((c) => c !== nova);
    if (imediato || reduz) { nova.classList.add("on"); antigas.forEach((c) => c.remove()); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => nova.classList.add("on")));
    setTimeout(() => antigas.forEach((c) => c.remove()), 1400);
  }

  async function carregaMapa() {
    const [, anim, luzes, meta] = await Promise.all([
      pintaMapa(horaAtual, true),
      fetch("assets/map-anim.svg?v=20261202a").then((r) => r.text()),
      fetch("assets/map-lights.svg?v=20261202a").then((r) => r.text()),
      fetch("assets/map-meta.json?v=20261202a").then((r) => r.json()),
    ]);
    $("#mapaAnim").innerHTML = anim;
    $("#mapaLuzes").innerHTML = luzes;
    META = meta;
    // pinos
    $("#pinos").innerHTML = ORDEM.map((id) => {
      const c = D.casas[id], [x, y] = META[id].anchor;
      return `<button class="pino" type="button" data-ir="${id}" style="left:${x}%;top:${y}%;--pc:${CORES[id]}" aria-label="Entrar no ${c.nomeCompleto}">
        <span class="pino-tb"><span class="anel"></span>${baiana({ corpo: false, fixa: id })}</span><span>${c.nome}<small>${c.momento}</small></span></button>`;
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
    setTimeout(() => Object.keys(VARIANTE).forEach(svgDaHora), 2500);
  }

  function enquadra(casa, imediato = false) {
    if (!META) return;
    const W = janela.clientWidth, H = janela.clientHeight;
    let s, fx, fy, ax, ay;
    if (casa === "universo") {
      if (movel()) { s = (W / 1600) * 1.3; fx = 0.52; fy = 0.5; ax = 0.5; ay = 0.5; }
      else { s = Math.min(W / (1600 * 0.98), H / (1100 * 0.82)) * (W / H > 1.2 ? 0.94 : 1); fx = 0.5; fy = 0.5; ax = W / H > 1.2 ? 0.6 : 0.5; ay = W / H > 1.2 ? 0.45 : 0.42; }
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
    mapa.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${camera.s.toFixed(4)})`;
    mapa.style.setProperty("--inv", String((movel() ? 0.74 : 1) / camera.s));
  }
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
    const toqueLivre = (e) => e.pointerType === "mouse" || janela.classList.contains("explorando");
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
      pan = { x: nx, y: ny }; aplicaCamera(); marcaPasseio();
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
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { ajustaAlturaMovel(); enquadra(rota().casa, true); }, 120); });
  function ajustaAlturaMovel() { document.documentElement.style.setProperty("--mh", movel() ? Math.round(innerWidth * (rota().casa === "universo" ? 0.88 : 0.8)) + "px" : "62vw"); }

  /* ---------- reservas ---------- */
  function linkReserva(id, ctx = "") {
    const c = D.casas[id];
    if (c.reserva.tipo === "whatsapp") {
      const msg = encodeURIComponent(`Olá! Vim pelo site do Sorriso Baiano e quero reservar no ${c.nome}${ctx ? " — " + ctx : ""}.`);
      return `https://wa.me/${c.reserva.alvo}?text=${msg}`;
    }
    return `https://ig.me/m/${c.reserva.alvo}`;
  }
  function abreFolha(primeira) {
    const ids = primeira ? [primeira, ...ORDEM.filter((i) => i !== primeira)] : ORDEM;
    $("#folhaLista").innerHTML = ids.map((id) => {
      const c = D.casas[id], wa = c.reserva.tipo === "whatsapp";
      return `<a class="folha-op" style="--pc:${CORES[id]}" href="${linkReserva(id)}" target="_blank" rel="noopener noreferrer">
        <span class="o-tb">${baiana({ corpo: false, fixa: id })}</span>
        <span><b>${c.nome}</b><span>${c.onde} · ${c.momento}</span></span>
        <em>${wa ? "WhatsApp →" : "Direct →"}</em></a>`;
    }).join("");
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

  /* ---------- vistas ---------- */
  const pratoCard = (id, i) => {
    const p = D.pratos[id], c = D.casas[p.casa];
    return `<article class="prato rv" style="--pc:${CORES[p.casa]}"><span class="p-num">${String(i + 1).padStart(2, "0")}</span>
      <div class="p-tipo">${p.tipo}</div><h3>${p.nome}</h3><p>${p.historia}</p>
      <a class="p-casa" href="#/${p.casa}"><i></i>${c.nomeCompleto}</a></article>`;
  };
  const eventoCard = (ev) => {
    const c = D.casas[ev.casa];
    if (ev.destaque) return `<article class="evento destaque rv" style="--pc:${CORES[ev.casa]}" id="reveillon">
      <div class="ev-casa"><i></i>${c.nomeCompleto}</div>
      <h3>${ev.nome}<small>A virada para ${ev.ano}, de frente para o mar</small></h3>
      <div class="contagem" id="contagem" aria-label="Contagem regressiva para o Réveillon"></div>
      <div class="ev-quando">${ev.quando}</div>
      <p>${ev.resumo}</p>
      <ul>${ev.itens.map((t) => `<li>${t}</li>`).join("")}</ul>
      <div class="preco">${ev.preco}<small>${ev.precoNota}</small></div>
      <a class="btn" href="${linkReserva(ev.casa, "Réveillon Camarote do Sorriso " + ev.ano)}" target="_blank" rel="noopener noreferrer">${ev.cta} ${icoWa}</a>
    </article>`;
    const link = ev.id === "festival" ? `<a class="ev-link" href="#pratos">${ev.cta} →</a>` : `<a class="ev-link" href="${linkReserva(ev.casa, ev.nome)}" target="_blank" rel="noopener noreferrer">${ev.cta} →</a>`;
    return `<article class="evento rv" style="--pc:${CORES[ev.casa]}"><div class="ev-casa"><i></i>${c.nome} · ${ev.ano}</div><h3>${ev.nome}</h3><div class="ev-quando">${ev.quando}</div><p>${ev.resumo}</p>${link}</article>`;
  };
  const icoWa = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>`;

  function vistaUniverso() {
    $("#palcoTexto").innerHTML = `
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
      <p class="texto rv">Repare no turbante: em cada casa ele muda de cor. Turquesa no Restaurante, laranja e azul no Beach Club, vinho no Café. A mesma alma, o mesmo cuidado, em três momentos do dia em Guaratiba.</p>
      <div class="casas">${ORDEM.map((id) => { const c = D.casas[id]; return `
        <a class="casa-card rv" href="#/${id}" style="--cc:${CORES[id]}">
          <div class="cc-topo"><div class="toldo"></div><span class="cc-momento">de ${c.momento}</span><span class="cc-disco" aria-hidden="true"></span><div class="cc-baiana">${baiana({ fixa: id })}</div></div>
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

    <div class="listra" aria-hidden="true"></div>
    <section class="secao estreita" id="historia">
      <div class="historia">
        <div>
          <p class="rotulo rv">Nossa história</p>
          <h2 class="grande rv">A Bahia que encontrou <em>a Itália.</em></h2>
          <p class="citacao rv">“Há histórias que mudam o rumo da nossa vida sem que a gente perceba.”</p>
          <p class="mao rv">— Carol, chef e fundadora</p>
          <p class="texto rv">Em 1999, uma entrevista de trabalho trouxe a Carol a Guaratiba e a uma cozinha italiana. Dali nasceu o sotaque mediterrâneo que hoje mora em cada casa do Sorriso Baiano, ao lado do dendê, do coco e do peixe fresco da costa.</p>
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

  function vistaCasa(id) {
    const c = D.casas[id], idx = ORDEM.indexOf(id);
    $("#palcoTexto").innerHTML = `
      <p class="sobretitulo">${c.rotulo}</p>
      <h1 class="titulo-palco">${c.nome === "Café & Bistrô" ? `Café <em>&amp; Bistrô</em>` : c.nome === "Beach Club" ? `Beach <em>Club</em>` : `<em>Restaurante</em>`}</h1>
      <p class="lead">${c.tagline}</p>
      <div class="palco-acoes"><button class="btn" type="button" data-reservar="${id}">Reservar ${c.reserva.tipo === "whatsapp" ? icoWa : ""}</button><a class="btn btn-claro" href="#cardapio">Cardápio</a></div>`;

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
          <div class="casa-acoes"><a class="btn" href="${linkReserva(id)}" target="_blank" rel="noopener noreferrer">${c.reserva.tipo === "whatsapp" ? "Reservar no WhatsApp " + icoWa : "Reservar pelo Direct"}</a></div>
        </aside>
      </div>
    </section>

    <section class="secao cardapio-wrap" id="cardapio">
      <div style="max-width:1180px;margin:0 auto">
        <p class="rotulo rv">Cardápio</p>
        <h2 class="grande rv">${id === "cafe-bistro" ? "Do café à <em>trattoria.</em>" : id === "beach-club" ? "Sabores de <em>frente para o mar.</em>" : "Comida baiana, <em>sotaque mediterrâneo.</em>"}</h2>
        ${turnos.length > 1 ? `<div class="turnos" role="group" aria-label="Turno"><button type="button" data-turno="dia" aria-pressed="true">De dia · até 19h</button><button type="button" data-turno="noite" aria-pressed="false">À noite · a partir das 19h</button></div>` : ""}
        <div class="menu-grade" id="menuGrade"></div>
        ${c.cardapioNota ? `<div class="menu-nota rv"><span>ⓘ</span><span><b>Prévia.</b> ${c.cardapioNota}</span></div>` : ""}
      </div>
    </section>

    ${c.pratos?.length ? `<section class="secao estreita"><p class="rotulo rv">Histórias no prato</p><h2 class="grande rv">Criações <em>com nome próprio.</em></h2><div class="pratos">${c.pratos.map(pratoCard).join("")}</div></section>` : ""}

    ${eventos.length ? `<section class="secao estreita" style="padding-top:0"><p class="rotulo rv">Agenda da casa</p><div class="agenda" style="grid-template-columns:${eventos.some((e) => e.destaque) ? "1.25fr 1fr" : "1fr 1fr"}">${eventos.map(eventoCard).join("")}</div></section>` : ""}

    <section class="secao estreita" id="instagram" style="padding-top:0">
      <p class="rotulo rv">@${c.instagram}</p>
      <h2 class="grande rv">Direto do <em>nosso Instagram.</em></h2>
      <div class="insta" id="insta">${c.instagramPosts.map(() => `<div class="insta-item"><div class="insta-vazio">Carregando…</div></div>`).join("")}</div>
    </section>

    <section class="secao estreita" style="padding-top:0">
      <p class="rotulo rv">Atravesse a passarela</p>
      <div class="outras">${outras.map((o) => { const oc = D.casas[o]; return `<a class="outra rv" href="#/${o}" style="--pc:${CORES[o]}"><span class="o-tb">${baiana({ corpo: false, fixa: o })}</span><span><small>${oc.onde} · ${oc.momento}</small><b>${oc.nomeCompleto}</b></span></a>`; }).join("")}</div>
    </section>`;

    const desenhaMenu = (turno) => {
      const secoes = c.cardapio.filter((s) => turnos.length < 2 || s.turno === turno);
      $("#menuGrade").innerHTML = secoes.map((s) => `<div class="menu-secao"><h3>${esc(s.secao)}</h3>${s.itens.map(([n, d, p]) => `<div class="menu-item"><b>${esc(n)}</b>${p != null && !Number.isNaN(p) ? `<span class="pr"><small>R$</small>${brl(p)}</span>` : "<i></i>"}${d ? `<span>${esc(d)}</span>` : ""}</div>`).join("")}</div>`).join("");
    };
    const turnoInicial = turnos.length > 1 && ["por-do-sol", "noite"].includes(horaAtual) ? "noite" : "dia";
    desenhaMenu(turnoInicial);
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

  /* ---------- rodapé ---------- */
  function rodape() {
    $("#rodape").innerHTML = `<div class="rodape-grade">
      <div><div class="r-marca">Sorriso <em>Baiano</em></div><p style="color:#bdb3a2;max-width:30ch">${D.marca.essencia}. Praia de Guaratiba, Prado–BA, desde ${D.marca.desde}.</p><div class="r-it" id="rodapeSaudacao" tabindex="0">Dolce far niente.</div></div>
      <div><h4>As casas</h4><ul>${ORDEM.map((id) => `<li><a href="#/${id}">${D.casas[id].nomeCompleto}</a></li>`).join("")}</ul></div>
      <div><h4>Instagram</h4><ul>${ORDEM.map((id) => `<li><a href="https://www.instagram.com/${D.casas[id].instagram}/" target="_blank" rel="noopener noreferrer">@${D.casas[id].instagram}</a></li>`).join("")}<li><a href="https://www.instagram.com/grupoguaratiba/" target="_blank" rel="noopener noreferrer">@grupoguaratiba</a></li></ul></div>
      <div><h4>Reservas</h4><ul><li><a href="${linkReserva("beach-club")}" target="_blank" rel="noopener noreferrer">Beach Club · (73) 99931-4391</a></li><li><a href="https://wa.me/5573998248376" target="_blank" rel="noopener noreferrer">Beach Club · (73) 99824-8376</a></li><li><button class="btn btn-claro" style="margin-top:8px;color:#e9dfcf" type="button" data-reservar>Escolher a casa</button></li></ul></div>
    </div>
    <div class="rodape-fim"><span>© ${new Date().getFullYear()} Universo Sorriso Baiano · Guaratiba, Prado–BA</span><span>Site por OFFSET studio</span></div>`;
    $("#rodapeSaudacao").addEventListener("click", () => avisa("<b>Dolce far niente</b> — a doçura de não fazer nada. Em Guaratiba, a gente leva isso a sério."));
    aplicaHora(horaAtual);
  }

  /* ---------- barra fixa (celular) ---------- */
  function barra(id) {
    let b = $(".barra-mobile");
    if (!b) { b = document.createElement("div"); b.className = "barra-mobile"; document.body.appendChild(b); }
    b.innerHTML = id === "universo"
      ? `<a class="btn btn-claro" href="#casas">As casas</a><button class="btn" type="button" data-reservar>Reservar</button>`
      : `<a class="btn btn-claro" href="#cardapio">Cardápio</a><button class="btn" type="button" data-reservar="${id}">Reservar</button>`;
  }

  /* ---------- revelar ---------- */
  const rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("on"); rio.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  const revela = () => $$(".rv:not(.on)").forEach((el) => rio.observe(el));

  /* ---------- rotas ---------- */
  function rota() {
    const h = location.hash.replace(/^#\/?/, "");
    return { casa: D.casas[h] ? h : "universo", ancora: D.casas[h] || h === "" ? null : h };
  }
  let atual = null;
  function navega() {
    const { casa, ancora } = rota();
    if (ancora && atual) { const el = document.getElementById(ancora); if (el) el.scrollIntoView({ behavior: reduz ? "auto" : "smooth" }); return; }
    const mudou = casa !== atual;
    atual = casa;
    document.body.dataset.casa = casa;
    $("#marcaSub").textContent = casa === "universo" ? "universo" : D.casas[casa].nome.toLowerCase();
    $$(".menu a").forEach((a) => a.toggleAttribute("aria-current", a.dataset.link === casa));
    $$(".baiana").forEach((b) => { b.classList.remove("troca"); void b.getBoundingClientRect(); b.classList.add("troca"); });
    document.title = casa === "universo" ? "Sorriso Baiano · Restaurante, Beach Club e Café & Bistrô em Guaratiba, Prado–BA" : `${D.casas[casa].nomeCompleto} · Guaratiba, Prado–BA`;
    if (casa === "universo") vistaUniverso(); else vistaCasa(casa);
    barra(casa);
    atualizaSetas(casa);
    ajustaAlturaMovel();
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

  /* ---------- início ---------- */
  $$("[data-baiana]").forEach((el) => (el.innerHTML = baiana({ corpo: false })));
  aplicaHora(horaReal());
  rodape();
  addEventListener("hashchange", navega);
  carregaPlanilha().then(() => { navega(); solido(); carregaMapa(); });

  // quem chega pelo site do Shopping Guaratiba ganha um atalho de volta para a varanda
  try {
    const q = new URLSearchParams(location.search);
    if (q.get("de") === "shopping") sessionStorage.setItem("sb-de-shopping", "1");
    if (sessionStorage.getItem("sb-de-shopping")) {
      const a = document.createElement("a");
      a.className = "volta-shopping";
      a.href = "https://samuelsalomaopassos-source.github.io/guaratiba-shopping/?em=sorriso-baiano";
      a.innerHTML = '<span aria-hidden="true">←</span> Shopping Guaratiba';
      document.body.appendChild(a);
    }
  } catch (_) {}
})();
