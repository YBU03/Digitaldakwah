import {random} from 'remotion';

export type Titik = [number, number];
export type Ubin = {pusat: Titik; bintang: Titik[]; inti: Titik[]; jenis: 'delapan' | 'empat'};

const JARAK = 270;
const SISI = JARAK / (1 + Math.SQRT2);
// Sudut kontak metode Hankin: menentukan runcingnya bintang.
const TETA = (67.5 * Math.PI) / 180;

/** Bintang dari titik tengah sisi segi-n, metode "polygons in contact" (Hankin). */
const bintang = (n: number, apotema: number, putar: number, [cx, cy]: Titik, skala = 1): Titik[] => {
  const tan = Math.tan(Math.PI / n);
  const lambda = (apotema * tan) / (Math.cos(TETA) + Math.sin(TETA) * tan);
  const rq = Math.hypot(apotema - lambda * Math.sin(TETA), lambda * Math.cos(TETA));
  return Array.from({length: n * 2}, (_, i) => {
    const a = putar + (i * Math.PI) / n;
    const r = (i % 2 ? rq : apotema) * skala;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });
};

// Ubin segi delapan dan bujur sangkar (4.8.8), dasar pola bintang delapan klasik.
export const UBIN: Ubin[] = [];
for (let i = -2; i <= 2; i++) {
  for (let j = -2; j <= 2; j++) {
    const p: Titik = [i * JARAK, j * JARAK];
    if (Math.hypot(...p) < 480) {
      UBIN.push({pusat: p, jenis: 'delapan', bintang: bintang(8, JARAK / 2, 0, p), inti: bintang(8, JARAK / 2, Math.PI / 8, p, 0.44)});
    }
    const q: Titik = [(i + 0.5) * JARAK, (j + 0.5) * JARAK];
    if (Math.hypot(...q) < 450) {
      UBIN.push({pusat: q, jenis: 'empat', bintang: bintang(4, SISI / 2, Math.PI / 4, q), inti: bintang(4, SISI / 2, 0, q, 0.5)});
    }
  }
}

export const keJalur = (t: Titik[]) => `M${t.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')}Z`;

/** Titik di sepanjang garis tertutup, u dari 0 sampai 1. */
export const sepanjang = (t: Titik[], u: number): Titik => {
  const tutup = [...t, t[0]];
  const pj = t.map((a, i) => Math.hypot(tutup[i + 1][0] - a[0], tutup[i + 1][1] - a[1]));
  let sisa = u * pj.reduce((s, x) => s + x, 0);
  for (let i = 0; i < pj.length; i++) {
    if (sisa <= pj[i]) {
      const k = sisa / pj[i];
      return [t[i][0] + (tutup[i + 1][0] - t[i][0]) * k, t[i][1] + (tutup[i + 1][1] - t[i][1]) * k];
    }
    sisa -= pj[i];
  }
  return t[0];
};

const lengkung = (t: Titik[]) => {
  let d = `M${t[0][0].toFixed(1)} ${t[0][1].toFixed(1)}`;
  for (let i = 1; i < t.length - 1; i++) {
    const mx = (t[i][0] + t[i + 1][0]) / 2;
    const my = (t[i][1] + t[i + 1][1]) / 2;
    d += ` Q${t[i][0].toFixed(1)} ${t[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  return d;
};

/** Sisi belakang: benang dari pola yang sama, tetapi kendur dan melenceng. */
export const KUSUT: {d: string; warna: number}[] = [
  ...UBIN.map(({bintang: b, jenis}, n) => {
    const m = jenis === 'delapan' ? 34 : 20;
    const titik = Array.from({length: m + 1}, (_, i): Titik => {
      const [x, y] = sepanjang(b, (i / m) * 0.985);
      const g = 44;
      return [x + (random(`x${n}-${i}`) - 0.5) * 2 * g, y + (random(`y${n}-${i}`) - 0.5) * 2 * g];
    });
    return {d: lengkung(titik), warna: n % 5};
  }),
  // Benang lompat: tarikan panjang antar motif, khas bagian belakang sulaman.
  ...Array.from({length: 26}, (_, n) => {
    const titik = Array.from({length: 6}, (_, i): Titik => {
      const a = random(`a${n}-${i}`) * Math.PI * 2;
      const r = Math.sqrt(random(`r${n}-${i}`)) * 400;
      return [Math.cos(a) * r, Math.sin(a) * r];
    });
    return {d: lengkung(titik), warna: (n * 3 + 1) % 5};
  }),
];
