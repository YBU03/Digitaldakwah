import {Film} from '../../bersama/film/Film';
import {Adegan} from './Adegan';
import * as waktu from './waktu';

export const MukenaIbu: React.FC = () => (
  <Film audio="mukena-ibu" judul="Mukena Ibu" sub="di antara antrean konser" ayat="… Adapun orang-orang yang beriman sangat besar cintanya kepada Allah …" sumber="QS. Al-Baqarah: 165" waktu={waktu}>
    <Adegan />
  </Film>
);
