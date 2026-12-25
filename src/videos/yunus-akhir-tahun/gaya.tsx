import {Easing, interpolate, useCurrentFrame} from 'remotion';

export const WARNA = {
  krem: '#f6ead2',
  emas: '#f0c36a',
  malam: '#0d1a33',
  laut: '#0a3a47',
  perut: '#1c0e12',
};

export const jalan = (
  frame: number,
  input: number[],
  output: number[],
  easing = Easing.inOut(Easing.cubic),
) =>
  interpolate(frame, input, output, {
    easing,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/** Teks yang naik pelan saat muncul. `mulai`/`selesai` relatif terhadap adegan. */
export const Teks: React.FC<{
  mulai: number;
  selesai?: number;
  atas: number;
  ukuran?: number;
  warna?: string;
  font?: string;
  tebal?: number;
  children: React.ReactNode;
}> = ({
  mulai,
  selesai,
  atas,
  ukuran = 84,
  warna = WARNA.krem,
  font = 'Amiri',
  tebal = 700,
  children,
}) => {
  const f = useCurrentFrame();
  const masuk = jalan(f, [mulai, mulai + 12], [0, 1], Easing.out(Easing.cubic));
  const keluar =
    selesai === undefined ? 1 : jalan(f, [selesai - 8, selesai], [1, 0]);
  return (
    <div
      style={{
        position: 'absolute',
        top: atas,
        left: 90,
        right: 90,
        textAlign: 'center',
        textWrap: 'balance',
        fontFamily: font,
        fontWeight: tebal,
        fontSize: ukuran,
        lineHeight: 1.25,
        color: warna,
        opacity: masuk * keluar,
        transform: `translateY(${(1 - masuk) * 36}px)`,
        textShadow: '0 2px 28px rgba(3,10,20,.65)',
      }}
    >
      {children}
    </div>
  );
};
