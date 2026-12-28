import {Film} from '../../bersama/film/Film';
import {Adegan} from './Adegan';
import * as waktu from './waktu';

export const IjazahDiLemari: React.FC = () => (
  <Film audio="ijazah-di-lemari" judul="Ijazah di Lemari" sub="untuk ibu yang merasa ilmunya berhenti" ayat="Maka barangsiapa mengerjakan kebaikan seberat zarah, niscaya dia akan melihat (balasan)nya" sumber="QS. Az-Zalzalah: 7" waktu={waktu}>
    <Adegan />
  </Film>
);
