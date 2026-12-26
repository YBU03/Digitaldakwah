# Digital Dakwah

Proyek [Remotion](https://remotion.dev) untuk video edukasi dakwah Islam.

```bash
npm install
npm run dev                                          # preview di browser
npm run render -- TesInstalasi out/tes-instalasi.mp4 # render MP4
npm run typecheck
```

- `src/videos/<nama-video>/`: kode tiap video
- `public/audio/<nama-video>/`: narasi tiap video
- `src/fonts.ts`: Amiri (Arab) dan Poppins (Latin)

## OpenMontage

[OpenMontage](https://github.com/calesthio/OpenMontage) (AGPL-3.0) dipasang terpisah di `openmontage/` dan tidak ikut di-commit:

```bash
./scripts/pasang-openmontage.sh
source openmontage/.venv/bin/activate
```

API key bersifat opsional dan diisi di `openmontage/.env`. Jangan pernah commit file itu.

## Video kata-kata kehidupan

Template 12 detik untuk doa, afirmasi, dan nasihat pendek. Untuk video baru, tambah satu blok di `src/videos/kata-kehidupan/konten.ts`, lalu:

```bash
npm run render -- Kata-BelajarIkhlas out/belajar-ikhlas.mp4 --muted
```

Pilihan `suasana`: `senja`, `malam`, `subuh`. Tanda tangan diatur lewat `TANDA_TANGAN` di `index.tsx`.
