"""Suara latar sintetis film Ijazah di Lemari: burung, gorengan, ketikan, kertas, jangkrik. Tanpa musik."""
import json
import wave
from pathlib import Path

import numpy as np

SR = 24000
w = json.loads(Path("src/videos/ijazah-di-lemari/waktu.json").read_text())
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


def ketik(dari, sampai, vol=0.05):
    """Ketukan jari di layar ponsel."""
    t = dari
    while t < sampai:
        x = np.arange(int(0.03 * SR)) / SR
        tambah(t, vol * rng.standard_normal(len(x)) * np.exp(-x * 220))
        t += 0.07 + rng.random() * 0.07


def notif(t):
    denting(t, 1250, 0.03)
    denting(t + 0.09, 1680, 0.03)


kertas(m("b03") + 3.4, 0.7, 0.1)
notif(m("b04") + 0.1)
notif(m("b04") + 2.0)
desis(m("b09") + 3.4, m("b09") + 5.8, 0.032, 5)
desis(m("b09") + 5.8, a("b11") + 0.6, 0.008, 5)
for t0 in (1.4, 3.9, 4.7):
    pena(m("b10") + t0, m("b10") + t0 + 0.35, 0.03)
notif(m("b12") + 3.2)
ketik(m("b12") + 5.7, m("b12") + 7.1)
ketik(m("b12") + 7.8, m("b12") + 8.7, 0.035)
kertas(m("b17") + 2.0, 0.4, 0.1)
kertas(m("b18") - 0.6, 0.6, 0.12)
ketik(m("b24") - 0.2, a("b24") - 1.0)
notif(a("b24") - 0.7)
notif(a("b24") + 0.35)

jang = np.sin(2 * np.pi * 4300 * T) * (np.sin(2 * np.pi * 26 * T) > 0) * (np.sin(2 * np.pi * 0.9 * T) > 0.1)
out += 0.006 * jang * np.interp(T, [0, m("b12") - 0.5, m("b12"), a("b13") + 1, a("b13") + 1.5, m("b23") - 0.5, m("b23"), a("b24") + 1.2, a("b24") + 1.6, AKHIR], [0, 0, 1, 1, 0, 0, 1, 1, 0, 0])

t = 0.6
while t < AKHIR - 2:
    # Hening saat malam dan saat surat dibacakan.
    if not (m("b12") - 1 < t < m("b14") - 0.5 or m("b18") - 0.5 < t < m("b21") or m("b23") - 1 < t < a("b24") + 1.5):
        for j in range(rng.integers(2, 5)):
            x = np.arange(int(0.09 * SR)) / SR
            f0 = 2900 + rng.random() * 900
            tambah(t + j * 0.14, 0.016 * np.sin(2 * np.pi * (f0 * x + 5200 * x * x)) * np.sin(np.pi * x / x[-1]) ** 2)
    t += 1.6 + rng.random() * 2.6
out[-SR:] *= np.linspace(1, 0, SR)

with wave.open("public/audio/ijazah-di-lemari/suasana.wav", "wb") as f:
    f.setnchannels(1)
    f.setsampwidth(2)
    f.setframerate(SR)
    f.writeframes((np.clip(out, -0.9, 0.9) * 32767).astype("<i2").tobytes())
print("puncak", round(float(abs(out).max()), 2))
