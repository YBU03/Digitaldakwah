"""Suara latar sintetis film Berangkat Kerja: motor, hujan, ponsel, langkah, burung, jangkrik. Tanpa musik."""
import json
import wave
from pathlib import Path

import numpy as np

SR = 24000
w = json.loads(Path("src/videos/berangkat-kerja/waktu.json").read_text())
B = {b["id"]: b for b in w["baris"]}
AKHIR = w["durasi"] / 30
N = int(AKHIR * SR)
rng = np.random.default_rng(12)
T = np.arange(N) / SR


def m(i):
    return B[i]["dari"] / 30


def a(i):
    return (B[i]["dari"] + B[i]["lama"]) / 30


def saring(x, k):
    return np.convolve(x, np.ones(k) / k, "same")


out = 0.012 * saring(rng.standard_normal(N), 30)
putih = rng.standard_normal(N)
hujan = 0.05 * (putih - saring(putih, 12)) + 0.22 * saring(putih, 24)
titik = [(0, 0), (m("b08") - 0.6, 0), (m("b08") - 0.2, 1), (m("b09") - 0.4, 0.9), (m("b11") - 0.5, 0.6), (m("b14"), 0.45), (a("b22") + 1, 0.15), (m("b24") - 0.6, 0.05), (m("b24") - 0.4, 0), (AKHIR, 0)]
out += hujan * np.interp(T, *zip(*titik)) * 0.6

# Mesin motor: nada rendah dengan sedikit getaran.
fase = 2 * np.pi * np.cumsum(62 + 5 * np.sin(2 * np.pi * 0.23 * T)) / SR
mesin = saring(np.sign(np.sin(fase)) * 0.6 + np.sin(fase * 2) * 0.4, 16)
tingkat = np.zeros(N)
for dari, sampai in [(m("b07") - 0.35, m("b08") - 0.5), (m("b08") - 0.45, m("b09") - 0.35), (a("b11") + 0.07, m("b12") + 4.6), (m("b26") + 2.2, m("b27") - 0.3), (m("b28") - 0.45, m("b29") - 0.3)]:
    tingkat += np.clip(np.minimum(T - dari, sampai - T) * 4, 0, 1)
out += 0.045 * mesin * tingkat


def tambah(t, x):
    i = int(t * SR)
    x = x[: max(0, N - i)]
    out[i : i + len(x)] += x


def langkah(dari, sampai, jeda, vol=0.16):
    t = dari
    while t < sampai:
        x = np.arange(int(0.12 * SR)) / SR
        tambah(t, vol * (saring(rng.standard_normal(len(x)), 9) * 1.6 + 0.5 * np.sin(2 * np.pi * 95 * x)) * np.exp(-x * 45))
        t += jeda


def getar(t, lama=0.45, vol=0.07):
    x = np.arange(int(lama * SR)) / SR
    tambah(t, vol * np.sign(np.sin(2 * np.pi * 150 * x)) * (0.6 + 0.4 * np.sin(2 * np.pi * 27 * x)) * np.minimum(1, np.minimum(x, lama - x) * 60))


langkah(m("b04") - 0.2, m("b04") + 2.5, 0.54)
langkah(m("b23") - 0.4, m("b23") + 0.3, 0.2, 0.09)
for k in range(2):
    getar(m("b11") - 0.25 + k * 0.6)
# Bunyi "ting" orderan masuk dan tiba di tujuan.
for t0 in (m("b11") - 0.2, m("b12") + 4.0):
    for j, nada in enumerate((880, 1318)):
        x = np.arange(int(0.5 * SR)) / SR
        tambah(t0 + j * 0.13, 0.07 * np.sin(2 * np.pi * nada * x) * np.exp(-x * 9))
# Pintu terbuka.
x = np.arange(int(0.6 * SR)) / SR
tambah(a("b13") + 0.7, 0.03 * np.sin(2 * np.pi * (240 * x + 130 * x * x)) * np.sin(np.pi * x / 0.6) * (np.sin(2 * np.pi * 31 * x) > 0))

jang = np.sin(2 * np.pi * 4300 * T) * (np.sin(2 * np.pi * 26 * T) > 0) * (np.sin(2 * np.pi * 0.9 * T) > 0.1)
out += 0.007 * jang * np.interp(T, [0, m("b24") - 0.5, m("b24"), m("b26") - 0.8, m("b26") - 0.4, AKHIR], [0, 0, 1, 1, 0, 0])

t = 0.5
while t < AKHIR - 2:
    if t < a("b04") or t > m("b26"):
        for j in range(rng.integers(2, 5)):
            x = np.arange(int(0.09 * SR)) / SR
            f0 = 2900 + rng.random() * 900
            tambah(t + j * 0.14, 0.02 * np.sin(2 * np.pi * (f0 * x + 5200 * x * x)) * np.sin(np.pi * x / x[-1]) ** 2)
    t += 1.6 + rng.random() * 2.6
out[-SR:] *= np.linspace(1, 0, SR)

with wave.open("public/audio/berangkat-kerja/suasana.wav", "wb") as f:
    f.setnchannels(1)
    f.setsampwidth(2)
    f.setframerate(SR)
    f.writeframes((np.clip(out, -0.9, 0.9) * 32767).astype("<i2").tobytes())
print("puncak", round(float(abs(out).max()), 2))
