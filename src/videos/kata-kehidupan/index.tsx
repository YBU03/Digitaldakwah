import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';
import {Pemandangan} from './Pemandangan';
import type {Baris, Konten} from './konten';

export const FPS = 30;
export const DURASI = 360;

const TANDA_TANGAN = 'SJ';
const PUTIH = '#fffaf0';
const EMAS = '#ffd884';
// Frame saat bagian 1, 2, dan 3 muncul. Sisa waktunya untuk membaca ulang.
const MUNCUL = [42, 96, 162, 216];

const GAYA: Record<NonNullable<Baris['gaya']>, React.CSSProperties> = {
  biasa: {color: PUTIH},
  tebal: {color: PUTIH, fontWeight: 600},
  miring: {color: PUTIH, fontStyle: 'italic'},
  emas: {color: EMAS, fontWeight: 600},
  kecil: {color: EMAS, fontStyle: 'italic', fontSize: 42, marginTop: 8},
};

const Muncul: React.FC<{mulai: number; children: React.ReactNode; style?: React.CSSProperties}> = ({mulai, children, style}) => {
  const f = useCurrentFrame();
  const p = jalan(f, [mulai, mulai + 20], [0, 1], Easing.out(Easing.cubic));
  return (
    <div style={{...style, opacity: p, transform: `translateY(${(1 - p) * 22}px)`, filter: `blur(${(1 - p) * 6}px)`}}>
      {children}
    </div>
  );
};

export const KataKehidupan: React.FC<{konten: Konten}> = ({konten}) => (
  <AbsoluteFill>
    <Pemandangan suasana={konten.suasana} />
    <AbsoluteFill
      style={{
        top: 175,
        left: 80,
        width: 920,
        height: 880,
        display: 'block',
        textAlign: 'center',
        fontFamily: 'Lora',
        fontSize: 52,
        lineHeight: 1.36,
        textShadow: '0 2px 5px rgba(8,8,24,.55), 0 0 26px rgba(8,8,24,.45)',
      }}
    >
      {/* Judul sudah terlihat di frame pertama, supaya sampul videonya tidak kosong. */}
      <Muncul mulai={-14} style={{color: EMAS, fontWeight: 600, fontSize: 70, lineHeight: 1.2}}>
        {konten.judul}
      </Muncul>
      {konten.bagian.map((baris, i) => (
        <Muncul key={i} mulai={MUNCUL[i]} style={{marginTop: 27}}>
          {baris.map((b) => (
            <div key={b.teks} style={GAYA[b.gaya ?? 'biasa']}>
              {b.teks}
            </div>
          ))}
        </Muncul>
      ))}
      <Muncul mulai={MUNCUL[3]} style={{fontFamily: 'Great Vibes', fontSize: 64, lineHeight: 1, color: EMAS, marginTop: 14}}>
        {TANDA_TANGAN}
      </Muncul>
    </AbsoluteFill>
  </AbsoluteFill>
);
