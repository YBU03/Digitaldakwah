import {createContext} from 'react';

export const FPS = 30;
export type Tokoh = 'narator' | 'farhan' | 'salim' | 'hendra' | 'dimas' | 'aku' | 'arif' | 'rina' | 'naya' | 'bima' | 'ibu' | 'salsa' | 'hati' | 'petugas' | 'sari' | 'dani' | 'raka' | 'alya' | 'nisa' | 'tika' | 'karto' | 'ujang' | 'hana' | 'ratna' | 'yudi' | 'fikri' | 'nala' | 'darma' | 'jaka' | 'nenek' | 'lila' | 'batin' | 'dinda' | 'vio' | 'mama' | 'kakak';
/** Tokoh yang punya wujud di layar ('narator', 'aku', 'hati', 'batin', dan 'petugas' hanya suara). */
export type Pemeran = Exclude<Tokoh, 'narator' | 'aku' | 'hati' | 'petugas' | 'batin'>;
export type Baris = {id: string; adegan: string; tokoh: Tokoh; teks: string; dari: number; lama: number; mulut: string};

type Naskah = {id: string; adegan: string; tokoh: string; teks: string}[];
type Data = {durasi: number; baris: {id: string; dari: number; lama: number; mulut: string}[]};

/** Gabungkan naskah.json dan waktu.json. Semua waktu adegan selalu ikut audio. */
export const buatWaktu = (naskah: Naskah, data: Data) => {
  const BARIS: Baris[] = naskah.map((b, i) => ({id: b.id, adegan: b.adegan, tokoh: b.tokoh as Tokoh, teks: b.teks, dari: data.baris[i].dari, lama: data.baris[i].lama, mulut: data.baris[i].mulut}));
  const urut = [...new Set(BARIS.map((b) => b.adegan))];
  // Adegan dimulai sedikit sebelum baris pertamanya.
  const mulai = urut.map((a, i) => (i === 0 ? 0 : BARIS.find((b) => b.adegan === a)!.dari - 14));
  const ADEGAN = urut.map((id, i) => ({id, dari: mulai[i], sampai: mulai[i + 1] ?? data.durasi}));
  return {DURASI: data.durasi, BARIS, ADEGAN, baris: (id: string) => BARIS.find((b) => b.id === id)!};
};

export const DialogContext = createContext<Baris[]>([]);

/** Bukaan mulut 0-9 untuk tokoh pada frame ini. */
export const bukaanMulut = (semua: Baris[], tokoh: Tokoh, f: number) => {
  const b = semua.find((x) => x.tokoh === tokoh && f >= x.dari && f < x.dari + x.lama);
  return b ? Number(b.mulut[f - b.dari] ?? 0) : 0;
};
