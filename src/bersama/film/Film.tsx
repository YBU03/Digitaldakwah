import {Audio} from '@remotion/media';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {jalan} from '../gaya';
import {type Baris, DialogContext, type Tokoh} from './waktu';

const NAMA: Record<Tokoh, [string, string] | null> = {
  narator: null,
  farhan: ['Farhan', '#8fd8d0'],
  salim: ['Pak Salim', '#f3cf8a'],
  hendra: ['Pak Hendra', '#b9c8ec'],
  dimas: ['Dimas', '#f6b27c'],
  aku: null,
  arif: ['Arif', '#ffc48a'],
  rina: ['Rina', '#f3b7c4'],
  naya: ['Naya', '#f7dc7e'],
  bima: ['Bima', '#a9cdf5'],
  ibu: ['Ibu', '#f6d3a6'],
  salsa: ['Salsa', '#f7b9b0'],
  hati: null,
  petugas: ['Petugas', '#cfd6dd'],
  sari: ['Sari', '#a9dfc4'],
  dani: ['Dani', '#f0b9a6'],
  raka: ['Raka', '#a9d0f5'],
  alya: ['Alya', '#f7dc7e'],
  nisa: ['Nisa', '#c3c6f2'],
  tika: ['Tika', '#f3b3c8'],
  karto: ['Pak Karto', '#e3cf9c'],
  ujang: ['Ujang', '#b9dd9a'],
  hana: ['Hana', '#f7c98e'],
  ratna: ['Ratna', '#eab3cb'],
  yudi: ['Yudi', '#a8d3dd'],
  fikri: ['Fikri', '#f3d27a'],
  nala: ['Nala', '#c9e3a8'],
  darma: ['Darma', '#f5bf85'],
  jaka: ['Pak Jaka', '#a9bfe6'],
  nenek: ['Nenek', '#d9c3ea'],
  lila: ['Lila', '#f6b7c6'],
  batin: null,
  dinda: ['Dinda', '#cdb8f5'],
  vio: ['Vio', '#a8e0d0'],
  mama: ['Ibu', '#f0cfa0'],
  kakak: ['Seorang penonton', '#f3b8a4'],
};

/** Pecah teks panjang menjadi potongan pendek; durasinya sebanding dengan jumlah huruf. */
const potongan = (teks: string, dari: number, lama: number) => {
  const bagian: string[] = [];
  for (const p of teks.match(/[^,.?!]+[,.?!]+\s*/g) ?? [teks]) {
    const akhir = bagian[bagian.length - 1];
    // Jangan menempelkan awal kalimat baru di ujung kalimat sebelumnya.
    const nyambung = akhir && (!/[.?!]\s*$/.test(akhir) || /[.?!]\s*$/.test(p));
    if (nyambung && (akhir + p).trim().length <= 46) bagian[bagian.length - 1] = akhir + p;
    else bagian.push(p);
  }
  let t = dari;
  return bagian.map((isi) => {
    const mulai = t;
    t += (isi.length / teks.length) * lama;
    return {isi: isi.trim().replace(/-/g, '\u2060-\u2060'), mulai, sampai: t};
  });
};

/** Potongan subtitle yang waktunya ditentukan sendiri: id baris ke [teks, frame sejak baris mulai]. */
export type Ketukan = Record<string, [string, number][]>;

const Takarir: React.FC<{semua: Baris[]; ketukan?: Ketukan}> = ({semua, ketukan}) => {
  const f = useCurrentFrame();
  const b = semua.find((x) => f >= x.dari - 2 && f < x.dari + x.lama + 8);
  if (!b) return null;
  const potong = ketukan?.[b.id]?.map(([isi, t]) => ({isi, mulai: b.dari + t})) ?? potongan(b.teks, b.dari, b.lama);
  const p = potong.filter((x) => f >= x.mulai - 2).pop() ?? potong[0];
  const nama = NAMA[b.tokoh];
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 1395, height: 240, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: 'Poppins', fontWeight: 600, color: '#fffaf0', textShadow: '0 3px 14px rgba(0,0,0,.85)', opacity: jalan(f, [p.mulai - 2, p.mulai + 3], [0, 1])}}>
      {nama && <div style={{fontSize: 34, color: nama[1], marginBottom: 6}}>{nama[0]}</div>}
      <div style={{fontSize: 54, lineHeight: 1.26, textWrap: 'balance'}}>{p.isi}</div>
    </div>
  );
};

