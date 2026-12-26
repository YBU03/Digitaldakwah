import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {Teks, WARNA, jalan} from '../../../bersama/gaya';
import {LayarPanggilan, Ponsel, Tombol} from '../Ponsel';
import {ADEGAN, KATA, NARASI, relatif} from '../timeline';

const r = relatif('S05');
const akhir = r(ADEGAN.S05.sampai);

export const S05: React.FC = () => {
  const f = useCurrentFrame();
  const diangkat = f >= r(KATA.mengangkat);
  const detik = Math.floor((f - r(KATA.mengangkat)) / 30);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#3b5872,#8d8f92 55%,#caa98b)'}}>
      <AbsoluteFill style={{background: 'linear-gradient(115deg,transparent 30%,rgba(255,236,200,.3) 31%,rgba(255,236,200,.3) 46%,transparent 47%,transparent 52%,rgba(255,236,200,.22) 53%,rgba(255,236,200,.22) 66%,transparent 67%)'}} />
      <Ponsel skala={jalan(f, [0, akhir], [1, 1.12], Easing.linear)} layar="linear-gradient(170deg,#30476f,#101a2e)" cahaya="rgba(20,30,50,.25)">
        <LayarPanggilan status={diangkat ? `00:0${detik}` : `Memanggil${'.'.repeat(1 + (Math.floor(f / 10) % 3))}`}>
          <Tombol tolak />
        </LayarPanggilan>
      </Ponsel>
      <Teks mulai={r(NARASI.n6)} selesai={r(KATA.mengangkat)} atas={280} ukuran={92}>Paginya, Raka menelepon balik.</Teks>
      <Teks mulai={r(KATA.mengangkat)} selesai={akhir} atas={250} ukuran={84}>Yang mengangkat,</Teks>
      <Teks mulai={r(KATA.bukanIbu)} selesai={akhir} atas={365} ukuran={128} warna={WARNA.krem}>bukan Ibu.</Teks>
      <AbsoluteFill style={{background: '#04060c', opacity: jalan(f, [akhir - 14, akhir], [0, 1])}} />
    </AbsoluteFill>
  );
};
