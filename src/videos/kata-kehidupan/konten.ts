import type {Suasana} from './Pemandangan';

export type Baris = {
  teks: string;
  /** biasa: putih · tebal: putih tebal · miring: putih miring · emas: emas tebal · kecil: emas miring kecil */
  gaya?: 'biasa' | 'tebal' | 'miring' | 'emas' | 'kecil';
};

export type Konten = {
  /** Nama komposisi: huruf, angka, dan tanda hubung saja. */
  id: string;
  judul: string;
  suasana: Suasana;
  /** Tiap bagian muncul bergantian. Idealnya 3 bagian, paling banyak 9 baris. */
  bagian: Baris[][];
};

// Untuk membuat video baru, salin satu blok lalu ganti isinya.
export const KONTEN: Konten[] = [
  {
    id: 'Kata-DoaPenutupTahun',
    judul: 'Doa Penutup Tahun',
    suasana: 'senja',
    bagian: [
      [{teks: 'Ya Allah, terima kasih'}, {teks: 'untuk tahun yang telah lewat.', gaya: 'tebal'}],
      [{teks: 'Yang hilang, kuikhlaskan.'}, {teks: 'Yang salah, ampunilah.'}, {teks: 'Yang tertunda, kupercayakan.'}],
      [
        {teks: 'Engkau Maha Baik,', gaya: 'miring'},
        {teks: 'dan rencana-Mu lebih indah', gaya: 'emas'},
        {teks: 'dari semua inginku.', gaya: 'emas'},
        {teks: 'Aamiin.', gaya: 'kecil'},
      ],
    ],
  },
  {
    id: 'Kata-HatiYangLelah',
    judul: 'Untuk Hati yang Lelah',
    suasana: 'malam',
    bagian: [
      [{teks: 'Tidak apa-apa menangis,'}, {teks: 'asal jangan berhenti berdoa.', gaya: 'tebal'}],
      [{teks: 'Allah melihat sabarmu,'}, {teks: 'mendengar bisikmu,'}, {teks: 'dan tahu beratnya langkahmu.'}],
      [
        {teks: '“Sesungguhnya', gaya: 'emas'},
        {teks: 'bersama kesulitan', gaya: 'emas'},
        {teks: 'ada kemudahan.”', gaya: 'emas'},
        {teks: 'QS. Al-Insyirah: 6', gaya: 'kecil'},
      ],
    ],
  },
  {
    id: 'Kata-BelajarIkhlas',
    judul: 'Belajar Ikhlas',
    suasana: 'subuh',
    bagian: [
      [{teks: 'Yang ditakdirkan untukmu'}, {teks: 'tidak akan melewatkanmu.', gaya: 'tebal'}],
      [{teks: 'Yang melewatkanmu,'}, {teks: 'memang tidak pernah'}, {teks: 'ditakdirkan untukmu.'}],
      [
        {teks: 'Jadi, tenanglah.', gaya: 'miring'},
        {teks: 'Allah tidak pernah salah', gaya: 'emas'},
        {teks: 'menuliskan takdirmu.', gaya: 'emas'},
      ],
    ],
  },
];
