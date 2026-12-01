#!/usr/bin/env python3
"""Gera links wa.me com texto pre-preenchido (URL-encode correto, UTF-8).

O numero NUNCA fica no codigo: e passado como argumento.
Nao envia nada: so imprime/salva links. Quem clica no link e o cliente,
que ve a mensagem pronta e decide se envia.

Uso:
  python3 gerar_links.py 5548999999999 --texto "Oi! Quero orcamento" --texto "Quero a degustacao"
  python3 gerar_links.py 5548999999999 --arquivo textos.txt           # 1 texto por linha
  python3 gerar_links.py 5548999999999 --arquivo textos.txt --csv saida.csv

Formato do arquivo: uma mensagem por linha. Opcional: "ID|texto" para dar nome ao link
(ex.: "BIO|Oi! Vim pelo Instagram e quero um orcamento de open bar").
Linhas vazias e linhas comecando com # sao ignoradas.

Numero: formato internacional so com digitos (55 + DDD + numero), ex.: 5548999999999.
Aceita "+55 (48) 99999-9999" e limpa os simbolos.
"""
import argparse
import csv
import re
import sys
from urllib.parse import quote


def normalizar_numero(bruto: str) -> str:
    digitos = re.sub(r"\D", "", bruto)
    if not (10 <= len(digitos) <= 15):
        raise ValueError(f"numero invalido ({len(digitos)} digitos). Use 55 + DDD + numero, ex.: 5548999999999")
    if digitos.startswith("55") and len(digitos) not in (12, 13):
        raise ValueError("numero brasileiro deve ter 12 ou 13 digitos (55 + DDD + 8/9 digitos)")
    return digitos


def gerar_link(numero: str, texto: str) -> str:
    # quote com safe="" codifica tudo que nao e letra/numero/_.-~ (espacos -> %20,
    # acentos -> UTF-8 percent-encoded, emojis, quebras de linha -> %0A, & ? # etc.)
    return f"https://wa.me/{numero}?text={quote(texto, safe='')}"


def ler_textos(args) -> list[tuple[str, str]]:
    itens = []
    for i, t in enumerate(args.texto or [], 1):
        itens.append((f"T{i}", t.replace("\\n", "\n")))
    if args.arquivo:
        with open(args.arquivo, encoding="utf-8") as f:
            for n, linha in enumerate(f, 1):
                linha = linha.rstrip("\n")
                if not linha.strip() or linha.lstrip().startswith("#"):
                    continue
                if "|" in linha:
                    ident, texto = linha.split("|", 1)
                    itens.append((ident.strip(), texto.strip().replace("\\n", "\n")))
                else:
                    itens.append((f"L{n}", linha.strip().replace("\\n", "\n")))
    return itens


def main() -> int:
    p = argparse.ArgumentParser(description="Gera links wa.me com texto pre-preenchido.")
    p.add_argument("numero", help="numero com DDI+DDD, ex.: 5548999999999 (nunca fixo no codigo)")
    p.add_argument("--texto", action="append", help="texto da mensagem (pode repetir)")
    p.add_argument("--arquivo", help="arquivo .txt com um texto por linha (opcional ID|texto)")
    p.add_argument("--csv", help="salvar resultado em CSV (id, texto, link)")
    args = p.parse_args()

    try:
        numero = normalizar_numero(args.numero)
    except ValueError as e:
        print(f"Erro: {e}", file=sys.stderr)
        return 2

    itens = ler_textos(args)
    if not itens:
        print("Erro: passe ao menos um --texto ou --arquivo", file=sys.stderr)
        return 2

    linhas = [(ident, texto, gerar_link(numero, texto)) for ident, texto in itens]

    for ident, texto, link in linhas:
        print(f"[{ident}] {texto}\n  {link}\n")
        if len(link) > 2000:
            print(f"  Aviso: link com {len(link)} caracteres; encurte o texto.", file=sys.stderr)

    if args.csv:
        with open(args.csv, "w", newline="", encoding="utf-8") as f:
            w = csv.writer(f)
            w.writerow(["id", "texto", "link"])
            w.writerows(linhas)
        print(f"CSV salvo em {args.csv}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
