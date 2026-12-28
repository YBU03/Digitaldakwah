import {Film} from '../../bersama/film/Film';
import {Adegan} from './Adegan';
import * as waktu from './waktu';

export const BukanMilikKita: React.FC = () => (
  <Film audio="bukan-milik-kita" judul="Bukan Milik Kita" sub="saat tidak ada yang melihat" ayat="… Barangsiapa bertakwa kepada Allah niscaya Dia akan membukakan jalan keluar baginya. Dan Dia memberinya rezeki dari arah yang tidak disangka-sangkanya …" sumber="QS. At-Talaq: 2-3" waktu={waktu}>
    <Adegan />
  </Film>
);
