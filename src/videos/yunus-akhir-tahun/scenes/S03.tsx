import {AbsoluteFill, Easing, random, useCurrentFrame} from 'remotion';
import {Teks, WARNA, jalan} from '../../../bersama/gaya';
import {ADEGAN, KATA} from '../timeline';

const r = (f: number) => f - ADEGAN.S03.dari;
const akhir = r(ADEGAN.S03.sampai);
const CY = 760;

const lingkar = (radius: number, f: number, gerak: number) => {
  let d = '';
  for (let i = 0; i <= 120; i++) {
    const a = (i / 120) * Math.PI * 2;
    const q = radius + Math.sin(a * 9 + f / 9) * gerak;
    d += `${i ? 'L' : 'M'}${(540 + Math.cos(a) * q).toFixed(1)} ${(CY + Math.sin(a) * q).toFixed(1)} `;
  }
  return `${d}Z`;
};

/** Cahaya menyempit setiap kali satu kegelapan disebut. */
export const S03: React.FC = () => {
  const f = useCurrentFrame();
  const t = {malam: r(KATA.malam), laut: r(KATA.lautan), perut: r(KATA.perut)};
  const keluar = Easing.out(Easing.cubic);
  const cahaya =
    f < t.laut
      ? jalan(f, [0, 14], [0, 230], keluar)
      : f < t.perut
        ? jalan(f, [t.laut, t.laut + 12], [230, 130], keluar)
        : jalan(f, [t.perut, t.perut + 14], [130, 46], keluar);

  return (
    <AbsoluteFill style={{backgroundColor: WARNA.malam}}>
      <svg width={1080} height={1920}>
        <defs>
          <radialGradient id="redup">
            <stop offset="0" stopColor="#fff6dc" />
            <stop offset="1" stopColor="#f3dcae" />
          </radialGradient>
          <radialGradient id="pijar">
            <stop offset="0" stopColor="#f0c36a" stopOpacity={0.4} />
            <stop offset="1" stopColor="#f0c36a" stopOpacity={0} />
          </radialGradient>
        </defs>
        {Array.from({length: 110}, (_, i) => (
          <circle key={i} cx={random(`a${i}`) * 1080} cy={random(`b${i}`) * 1920} r={1 + random(`c${i}`) * 2.2} fill="#dfe8ff" opacity={0.2 + 0.5 * Math.abs(Math.sin(f / 20 + i))} />
        ))}
        {f >= t.laut && (
          <>
            <path d={lingkar(440, f, 9)} fill={WARNA.laut} />
            {[400, 355, 310].map((q, i) => (
              <path key={q} d={lingkar(q, (i % 2 ? -1 : 1) * f, 7)} fill="none" stroke="#2f7f8b" strokeWidth={4} opacity={0.65} />
            ))}
          </>
        )}
        {f >= t.perut && (
          <>
            <circle cx={540} cy={CY} r={280} fill={WARNA.perut} />
            {[242, 200, 158, 116].map((q) => (
              <ellipse key={q} cx={540} cy={CY} rx={q + Math.sin(f / 8) * 4} ry={q * 0.96} fill="none" stroke="#5a2b30" strokeWidth={7} opacity={0.6} />
            ))}
          </>
        )}
        <circle cx={540} cy={CY} r={cahaya * 1.9} fill="url(#pijar)" />
        <circle cx={540} cy={CY} r={cahaya} fill="url(#redup)" />
      </svg>
      <Teks mulai={t.malam} selesai={t.laut} atas={1290} ukuran={112}>Gelap malam.</Teks>
      <Teks mulai={t.laut} selesai={t.perut} atas={1290} ukuran={112}>Gelap lautan.</Teks>
      <Teks mulai={t.perut} selesai={akhir} atas={1290} ukuran={112}>Gelap perut ikan.</Teks>
    </AbsoluteFill>
  );
};
