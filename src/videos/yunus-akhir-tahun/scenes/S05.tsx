import {Teks, WARNA} from '../gaya';
import {ADEGAN, KATA, NARASI} from '../timeline';

const r = (f: number) => f - ADEGAN.S05.dari;
const akhir = r(ADEGAN.S05.sampai);

export const S05: React.FC = () => (
  <>
    <Teks mulai={r(NARASI.n6)} selesai={akhir} atas={430} ukuran={100}>
      Allah mengabulkan doanya,
    </Teks>
    <Teks mulai={r(KATA.menyelamatkan)} selesai={akhir} atas={705} ukuran={60} font="Poppins" tebal={600}>
      dan menyelamatkannya.
    </Teks>
    <Teks mulai={r(NARASI.n6)} selesai={akhir} atas={330} ukuran={36} font="Poppins" tebal={400} warna={WARNA.emas}>
      QS. Al-Anbiya: 88
    </Teks>
  </>
);
