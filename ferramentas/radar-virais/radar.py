#!/usr/bin/env python3
"""Radar de Virais: coleta, ranqueia e prepara vídeos virais de Instagram e TikTok para análise.

Etapas:
  coletar   -> busca vídeos de perfis/hashtags e salva videos.json (números normalizados)
  ranquear  -> calcula quem performou acima da média do próprio perfil e gera ranking.md
  baixar    -> baixa os vídeos do topo, extrai quadros do gancho, quadros gerais e áudio,
               e cria uma ficha analise.md por vídeo para o Espião preencher
  tudo      -> as três etapas em sequência

Instagram usa a API da Apify (variável APIFY_TOKEN). TikTok usa yt-dlp, sem login.
"""
import argparse
import datetime as dt
import json
import os
import shutil
import statistics
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

APIFY_BASE = "https://api.apify.com/v2/acts"
ATOR_PERFIL = os.environ.get("RADAR_ATOR_PERFIL", "apify~instagram-reel-scraper")
ATOR_HASHTAG = os.environ.get("RADAR_ATOR_HASHTAG", "apify~instagram-hashtag-scraper")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36"


# ----------------------------------------------------------------- utilidades
def log(msg):
    print(f"[radar] {msg}", file=sys.stderr)


def num(v):
    try:
        return int(v) if v is not None and v != "" else None
    except (TypeError, ValueError):
        return None


def salvar_json(caminho, dados):
    Path(caminho).write_text(json.dumps(dados, ensure_ascii=False, indent=2), encoding="utf-8")


def ler_json(caminho):
    return json.loads(Path(caminho).read_text(encoding="utf-8"))


def fmt(n):
    if n is None:
        return "n/d"
    if n >= 1_000_000:
        return f"{n / 1_000_000:.1f} mi".replace(".", ",")
    if n >= 1_000:
        return f"{n / 1_000:.1f} mil".replace(".", ",")
    return str(n)


def pct(a, b):
    if a is None or not b:
        return None
    return round(100 * a / b, 2)


