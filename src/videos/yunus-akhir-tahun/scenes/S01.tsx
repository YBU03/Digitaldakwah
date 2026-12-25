import {Teks} from '../gaya';
import {ADEGAN, KATA} from '../timeline';

const akhir = ADEGAN.S01.sampai - ADEGAN.S01.dari;

export const S01: React.FC = () => (
  <>
    <Teks mulai={-12} selesai={akhir} atas={430} ukuran={100}>
      Tahun ini hampir habis.
    </Teks>
    <Teks mulai={KATA.sesali} selesai={akhir} atas={705} ukuran={56} font="Poppins" tebal={400}>
      Ada yang masih kamu sesali?
    </Teks>
  </>
);
