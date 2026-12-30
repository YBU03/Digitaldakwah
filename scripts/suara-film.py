"""Buat suara tiap baris naskah, lalu hitung waktunya.

Pakai: python scripts/suara-film.py sandal-subuh   (butuh edge-tts, numpy, ffmpeg)
Baca src/videos/<nama>/naskah.json; tulis public/audio/<nama>/*.wav dan waktu.json.
"""
import asyncio
import json
import os
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import edge_tts
import edge_tts.communicate as komunikasi
import numpy as np

if os.environ.get("SSL_CERT_FILE"):
    komunikasi.SSL_CTX.load_verify_locations(os.environ["SSL_CERT_FILE"])

FPS = 30
SR = 48000
PRIA, WANITA = "id-ID-ArdiNeural", "id-ID-GadisNeural"
# suara, kecepatan, nada, k (k < 1: suara lebih berat dan tua; k > 1: lebih muda)
TOKOH = {
    "narator": (WANITA, "-6%", "-6Hz", 0.97),
    "farhan": (PRIA, "-2%", "+4Hz", 1.05),
    "salim": (PRIA, "-14%", "-8Hz", 0.87),
    "hendra": (PRIA, "+2%", "-2Hz", 0.95),
    "aku": (PRIA, "-5%", "-2Hz", 0.98),
    "arif": (PRIA, "-3%", "-2Hz", 0.98),
    "rina": (WANITA, "-6%", "-4Hz", 0.98),
    "naya": (WANITA, "+4%", "+16Hz", 1.22),
    "bima": (PRIA, "-3%", "+3Hz", 1.03),
    "ibu": (WANITA, "-13%", "-9Hz", 0.93),
    "salsa": (WANITA, "+3%", "+15Hz", 1.2),
    "hati": (WANITA, "-8%", "-4Hz", 0.97),
    "sari": (WANITA, "-6%", "-3Hz", 0.97),
    "dani": (PRIA, "-3%", "-3Hz", 0.96),
    "raka": (WANITA, "+2%", "+12Hz", 1.17),
    "petugas": (PRIA, "+3%", "+2Hz", 1.04),
    "nisa": (WANITA, "-6%", "-3Hz", 0.98),
    "tika": (WANITA, "+3%", "+5Hz", 1.06),
    "karto": (PRIA, "-10%", "-6Hz", 0.9),
    "ujang": (WANITA, "-4%", "+9Hz", 1.13),
    "hana": (WANITA, "+4%", "+16Hz", 1.23),
    "ratna": (WANITA, "-7%", "-4Hz", 0.97),
    "yudi": (PRIA, "-4%", "-1Hz", 0.99),
    "fikri": (WANITA, "+2%", "+12Hz", 1.17),
    "darma": (PRIA, "-5%", "-2Hz", 0.98),
    "jaka": (PRIA, "+1%", "-7Hz", 0.91),
    "nenek": (WANITA, "-15%", "-10Hz", 0.9),
    "lila": (WANITA, "-1%", "+15Hz", 1.2),
    "batin": (WANITA, "-5%", "+1Hz", 1.01),
    "dinda": (WANITA, "-3%", "+2Hz", 1.02),
    "vio": (WANITA, "+5%", "+8Hz", 1.09),
    "mama": (WANITA, "-11%", "-8Hz", 0.93),
    "kakak": (WANITA, "-2%", "-5Hz", 0.96),
    "dimas": (WANITA, "+4%", "+14Hz", 1.2),
}
# Ejaan khusus untuk pelafalan. Teks di layar tidak berubah.
UCAPAN = {"Allah": "Alloh", "-Mu": "mu", "-Nya": "nya", "-Ku": "ku", "di-PHK": "di pe-ha-ka"}


async def buat(baris, tujuan, pagar):
    suara, laju, nada, k = TOKOH[baris["tokoh"]]
    teks = baris["teks"]
    for a, b in UCAPAN.items():
        teks = teks.replace(a, b)
    mp3 = Path(tempfile.gettempdir()) / f"{tujuan.stem}-{os.getpid()}.mp3"
    async with pagar:
        for coba in range(5):
            try:
                await edge_tts.Communicate(teks, suara, rate=laju, pitch=nada).save(str(mp3))
                break
            except Exception:
                if coba == 4:
                    raise
                await asyncio.sleep(2 + coba)
    saring = (
        f"asetrate={int(24000 * k)},aresample={SR},atempo={1 / k:.4f},"
        "silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.42:stop_threshold=-45dB,"
        f"loudnorm=I=-16:TP=-1.5,aresample={SR}"
    )
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(mp3), "-af", saring, "-ac", "1", "-c:a", "pcm_s16le", str(tujuan)], check=True)
    mp3.unlink()


def main():
    nama = sys.argv[1]
    dasar = Path("src/videos") / nama
    audio = Path("public/audio") / nama
    naskah = json.loads((dasar / "naskah.json").read_text())

    # Tanpa id: semua baris dibuat. Dengan id (misalnya b17): hanya baris itu.
    pilih = sys.argv[2:]

    async def semua():
        pagar = asyncio.Semaphore(2)
        await asyncio.gather(*(buat(b, audio / f"{b['id']}.wav", pagar) for b in naskah if not pilih or b["id"] in pilih))

    asyncio.run(semua())
    t, keluar = 1.6, []
    for b in naskah:
        with wave.open(str(audio / f"{b['id']}.wav")) as w:
            x = np.frombuffer(w.readframes(w.getnframes()), "<i2") / 32768
        n = SR // FPS
        rms = np.array([np.sqrt(np.mean(x[i : i + n] ** 2)) for i in range(0, len(x), n)])
        aktif = np.nonzero(rms > 0.01)[0]
        lama = int(aktif[-1]) + 1
        # Bukaan mulut per frame, 0 sampai 9.
        mulut = np.clip(rms[:lama] / max(rms.max(), 1e-6) * 12, 0, 9).astype(int)
        dari = round(t * FPS)
        keluar.append({"id": b["id"], "dari": dari, "lama": lama, "mulut": "".join(map(str, mulut))})
        t = (dari + lama) / FPS + b["jeda"]
    (dasar / "waktu.json").write_text(json.dumps({"durasi": round(t * FPS), "baris": keluar}, indent=1) + "\n")
    adegan = {}
    for b, w in zip(naskah, keluar):
        adegan.setdefault(b["adegan"], w["dari"])
        print(f"{w['dari'] / FPS:6.1f}s {w['lama'] / FPS:4.1f}s {b['adegan']:10} {b['tokoh']:8} {b['teks']}")
    print("durasi", round(t, 1), adegan)


main()
