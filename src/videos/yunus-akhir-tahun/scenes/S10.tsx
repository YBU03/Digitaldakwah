import {Ayat, DoaYunus} from '../../../bersama/Ayat';
import {Teks, WARNA} from '../../../bersama/gaya';
import {ADEGAN, NARASI} from '../timeline';

const mulai = NARASI.n13 - ADEGAN.S10.dari;
const akhir = ADEGAN.S10.sampai - ADEGAN.S10.dari;

/** Sengaja hening setelah narasi, supaya penonton ikut membaca doanya. */
export const S10: React.FC = () => (
  <>
    <Teks mulai={mulai} selesai={akhir} atas={290} ukuran={50} font="Poppins" tebal={400}>
      Bacalah doanya, pelan-pelan.
    </Teks>
    <Ayat mulai={mulai + 8} lama={70} selesai={akhir} atas={400} ukuran={100} warna={WARNA.krem}>
      <DoaYunus />
    </Ayat>
  </>
);
