"""Suara latar sintetis film Bukan Milik Kita: dengung terminal, gelang, pel, jangkrik. Tanpa musik."""
import json
import wave
from pathlib import Path

import numpy as np

SR = 24000
w = json.loads(Path("src/videos/bukan-milik-kita/waktu.json").read_text())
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


# Gelang bergemerincing, lalu diletakkan di meja.
for t0, v in ((0.5, 0.05), (m("b06") - 0.3, 0.04), (m("b09") + 0.4, 0.05), (m("b13") - 0.2, 0.035)):
    denting(t0, 3100, v)
    denting(t0 + 0.12, 3500, v * 0.6)
for k in range(3):
    desis(m("b02") + k * 1.4, m("b02") + k * 1.4 + 0.8, 0.013, 5)
kertas(di("b03", 0.5), 0.5, 0.1)
for k in range(4):
    kertas(di("b20", 0.7) + k * 0.4, 0.25, 0.08)

# Dengung ruang terminal, senyap saat ia menyadari Allah melihat.
dengung = saring(rng.standard_normal(len(T)), 90)
out += 0.075 * dengung * np.interp(T, [0, a("b03"), m("b04") - 0.4, m("b06") - 0.5, m("b06"), m("b08") - 0.6, m("b08") - 0.2, m("b09") - 0.5, m("b09"), a("b15"), a("b15") + 0.8, m("b20") - 0.5, m("b20"), a("b22") + 1, m("b23"), m("b25") - 0.4, m("b25"), AKHIR], [1, 1, 0, 0, 1, 1, 0, 0, 0.7, 0.4, 0, 0, 0.8, 0.5, 0.1, 0.1, 0.8, 0])

# Detak monitor rumah sakit yang pelan.
t = m("b23")
while t < a("b24") + 1.2:
    denting(t, 880, 0.012)
    t += 1.0

jang = np.sin(2 * np.pi * 4300 * T) * (np.sin(2 * np.pi * 26 * T) > 0) * (np.sin(2 * np.pi * 0.9 * T) > 0.1)
out += 0.006 * jang * np.interp(T, [0, m("b04") - 0.4, m("b04"), a("b05") + 0.5, a("b05") + 0.9, m("b16") - 0.4, m("b16"), a("b19") + 1.4, a("b19") + 1.8, AKHIR], [0, 0, 1, 1, 0, 0, 1, 1, 0, 0])
out[-SR:] *= np.linspace(1, 0, SR)

with wave.open("public/audio/bukan-milik-kita/suasana.wav", "wb") as f:
    f.setnchannels(1)
    f.setsampwidth(2)
    f.setframerate(SR)
    f.writeframes((np.clip(out, -0.9, 0.9) * 32767).astype("<i2").tobytes())
print("puncak", round(float(abs(out).max()), 2))
