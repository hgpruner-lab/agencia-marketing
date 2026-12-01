# Radar de Virais

Acha os vídeos que mais performaram num nicho (Instagram e TikTok), baixa os melhores e prepara tudo para o Espião analisar gancho, retenção, desenvolvimento e CTA.

## Como usar
```bash
python3 ferramentas/radar-virais/radar.py tudo \
  --saida projetos/<projeto>/pesquisa/radar-AAAA-MM-DD \
  --tiktok randbartender atlmixersmobilebartender \
  --instagram perfil1 perfil2 --hashtag openbar \
  --limite 30 --top 15
```
Etapas separadas: `coletar`, `ranquear`, `baixar`.

## O que sai na pasta
- `videos.json`: todos os vídeos com números normalizados.
- `ranking.md`: topo ordenado; o **fator** é views ÷ mediana do próprio perfil (mostra o que saiu da curva).
- `videos/NN-.../`: `video.mp4`, `gancho_0-3s.jpg` (3 primeiros segundos), `cenas.jpg` (vídeo inteiro), `audio.mp3` e a ficha `analise.md` para preencher.
Vídeos, quadros e áudios não vão para o GitHub (estão no `.gitignore`): são material de terceiros, só para estudo.

## Requisitos
- `yt-dlp` (`pip install yt-dlp`) e `ffmpeg`.
- **TikTok:** funciona sem login (rede do ambiente `agencia-marketing` liberada).
- **Instagram:** usa a [Apify](https://apify.com) (atores `apify~instagram-reel-scraper` e `apify~instagram-hashtag-scraper`).
  Precisa do token da Apify como segredo do ambiente (`APIFY_TOKEN`, nunca em arquivo) e o host `api.apify.com` liberado.
  Os atores podem ser trocados por `RADAR_ATOR_PERFIL` / `RADAR_ATOR_HASHTAG`.
  Ainda **não testado** com a Apify: na primeira execução, confira se os campos de saída batem com `normalizar_instagram`.
