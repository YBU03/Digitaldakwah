import {Teks} from '../../../bersama/gaya';

// Ganti dengan nama channel atau logo yang sebenarnya.
const NAMA_CHANNEL = 'Digital Dakwah';

export const S11: React.FC = () => (
  <>
    <Teks mulai={-4} atas={620} ukuran={116}>{NAMA_CHANNEL}</Teks>
    <Teks mulai={0} atas={800} ukuran={50} font="Poppins" tebal={400}>Kirim ke saudaramu. Ingatkan mereka malam ini.</Teks>
    <Teks mulai={0} atas={1400} ukuran={32} font="Poppins" tebal={400}>Kisah ilustrasi</Teks>
  </>
);
