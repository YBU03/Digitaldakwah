"""Buat efek suara sintetis untuk video panggilan-ibu (butuh numpy). Tanpa musik."""
import wave
import numpy as np

SR = 24000
N = SR * 60
rng = np.random.default_rng(7)
out = np.zeros(N)


def tambah(t, x):
    i = int(t * SR)
    x = x[: max(0, N - i)]
    out[i : i + len(x)] += x


def halus(x, k):
    return np.convolve(x, np.ones(k) / k, "same")


def getar(mulai, selesai, vol):
    # Pola sama dengan getar() di Ponsel.tsx: siklus 36 frame, denyut 0-11 dan 15-26.
    for k in range(int(mulai / 1.2), int(selesai / 1.2) + 1):
        for a, b in ((0, 11), (15, 26)):
            t0, t1 = k * 1.2 + a / 30, k * 1.2 + b / 30
            if t0 < mulai or t1 > selesai + 0.05:
                continue
            t = np.arange(int((t1 - t0) * SR)) / SR
            env = np.minimum(1, np.minimum(t, t[-1] - t) / 0.02)
            tambah(t0, vol * env * np.tanh(2 * np.sin(2 * np.pi * 165 * t)) * (0.8 + 0.2 * np.sin(2 * np.pi * 27 * t)))


getar(0, 5.0, 0.10)
getar(5.0, 8.9, 0.08)
getar(16.2, 20.2, 0.09)

# Ketukan saat ponsel diletakkan terbalik.
t = np.arange(int(0.25 * SR)) / SR
tambah(9.15, 0.5 * np.exp(-t * 28) * np.sin(2 * np.pi * 85 * t))

# Kembang api: waktu letusan sama dengan LETUS di S04.tsx.
for f in (527, 541, 556, 572, 585, 601, 618, 634):
    t = np.arange(int(1.4 * SR)) / SR
    tambah(f / 30, 0.75 * halus(rng.standard_normal(len(t)), 40) * np.exp(-t * 5))
    tambah(f / 30 + 0.12, 0.02 * rng.standard_normal(len(t)) * (rng.random(len(t)) > 0.985) * np.exp(-t * 2.5) * 6)

# Nada sambung 425 Hz, lalu klik saat diangkat.
for a, b in ((22.25, 23.25), (24.1, 24.75)):
    t = np.arange(int((b - a) * SR)) / SR
    tambah(a, 0.06 * np.minimum(1, np.minimum(t, t[-1] - t) / 0.02) * np.sin(2 * np.pi * 425 * t))
t = np.arange(int(0.03 * SR)) / SR
tambah(24.8, 0.15 * rng.standard_normal(len(t)) * np.exp(-t * 200))

# Ketikan, mengikuti KETIK di S08.tsx.
for a, b in ((42.0, 43.8), (44.23, 46.5), (46.97, 48.0)):
    x = a
    while x < b:
        t = np.arange(int(0.03 * SR)) / SR
        tambah(x, 0.05 * halus(rng.standard_normal(len(t)), 3) * np.exp(-t * 180))
        x += 0.085 + rng.random() * 0.05

# Desir ruangan sangat pelan supaya jeda tidak terasa seperti suara putus.
out += 0.02 * halus(rng.standard_normal(N), 30)
out[: SR // 20] *= np.linspace(0, 1, SR // 20)
out[-SR:] *= np.linspace(1, 0, SR)

with wave.open("public/audio/panggilan-ibu/suasana.wav", "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((np.clip(out, -0.95, 0.95) * 32767).astype("<i2").tobytes())
print("puncak", round(float(abs(out).max()), 2))
