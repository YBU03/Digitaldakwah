import {Easing, useCurrentFrame} from 'remotion';
import {WARNA, jalan} from './gaya';

/** Teks Arab yang muncul dari kanan, searah bacaannya. */
export const Ayat: React.FC<{
  mulai: number;
  lama?: number;
  selesai?: number;
  atas: number;
  ukuran?: number;
  warna?: string;
  children: React.ReactNode;
}> = ({mulai, lama = 60, selesai, atas, ukuran = 98, warna = WARNA.emas, children}) => {
  const f = useCurrentFrame();
  const buka = jalan(f, [mulai, mulai + lama], [0, 115], Easing.inOut(Easing.quad));
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: 'absolute',
        top: atas,
        left: 80,
        right: 80,
        // Ruang ekstra supaya harakat teratas dan terbawah tidak terpotong mask.
        padding: '30px 0 60px',
        textAlign: 'center',
        fontFamily: 'Amiri Quran',
        fontSize: ukuran,
        lineHeight: 2.05,
        color: warna,
        textShadow: '0 2px 24px rgba(3,10,20,.6)',
        opacity: selesai === undefined ? 1 : jalan(f, [selesai - 8, selesai], [1, 0]),
        maskImage: `linear-gradient(to left, #000 ${buka - 15}%, transparent ${buka}%)`,
      }}
    >
      {children}
    </div>
  );
};

export const DoaYunus: React.FC = () => (
  <>
    لَآ إِلَٰهَ إِلَّآ أَنتَ سُبۡحَٰنَكَ
    <br />
    إِنِّي كُنتُ مِنَ ٱلظَّـٰلِمِينَ
  </>
);
