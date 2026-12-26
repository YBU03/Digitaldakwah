import {Film} from '../../bersama/film/Film';
import {Adegan} from './Adegan';
import * as waktu from './waktu';

export const SandalSubuh: React.FC = () => (
  <Film audio="sandal-subuh" judul="Sandal Subuh" sub="sebuah film pendek" ayat="Maka barangsiapa mengerjakan kebaikan seberat zarah, niscaya dia akan melihat (balasan)nya." sumber="QS. Az-Zalzalah: 7" waktu={waktu}>
    <Adegan />
  </Film>
);
