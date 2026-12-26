import {Teks, WARNA} from '../../../bersama/gaya';

// Ganti dengan nama channel atau logo yang sebenarnya.
const NAMA_CHANNEL = 'Digital Dakwah';

export const S11: React.FC = () => (
  <>
    <Teks mulai={0} atas={430} ukuran={116} warna={WARNA.krem}>
      {NAMA_CHANNEL}
    </Teks>
    <Teks mulai={6} atas={610} ukuran={50} font="Poppins" tebal={400}>
      Bagikan kepada yang sedang butuh harapan.
    </Teks>
  </>
);
