import {Teks, WARNA} from '../../../bersama/gaya';
import {ADEGAN, KATA} from '../timeline';

const r = (f: number) => f - ADEGAN.S02.dari;

export const S02: React.FC = () => (
  <>
    <Teks mulai={3} selesai={r(KATA.ikan) - 2} atas={360} ukuran={92} warna={WARNA.emas}>
      Nabi Yunus ‘alaihissalam
    </Teks>
    <Teks mulai={42} selesai={r(KATA.ikan) - 2} atas={605} ukuran={52} font="Poppins" tebal={400}>
      pergi meninggalkan kaumnya dalam keadaan marah.
    </Teks>
    <Teks mulai={r(KATA.ikan)} selesai={r(ADEGAN.S02.sampai) - 2} atas={430} ukuran={92}>
      Seekor ikan besar menelannya.
    </Teks>
  </>
);
