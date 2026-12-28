import {Film} from '../../bersama/film/Film';
import {Adegan} from './Adegan';
import * as waktu from './waktu';

export const FotoTanpaIbu: React.FC = () => (
  <Film audio="foto-tanpa-ibu" judul="Foto Tanpa Ibu" sub="untuk ibu yang selalu memotret" ayat="… Dan Dia bersama kamu di mana saja kamu berada. Dan Allah Maha Melihat apa yang kamu kerjakan" sumber="QS. Al-Hadid: 4" waktu={waktu}>
    <Adegan />
  </Film>
);
