"""Suara latar sintetis film Mukena Ibu: riuh penonton, tetes air, kain, jangkrik. Tanpa musik dan tanpa lagu artis mana pun."""
import json
import wave
from pathlib import Path

import numpy as np

SR = 24000
w = json.loads(Path("src/videos/mukena-ibu/waktu.json").read_text())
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


def di(b, bagian):
    return m(b) + (a(b) - m(b)) * bagian


for k in range(8):
    kertas(di("b03", 0.3) + k * 0.26, 0.15, 0.06)
kertas(m("b07") + 0.9, 0.9, 0.12)
for t0 in (di("b13", 0.4), di("b13", 0.55), di("b13", 0.7), di("b13", 0.85), a("b13") + 0.2):
    kertas(t0, 0.3, 0.09)
kertas(a("b18") + 0.2, 0.4, 0.1)
for k in range(5):
    denting(m("b19") + 0.1 + k * 0.47, 1500 + (k % 3) * 160, 0.02)

# Riuh penonton: jauh di luar, naik saat pertunjukan dimulai, hilang saat berdoa.
riuh = saring(rng.standard_normal(len(T)), 26)
riuh -= saring(riuh, 160)
naik = np.interp(T, [0, m("b02") - 0.3, m("b02"), a("b02") + 0.6, a("b02") + 1, m("b08") - 0.5, m("b08"), m("b15") - 0.6, m("b15") + 0.3, di("b15", 0.6), m("b16"), a("b16") + 0.4, m("b17") - 0.2, m("b18") - 0.6, m("b18") - 0.2, a("b18") + 1, a("b18") + 1.5, m("b23") - 0.4, m("b23"), a("b23"), a("b23") + 0.6, AKHIR], [0, 0, 0.6, 0.6, 0, 0, 0.7, 0.7, 1.8, 1.4, 0.8, 0.6, 0.06, 0.06, 0.8, 0.8, 0, 0, 1.2, 1.2, 0, 0])
out += 0.075 * riuh * naik * (0.8 + 0.2 * np.sin(2 * np.pi * T / 3.1))

t = m("b04") - 0.2
while t < a("b06"):
    for j in range(rng.integers(2, 5)):
        x = np.arange(int(0.09 * SR)) / SR
        f0 = 2900 + rng.random() * 900
        tambah(t + j * 0.14, 0.016 * np.sin(2 * np.pi * (f0 * x + 5200 * x * x)) * np.sin(np.pi * x / x[-1]) ** 2)
    t += 1.6 + rng.random() * 2.6
jang = np.sin(2 * np.pi * 4300 * T) * (np.sin(2 * np.pi * 26 * T) > 0) * (np.sin(2 * np.pi * 0.9 * T) > 0.1)
out += 0.006 * jang * np.interp(T, [0, m("b19") - 0.5, m("b19"), a("b22") + 1.2, a("b22") + 1.6, AKHIR], [0, 0, 1, 1, 0, 0])
out[-SR:] *= np.linspace(1, 0, SR)

with wave.open("public/audio/mukena-ibu/suasana.wav", "wb") as f:
    f.setnchannels(1)
    f.setsampwidth(2)
    f.setframerate(SR)
    f.writeframes((np.clip(out, -0.9, 0.9) * 32767).astype("<i2").tobytes())
print("puncak", round(float(abs(out).max()), 2))
