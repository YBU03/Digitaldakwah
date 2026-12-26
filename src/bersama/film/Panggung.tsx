import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Hujan, Sandal} from './Latar';
import type {Lengan} from './Orang';

/** Kamera: titik dunia (x, y) diletakkan di tengah layar bagian atas, dengan perbesaran z. */
export const Layar: React.FC<{x: number; y: number; z: number; warna?: string; hujan?: number; children: React.ReactNode}> = ({x, y, z, warna, hujan, children}) => {
  const f = useCurrentFrame();
  // Gerak tangan sangat halus supaya gambar terasa direkam, bukan ditempel.
  const gx = Math.sin(f / 47) * 3 + Math.sin(f / 19) * 1.2;
  const gy = Math.cos(f / 41) * 3;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(${540 - x * z + gx} ${850 - y * z + gy}) scale(${z})`}>{children}</g>
      </svg>
      {warna && <AbsoluteFill style={{background: warna, mixBlendMode: 'multiply'}} />}
      {hujan && <Hujan deras={hujan} />}
    </AbsoluteFill>
  );
};

export const JAJAR: [string, string][] = [['#3f6fa8', '#f4f0e4'], ['#c14b3a', '#f7d9b0'], ['#4f8f5f', '#e9e2c8'], ['#6b4a35', '#c99a62'], ['#d6a53d', '#3a2a20'], ['#5a5f78', '#dfe4f2']];

/** Deretan sandal di depan tangga. rapi: 0 berantakan, 1 lurus menghadap keluar. */
export const Deret: React.FC<{rapi?: (i: number) => number; y?: number; jumlah?: number; kosong?: number}> = ({rapi = () => 1, y = 1372, jumlah = 6, kosong}) => (
  <g>
    {JAJAR.slice(0, jumlah).map(([w, t], i) => {
      if (i === kosong) return null;
      const r = rapi(i);
      const acak = 1 - r;
      return <Sandal key={i} x={330 + i * 84 + acak * (i % 2 ? 26 : -22)} y={y + acak * ((i % 3) * 26 - 14)} s={0.27} warna={w} tali={t} putar={acak * [150, -70, 200, 95, -130, 60][i]} acak={acak} pisah={acak * 0.8} />;
    })}
  </g>
);

export const MENYUSUN = (f: number): [Lengan, Lengan] => [
  [16 + Math.sin(f / 9) * 9, -16 + Math.sin(f / 9) * 12],
  [16 + Math.cos(f / 11) * 9, -16 + Math.cos(f / 11) * 12],
];
