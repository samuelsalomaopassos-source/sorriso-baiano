"""Gera as versões em imagem (WebP) do mapa para telas de toque (tablet e celular).

Por quê: o mapa vetorial tem ~4.200 formas. Em tablet, cada zoom, voo ou arrasto obriga o navegador a redesenhar
tudo isso, e o site engasga. A imagem é decodificada uma vez e a placa de vídeo só a desloca e amplia.

Dois níveis de detalhe por hora do dia:
  assets/mapa/<hora>-2400.webp  -> visão geral (carrega primeiro, leve)
  assets/mapa/<hora>-4800.webp  -> visão de perto (carrega depois, só quando o zoom pede)

uso: python3 tools/rasteriza-mapa.py   (depois de rodar node tools/build-map.mjs)
"""
import asyncio, io, pathlib
from playwright.async_api import async_playwright
from PIL import Image

RAIZ = pathlib.Path(__file__).resolve().parent.parent
HORAS = {"manha": "map-base-manha.svg", "tarde": "map-base.svg", "por-do-sol": "map-base-por.svg", "noite": "map-base-noite.svg"}
W, H = 4800, 3300  # 3x o tamanho do desenho (1600x1100)
TAMANHOS = {4800: 86, 2400: 88}  # largura -> qualidade WebP


async def main():
    saida = RAIZ / "assets" / "mapa"
    saida.mkdir(exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page(viewport={"width": W, "height": H}, device_scale_factor=1)
        for hora, arq in HORAS.items():
            svg = (RAIZ / "assets" / arq).read_text()
            await pg.set_content(f'<html><body style="margin:0;background:transparent">'
                                 f'<div style="width:{W}px;height:{H}px">{svg}</div>'
                                 f'<style>svg{{width:100%;height:100%;display:block}}</style></body></html>')
            await pg.wait_for_timeout(300)
            png = await pg.screenshot(omit_background=True, full_page=False)
            img = Image.open(io.BytesIO(png)).convert("RGBA")
            for larg, q in TAMANHOS.items():
                im = img if larg == W else img.resize((larg, round(larg * H / W)), Image.LANCZOS)
                destino = saida / f"{hora}-{larg}.webp"
                im.save(destino, "WEBP", quality=q, method=6, alpha_quality=90)
                print(destino.relative_to(RAIZ), f"{destino.stat().st_size / 1024:.0f} KB")
        await b.close()

asyncio.run(main())
