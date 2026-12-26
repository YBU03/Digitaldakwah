import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {Teks, WARNA, jalan} from '../../../bersama/gaya';
import {Foto, Ponsel} from '../Ponsel';
import {ADEGAN, NARASI, relatif} from '../timeline';

const r = relatif('S03');
const akhir = r(ADEGAN.S03.sampai);
const JARAK = 236;
const HARI = 24;

export const S03: React.FC = () => {
  const f = useCurrentFrame();
  // Digulir makin cepat ke hari-hari sebelumnya.
  const gulir = jalan(f, [20, akhir + 6], [0, (HARI - 5) * JARAK], Easing.in(Easing.quad));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 60%,#17324a,#070c18 70%)'}}>
      <Ponsel skala={jalan(f, [0, akhir], [1, 1.08], Easing.linear)} layar="#101a2a">
        {Array.from({length: HARI}, (_, i) => {
          const tgl = 31 - i;
          return (
            <div key={i} style={{position: 'absolute', left: 26, right: 26, bottom: 40 + i * JARAK - gulir}}>
              <div style={{textAlign: 'center', fontSize: 24, opacity: 0.55, marginBottom: 14}}>{tgl} Desember</div>
              <div style={{display: 'inline-block', background: '#24344d', borderRadius: '34px 34px 34px 8px', padding: '22px 30px', fontSize: 38}}>
                Sudah makan, Nak?
                <div style={{fontSize: 22, opacity: 0.55, textAlign: 'right'}}>19.0{(i * 7) % 10}</div>
              </div>
            </div>
          );
        })}
        <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 170, background: '#1a2840', display: 'flex', alignItems: 'flex-end', gap: 22, padding: '0 30px 20px', boxSizing: 'border-box'}}>
          <Foto ukuran={84} />
          <div style={{fontSize: 42, fontWeight: 600, paddingBottom: 12}}>Ibu</div>
        </div>
      </Ponsel>
      <Teks mulai={r(NARASI.n3)} selesai={r(NARASI.n4)} atas={225} ukuran={84}>Padahal setiap malam, Ibu hanya bertanya satu hal.</Teks>
      <Teks mulai={r(NARASI.n4)} selesai={akhir} atas={350} ukuran={90} warna={WARNA.emas}>“Sudah makan, Nak?”</Teks>
    </AbsoluteFill>
  );
};
