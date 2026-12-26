"""Suara latar sintetis film Tempat Kosong: getar ponsel, jangkrik, hujan, langkah, burung. Tanpa musik."""
import json
import wave
from pathlib import Path

import numpy as np

SR = 24000
w = json.loads(Path("src/videos/tempat-kosong/waktu.json").read_text())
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
titik = [(0, 0), (m("b15") - 0.6, 0), (m("b15") - 0.2, 0.9), (m("b16"), 0.6), (m("b21") - 0.4, 0.55), (m("b21") - 0.2, 0.2), (a("b26"), 0.15), (m("b27"), 0), (AKHIR, 0)]
out += hujan * np.interp(T, *zip(*titik)) * 0.6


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


def sandal(t, vol=0.12):
    x = np.arange(int(0.09 * SR)) / SR
    tambah(t, vol * saring(rng.standard_normal(len(x)), 5) * 2 * np.exp(-x * 60))


langkah(0.2, m("b02") + 0.3, 0.52, 0.1)
langkah(m("b15") - 0.4, m("b16") - 1.3, 0.283)
for k in range(5):
    getar(m("b02") + 1.27 + k * 0.433, 0.22)
for k in range(2):
    getar(m("b04") + 2.1 + k * 0.7)
p = (a("b06") + 16 / 30 - m("b06") + 8 / 30) / 3
for k in range(3):
    getar(m("b06") - 8 / 30 + k * p, 0.95)
for k in range(5):
    sandal(m("b07") + 0.4 + k * 1.1)
    sandal(m("b28") + 0.5 + k * 0.73)
sandal(m("b27") + 1.9, 0.2)

# Jangkrik malam.
jang = np.sin(2 * np.pi * 4300 * T) * (np.sin(2 * np.pi * 26 * T) > 0) * (np.sin(2 * np.pi * 0.9 * T) > 0.1)
out += 0.009 * jang * np.interp(T, [0, m("b12") - 0.6, m("b12"), m("b15") - 0.8, m("b15") - 0.4, AKHIR], [0, 0, 1, 1, 0, 0])

t = m("b07")
while t < AKHIR - 2:
    if t < a("b11") + 1 or t > m("b27"):
        for j in range(rng.integers(2, 5)):
            x = np.arange(int(0.09 * SR)) / SR
            f0 = 2900 + rng.random() * 900
            tambah(t + j * 0.14, 0.02 * np.sin(2 * np.pi * (f0 * x + 5200 * x * x)) * np.sin(np.pi * x / x[-1]) ** 2)
    t += 1.6 + rng.random() * 2.6
out[-SR:] *= np.linspace(1, 0, SR)

with wave.open("public/audio/tempat-kosong/suasana.wav", "wb") as f:
    f.setnchannels(1)
    f.setsampwidth(2)
    f.setframerate(SR)
    f.writeframes((np.clip(out, -0.9, 0.9) * 32767).astype("<i2").tobytes())
print("puncak", round(float(abs(out).max()), 2))
