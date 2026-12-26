import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {Teks, jalan} from '../../../bersama/gaya';
import {Ponsel} from '../Ponsel';
import {ADEGAN, KATA, NARASI, relatif} from '../timeline';

const r = relatif('S08');
const akhir = r(ADEGAN.S08.sampai);
// Tiap potongan diketik selama potongan itu diucapkan.
const KETIK: [string, number, number][] = [
  ['Ibu tidak marah, Nak. ', r(NARASI.n10), r(NARASI.n10) + 54],
  ['Ibu cuma mau dengar suaramu, ', r(KATA.ibuCuma), r(KATA.ibuCuma) + 68],
  ['sebelum tidur.', r(KATA.sebelumTidur), r(KATA.sebelumTidur) + 32],
];

export const S08: React.FC = () => {
  const f = useCurrentFrame();
  const isi = KETIK.map(([t, a, b]) => t.slice(0, Math.floor(jalan(f, [a, b], [0, t.length], Easing.linear)))).join('');
  const dekat = jalan(f, [r(NARASI.n10) - 22, r(NARASI.n10) + 10], [0, 1]);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 62%,#5a3828,#1a0f0d 70%)'}}>
      <Ponsel atas={590 - dekat * 220} skala={1 + dekat * 0.42} layar="#fbf4e6" cahaya="rgba(255,214,150,.28)">
        <div style={{position: 'absolute', inset: 0, color: '#33221a'}}>
          <div style={{padding: '96px 40px 22px', background: '#f0e2c8'}}>
            <div style={{fontSize: 26, opacity: 0.6}}>Kepada</div>
            <div style={{fontSize: 44, fontWeight: 600}}>Raka, anakku</div>
          </div>
          <div style={{margin: '34px 30px 0', background: '#fff', borderRadius: 34, padding: '34px 34px 40px', minHeight: 420, fontSize: 48, lineHeight: 1.4, boxShadow: '0 6px 24px rgba(80,50,20,.12)'}}>
            {isi}
            <span style={{display: 'inline-block', width: 5, height: 52, marginLeft: 4, verticalAlign: 'middle', background: '#cf6f5b', opacity: Math.floor(f / 15) % 2 ? 0 : 1}} />
          </div>
          <div style={{textAlign: 'center', fontSize: 28, marginTop: 26, color: '#b4533f', fontWeight: 600}}>Draf · belum terkirim</div>
        </div>
      </Ponsel>
      <Teks mulai={r(NARASI.n9)} selesai={r(NARASI.n10) - 14} atas={250} ukuran={88}>Di ponsel Ibu, ada satu pesan yang belum terkirim.</Teks>
      <AbsoluteFill style={{background: '#120a09', opacity: jalan(f, [0, 12], [1, 0]) + jalan(f, [akhir - 12, akhir], [0, 1])}} />
    </AbsoluteFill>
  );
};
