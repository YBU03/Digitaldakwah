import {Ayat} from '../../../bersama/Ayat';
import {Teks} from '../../../bersama/gaya';
import {ADEGAN, KATA, NARASI, relatif} from '../timeline';

const r = relatif('S10');
const akhir = r(ADEGAN.S10.sampai);

/** Sengaja hening setelah narasi, supaya penonton ikut berdoa. */
export const S10: React.FC = () => (
  <>
    <Teks mulai={r(NARASI.n12)} selesai={akhir} atas={330} ukuran={84}>Kalau sudah tiada, kirimkan doa.</Teks>
    <Ayat mulai={r(KATA.kirimkan) - 14} lama={45} selesai={akhir} atas={590} ukuran={104}>
      رَبِّ ٱرۡحَمۡهُمَا
      <br />
      كَمَا رَبَّيَانِي صَغِيرًا
    </Ayat>
    <Teks mulai={r(KATA.kirimkan)} selesai={akhir} atas={1130} ukuran={46} font="Poppins" tebal={600}>
      Wahai Tuhanku! Sayangilah keduanya sebagaimana mereka berdua telah mendidik aku pada waktu kecil.
    </Teks>
    <Teks mulai={r(KATA.kirimkan)} selesai={akhir} atas={1395} ukuran={36} font="Poppins" tebal={400}>QS. Al-Isra: 24</Teks>
  </>
);
