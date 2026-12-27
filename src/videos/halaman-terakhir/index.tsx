import {Film} from '../../bersama/film/Film';
import {Adegan} from './Adegan';
import * as waktu from './waktu';

export const HalamanTerakhir: React.FC = () => (
  <Film audio="halaman-terakhir" judul="Halaman Terakhir" sub="kisah malam tahun baru" ayat="… hendaklah setiap orang memperhatikan apa yang telah diperbuatnya untuk hari esok (akhirat) …" sumber="QS. Al-Hasyr: 18" waktu={waktu}>
    <Adegan />
  </Film>
);
