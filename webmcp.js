/* WebMCP: ferramentas para agentes de IA que rodam dentro do navegador (navigator.modelContext).
   Só leem os dados do site (data.js) ou abrem páginas dele; nada é enviado a lugar nenhum.
   A reserva só monta o link do WhatsApp: quem envia a mensagem é a pessoa. */
(function () {
  "use strict";
  var mc = navigator.modelContext;
  var D = window.SB;
  if (!mc || !D) return;

  var SITE = "https://gruposorrisobaiano.com.br/";
  var ORDEM = ["restaurante", "beach-club", "cafe-bistro"];
  var limpa = function (s) { return String(s || "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&"); };
  var real = function (v) { return typeof v === "number" ? "R$ " + v.toFixed(2).replace(".", ",") : limpa(v); };
  var sem = function (s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
  var texto = function (obj) { return { content: [{ type: "text", text: typeof obj === "string" ? obj : JSON.stringify(obj, null, 2) }] }; };
  // casas com o cardápio oficial transcrito (carta): hoje o Restaurante e o Beach Club
  var comCarta = ORDEM.filter(function (id) { return D.casas[id] && D.casas[id].carta; });

  var ferramentas = [
    {
      name: "listar_casas",
      description: "Lista as três casas do Sorriso Baiano em Guaratiba, Prado–BA (Restaurante, Beach Club e Café & Bistrô), com local, descrição, Instagram, mapa e telefone de reservas.",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true },
      execute: function () {
        return texto({
          telefone_reservas: "+55 73 99931-4391 (WhatsApp, o mesmo para as três casas)",
          casas: ORDEM.map(function (id) {
            var c = D.casas[id];
            return { id: id, nome: c.nomeCompleto, local: c.onde + ", Prado–BA", resumo: c.tagline, sobre: (c.sobre || []).join(" "),
              pagina: SITE + "#/" + id, instagram: "https://www.instagram.com/" + c.instagram + "/", mapa: c.mapa };
          }),
        });
      },
    },
    {
      name: "buscar_cardapio",
      description: "Busca pratos, drinks e bebidas no cardápio oficial (Verão 2027) do Restaurante Sorriso Baiano ou do Sorriso Baiano Beach Club, com preços em reais. Sem casa, busca nas duas; sem busca, devolve o cardápio inteiro.",
      inputSchema: {
        type: "object",
        properties: {
          casa: { type: "string", enum: comCarta, description: "Casa do cardápio (opcional)." },
          busca: { type: "string", description: "Palavra no nome ou na descrição, por exemplo: camarão, moqueca, whisky, sem álcool." },
          aba: { type: "string", description: "Parte do cardápio, por exemplo: Drinks, Bebidas, Para duas pessoas." },
        },
      },
      annotations: { readOnlyHint: true },
      execute: function (args) {
        args = args || {};
        var q = sem(args.busca);
        var casas = comCarta.indexOf(args.casa) >= 0 ? [args.casa] : comCarta;
        return texto(casas.map(function (id) {
          var c = D.casas[id], itens = [];
          c.cardapio.forEach(function (g) {
            if (args.aba && sem(g.aba) !== sem(args.aba)) return;
            g.itens.forEach(function (it) {
              var alvo = sem(it[0] + " " + it[1] + " " + g.aba + " " + g.secao);
              if (q && alvo.indexOf(q) < 0) return;
              itens.push({ nome: limpa(it[0]), descricao: limpa(it[1]) || undefined, preco: real(it[2]), parte: g.aba + (g.secao ? " · " + g.secao : "") });
            });
          });
          return { casa: c.nomeCompleto, partes: c.carta.abas.map(function (a) { return a.nome; }), total: itens.length, itens: itens,
            observacoes: c.carta.rodape, cardapio_no_site: SITE + "#/" + id + "/cardapio", menu_pdf: SITE + c.carta.folheto.pdf };
        }));
      },
    },
    {
      name: "ver_eventos",
      description: "Mostra os próximos eventos do Sorriso Baiano (como o Réveillon), com data, preço, o que está incluído e como reservar.",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true },
      execute: function () {
        return texto((D.eventos || []).map(function (e) {
          return { nome: e.nome + (e.ano ? " " + e.ano : ""), casa: D.casas[e.casa] ? D.casas[e.casa].nomeCompleto : e.casa, quando: limpa(e.quando),
            resumo: limpa(e.resumo), detalhes: (e.texto || []).map(limpa), inclui: e.itens, preco: limpa(e.preco), condicoes: limpa(e.precoNota),
            reservas_whatsapp: (e.whatsapp || []).map(function (n) { return "https://wa.me/" + n; }),
            folder_pdf: e.folheto && e.folheto.pdf ? SITE + e.folheto.pdf : undefined };
        }));
      },
    },
    {
      name: "preparar_reserva",
      description: "Monta o link do WhatsApp com uma mensagem de reserva pronta para a casa escolhida. Não envia nada: a pessoa abre o link e confirma com a equipe.",
      inputSchema: {
        type: "object",
        properties: {
          casa: { type: "string", enum: ORDEM, description: "Casa da reserva." },
          detalhes: { type: "string", description: "Data, horário, número de pessoas ou ocasião (opcional)." },
        },
        required: ["casa"],
      },
      execute: function (args) {
        var c = D.casas[args && args.casa];
        if (!c) return texto("Casa desconhecida. Use: " + ORDEM.join(", ") + ".");
        var msg = "Olá! Vim pelo site do Sorriso Baiano e quero reservar no " + c.nome + (args.detalhes ? " — " + args.detalhes : "") + ".";
        return texto({ casa: c.nomeCompleto, whatsapp: "https://wa.me/" + c.reserva.alvo + "?text=" + encodeURIComponent(msg), mensagem: msg });
      },
    },
    {
      name: "abrir_pagina",
      description: "Abre uma página do site do Sorriso Baiano nesta aba.",
      inputSchema: {
        type: "object",
        properties: { pagina: { type: "string", enum: ["inicio", "restaurante", "cardapio-restaurante", "beach-club", "cardapio-beach-club", "cafe-bistro", "eventos", "fotos", "sobre", "contato"] } },
        required: ["pagina"],
      },
      execute: function (args) {
        var p = args && args.pagina;
        var destino = { inicio: "#/", "cardapio-restaurante": "#/restaurante/cardapio", "cardapio-beach-club": "#/beach-club/cardapio", sobre: "sobre.html", contato: "contato.html" }[p] || (p ? "#/" + p : "#/");
        if (destino.charAt(0) === "#") location.hash = destino; else location.href = destino;
        return texto("Página aberta: " + SITE + destino);
      },
    },
  ];

  try {
    if (typeof mc.registerTool === "function") ferramentas.forEach(function (f) { mc.registerTool(f); });
    else if (typeof mc.provideContext === "function") mc.provideContext({ tools: ferramentas });
  } catch (e) { /* navegador sem suporte completo: o site segue normal */ }
})();
