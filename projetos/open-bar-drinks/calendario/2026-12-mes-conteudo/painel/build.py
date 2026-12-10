# Gera painel.html a partir do template + roteiros-gravacao.json (fonte única)
import json, pathlib
here = pathlib.Path(__file__).parent
data = json.loads((here.parent / 'roteiros-gravacao.json').read_text())
s = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
html = (here / 'painel.template.html').read_text().replace('/*__DATA__*/', s)
(here / 'painel.html').write_text(html)
print(len(html.encode()), 'bytes')
