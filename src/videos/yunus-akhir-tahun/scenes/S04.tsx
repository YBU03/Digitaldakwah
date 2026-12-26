import {AbsoluteFill, Easing, random, useCurrentFrame} from 'remotion';
import {Teks, jalan} from '../../../bersama/gaya';
import {Ikan} from '../Laut';
import {ADEGAN, KATA, NARASI} from '../timeline';

const r = (f: number) => f - ADEGAN.S04.dari;
const akhir = r(ADEGAN.S04.sampai);

/** Kamera menjauh: betapa kecil dan sendirian di laut yang luas. */
export const S04: React.FC = () => {
  const f = useCurrentFrame();
  const skala = jalan(f, [0, 110], [1.5, 0.3], Easing.out(Easing.cubic));
  const turun = jalan(f, [r(KATA.kecuali) - 4, r(KATA.kecuali) + 26], [0, 1], Easing.out(Easing.quad));
  const gelap = jalan(f, [0, 12], [1, 0]) + jalan(f, [akhir - 10, akhir], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <defs>
          <linearGradient id="dl-air" x1={0} y1={0} x2={0} y2={1}>
            <stop offset="0" stopColor="#0f4152" />
            <stop offset="0.55" stopColor="#092c3a" />
            <stop offset="1" stopColor="#041118" />
          </linearGradient>
          <linearGradient id="dl-sinar" x1={0} y1={0} x2={0} y2={1}>
            <stop offset="0" stopColor="#ffe7b0" stopOpacity={0.6} />
            <stop offset="1" stopColor="#ffe7b0" stopOpacity={0} />
          </linearGradient>
          <radialGradient id="dl-titik">
            <stop offset="0" stopColor="#ffdf9a" stopOpacity={0.9} />
            <stop offset="1" stopColor="#f0a94a" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#dl-air)" />
        <g opacity={turun}>
          <polygon points="470,-20 610,-20 820,1500 260,1500" fill="url(#dl-sinar)" opacity={0.55} />
          <polygon points="510,-20 570,-20 660,1400 420,1400" fill="url(#dl-sinar)" />
        </g>
        {Array.from({length: 60}, (_, i) => (
          <circle key={i} cx={random(`l${i}`) * 1080 + Math.sin(f / 22 + i) * 8} cy={(random(`m${i}`) * 1920 - f * (0.6 + random(`o${i}`)) + 1920) % 1920} r={1 + random(`q${i}`) * 3} fill="#bfe4e6" opacity={0.25} />
        ))}
        <g transform={`translate(540 ${1150 + Math.sin(f / 18) * 10}) scale(${skala})`}>
          <Ikan ekor={Math.sin(f / 10) * 9} />
          <circle cx={60} cy={10} r={130 + turun * 90} fill="url(#dl-titik)" />
          <circle cx={60} cy={10} r={20} fill="#fff3d0" />
        </g>
        <rect width={1080} height={1920} fill="#04141c" opacity={gelap} />
      </svg>
      <Teks mulai={r(NARASI.n4)} selesai={r(KATA.kecuali)} atas={400} ukuran={76}>
        Tidak ada yang bisa menolong.
      </Teks>
      <Teks mulai={r(KATA.mendengar)} selesai={r(KATA.kecuali)} atas={610} ukuran={76}>
        Tidak ada yang mendengar.
      </Teks>
      <Teks mulai={r(KATA.kecuali)} selesai={akhir - 2} atas={480} ukuran={128}>
        Kecuali Allah.
      </Teks>
    </AbsoluteFill>
  );
};
