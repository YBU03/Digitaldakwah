#!/usr/bin/env bash
# Pasang OpenMontage di folder openmontage/ (tidak ikut di-commit; lisensinya AGPL-3.0).
# Butuh: git, Python 3.10+, Node 22.23.4+, FFmpeg.
set -euo pipefail
cd "$(dirname "$0")/.."

VERSI=cdf36a075870201b164c1d865c00dbf7243c9ac0
DIR=openmontage

if [ ! -d "$DIR/.git" ]; then
  git init -q "$DIR"
  git -C "$DIR" remote add origin https://github.com/calesthio/OpenMontage
fi
if ! git -C "$DIR" rev-parse -q --verify HEAD >/dev/null; then
  GIT_LFS_SKIP_SMUDGE=1 git -C "$DIR" fetch -q --depth 1 origin "$VERSI"
  GIT_LFS_SKIP_SMUDGE=1 git -C "$DIR" checkout -q FETCH_HEAD
fi

cd "$DIR"
# Bagian Python dan Node tidak saling bergantung, jadi dipasang bersamaan.
(
  [ -x .venv/bin/python ] || python3 -m venv .venv
  .venv/bin/python -m pip install -q 'pip>=26.2.2'
  .venv/bin/python -m pip install -q -r requirements.txt piper-tts
) & py=$!
(cd remotion-composer && npm install --no-audit --no-fund) & js=$!
gagal=0
wait "$py" || gagal=1
wait "$js" || gagal=1
[ "$gagal" = 0 ] || { echo "Pemasangan gagal, lihat pesan di atas." >&2; exit 1; }

# Sesi cloud Claude Code sudah punya Chromium; tanpa ini Remotion mencoba mengunduhnya dan gagal.
if [ -e /opt/pw-browsers/chromium ] && [ ! -e remotion-composer/remotion.config.ts ]; then
  cat > remotion-composer/remotion.config.ts <<'TS'
import {Config} from '@remotion/cli/config';

Config.setBrowserExecutable('/opt/pw-browsers/chromium');
Config.setChromeMode('chrome-for-testing');
TS
fi

[ -e .env ] || cp .env.example .env
echo "OpenMontage siap di $DIR/. Aktifkan dengan: source $DIR/.venv/bin/activate"
