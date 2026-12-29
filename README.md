# Universo Sorriso Baiano — site

Site único das três casas do Sorriso Baiano (Praia de Guaratiba, Prado–BA): Restaurante, Beach Club e Café & Bistrô.

- `index.html`, `styles.css`, `app.js` — o site (estático, sem dependências).
- **Depois de mudar CSS ou JS, rode `node tools/otimiza.mjs`.** A página carrega os `*.min.*`, gerados por ele: minifica, embute no
  `index.html` o CSS da primeira tela e troca o `?v=` sozinho. Editar sempre os originais, nunca os `.min`.
- A primeira imagem do mapa (`#mapaChao`, `tarde-960/1200.webp`) e o texto do palco vêm prontos no `index.html`. Ao mudar o mapa,
  subir o `?v=` dela; ao mudar o texto em `vistaUniverso` (app.js), mudar também no HTML.
- `data.js` — conteúdo: casas, cardápios, pratos-história, eventos, linha do tempo.
- `assets/map-*.svg` — mapa isométrico de Guaratiba, gerado por `tools/build-map.mjs` (`node tools/build-map.mjs`).
- `assets/mapa/*.webp` — o mesmo mapa em imagem, usado em tablet e celular (bem mais leve). Sempre que mudar o mapa, rode depois `python3 tools/rasteriza-mapa.py` ou, no Windows sem Python, `node tools/rasteriza-mapa.mjs` (abra no Chrome ou no Edge o endereço que ele mostra).
- Busca e agentes de IA: o JSON-LD da home (empresa, casas, cardápio do Beach Club com preços, eventos) e o `<lastmod>` do `sitemap.xml` saem do `data.js`. Depois de mudar cardápio, preços, eventos ou páginas, rode `node tools/gera-agentes.mjs`. O `llms.txt` e o `index.md` continuam à mão. Horários só entram quando a Carol confirmar.
- Cardápio pela planilha: publique a planilha Google como CSV e cole o link em `CONFIG.planilhaCsv` (app.js). Colunas: `casa, secao, turno, item, descricao, preco`.

Site oficial: https://gruposorrisobaiano.com.br, na Hostinger, que puxa este repositório (branch `main`) pelo Git.
O `.htaccess` (https, sem www, cabeçalhos de segurança e cache) só vale lá. O GitHub Pages continua como prévia,
com o canonical apontando para o domínio.

Feito por OFFSET studio.

## Cardápios do Restaurante e do Beach Club (a carta)
- Transcritos dos menus impressos Verão 2027 (dez/2026) para `data.js` (`casas[...].carta` e `.cardapio`):
  Beach Club com 6 abas e 137 itens, Restaurante com 5 abas e 124 itens. Os PDFs originais estão em `../assets/cardapios/`.
- O Restaurante usa as ilustrações dos drinks e os enfeites do Beach Club (`carta.drinks` e `carta.enfeites`).
- Cada grupo: `{ aba, secao, nota, itens: [[nome, descrição, preço, { img, selo }]] }`. Seção vazia = grupo sem título,
  separado por pontilhado, como no impresso. `img` = ilustração em `cardapio/beach-club/drinks/<img>.webp`; `selo` = prêmio.
- Os filtros (gin, whisky, camarão, bem baiano...) saem sozinhos do nome, da descrição e da seção de cada item (`FILTROS`, no app.js).
- "Folhear o menu impresso" abre as 12 páginas de `cardapio/<casa>/paginas/` no visor. O `v` do folheto entra no endereço
  das páginas (e o `?v=` no do PDF): ao trocar o menu impresso, subir os dois para o app instalado não mostrar o antigo.
- Depois de mudar um cardápio, rodar `node tools/gera-agentes.mjs` (JSON-LD da home e sitemap).
- QR code das mesas: `<site>/#/beach-club/cardapio` abre a casa direto no menu (vale `#/<casa>/cardapio` para as outras).
- Planilha: o carregador (`carregaPlanilha`) ainda agrupa só por `secao` e não lê aba, ilustração nem selo.
  Antes de ligar a planilha para o Beach Club, acrescentar as colunas `aba, img, selo`.

## Fotos dos eventos (página #/fotos)
- Álbum no próprio site: em `galerias` (data.js), `album` é a pasta em `fotos/` (`001.jpg`... para ver e baixar,
  `p/001.webp`... miniaturas), `fotos` é quantas são e `drive` é a pasta com as originais em alta. O app instalado
  não guarda as fotos nem os PDFs (vêm sempre da rede).
- Cada evento entra como uma galeria: nome, data, casa, link do fotógrafo e nome do fotógrafo.
- Na prévia, a lista fica em `data.js` (`galerias`). Na versão oficial, use uma aba "fotos" na planilha,
  publicada como CSV, com as colunas `evento | data (AAAA-MM-DD) | casa | link | fotografo`, e cole o link em `CONFIG.galeriasCsv` (app.js).
  Só entram links que começam com https://.
- Link direto para os convidados: botão "Copiar link" em cada galeria (abre o site já mostrando "Suas fotos chegaram").

## App na tela de início (PWA)
- `manifest.webmanifest`, `sw.js` e `pwa.js`, no modelo do Boca do Mar. Ícones em `icons/`, desenhados em `tools/icone-app.svg`
  (512, 192 e 180 px) e `tools/icone-app-maskable.svg` (Android recorta em círculo ou gota).
- Instalar: no Android, Chrome › menu › "Instalar app"; no iPad ou iPhone, Safari › Compartilhar › "Adicionar à Tela de Início".
  Abre em tela cheia.
- No navegador, o service worker guarda o que a pessoa vê. Aberto pelo ícone, o app guarda também o mapa nas quatro horas
  do dia (lista em `window.SB_OFFLINE`, no app.js), com o aviso "Guardando para usar sem internet".
- Arquivo com `?v=` fica guardado até o `?v=` mudar. Ao mudar CSS ou JS, rode `node tools/otimiza.mjs` (troca o `?v=`); ao mudar o mapa,
  suba `V_IMG` e `V_MAPA` no app.js. A página e o resto se atualizam sozinhos na visita seguinte.
- No servidor local o app fica desligado para não esconder mudanças. Para testar, abra com `?app=1` (e `?app=0` desliga).

## Evento exclusivo (página #/eventos)
- As opções ficam em `data.js` (`montaEvento`). A mensagem é montada no navegador e abre pronta no WhatsApp
  (`CONFIG.whatsapp`). O site não guarda nenhum dado da pessoa.
