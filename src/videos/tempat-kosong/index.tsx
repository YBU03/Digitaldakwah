import {Film} from '../../bersama/film/Film';
import {Adegan} from './Adegan';
import * as waktu from './waktu';

export const TempatKosong: React.FC = () => (
  <Film audio="tempat-kosong" judul="Tempat Kosong" sub="Farhan & Pak Salim · Episode 2" ayat="Maka ingatlah kepada-Ku, Aku pun akan ingat kepadamu." sumber="QS. Al-Baqarah: 152" waktu={waktu}>
    <Adegan />
  </Film>
);
