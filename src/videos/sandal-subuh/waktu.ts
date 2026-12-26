import naskah from './naskah.json';
import data from './waktu.json';

export const FPS = 30;
export const DURASI = data.durasi;

export type Tokoh = 'narator' | 'farhan' | 'salim' | 'hendra';
export type Baris = {id: string; adegan: string; tokoh: Tokoh; teks: string; dari: number; lama: number; mulut: string};

export const BARIS: Baris[] = naskah.map((b, i) => ({
  id: b.id,
  adegan: b.adegan,
  tokoh: b.tokoh as Tokoh,
  teks: b.teks,
  dari: data.baris[i].dari,
  lama: data.baris[i].lama,
  mulut: data.baris[i].mulut,
}));

/** Adegan dimulai sedikit sebelum baris pertamanya. Waktunya selalu ikut audio. */
export const ADEGAN = (() => {
  const urut = [...new Set(BARIS.map((b) => b.adegan))];
  const mulai = urut.map((a, i) => (i === 0 ? 0 : BARIS.find((b) => b.adegan === a)!.dari - 14));
  return urut.map((id, i) => ({id, dari: mulai[i], sampai: mulai[i + 1] ?? DURASI}));
})();

export const baris = (id: string) => BARIS.find((b) => b.id === id)!;

/** Bukaan mulut 0-9 untuk tokoh pada frame ini. */
export const mulut = (tokoh: Tokoh, f: number) => {
  const b = BARIS.find((x) => x.tokoh === tokoh && f >= x.dari && f < x.dari + x.lama);
  return b ? Number(b.mulut[f - b.dari] ?? 0) : 0;
};
