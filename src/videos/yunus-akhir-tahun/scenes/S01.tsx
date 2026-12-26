import {Teks} from '../../../bersama/gaya';
import {ADEGAN, KATA} from '../timeline';

const akhir = ADEGAN.S01.sampai - ADEGAN.S01.dari;

export const S01: React.FC = () => (
  <>
    <Teks mulai={-12} selesai={akhir} atas={400} ukuran={100}>
      Tahun ini hampir habis.
    </Teks>
    <Teks mulai={KATA.luka} selesai={akhir} atas={670} ukuran={52} font="Poppins" tebal={400}>
      Ada luka yang tidak pernah kamu ceritakan ke siapa pun?
    </Teks>
  </>
);
