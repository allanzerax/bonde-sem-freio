# Estúdio de som
Trilhas e efeitos originais, sintetizados em Python e gravados em `public/som/`. A TV só toca os arquivos.

- `gera.py`: gera tudo e atualiza `tabela.js` (`pip install numpy scipy imageio-ffmpeg`; `python3 gera.py`, cerca de 20 s).
- `musicas.py`: composições e mixagem. `efeitos.py`: efeitos e camadas do carrinho. `instrumentos.py`, `dsp.py`: timbres e processamento.
- `analisa.py`: níveis e espectrogramas. `confere.js`: decodifica no Chromium e testa emenda, picos e o player.

As músicas são circulares (a cauda volta ao início) e têm 0,15 s de sobra em cada ponta, para o atraso do mp3 não criar emenda.
