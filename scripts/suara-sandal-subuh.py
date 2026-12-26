"""Suara latar sintetis film Sandal Subuh: hujan, langkah, sandal, burung. Tanpa musik."""
import json
import wave
from pathlib import Path

import numpy as np

SR = 24000
D = Path("src/videos/sandal-subuh")
w = json.loads((D / "waktu.json").read_text())
B = {b["id"]: b for b in w["baris"]}
N = int(w["durasi"] / 30 * SR)
rng = np.random.default_rng(11)
T = np.arange(N) / SR


def m(i):
    return B[i]["dari"] / 30


def a(i):
    return (B[i]["dari"] + B[i]["lama"]) / 30


def saring(x, k):
    return np.convolve(x, np.ones(k) / k, "same")


putih = rng.standard_normal(N)
hujan = 0.05 * (putih - saring(putih, 12)) + 0.22 * saring(putih, 24)
# Volume hujan mengikuti adegan: (detik, tingkat).
titik = [(0, 0), (0.6, 1), (m("b03") - 0.6, 1), (m("b03") - 0.3, 0.28), (m("b04") - 0.6, 0.28), (m("b04") - 0.3, 0.8), (m("b07"), 0.5), (a("b16") + 1, 0.45), (m("b17"), 1),
         (m("b18"), 0.7), (m("b19") + 1.2, 0.5), (m("b19") + 1.8, 0), (w["durasi"] / 30, 0)]
out = hujan * np.interp(T, *zip(*titik)) * 0.6 + 0.012 * saring(rng.standard_normal(N), 30)


def tambah(t, x):
    i = int(t * SR)
    x = x[: max(0, N - i)]
    out[i : i + len(x)] += x


def langkah(dari, sampai, jeda, vol=0.16):
    t = dari
    while t < sampai:
        n = int(0.12 * SR)
        e = np.exp(-np.arange(n) / SR * 45)
        tambah(t, vol * (saring(rng.standard_normal(n), 9) * 1.6 + 0.5 * np.sin(2 * np.pi * 95 * np.arange(n) / SR)) * e)
        t += jeda


langkah(0.4, a("b02") - 1.4, 0.54)
langkah(m("b07") - 0.3, a("b07") - 1.0, 0.52)
langkah(m("b21") - 0.4, m("b21") + 0.8, 0.5)
langkah(m("b25") - 0.3, a("b25") - 0.7, 0.55)


def sandal(t, vol=0.13):
    n = int(0.09 * SR)
    tambah(t, vol * saring(rng.standard_normal(n), 5) * 2 * np.exp(-np.arange(n) / SR * 60))


for k in range(6):
    sandal(m("b08") - 0.9 + k * 1.13)
    sandal(m("b18") + 0.8 + k * 0.8)
for k in range(12):
    sandal(m("b19") - 0.2 + k * 0.36, 0.1)

# Burung pagi, jarang dan pelan.
t = m("b19") + 3
while t < w["durasi"] / 30 - 2:
    dalam = m("b25") - 0.5 < t < m("b29") - 0.5
    for j in range(rng.integers(2, 5)):
        n = int(0.09 * SR)
        x = np.arange(n) / SR
        f0 = 2900 + rng.random() * 900
        tambah(t + j * 0.14, (0.008 if dalam else 0.022) * np.sin(2 * np.pi * (f0 * x + 5200 * x * x)) * np.sin(np.pi * x / x[-1]) ** 2)
    t += 1.6 + rng.random() * 2.6
out[-SR:] *= np.linspace(1, 0, SR)

with wave.open("public/audio/sandal-subuh/suasana.wav", "wb") as f:
    f.setnchannels(1)
    f.setsampwidth(2)
    f.setframerate(SR)
    f.writeframes((np.clip(out, -0.9, 0.9) * 32767).astype("<i2").tobytes())
print("puncak", round(float(abs(out).max()), 2), "rms hujan", round(float(np.sqrt(np.mean(out[SR : 5 * SR] ** 2))), 3))
