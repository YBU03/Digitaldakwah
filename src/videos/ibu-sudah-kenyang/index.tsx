import {Film, type Ketukan} from '../../bersama/film/Film';
import {Adegan} from './Adegan';
import * as waktu from './waktu';

const KETUKAN: Ketukan = {
  b05: [['Jam empat pagi, aku sudah bangun.', 0], ['Memasak.', 107], ['Mencuci.', 141], ['Menyapu.', 183], ['Menyetrika.', 220], ['Jam sebelas malam, baru bisa duduk.', 262]],
};

export const IbuSudahKenyang: React.FC = () => (
  <Film audio="ibu-sudah-kenyang" judul="Ibu Sudah Kenyang" sub="untuk semua ibu di rumah" ayat="… Sesungguhnya Aku tidak menyia-nyiakan amal orang yang beramal di antara kamu, baik laki-laki maupun perempuan …" sumber="QS. Ali 'Imran: 195" waktu={waktu} ketukan={KETUKAN}>
    <Adegan />
  </Film>
);
