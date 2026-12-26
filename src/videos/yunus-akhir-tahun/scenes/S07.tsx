import {Teks} from '../../../bersama/gaya';
import {ADEGAN, NARASI} from '../timeline';

export const S07: React.FC = () => (
  <Teks
    mulai={NARASI.n9 - ADEGAN.S07.dari}
    selesai={ADEGAN.S07.sampai - ADEGAN.S07.dari}
    atas={420}
    ukuran={120}
  >
    Harapan itu juga untukmu.
  </Teks>
);
