"""Suara latar sintetis film Foto Tanpa Ibu: jepretan kamera, ombak, jangkrik, burung. Tanpa musik."""
import json
import wave
from pathlib import Path

import numpy as np

SR = 24000
w = json.loads(Path("src/videos/foto-tanpa-ibu/waktu.json").read_text())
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

def tambah(t, x):
    i = int(t * SR)
    x = x[: max(0, N - i)]
    out[i : i + len(x)] += x


def kertas(t, lama=0.35, vol=0.16):
    x = np.arange(int(lama * SR)) / SR
    n = rng.standard_normal(len(x))
    tambah(t, vol * (n - saring(n, 7)) * np.sin(np.pi * x / lama) ** 1.5 * (0.6 + 0.4 * np.sin(2 * np.pi * 21 * x)))


def pena(dari, sampai, vol=0.035):
    t = dari
    while t < sampai:
        kertas(t, 0.09 + rng.random() * 0.12, vol)
        t += 0.17 + rng.random() * 0.1


def desis(dari, sampai, vol, k):
    """Bunyi berdesis yang panjang: masakan (k kecil) atau air keran (k besar)."""
    x = np.arange(int((sampai - dari) * SR)) / SR
    n = rng.standard_normal(len(x))
    tambah(dari, vol * (n - saring(n, k)) * np.clip(np.minimum(x, sampai - dari - x) * 8, 0, 1))


def denting(t, nada=2100, vol=0.05):
    x = np.arange(int(0.35 * SR)) / SR
    tambah(t, vol * (np.sin(2 * np.pi * nada * x) + 0.5 * np.sin(2 * np.pi * nada * 2.7 * x)) * np.exp(-x * 16))


def jepret(t, vol=0.16):
    """Bunyi rana kamera: dua klik pendek."""
    for dt, v in ((0, 1), (0.07, 0.7)):
        x = np.arange(int(0.05 * SR)) / SR
        tambah(t + dt, vol * v * rng.standard_normal(len(x)) * np.exp(-x * 110))


t3 = m("b03")
for dt in (0.0, 3.33, 6.07):
    jepret(t3 + dt)
for k in range(6):
    kertas(m("b04") + 3.9 + k * 0.5, 0.18, 0.05)
jepret(m("b09") + 2.05)
kertas(m("b11") + 4.5)
ketuk = a("b12")
while ketuk < m("b13") - 0.4:
    kertas(ketuk, 0.12, 0.06)
    ketuk += 0.17
jepret(a("b22") + 0.2)

# Ombak naik turun di adegan pantai.
om = saring(rng.standard_normal(len(T)), 40)
out += 0.11 * om * (0.55 + 0.45 * np.sin(2 * np.pi * T / 4.2)) * np.interp(T, [0, m("b08") - 0.5, m("b08"), a("b09") + 0.7, a("b09") + 1.2, AKHIR], [0, 0, 1, 1, 0, 0])

jang = np.sin(2 * np.pi * 4300 * T) * (np.sin(2 * np.pi * 26 * T) > 0) * (np.sin(2 * np.pi * 0.9 * T) > 0.1)
out += 0.006 * jang * np.interp(T, [0, m("b04") + 3.5, m("b04") + 3.9, m("b08") - 0.8, m("b08") - 0.4, m("b10") - 0.5, m("b10"), a("b10") + 1, a("b10") + 1.5, AKHIR], [0, 0, 1, 1, 0, 0, 1, 1, 0, 0])

t = 0.6
while t < AKHIR - 2:
    if t < m("b03") - 1 or m("b04") - 0.3 < t < m("b04") + 3.2 or t > m("b18"):
        for j in range(rng.integers(2, 5)):
            x = np.arange(int(0.09 * SR)) / SR
            f0 = 2900 + rng.random() * 900
            tambah(t + j * 0.14, 0.016 * np.sin(2 * np.pi * (f0 * x + 5200 * x * x)) * np.sin(np.pi * x / x[-1]) ** 2)
    t += 1.6 + rng.random() * 2.6
out[-SR:] *= np.linspace(1, 0, SR)

with wave.open("public/audio/foto-tanpa-ibu/suasana.wav", "wb") as f:
    f.setnchannels(1)
    f.setsampwidth(2)
    f.setframerate(SR)
    f.writeframes((np.clip(out, -0.9, 0.9) * 32767).astype("<i2").tobytes())
print("puncak", round(float(abs(out).max()), 2))
