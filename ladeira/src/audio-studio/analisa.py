"""Mede e desenha: python3 analisa.py saida.png nome1 nome2... (lê os .npy de $SOM_TMP)"""
import sys, matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from dsp import *
D = TMP; ns = sys.argv[2:]; fig, ax = plt.subplots(len(ns), 3, figsize=(20, 2.7 * len(ns)), squeeze=False, gridspec_kw=dict(width_ratios=[2, 2, 1]))
for i, n in enumerate(ns):
    x = np.load(D + n + '.npy').astype(float); m = x.mean(0); P = np.abs(np.fft.rfft(m)) ** 2; f = np.fft.rfftfreq(len(m), 1 / SR); B = [(30, 80), (80, 160), (160, 400), (400, 1000), (1000, 2000), (2000, 5000), (5000, 16000)]; e = [10 * np.log10(P[(f >= a) & (f < b)].sum() / P.sum()) for a, b in B]
    st = 3 * SR; l = [float(lufs(x[:, k:k + st])) for k in range(0, x.shape[1] - st, st)]; c = np.corrcoef(x)[0, 1]
    print(n, 'bandas dB', dict(zip(['30', '80', '160', '400', '1k', '2k', '5k+'], [float(round(v,1)) for v in e])), 'LUFS 3s min/max', round(min(l), 1), round(max(l), 1), 'corr', round(c, 2))
    ax[i][0].plot(np.arange(len(m)) / SR, m, lw=.2); ax[i][0].set_title(n); ax[i][1].specgram(m, NFFT=4096, Fs=SR, noverlap=2048, vmin=-130, vmax=-40); ax[i][1].set_ylim(0, 8000); seg = m[int(20 * SR) % len(m):][:int(4 * SR)]; ax[i][2].specgram(seg, NFFT=1024, Fs=SR, noverlap=800, vmin=-130, vmax=-40); ax[i][2].set_ylim(0, 5000)
plt.tight_layout(); plt.savefig(sys.argv[1], dpi=60)