# ----------------------------------------------------------------- Instagram (Apify)
def apify_rodar(ator, entrada):
    token = os.environ.get("APIFY_TOKEN")
    if not token:
        raise SystemExit(
            "APIFY_TOKEN não definido. Crie uma conta em apify.com, copie o token da API e "
            "configure-o como segredo do ambiente (nunca grave o token em arquivo)."
        )
    url = f"{APIFY_BASE}/{ator}/run-sync-get-dataset-items?timeout=300"
    req = urllib.request.Request(
        url,
        data=json.dumps(entrada).encode(),
        headers={"Content-Type": "application/json", "Authorization": f"Bearer {token}"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=360) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        corpo = e.read().decode(errors="replace")[:500]
        raise SystemExit(f"Apify recusou ({e.code}) no ator {ator}: {corpo}")


def normalizar_instagram(item, origem):
    musica = item.get("musicInfo") or {}
    audio = " - ".join(x for x in [musica.get("artist_name"), musica.get("song_name")] if x) or None
    if musica.get("uses_original_audio"):
        audio = "som original"
    views = num(item.get("videoPlayCount")) or num(item.get("videoViewCount")) or num(item.get("igPlayCount"))
    codigo = item.get("shortCode") or item.get("id")
    return {
        "plataforma": "instagram",
        "id": str(item.get("id") or codigo),
        "url": item.get("url") or (f"https://www.instagram.com/reel/{codigo}/" if codigo else None),
        "perfil": item.get("ownerUsername"),
        "origem": origem,
        "data": (item.get("timestamp") or "")[:10] or None,
        "views": views,
        "curtidas": num(item.get("likesCount")),
        "comentarios": num(item.get("commentsCount")),
        "compartilhamentos": num(item.get("sharesCount")),
        "salvamentos": None,
        "duracao_s": item.get("videoDuration"),
        "legenda": item.get("caption"),
        "audio": audio,
        "video_url": item.get("videoUrl"),
        "tipo": item.get("productType") or item.get("type"),
    }


def coletar_instagram(perfis, hashtags, limite):
    videos = []
    if perfis:
        log(f"Instagram: perfis {perfis} (até {limite} cada)")
        itens = apify_rodar(ATOR_PERFIL, {"username": perfis, "resultsLimit": limite})
        videos += [normalizar_instagram(i, "perfil") for i in itens if not i.get("error")]
    for tag in hashtags:
        log(f"Instagram: hashtag #{tag} (até {limite})")
        itens = apify_rodar(ATOR_HASHTAG, {"hashtags": [tag], "resultsLimit": limite, "resultsType": "reels"})
        videos += [normalizar_instagram(i, f"#{tag}") for i in itens if not i.get("error")]
    return [v for v in videos if v.get("video_url") or v.get("views")]


# ----------------------------------------------------------------- TikTok (yt-dlp)
def coletar_tiktok(perfis, limite):
    videos = []
    for perfil in perfis:
        url = f"https://www.tiktok.com/@{perfil}"
        log(f"TikTok: @{perfil} (até {limite})")
        cmd = ["yt-dlp", "-J", "--skip-download", "--no-warnings", "--ignore-errors",
               "--playlist-end", str(limite), url]
        r = subprocess.run(cmd, capture_output=True, text=True)
        if r.returncode != 0 and not r.stdout:
            log(f"  falhou: {r.stderr.strip()[-300:]}")
            continue
        try:
            dados = json.loads(r.stdout)
        except json.JSONDecodeError:
            log("  resposta inválida do yt-dlp")
            continue
        for e in dados.get("entries") or []:
            if not e:
                continue
            ts = e.get("timestamp")
            videos.append({
                "plataforma": "tiktok",
                "id": str(e.get("id")),
                "url": e.get("webpage_url") or f"{url}/video/{e.get('id')}",
                "perfil": perfil,
                "origem": "perfil",
                "data": dt.datetime.fromtimestamp(ts, dt.timezone.utc).strftime("%Y-%m-%d") if ts else None,
                "views": num(e.get("view_count")),
                "curtidas": num(e.get("like_count")),
                "comentarios": num(e.get("comment_count")),
                "compartilhamentos": num(e.get("repost_count")),
                "salvamentos": num(e.get("save_count")),
                "duracao_s": e.get("duration"),
                "legenda": e.get("description") or e.get("title"),
                "audio": " - ".join(x for x in [e.get("artist"), e.get("track")] if x) or None,
                "video_url": None,
                "tipo": "video",
            })
    return videos


# ----------------------------------------------------------------- etapas
def etapa_coletar(a):
    saida = Path(a.saida)
    saida.mkdir(parents=True, exist_ok=True)
    limpa = lambda xs: [x.lstrip("@#").strip() for x in xs or [] if x.strip()]
    videos = []
    if a.instagram or a.hashtag:
        videos += coletar_instagram(limpa(a.instagram), limpa(a.hashtag), a.limite)
    if a.tiktok:
        videos += coletar_tiktok(limpa(a.tiktok), a.limite)
    unicos = {(v["plataforma"], v["id"]): v for v in videos}
    videos = list(unicos.values())
    salvar_json(saida / "videos.json", {
        "coletado_em": dt.datetime.now().isoformat(timespec="seconds"),
        "fonte": {"instagram": "Apify", "tiktok": "yt-dlp (página pública)"},
        "videos": videos,
    })
    log(f"{len(videos)} vídeos salvos em {saida / 'videos.json'}")


def etapa_ranquear(a):
    saida = Path(a.saida)
    dados = ler_json(saida / "videos.json")
    videos = [v for v in dados["videos"] if v.get("views")]
    por_perfil = {}
    for v in videos:
        por_perfil.setdefault((v["plataforma"], v["perfil"]), []).append(v["views"])
    for v in videos:
        lista = por_perfil[(v["plataforma"], v["perfil"])]
        mediana = statistics.median(lista)
        # vídeos de hashtag vêm de perfis diferentes: sem base suficiente, o fator fica vazio
        v["mediana_perfil"] = int(mediana) if len(lista) >= 3 else None
        v["fator_acima_media"] = round(v["views"] / mediana, 1) if len(lista) >= 3 and mediana else None
        v["taxa_compart"] = pct(v.get("compartilhamentos"), v["views"])
        v["taxa_salv"] = pct(v.get("salvamentos"), v["views"])
        v["taxa_coment"] = pct(v.get("comentarios"), v["views"])
        v["taxa_curtida"] = pct(v.get("curtidas"), v["views"])
    # nota: views pesa, mas fator acima da média e compartilhamento puxam para cima
    for v in videos:
        fator = v["fator_acima_media"] or 1
        comp = v["taxa_compart"] or 0
        v["nota_radar"] = round((v["views"] ** 0.5) * (1 + min(fator, 20) / 5) * (1 + comp), 1)
    videos.sort(key=lambda v: v["nota_radar"], reverse=True)
    for i, v in enumerate(videos, 1):
        v["posicao"] = i
    dados["videos"] = videos
    salvar_json(saida / "videos.json", dados)

    linhas = [
        f"# Ranking do Radar de Virais ({dados['coletado_em'][:10]})", "",
        "Fator = views do vídeo ÷ mediana de views do próprio perfil na coleta (mostra o que performou fora da curva).",
        "Números lidos na fonte indicada em `videos.json`; n/d = a fonte não informou.", "",
        "| # | Plataforma | Perfil | Views | Fator | Curt. | Coment. | Compart. | % comp. | Duração | Data | Link |",
        "|---|---|---|---|---|---|---|---|---|---|---|---|",
    ]
    for v in videos[: a.top]:
        linhas.append(
            f"| {v['posicao']} | {v['plataforma']} | @{v['perfil']} | {fmt(v['views'])} | "
            f"{(str(v['fator_acima_media']) + 'x') if v['fator_acima_media'] else 'n/d'} | {fmt(v.get('curtidas'))} | "
            f"{fmt(v.get('comentarios'))} | {fmt(v.get('compartilhamentos'))} | "
            f"{v['taxa_compart'] if v['taxa_compart'] is not None else 'n/d'} | "
            f"{round(v['duracao_s']) if v.get('duracao_s') else 'n/d'}s | {v.get('data') or 'n/d'} | {v['url']} |"
        )
    (saida / "ranking.md").write_text("\n".join(linhas) + "\n", encoding="utf-8")
    log(f"ranking salvo em {saida / 'ranking.md'}")


def baixar_video(v, pasta):
    destino = pasta / "video.mp4"
    if destino.exists():
        return destino
    if v["plataforma"] == "instagram" and v.get("video_url"):
        req = urllib.request.Request(v["video_url"], headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=120) as r, open(destino, "wb") as f:
                shutil.copyfileobj(r, f)
        except Exception as e:  # host do CDN pode estar fora da rede liberada
            log(f"  não baixou o vídeo do Instagram: {e}")
            return None
    else:
        r = subprocess.run(["yt-dlp", "-q", "--no-warnings", "-f", "mp4/best", "-o", str(destino), v["url"]],
                           capture_output=True, text=True)
        if r.returncode != 0:
            log(f"  não baixou: {r.stderr.strip()[-300:]}")
            return None
    return destino if destino.exists() else None


def extrair(video, pasta, duracao):
    ff = ["ffmpeg", "-loglevel", "error", "-y", "-i", str(video)]
    # gancho: 0 a 3 segundos, 3 quadros por segundo
    subprocess.run(ff + ["-t", "3", "-vf", "fps=3,scale=320:-1,tile=3x3", "-frames:v", "1",
                         str(pasta / "gancho_0-3s.jpg")])
    # visão geral: 12 quadros espalhados pelo vídeo inteiro
    d = duracao or 30
    fps = max(12 / d, 0.02)
    subprocess.run(ff + ["-vf", f"fps={fps:.4f},scale=320:-1,tile=4x3", "-frames:v", "1",
                         str(pasta / "cenas.jpg")])
    subprocess.run(ff + ["-vn", "-ac", "1", "-ar", "16000", "-b:a", "48k", str(pasta / "audio.mp3")])


FICHA = """# {posicao}. @{perfil} ({plataforma})

- **Link:** {url}
- **Números [{fonte}, coletado em {coletado}]:** {views} views · {curtidas} curtidas · {comentarios} comentários · {compartilhamentos} compartilhamentos · {salvamentos} salvamentos
- **Fator acima da média do perfil:** {fator} · **Duração:** {duracao} · **Postado:** {data}
- **Áudio:** {audio}
- **Legenda original:** {legenda}

Arquivos para assistir: `gancho_0-3s.jpg` (primeiros 3s), `cenas.jpg` (vídeo inteiro), `audio.mp3` (para transcrever).

## Gancho (0–3s)
<!-- O que aparece, texto na tela, primeira fala. Por que para o scroll (gatilho). -->

## Retenção
<!-- O que segura até o fim, segundo a segundo. Onde está a revelação/recompensa. -->

## Desenvolvimento
<!-- Estrutura e ritmo: cortes, sequência, quem aparece. -->

## CTA e engajamento
<!-- O que leva a comentar, compartilhar, salvar, seguir ou pedir orçamento. -->

## Como replicar no nosso negócio (sem copiar)
<!-- Estrutura aproveitável + o que muda. Conferir regras de álcool do projeto. -->
"""


def etapa_baixar(a):
    saida = Path(a.saida)
    dados = ler_json(saida / "videos.json")
    if not any("posicao" in v for v in dados["videos"]):
        raise SystemExit("Rode a etapa 'ranquear' antes de 'baixar'.")
    fonte = lambda v: "Apify" if v["plataforma"] == "instagram" else "Verificado na página do TikTok"
    ranqueados = [v for v in dados["videos"] if "posicao" in v]
    extras = set(getattr(a, "posicoes", None) or [])
    escolhidos = ranqueados[: a.top] + [v for v in ranqueados[a.top:] if v["posicao"] in extras]
    for v in escolhidos:
        pasta = saida / "videos" / f"{v['posicao']:02d}-{v['plataforma']}-{v['perfil']}-{v['id']}"
        pasta.mkdir(parents=True, exist_ok=True)
        log(f"#{v['posicao']} @{v['perfil']} ({v['plataforma']})")
        video = baixar_video(v, pasta)
        if video:
            extrair(video, pasta, v.get("duracao_s"))
        ficha = pasta / "analise.md"
        if not ficha.exists():
            legenda = (v.get("legenda") or "n/d").replace("\n", " ")
            ficha.write_text(FICHA.format(
                posicao=v["posicao"], perfil=v["perfil"], plataforma=v["plataforma"], url=v["url"],
                fonte=fonte(v), coletado=dados["coletado_em"][:10], views=fmt(v.get("views")),
                curtidas=fmt(v.get("curtidas")), comentarios=fmt(v.get("comentarios")),
                compartilhamentos=fmt(v.get("compartilhamentos")), salvamentos=fmt(v.get("salvamentos")),
                fator=(f"{v['fator_acima_media']}x" if v.get("fator_acima_media") else "n/d"),
                duracao=(f"{round(v['duracao_s'])}s" if v.get("duracao_s") else "n/d"),
                data=v.get("data") or "n/d", audio=v.get("audio") or "n/d",
                legenda=legenda[:600] + ("…" if len(legenda) > 600 else ""),
            ) + ("" if video else "\n> Vídeo não baixado: analisar só pelos números e legenda.\n"),
                encoding="utf-8")
    log(f"fichas prontas em {saida / 'videos'}")


def main():
    p = argparse.ArgumentParser(description="Radar de Virais (Instagram + TikTok)")
    sub = p.add_subparsers(dest="etapa", required=True)
    for nome in ["coletar", "ranquear", "baixar", "tudo"]:
        s = sub.add_parser(nome)
        s.add_argument("--saida", required=True, help="pasta da coleta (ex.: projetos/x/pesquisa/radar-2026-12-01)")
        s.add_argument("--top", type=int, default=15, help="quantos vídeos do topo listar/baixar")
        if nome in ("baixar", "tudo"):
            s.add_argument("--posicoes", nargs="*", type=int,
                           help="posições extras do ranking para baixar além do topo (ex.: perfis pequenos que saíram da curva)")
        if nome in ("coletar", "tudo"):
            s.add_argument("--instagram", nargs="*", help="perfis do Instagram")
            s.add_argument("--hashtag", nargs="*", help="hashtags do Instagram")
            s.add_argument("--tiktok", nargs="*", help="perfis do TikTok")
            s.add_argument("--limite", type=int, default=30, help="vídeos por perfil/hashtag")
    a = p.parse_args()
    if a.etapa in ("coletar", "tudo"):
        etapa_coletar(a)
    if a.etapa in ("ranquear", "tudo"):
        etapa_ranquear(a)
    if a.etapa in ("baixar", "tudo"):
        etapa_baixar(a)


if __name__ == "__main__":
    main()
