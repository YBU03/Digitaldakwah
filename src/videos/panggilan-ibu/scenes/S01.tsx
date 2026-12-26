import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {Teks, WARNA, jalan} from '../../../bersama/gaya';
import {Foto, Ponsel, getar} from '../Ponsel';
import {ADEGAN, KATA} from '../timeline';

const akhir = ADEGAN.S01.sampai;

export const S01: React.FC = () => {
  const f = useCurrentFrame();
  const g = getar(f);
  const jumlah = Math.floor(jalan(f, [0, KATA.tujuhBelas + 34], [3, 17.01], Easing.linear));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 60%,#1b2c4d,#070c18 70%)'}}>
      <Ponsel geser={g * 9} putar={g * 0.9} skala={jalan(f, [0, akhir], [1, 1.07], Easing.linear)} layar="linear-gradient(170deg,#24365c,#0d1528)">
        <div style={{textAlign: 'center', paddingTop: 110}}>
          <div style={{fontSize: 34, opacity: 0.8}}>Kamis, 31 Desember</div>
          <div style={{fontSize: 150, fontWeight: 600, lineHeight: 1.1}}>23:41</div>
        </div>
        {[0, 1, 2].map((i) => {
          const n = jumlah - i;
          return (
            <div key={i} style={{position: 'absolute', left: 26, right: 26, top: 400 + i * 176 + (i === 0 ? Math.abs(g) * 4 : 0), height: 156, borderRadius: 36, background: 'rgba(255,255,255,.15)', display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', boxSizing: 'border-box', opacity: 1 - i * 0.25}}>
              <Foto ukuran={92} />
              <div>
                <div style={{fontSize: 38, fontWeight: 600}}>Ibu</div>
                <div style={{fontSize: 28, color: '#ff9d94'}}>Panggilan tak terjawab ({n})</div>
              </div>
            </div>
          );
        })}
      </Ponsel>
      <Teks mulai={-12} selesai={KATA.tujuhBelas} atas={300} ukuran={104}>Malam tahun baru.</Teks>
      <Teks mulai={KATA.tujuhBelas} selesai={akhir} atas={190} ukuran={104} warna={WARNA.emas}>
        {jumlah} panggilan tak terjawab.
      </Teks>
      <Teks mulai={KATA.semuanya} selesai={akhir} atas={455} ukuran={54} font="Poppins" tebal={600}>Semuanya dari Ibu.</Teks>
    </AbsoluteFill>
  );
};
