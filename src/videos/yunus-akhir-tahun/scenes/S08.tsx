import {Teks} from '../../../bersama/gaya';
import {ADEGAN, KATA, NARASI} from '../timeline';

const r = (f: number) => f - ADEGAN.S08.dari;
const ayat = r(NARASI.n11) - 4;
const akhir = r(ADEGAN.S08.sampai);

export const S08: React.FC = () => (
  <>
    <Teks mulai={r(NARASI.n10)} selesai={r(KATA.kotor)} atas={380} ukuran={92}>
      Untuk kamu yang tahun ini menangis diam-diam.
    </Teks>
    <Teks mulai={r(KATA.kotor)} selesai={ayat} atas={380} ukuran={92}>
      Yang merasa terlalu kotor untuk kembali.
    </Teks>
    <Teks mulai={ayat + 4} selesai={akhir} atas={400} ukuran={104}>
      “Janganlah kamu berputus asa dari rahmat Allah.”
    </Teks>
    <Teks mulai={ayat + 14} selesai={akhir} atas={830} ukuran={36} font="Poppins" tebal={400}>
      QS. Az-Zumar: 53
    </Teks>
  </>
);
