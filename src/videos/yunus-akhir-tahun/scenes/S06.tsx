import {Ayat} from '../../../bersama/Ayat';
import {Teks, WARNA} from '../../../bersama/gaya';
import {ADEGAN, KATA, NARASI} from '../timeline';

const r = (f: number) => f - ADEGAN.S06.dari;
const akhir = r(ADEGAN.S06.sampai);
const firman = r(NARASI.n8);

export const S06: React.FC = () => (
  <>
    <Teks mulai={r(NARASI.n7)} selesai={firman} atas={430} ukuran={100}>
      Allah mengabulkan doanya,
    </Teks>
    <Teks mulai={r(KATA.menyelamatkan)} selesai={firman} atas={705} ukuran={56} font="Poppins" tebal={600}>
      dan menyelamatkannya dari kedukaan.
    </Teks>
    <Ayat mulai={firman} lama={45} selesai={akhir} atas={300} ukuran={92} warna={WARNA.krem}>
      وَكَذَٰلِكَ نُـۨجِي ٱلۡمُؤۡمِنِينَ
    </Ayat>
    <Teks mulai={r(KATA.demikianlah)} selesai={akhir} atas={610} ukuran={48} font="Poppins" tebal={600}>
      Demikianlah Kami menyelamatkan{' '}
      <span style={{whiteSpace: 'nowrap'}}>orang-orang yang beriman.</span>
    </Teks>
    <Teks mulai={r(KATA.demikianlah)} selesai={akhir} atas={790} ukuran={36} font="Poppins" tebal={400}>
      QS. Al-Anbiya: 88
    </Teks>
  </>
);
