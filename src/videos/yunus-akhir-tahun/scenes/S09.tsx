import {Teks, WARNA} from '../../../bersama/gaya';
import {ADEGAN, KATA, NARASI} from '../timeline';

const r = (f: number) => f - ADEGAN.S09.dari;
const pintu = r(KATA.pintu);

export const S09: React.FC = () => (
  <>
    <Teks mulai={r(NARASI.n12)} selesai={pintu} atas={340} ukuran={54} font="Poppins" tebal={400}>
      Malam ini,
    </Teks>
    <Teks mulai={r(KATA.akui)} selesai={pintu} atas={440} ukuran={112}>
      akui salahmu.
    </Teks>
    <Teks mulai={r(KATA.ampun)} selesai={pintu} atas={590} ukuran={112}>
      Mohon ampun.
    </Teks>
    <Teks mulai={pintu} selesai={r(ADEGAN.S09.sampai)} atas={410} ukuran={124} warna={WARNA.krem}>
      Pintu tobat masih terbuka.
    </Teks>
  </>
);
