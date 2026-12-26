import {Film} from '../../bersama/film/Film';
import {Adegan} from './Adegan';
import * as waktu from './waktu';

export const BerangkatKerja: React.FC = () => (
  <Film audio="berangkat-kerja" judul="Berangkat Kerja" sub="kisah in this economy" ayat="Maka sesungguhnya bersama kesulitan ada kemudahan." sumber="QS. Al-Insyirah: 5" waktu={waktu}>
    <Adegan />
  </Film>
);
