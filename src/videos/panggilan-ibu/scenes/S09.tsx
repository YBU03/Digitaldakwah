import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {Teks, WARNA, jalan} from '../../../bersama/gaya';
import {LayarPanggilan, Ponsel, Tombol} from '../Ponsel';
import {ADEGAN, KATA, NARASI, relatif} from '../timeline';

const r = relatif('S09');
const akhir = r(ADEGAN.S09.sampai);

export const S09: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#1d3550,#6d5a63 50%,#d98f62)'}}>
      <Ponsel atas={640} skala={jalan(f, [0, akhir], [0.98, 1.05], Easing.linear)} layar="linear-gradient(170deg,#3c5480,#14203a)" cahaya="rgba(255,220,160,.35)">
        <LayarPanggilan status="Telepon sekarang?">
          <Tombol denyut besar={170} />
        </LayarPanggilan>
      </Ponsel>
      <Teks mulai={r(NARASI.n11)} selesai={akhir} atas={220} ukuran={58} font="Poppins" tebal={600}>Kalau ibumu masih ada,</Teks>
      <Teks mulai={r(KATA.telepon)} selesai={akhir} atas={315} ukuran={98} warna={WARNA.krem}>telepon malam ini.</Teks>
      <Teks mulai={r(KATA.jangan)} selesai={akhir} atas={465} ukuran={58} font="Poppins" tebal={600}>Jangan tunggu nanti.</Teks>
      <AbsoluteFill style={{background: '#070d1e', opacity: jalan(f, [0, 10], [1, 0]) + jalan(f, [akhir - 10, akhir], [0, 1])}} />
    </AbsoluteFill>
  );
};
