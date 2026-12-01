#!/usr/bin/env python3
"""Le o funil do Comercial (markdown) e gera os CSVs de respostas rapidas.

Entrada : arquivo .md do Comercial, onde cada mensagem tem um titulo "### ID · nome"
          (ou "####") seguido de um ou mais blocos ``` com o texto.
Saida   : respostas-rapidas.csv            -> mensagens de WhatsApp (W, Q, AG, FA, FP, F, OB)
          respostas-salvas-instagram.csv   -> mensagens do direct (D0-D6), para "respostas salvas" do Instagram
          Colunas: atalho, mensagem   (UTF-8 com BOM, abre certo no Excel/Google Planilhas)

Atalho  : "/" + ID em minusculas, sem acento (ex.: /w1, /ag3, /fp15).
          Se a mensagem tem variacoes (mais de um bloco), vira /d0a, /d0b, /fp7a, /fp7b...

Nao envia nada. Tambem lista as mensagens que ainda tem [PREENCHER]/[CONFIRMAR]
(essas NAO podem ser cadastradas antes do Henrique completar).

Uso: python3 gerar_respostas_rapidas.py <funil.md> <pasta_saida>
"""
import csv
import re
import sys
import unicodedata
from pathlib import Path

TITULO = re.compile(r"^#{3,4}\s+([A-Z]{1,3}\d{1,2})\s+·")
PENDENTE = re.compile(r"\[(PREENCHER|CONFIRMAR)")


def sem_acento(s: str) -> str:
    return "".join(c for c in unicodedata.normalize("NFKD", s) if not unicodedata.combining(c))


def extrair(md: str) -> list[tuple[str, list[str]]]:
    itens, atual, dentro, buf = [], None, False, []
    for linha in md.splitlines():
        if not dentro:
            m = TITULO.match(linha)
            if m:
                atual = (m.group(1), [])
                itens.append(atual)
                continue
            if linha.startswith("## "):  # nova secao: para de associar blocos ao ultimo ID
                atual = None
                continue
        if linha.strip().startswith("```"):
            if dentro:
                if atual is not None:
                    atual[1].append("\n".join(buf).strip())
                dentro, buf = False, []
            else:
                dentro, buf = True, []
            continue
        if dentro:
            buf.append(linha)
    return [(i, blocos) for i, blocos in itens if blocos]


def main() -> int:
    if len(sys.argv) != 3:
        print(__doc__)
        return 2
    md = Path(sys.argv[1]).read_text(encoding="utf-8")
    saida = Path(sys.argv[2])
    whats, insta, pendentes = [], [], []
    for ident, blocos in extrair(md):
        for n, texto in enumerate(blocos):
            sufixo = "abcdefghij"[n] if len(blocos) > 1 else ""
            atalho = "/" + sem_acento(ident).lower() + sufixo
            (insta if ident.startswith("D") else whats).append((atalho, texto))
            if PENDENTE.search(texto):
                pendentes.append(atalho)
    atalhos = [a for a, _ in whats + insta]
    assert len(atalhos) == len(set(atalhos)), "atalho duplicado"
    for nome, linhas in (("respostas-rapidas.csv", whats), ("respostas-salvas-instagram.csv", insta)):
        with open(saida / nome, "w", newline="", encoding="utf-8-sig") as f:
            w = csv.writer(f, quoting=csv.QUOTE_ALL)
            w.writerow(["atalho", "mensagem"])
            w.writerows(linhas)
        print(f"{nome}: {len(linhas)} mensagens")
    print(f"Com [PREENCHER]/[CONFIRMAR] (nao cadastrar ainda): {', '.join(pendentes) or 'nenhuma'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
