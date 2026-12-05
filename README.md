# Universo Sorriso Baiano — site

Site único das três casas do Sorriso Baiano (Praia de Guaratiba, Prado–BA): Restaurante, Beach Club e Café & Bistrô.

- `index.html`, `styles.css`, `app.js` — o site (estático, sem dependências).
- `data.js` — conteúdo: casas, cardápios, pratos-história, eventos, linha do tempo.
- `assets/map-*.svg` — mapa isométrico de Guaratiba, gerado por `tools/build-map.mjs` (`node tools/build-map.mjs`).
- `assets/mapa/*.webp` — o mesmo mapa em imagem, usado em tablet e celular (bem mais leve). Sempre que mudar o mapa, rode depois `python3 tools/rasteriza-mapa.py`.
- Cardápio pela planilha: publique a planilha Google como CSV e cole o link em `CONFIG.planilhaCsv` (app.js). Colunas: `casa, secao, turno, item, descricao, preco`.

Prévia: está com `noindex` e `robots.txt` bloqueando o Google até a aprovação do cliente.

Feito por OFFSET studio.

## Fotos dos eventos (página #/fotos)
- Cada evento entra como uma galeria: nome, data, casa, link do fotógrafo e nome do fotógrafo.
- Na prévia, a lista fica em `data.js` (`galerias`). Na versão oficial, use uma aba "fotos" na planilha,
  publicada como CSV, com as colunas `evento | data (AAAA-MM-DD) | casa | link | fotografo`, e cole o link em `CONFIG.galeriasCsv` (app.js).
  Só entram links que começam com https://.
- Link direto para os convidados: botão "Copiar link" em cada galeria (abre o site já mostrando "Suas fotos chegaram").

## Evento exclusivo (página #/eventos)
- As opções ficam em `data.js` (`montaEvento`). A mensagem é montada no navegador e abre pronta no WhatsApp
  (`CONFIG.whatsapp`). O site não guarda nenhum dado da pessoa.
