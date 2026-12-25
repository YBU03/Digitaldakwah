import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT_ARAB, FONT_LATIN} from './fonts';

// Hanya untuk memastikan render, font Arab, dan arah teks kanan-ke-kiri berfungsi.
export const TesInstalasi: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0f3d33',
        color: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: 90,
      }}
    >
      <div style={{opacity}}>
        <div
          dir="rtl"
          lang="ar"
          style={{fontFamily: FONT_ARAB, fontSize: 96, lineHeight: 1.9}}
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </div>
        <div style={{fontFamily: FONT_LATIN, fontSize: 40, marginTop: 40}}>
          Dengan nama Allah Yang Maha Pengasih, Maha Penyayang
        </div>
      </div>
    </AbsoluteFill>
  );
};
