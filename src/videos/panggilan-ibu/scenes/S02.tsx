import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {Teks, jalan} from '../../../bersama/gaya';
import {LayarPanggilan, Ponsel, Tombol, getar} from '../Ponsel';
import {ADEGAN, KATA, NARASI, relatif} from '../timeline';

const r = relatif('S02');
const akhir = r(ADEGAN.S02.sampai);

export const S02: React.FC = () => {
  const f = useCurrentFrame();
  const g = getar(f + ADEGAN.S02.dari);
  const balik = jalan(f, [r(KATA.membalik) + 8, r(KATA.membalik) + 28], [0, 180], Easing.inOut(Easing.cubic));
  const terang = 1 - balik / 180;
  return (
    <AbsoluteFill style={{background: '#070c18'}}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 60%,#1b2c4d,#070c18 70%)', opacity: 0.35 + terang * 0.65}} />
      <Ponsel geser={g * 7} putar={g * 0.7} balik={balik} skala={1.04} layar="linear-gradient(170deg,#2b3f69,#0d1528)" cahaya={`rgba(110,160,255,${0.28 * terang})`}>
        <LayarPanggilan status="Panggilan masuk…">
          <Tombol tolak />
          <Tombol denyut />
        </LayarPanggilan>
      </Ponsel>
      <Teks mulai={r(NARASI.n2)} selesai={r(KATA.nanti)} atas={330} ukuran={104}>Raka melihatnya.</Teks>
      <Teks mulai={r(KATA.nanti)} selesai={r(KATA.membalik)} atas={330} ukuran={104}>“Nanti saja, Bu.”</Teks>
      <Teks mulai={r(KATA.membalik)} selesai={akhir} atas={280} ukuran={92}>Lalu ia membalik ponselnya.</Teks>
    </AbsoluteFill>
  );
};
