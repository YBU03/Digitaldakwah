"""Efek suara sintetis untuk video sulaman (butuh numpy). Tanpa musik."""
import wave
import numpy as np

SR = 24000
N = SR * 25
rng = np.random.default_rng(3)
out = 0.012 * np.convolve(rng.standard_normal(N), np.ones(30) / 30, "same")


def tambah(t, x):
    i = int(t * SR)
    out[i : i + len(x)] += x[: max(0, N - i)]


def desir(dur, k, vol):
    n = int(dur * SR)
    return vol * np.convolve(rng.standard_normal(n), np.ones(k) / k, "same") * np.sin(np.linspace(0, np.pi, n)) ** 2


# Benang putus (frame 128).
t = np.arange(int(0.3 * SR)) / SR
tambah(128 / 30, 0.45 * np.exp(-t * 30) * np.sin(2 * np.pi * (900 * np.exp(-t * 14) + 120) * t) + 0.3 * rng.standard_normal(len(t)) * np.exp(-t * 90))
tambah(158 / 30, desir(1.6, 8, 0.05))  # benang naik
tambah(238 / 30, desir(1.5, 6, 0.09))  # benang ditarik pergi
tambah(396 / 30, desir(1.2, 20, 0.5))  # kain dibalik
t = np.arange(int(0.2 * SR)) / SR
tambah(433 / 30, 0.4 * np.exp(-t * 30) * np.sin(2 * np.pi * 110 * t))
# Tusukan jarum mengikuti sin(f / 4) di Sulaman.tsx.
x = 470 / 30
while x < 24:
    t = np.arange(int(0.05 * SR)) / SR
    tambah(x, 0.05 * rng.standard_normal(len(t)) * np.exp(-t * 120))
    x += 2 * np.pi * 4 / 30
out[-SR:] *= np.linspace(1, 0, SR)

with wave.open("public/audio/sulaman/suasana.wav", "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((np.clip(out, -0.95, 0.95) * 32767).astype("<i2").tobytes())
