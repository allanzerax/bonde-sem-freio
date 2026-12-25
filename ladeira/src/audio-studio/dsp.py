"""Ferramentas de síntese, mixagem e masterização do Ladeira Abaixo (numpy/scipy)."""
import os, subprocess, tempfile, wave
import numpy as np
from scipy import signal
from scipy.ndimage import maximum_filter1d, uniform_filter1d
TMP = os.environ.get('SOM_TMP', tempfile.gettempdir()).rstrip('/') + '/'
SR = 44100; TAU = 2 * np.pi
rng = np.random.default_rng(27)
def T(d): return np.arange(int(d * SR)) / SR
def noise(n): return rng.standard_normal(n) * .35
def sos(x, kind, f, o=2, axis=-1): return signal.sosfilt(signal.butter(o, np.array(f) / (SR / 2), kind, output='sos'), x, axis=axis)
def lp(x, f, o=2): return sos(x, 'lowpass', f, o)
def hp(x, f, o=2): return sos(x, 'highpass', f, o)
def bp(x, a, b, o=1): return sos(x, 'bandpass', [a, b], o)
def res(x, f, q):  # ressonador de ganho 1 no pico
    b, a = signal.iirpeak(f, q, fs=SR); return signal.lfilter(b, a, x)
def peak(x, f, q, db):  # EQ paramétrico
    A = 10 ** (db / 40); w = TAU * f / SR; al = np.sin(w) / (2 * q); c = np.cos(w)
    b = np.array([1 + al * A, -2 * c, 1 - al * A]); a = np.array([1 + al / A, -2 * c, 1 - al / A]); return signal.lfilter(b / a[0], a / a[0], x, axis=-1)
def shelf(x, f, db, high=True):
    A = 10 ** (db / 40); w = TAU * f / SR; c = np.cos(w); al = np.sin(w) / 2 * np.sqrt(2); r = 2 * np.sqrt(A) * al; s = 1 if high else -1
    b = np.array([A * ((A + 1) + s * (A - 1) * c + r), -2 * s * A * ((A - 1) + s * (A + 1) * c), A * ((A + 1) + s * (A - 1) * c - r)])
    a = np.array([(A + 1) - s * (A - 1) * c + r, 2 * s * ((A - 1) - s * (A + 1) * c), (A + 1) - s * (A - 1) * c - r]); return signal.lfilter(b / a[0], a / a[0], x, axis=-1)
def ad(t, a, d): return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)
def fade(x, a=.002, r=.01):
    x = x.copy(); n = int(a * SR); m = int(r * SR)
    if n: x[..., :n] *= np.linspace(0, 1, n)
    if m: x[..., -m:] *= np.linspace(1, 0, m) ** 1.5
    return x
def glide(f): return TAU * np.cumsum(f) / SR  # fase a partir de frequência variável
def sat(x, k): return np.tanh(x * k) / np.tanh(k)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def swept_noise(d, f, bw=.5):  # ruído com banda móvel: blocos sobrepostos de FFT
    n = int(d * SR); x = noise(n + 4096); W = 1024; h = W // 4; w = np.hanning(W); y = np.zeros(n + 4096); fr = np.fft.rfftfreq(W, 1 / SR) + 1
    for i in range(0, n + 1024, h):
        c = f(min(i / SR, d)); y[i:i + W] += np.fft.irfft(np.fft.rfft(x[i:i + W] * w) * np.exp(-(np.log2(fr / c) / bw) ** 2)) * w
    return y[:n] / 1.5
def ir(d, bright=5200, pre=.012, seed=3):  # reverb: ruído decaindo, agudos morrem antes
    r = np.random.default_rng(seed); t = T(d); out = []
    for c in range(2):
        n = r.standard_normal(len(t)); y = lp(n, bright) * np.exp(-t / (d / 5.2)) * .5 + lp(n, bright * .3) * np.exp(-t / (d / 3.6)); y = hp(y, 220); e = np.zeros(len(t))
        for k in range(9): e[int((.007 + r.random() * .055) * SR)] += (r.random() - .5) * 9
        y = np.concatenate([np.zeros(int(pre * SR)), y + e]); out.append(y / np.sqrt(np.sum(y ** 2)))
    return np.array(out)
def rev(x, I):  # x mono ou estéreo -> estéreo
    x = np.atleast_2d(x); x = x if len(x) == 2 else np.repeat(x, 2, 0); return np.array([signal.fftconvolve(x[c], I[c]) for c in range(2)])
def pan(x, p): a = (p + 1) * np.pi / 4; return np.array([x * np.cos(a), x * np.sin(a)]) * 1.0
def kweight(x):
    b1 = [1.53512485958697, -2.69169618940638, 1.19839281085285]; a1 = [1, -1.69065929318241, .73248077421585]; b2 = [1., -2., 1.]; a2 = [1, -1.99004745483398, .99007225036621]
    y = signal.resample_poly(np.atleast_2d(x), 160, 147, axis=-1); return signal.lfilter(b2, a2, signal.lfilter(b1, a1, y, axis=-1), axis=-1)
def lufs(x):  # integrado com gates (BS.1770)
    y = kweight(x); W = int(.4 * 48000); h = W // 4; p = np.array([np.sum(np.mean(y[:, i:i + W] ** 2, 1)) for i in range(0, max(1, y.shape[1] - W), h)]) + 1e-12; L = -.691 + 10 * np.log10(p)
    p = p[L > -70]; g = -.691 + 10 * np.log10(p.mean()) - 10; p = p[-.691 + 10 * np.log10(p) > g]; return -.691 + 10 * np.log10(p.mean())
def comp(x, th=-18, ratio=2.5, atk=.012, rel=.16):  # cola do barramento
    e = np.sqrt(np.maximum(0, uniform_filter1d(np.mean(np.atleast_2d(x) ** 2, 0), int(atk * SR), mode='wrap')) + 1e-9); db = 20 * np.log10(e); g = np.minimum(0, (th - db) * (1 - 1 / ratio)); a = np.exp(-1 / (rel * SR)); g = -signal.lfilter([1 - a], [1, -a], -g); return x * 10 ** (g / 20)
def limit(x, ceil=.8, look=.004):
    n = int(look * SR) | 1; m = np.max(np.abs(np.atleast_2d(x)), 0); m = maximum_filter1d(m, n * 2 + 1, mode='wrap'); g = np.minimum(1, ceil / np.maximum(m, 1e-9)); g = uniform_filter1d(g, n, mode='wrap')
    return x * g
def wav(path, x):
    x = np.atleast_2d(x); d = (np.clip(x, -1, 1).T * 32767 + rng.random(x.T.shape) - .5).round().astype('<i2')
    with wave.open(path, 'wb') as w: w.setnchannels(x.shape[0]); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())
def mp3(path, x, kbps):
    import imageio_ffmpeg; f = tempfile.mktemp('.wav'); wav(f, x)
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), '-y', '-loglevel', 'error', '-i', f, '-map_metadata', '-1', '-codec:a', 'libmp3lame', '-abr', '1', '-b:a', f'{kbps}k', '-compression_level', '0', path], check=True); os.remove(f); return os.path.getsize(path)
