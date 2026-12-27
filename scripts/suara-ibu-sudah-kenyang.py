"""Suara latar sintetis film Ibu Sudah Kenyang: pena, masakan, air keran, sapu, kertas, jangkrik, burung. Tanpa musik."""
import json
import wave
from pathlib import Path

import numpy as np

SR = 24000
w = json.loads(Path("src/videos/ibu-sudah-kenyang/waktu.json").read_text())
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


pena(m("b03") + 0.8, m("b03") + 2.1, 0.05)
t5 = m("b05")
desis(t5 + 3.5, t5 + 4.63, 0.035, 5)
for k in range(2):
    kertas(t5 + 6.1 + k * 0.6, 0.4, 0.12)
desis(t5 + 7.3, t5 + 8.6, 0.02, 5)
for i, nada in ((0, 2100), (1, 2300), (2, 1950), (3, 2200)):
    denting(m("b07") + 0.4 + i * 0.6, nada)
desis(m("b10") - 0.4, m("b11") + 0.6, 0.022, 14)
desis(m("b11") + 0.6, a("b12") + 1, 0.011, 14)
for t0 in (m("b10") + 0.5, m("b10") + 2.2, m("b11") + 1.6, m("b11") + 4.2):
    denting(t0, 1900, 0.035)
desis(m("b14") - 0.4, m("b14") + 4.6, 0.03, 5)
kertas(m("b16") - 0.3)
for k in range(8):
    kertas(m("b18") - 0.2 + k * 0.337, 0.24, 0.12)
kertas(m("b19") - 0.25)
pena(m("b23") + 1.1, m("b23") + 2.2, 0.05)
for i in range(3):
    denting(m("b24") + 2.3 + i * 0.5, 2100 + i * 90, 0.035)

jang = np.sin(2 * np.pi * 4300 * T) * (np.sin(2 * np.pi * 26 * T) > 0) * (np.sin(2 * np.pi * 0.9 * T) > 0.1)
out += 0.006 * jang * np.interp(T, [0, t5 - 0.4, t5, t5 + 4.6, t5 + 4.8, t5 + 8.6, t5 + 8.8, m("b06") - 0.5, m("b06") - 0.4, m("b07") - 0.4, m("b07"), a("b12") + 1, a("b12") + 1.4, AKHIR], [0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0])

t = 0.6
while t < AKHIR - 2:
    if t < a("b04") or m("b06") < t < a("b06") or m("b13") < t < m("b15") or t > m("b22"):
        for j in range(rng.integers(2, 5)):
            x = np.arange(int(0.09 * SR)) / SR
            f0 = 2900 + rng.random() * 900
            tambah(t + j * 0.14, 0.016 * np.sin(2 * np.pi * (f0 * x + 5200 * x * x)) * np.sin(np.pi * x / x[-1]) ** 2)
    t += 1.6 + rng.random() * 2.6
out[-SR:] *= np.linspace(1, 0, SR)

with wave.open("public/audio/ibu-sudah-kenyang/suasana.wav", "wb") as f:
    f.setnchannels(1)
    f.setsampwidth(2)
    f.setframerate(SR)
    f.writeframes((np.clip(out, -0.9, 0.9) * 32767).astype("<i2").tobytes())
print("puncak", round(float(abs(out).max()), 2))
