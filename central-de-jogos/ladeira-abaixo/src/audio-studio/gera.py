"""Gera tudo: SOM_TMP=/pasta python3 gera.py  -> public/som/*.mp3 e tabela.js. Requer numpy, scipy, imageio-ffmpeg."""
import json, os, subprocess, sys
import numpy as np
from dsp import TMP, SR
from musicas import S, PAD
q = os.path.dirname(os.path.abspath(__file__)); out = q + '/../../public/som'; os.makedirs(out, exist_ok=True)
ps = [subprocess.Popen([sys.executable, q + '/musicas.py', out, n], cwd=q) for n in S] + [subprocess.Popen([sys.executable, q + '/efeitos.py', out, TMP + 'tabela.json'], cwd=q)]
if any([p.wait() for p in ps]): sys.exit('falhou')
t = json.load(open(TMP + 'tabela.json')); t['musica'] = {n: np.load(f'{TMP}{n}.npy', mmap_mode='r').shape[1] / SR for n in S}; t['pad'] = PAD
import hashlib; t['v'] = hashlib.md5(b''.join(open(f'{out}/{f}', 'rb').read() for f in sorted(os.listdir(out)) if f.endswith('.mp3'))).hexdigest()[:8]
open(q + '/tabela.js', 'w').write('// gerado por gera.py; não edite\nexport default ' + json.dumps(t, separators=(',', ':')) + ';\n')