const Judul: React.FC<{judul: string; sub: string}> = ({judul, sub}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 190, opacity: jalan(f, [70, 88], [1, 0]), fontFamily: 'Fraunces', color: '#fff6e2', textShadow: '0 4px 30px rgba(0,0,0,.7)'}}>
      <div style={{fontSize: judul.length > 15 ? 104 : judul.length > 12 ? 118 : 136, fontWeight: 600, lineHeight: 1}}>{judul}</div>
      <div style={{fontSize: 44, fontStyle: 'italic', marginTop: 22}}>{sub}</div>
    </AbsoluteFill>
  );
};

const Penutup: React.FC<{mulai: number; ayat: string; sumber: string}> = ({mulai: t, ayat, sumber}) => {
  const f = useCurrentFrame();
  const p = jalan(f, [t, t + 14], [0, 1]);
  return (
    <AbsoluteFill style={{background: `rgba(12,20,24,${0.8 * p})`, opacity: p, alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: 'Fraunces', color: '#fff6e2', padding: '0 100px 160px'}}>
      <div style={{fontSize: 62, fontWeight: 600, lineHeight: 1.32, textWrap: 'balance'}}>“{ayat.replace(/-/g, '\u2060-\u2060')}”</div>
      <div style={{fontSize: 40, fontStyle: 'italic', color: '#f3cf8a', marginTop: 30}}>{sumber}</div>
      <div style={{fontFamily: 'Great Vibes', fontSize: 96, color: '#f3cf8a', marginTop: 54, lineHeight: 1.3}}>SJ</div>
      <div style={{fontFamily: 'Poppins', fontSize: 28, opacity: 0.8, marginTop: 26}}>Kisah ilustrasi</div>
    </AbsoluteFill>
  );
};

/** Bingkai film: subtitle, judul, penutup, dan suara. Isi gambarnya diberikan lewat children. */
export const Film: React.FC<{
  audio: string;
  judul: string;
  sub: string;
  ayat: string;
  sumber: string;
  waktu: {DURASI: number; BARIS: Baris[]};
  ketukan?: Ketukan;
  children: React.ReactNode;
}> = ({audio, judul, sub, ayat, sumber, ketukan, waktu: {DURASI, BARIS}, children}) => {
  const f = useCurrentFrame();
  const akhir = BARIS[BARIS.length - 1];
  return (
    <DialogContext.Provider value={BARIS}>
      <AbsoluteFill>
        {children}
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%,transparent 60%,rgba(0,0,0,.28)),linear-gradient(180deg,transparent 66%,rgba(4,8,16,.66) 86%)'}} />
        {f < 90 && <Judul judul={judul} sub={sub} />}
        <Takarir semua={BARIS} ketukan={ketukan} />
        <Penutup mulai={akhir.dari + akhir.lama + 8} ayat={ayat} sumber={sumber} />
        <AbsoluteFill style={{background: '#05080f', opacity: jalan(f, [DURASI - 12, DURASI], [0, 1])}} />
        {BARIS.map((b) => (
          <Sequence key={b.id} name={`${b.id} ${b.tokoh}`} from={b.dari} durationInFrames={b.lama + 6}>
            <Audio src={staticFile(`audio/${audio}/${b.id}.wav`)} volume={0.9} />
          </Sequence>
        ))}
      </AbsoluteFill>
    </DialogContext.Provider>
  );
};
