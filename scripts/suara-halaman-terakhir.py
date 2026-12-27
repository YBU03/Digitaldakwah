"""Suara latar sintetis film Halaman Terakhir: jam, pena, kertas, kembang api, jangkrik, burung. Tanpa musik."""
import json
import wave
from pathlib import Path

import numpy as np

SR = 24000
w = json.loads(Path("src/videos/halaman-terakhir/waktu.json").read_text())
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


def ledak(t, vol):
    x = np.arange(int(1.4 * SR)) / SR
    n = rng.standard_normal(len(x))
    tambah(t, vol * (saring(n, 60) * 5 * np.exp(-x * 7) + 0.18 * (n - saring(n, 9)) * (rng.random(len(x)) > 0.985) * 5 * np.exp(-x * 2.6)))


pena(0.1, 2.6)
pena(m("b02"), m("b04") - 0.4, 0.028)
pena(m("b16"), m("b17") - 0.4, 0.028)
pena(m("b19") - 0.9, m("b19") + 2.8, 0.025)
pena(m("b22") + 2, a("b23") - 0.7)
# Jam dinding: hanya saat rumah terasa sepi.
for dari, sampai in [(m("b06") - 0.4, a("b07") + 0.8), (m("b19"), a("b20"))]:
    t = dari
    while t < sampai:
        x = np.arange(int(0.05 * SR)) / SR
        tambah(t, 0.05 * np.sin(2 * np.pi * 1900 * x) * np.exp(-x * 130))
        t += 1.0
kertas(m("b10") - 0.1, 0.6, 0.22)
for dari, sampai in [(a("b12") + 0.2, m("b13")), (a("b14") + 0.33, m("b15")), (m("b18") - 0.47, m("b19") - 1.1)]:
    for q in range(3):
        kertas(dari + q * (sampai - dari) / 3)
kertas(a("b20") + 0.75, 0.8, 0.22)
# Kembang api: jauh saat di dalam rumah, dekat saat di luar.
for t0 in np.arange(m("b08"), m("b11") - 1, 2.8):
    ledak(t0 + rng.random(), 0.05)
for t0 in np.arange(m("b21") - 0.3, m("b21") + 2, 0.55):
    ledak(t0, 0.2)
for t0 in np.arange(m("b21") + 2.2, m("b22") - 1.2, 0.8):
    ledak(t0, 0.06)

jang = np.sin(2 * np.pi * 4300 * T) * (np.sin(2 * np.pi * 26 * T) > 0) * (np.sin(2 * np.pi * 0.9 * T) > 0.1)
out += 0.006 * jang * np.interp(T, [0, m("b08") - 0.5, m("b08"), m("b21") - 0.6, m("b21") - 0.3, AKHIR], [0, 0, 1, 1, 0, 0])

t = m("b02")
while t < AKHIR - 2:
    if t < a("b05") or t > m("b22"):
        for j in range(rng.integers(2, 5)):
            x = np.arange(int(0.09 * SR)) / SR
            f0 = 2900 + rng.random() * 900
            tambah(t + j * 0.14, 0.018 * np.sin(2 * np.pi * (f0 * x + 5200 * x * x)) * np.sin(np.pi * x / x[-1]) ** 2)
    t += 1.6 + rng.random() * 2.6
out[-SR:] *= np.linspace(1, 0, SR)

with wave.open("public/audio/halaman-terakhir/suasana.wav", "wb") as f:
    f.setnchannels(1)
    f.setsampwidth(2)
    f.setframerate(SR)
    f.writeframes((np.clip(out, -0.9, 0.9) * 32767).astype("<i2").tobytes())
print("puncak", round(float(abs(out).max()), 2))
