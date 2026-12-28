import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';
import {Orang} from '../../bersama/film/Orang';
import {Layar} from '../../bersama/film/Panggung';
import {RumahDepan} from '../berangkat-kerja/Tempat';
import {Dapur} from '../halaman-terakhir/Tempat';
import {Cucian, Kompor} from '../ibu-sudah-kenyang/Tempat';
import {Amplop, Bayam, EjaanDekat, Gerobak, GrupAlumni, IjazahDekat, KamarLemari, LembarIjazah, MejaBelajar, SuratDekat} from './Tempat';
import {ADEGAN, DURASI, baris} from './waktu';

const m = (id: string) => baris(id).dari;
const a = (id: string) => baris(id).dari + baris(id).lama;
const geser = (f: number, dari: number, sampai: number, x: number, y: number) => interpolate(f, [dari, sampai], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const adegan = (id: string) => ADEGAN.find((x) => x.id === id)!;
type Prop = Partial<React.ComponentProps<typeof Orang>>;

const AWAL = {tgl: 14, hari: 'Senin', bulan: 'SEPTEMBER 2026'};
const KINI = {tgl: 14, hari: 'Senin', bulan: 'DESEMBER 2026'};
const Nisa = (o: Prop = {}) => <Orang siapa="nisa" x={540} y={1500} s={0.78} alas="#7a5a4a" {...o} />;
const Tika = (o: Prop = {}) => <Orang siapa="tika" x={540} y={1500} s={0.78} alas="#a24865" {...o} />;
const Karto = (o: Prop = {}) => <Orang siapa="karto" x={540} y={1500} s={0.8} {...o} />;
const Ujang = (o: Prop = {}) => <Orang siapa="ujang" x={540} y={1500} s={0.54} {...o} />;
const Hana = (o: Prop = {}) => <Orang siapa="hana" x={540} y={1500} s={0.46} {...o} />;
const tangis = (f: number, t: number) => (f > t ? jalan(f, [t, t + 42], [0.01, 1]) : undefined);
const DEPAN: Prop = {kiri: [16, -46], kanan: [16, -46]};

const Sindir: React.FC = () => {
  const f = useCurrentFrame();
  const {sampai} = adegan('sindir');
  if (f > a('b02') + 4) return <Layar x={345} y={1080} z={geser(f, a('b02') + 4, sampai, 2.7, 3)}><RumahDepan />{Nisa({x: 340, y: 1490, ...DEPAN, tunduk: 0.9, alis: -0.9, senyum: -0.5})}</Layar>;
  const dekat = f > m('b02') - 6;
  return (
    <Layar x={dekat ? 640 : 530} y={dekat ? 1090 : 1110} z={dekat ? geser(f, m('b02') - 6, a('b02'), 2.0, 2.15) : geser(f, 0, m('b02'), 1.4, 1.6)}>
      <RumahDepan terbuka={1} />
      {Nisa({x: 340, y: 1490, ...DEPAN, lihat: 0.7, alis: dekat ? -0.6 : 0.2, senyum: dekat ? -0.2 : 0.5})}
      {Tika({x: 730, y: 1490, lihat: -0.7, alis: 0.6, senyum: 0.6, kiri: [34, 70 + Math.sin(f / 8) * 8]})}
      <g transform="translate(806 1300)"><path d="M-22 0q0-46 22-46t22 46" stroke="#8a5a2c" strokeWidth={7} fill="none" /><rect x={-38} y={0} width={76} height={56} rx={9} fill="#d9a24b" /></g>
    </Layar>
  );
};

const Lemari: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('lemari');
  const potong = m('b03') + 88;
  if (f < potong) return <Layar x={geser(f, dari, potong, 540, 600)} y={1090} z={geser(f, dari, potong, 1.25, 1.5)}><KamarLemari buka={jalan(f, [dari + 14, dari + 50], [0, 1])} />{Nisa({x: 420, y: 1510, s: 0.84, lihat: 0.8, alis: -0.4, senyum: -0.2, kanan: [58, 84]})}</Layar>;
  return <IjazahDekat tutup={jalan(f, [potong + 14, sampai - 10], [0, 1])} />;
};

const NAMA = {rio: {nama: 'Rio', warna: '#3f7fb5'}, maya: {nama: 'Maya', warna: '#b5533f'}, tika: {nama: 'Tika', warna: '#a24865'}};

const Grup: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('grup');
  const potong = m('b04') + 142;
  const p = (t: number) => jalan(f, [t, t + 8], [0, 1]);
  if (f < potong) return <GrupAlumni pesan={[{...NAMA.rio, isi: 'Kantor baru, bismillah!', foto: 'kantor', p: p(dari + 14)}, {...NAMA.maya, isi: 'Alhamdulillah naik jabatan', foto: 'meja', p: p(m('b04') + 62)}]} />;
  return (
    <Layar x={540} y={1160} z={geser(f, potong, sampai, 1.45, 1.75)}>
      <Dapur suasana="pagi" h={AWAL} />
      <Cucian x={250} y={1500} /><Cucian x={850} y={1520} />
      {Nisa({y: 1500, s: 0.86, pose: 'duduk', alas: null, tunduk: f < m('b04') + 200 ? 0.9 : 0.2, lihat: f < m('b04') + 200 ? 0 : -0.8, alis: -0.7, senyum: -0.4, ...DEPAN})}
      <g transform="translate(540 1335)"><rect x={-24} y={-42} width={48} height={80} rx={9} fill="#1b1d28" /><rect x={-19} y={-36} width={38} height={66} rx={4} fill="#8fc7d9" /></g>
    </Layar>
  );
};

const Sayur: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('sayur');
  const t = m('b05');
  const tiba = t + 118;
  const maju = geser(f, dari, tiba, -330, 0);
  const jln = f < tiba ? f / 5 : 0;
  const ujang = (o: Prop = {}) => Ujang({x: 560 + maju, y: 1500, langkah: jln, lihat: 0.6, ...o});
  const latar = (isi: React.ReactNode) => <><RumahDepan terbuka={1} /><Gerobak x={170 + maju} y={1480} s={0.74} putar={maju * 1.1} />{isi}</>;
  if (f < tiba + 6) return <Layar x={520} y={1130} z={geser(f, dari, tiba, 1.05, 1.2)}>{latar(<>{Karto({x: 395 + maju, y: 1490, langkah: jln, lihat: 0.5, senyum: 0.5})}{ujang({senyum: 0.4})}</>)}</Layar>;
  if (f < m('b06') - 8) {
    const baca = f > t + 262;
    // Ujang memandangi buku Hana yang tidak bisa ia baca.
    return <Layar x={640} y={1230} z={geser(f, tiba + 6, m('b06'), 1.8, 2.15)}>{latar(<>{Karto({x: 395, y: 1490, lihat: 0.4})}{ujang({lihat: 0.9, tunduk: baca ? 0.6 : 0, alis: baca ? -0.8 : 0.2, senyum: baca ? -0.5 : 0.1})}{Hana({x: 760, y: 1500, tunduk: 0.7, senyum: 0.6, lihat: -0.2, ...DEPAN})}<g transform="translate(760 1324)"><path d="M-40 14L-34 -20H34L40 14Z" fill="#c1573b" /><path d="M-34 10L-30 -20H30L34 10Z" fill="#fffcf1" /></g></>)}</Layar>;
  }
  const nisa = (o: Prop = {}) => Nisa({x: 800, y: 1490, lihat: -0.7, senyum: 0.8, alis: 0.4, ...o});
  if (f < m('b07') - 6) return <Layar x={690} y={1170} z={geser(f, m('b06') - 8, m('b07'), 1.75, 1.85)}>{latar(<>{Karto({x: 395, y: 1490, lihat: 0.6})}{ujang({lihat: 0.8, alis: 0.7, senyum: 0.2})}{nisa({pose: 'jongkok', kiri: [40, 70]})}</>)}</Layar>;
  if (f < m('b08') - 6) return <Layar x={420} y={1090} z={geser(f, m('b07') - 6, m('b08'), 2.3, 2.45)}>{latar(<>{Karto({x: 395, y: 1490, lihat: 0.6, tunduk: 0.4, alis: -0.8, senyum: -0.4, ...DEPAN})}{ujang({lihat: -0.4, alis: -0.4})}</>)}</Layar>;
  const beri = jalan(f, [a('b08') - 10, a('b08') + 10], [0, 1]);
  return <Layar x={600} y={1140} z={geser(f, m('b08') - 6, sampai, 1.6, 1.75)}>{latar(<>{Karto({x: 395, y: 1490, lihat: 0.7, senyum: 1, alis: 0.5, kanan: [30 + beri * 30, 40 + beri * 45], bawaKanan: <Bayam />})}{nisa({kiri: [20 + beri * 24, 30 + beri * 46]})}{ujang({x: 600, y: 1520, lihat: 0.6, senyum: 1, alis: 0.6})}</>)}</Layar>;
};

const Belajar: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('belajar');
  const murid = (u: Prop = {}, h: Prop = {}) => <>{Ujang({x: 350, y: 1530, s: 0.68, kiri: [16, -30], kanan: [16, -30], ...u})}{Hana({x: 680, y: 1520, s: 0.62, kiri: [16, -30], kanan: [16, -30], ...h})}<MejaBelajar buku={[350, 680]} /></>;
  const p1 = m('b09') + 106;
  const p2 = m('b09') + 170;
  if (f < p1) return <Layar x={540} y={1160} z={geser(f, dari, p1, 1.1, 1.22)}><Dapur suasana="pagi" h={AWAL} />{Nisa({x: 870, y: 1490, s: 0.84, lihat: -0.7, senyum: 0.8, alis: 0.3, kiri: [50, 80]})}{murid({tunduk: 0.6, senyum: 0.4}, {tunduk: 0.6, senyum: 0.6})}</Layar>;
  if (f < p2) return <Layar x={540} y={1190} z={geser(f, p1, p2, 1.55, 1.65)}><Dapur suasana="pagi" h={AWAL} />{Nisa({y: 1580, s: 0.88, alas: null, lihat: Math.sin(f / 16) * 0.8, senyum: 0.9, alis: 0.4, kiri: [14, -36], kanan: [26, 30 + Math.sin(f / 5) * 10]})}<Kompor /></Layar>;
  if (f < m('b10') - 6) return <Layar x={350} y={1180} z={geser(f, p2, m('b10'), 2, 2.15)}><Dapur suasana="pagi" h={AWAL} />{murid({tunduk: 0.9, alis: -0.4, senyum: -0.1}, {lihat: -0.6, senyum: 0.6})}</Layar>;
  if (f < a('b10') + 4) return <EjaanDekat suku={[SUKU[0], SUKU[1], SUKU[2]].filter((t) => f >= m('b10') + t).length} />;
  const riang = f > m('b11') - 8;
  const l = riang ? Math.abs(Math.sin(f / 5)) * 26 : 0;
  return <Layar x={riang ? 520 : 350} y={1170} z={riang ? 1.55 : 2.2}><Dapur suasana="pagi" h={AWAL} />{murid({senyum: 1, alis: 0.9, lihat: riang ? 0.5 : 0, ...(riang ? {y: 1530 - l, kiri: [100, 160], kanan: [100, 160]} as Prop : {})}, {senyum: 1, alis: 0.7, lihat: -0.6, y: 1520 - l * 0.8, kiri: [100, 160], kanan: [100, 160]})}</Layar>;
};
/** Frame dalam b10 saat "bu", "ku", dan "buku" selesai diucapkan. */
const SUKU = [44, 119, 143];

const TANYA = [{...NAMA.maya, isi: 'Reuni bulan depan, siapa ikut?', p: 1}, {...NAMA.rio, isi: 'Hadir!', p: 1}];
const Tanya: React.FC = () => {
  const f = useCurrentFrame();
  const t = m('b12');
  const {sampai} = adegan('tanya');
  const teks = 'Aku cuma di rumah';
  if (f < t + 232) {
    const n = Math.floor(geser(f, t + 170, t + 212, 0, teks.length));
    return <GrupAlumni pesan={[...TANYA, {...NAMA.tika, isi: 'Nisa sekarang jadi apa?', p: jalan(f, [t + 96, t + 104], [0, 1])}]} draf={teks.slice(0, n)} />;
  }
  if (f < t + 266) return <GrupAlumni pesan={[...TANYA, {...NAMA.tika, isi: 'Nisa sekarang jadi apa?', p: 1}]} draf={teks.slice(0, Math.floor(geser(f, t + 234, t + 260, teks.length, 0)))} />;
  return <Layar x={540} y={1080} z={geser(f, t + 266, sampai, 2.3, 2.5)} warna="#c3c8e6"><KamarLemari malam />{Nisa({tunduk: 0.9, alis: -1, senyum: -0.7, ...DEPAN})}</Layar>;
};

const Doa: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('doa');
  return (
    <Layar x={500} y={1130} z={geser(f, dari, sampai, 1.7, 2.1)} warna="#c3c8e6">
      <KamarLemari malam buka={1} />
      {Nisa({x: 480, y: 1500, s: 0.86, pose: 'duduk', alas: null, tunduk: f < m('b13') + 20 ? 0.9 : -0.6, alis: -1, senyum: -0.7, air: tangis(f, m('b13') + 44), pejam: f > a('b13') + 6, ...DEPAN})}
      <g transform="translate(480 1350) scale(.42)"><LembarIjazah /></g>
    </Layar>
  );
};

const Surat: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('surat');
  const t = m('b14');
  const nisa = (o: Prop = {}) => Nisa({x: 750, y: 1490, lihat: -0.7, alis: 0.1, senyum: 0.2, ...o});
  const karto = (o: Prop = {}) => Karto({x: 340, y: 1490, lihat: 0.6, alis: -0.5, senyum: -0.2, kanan: [30, 62], bawaKanan: <Amplop />, ...o});
  const ujang = (o: Prop = {}) => Ujang({x: 550, y: 1515, lihat: -0.4, ...o});
  const dekatKarto = (z: number, o: Prop = {}) => <Layar x={350} y={1080} z={z}><RumahDepan terbuka={1} />{karto(o)}</Layar>;
  if (f < t + 132) {
    const maju = geser(f, dari, t + 88, -300, 0);
    return <Layar x={500} y={1120} z={geser(f, dari, t + 132, 1.15, 1.35)}><RumahDepan terbuka={1} />{karto({x: 340 + maju, langkah: maju < 0 ? f / 6 : 0, kanan: [16, -20]})}{ujang({x: 550 + maju, langkah: maju < 0 ? f / 6 : 0, lihat: 0.5})}{nisa()}</Layar>;
  }
  if (f < m('b15') - 8) return <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%,#a98a63,#3f2c20 80%)'}}><svg viewBox="0 0 1080 1920"><g transform={`translate(540 830) rotate(${-4 + Math.sin(f / 30)}) scale(${geser(f, t + 132, m('b15'), 6, 6.6)})`}><Amplop /><text y={26} textAnchor="middle" fontFamily="Great Vibes" fontSize={17} fill="#6a4a26">untuk Bapak</text></g></svg></AbsoluteFill>;
  if (f < m('b16') - 8) return <Layar x={540} y={1110} z={geser(f, m('b15') - 8, m('b16'), 1.5, 1.7)}><RumahDepan terbuka={1} />{karto()}{ujang({tunduk: 0.4, alis: -0.4})}{nisa({alis: -0.4, senyum: -0.1})}</Layar>;
  if (f < a('b16') + 14) return dekatKarto(geser(f, m('b16') - 8, a('b16'), 2.2, 2.7), {tunduk: f > m('b16') + 60 ? 0.9 : 0.2, alis: -1, senyum: -0.6});
  if (f < m('b17') + 40) return <Layar x={740} y={1080} z={2.3}><RumahDepan terbuka={1} />{nisa({alis: -0.3, senyum: 0.6, lihat: -0.6})}</Layar>;
  const serah = jalan(f, [m('b17') + 50, a('b17') + 10], [0, 1]);
  return <Layar x={500} y={1200} z={geser(f, m('b17') + 40, adegan('baca').dari, 1.85, 2.1)}><RumahDepan terbuka={1} />{karto({tunduk: 0.5, kanan: [30 + serah * 14, 62 - serah * 26]})}{ujang({alis: 0.6, lihat: -0.7, kiri: [20 + serah * 20, 30 + serah * 50]})}{nisa({senyum: 0.6})}</Layar>;
};

const kertas = <g transform="translate(0 -8)"><rect x={-44} y={-36} width={88} height={72} rx={3} fill="#efdba6" stroke="#b0965c" strokeWidth={2} /><path d="M-30 -18H30M-30 -4H30M-30 10H14" stroke="#8a6a3c" strokeWidth={3} /></g>;

const Baca: React.FC = () => {
  const f = useCurrentFrame();
  const p = (t: number, l = 14) => jalan(f, [t, t + l], [0, 1]);
  const isi = [{isi: 'Pak,', p: p(m('b18'))}, {isi: 'kalau surat ini', p: p(m('b18') + 26)}, {isi: 'sudah terbaca,', p: p(m('b18') + 78)}, {isi: 'berarti anak kita', p: p(m('b19'))}, {isi: 'sudah pintar.', p: p(m('b19') + 58)}, {isi: 'Terima kasih sudah', p: p(m('b20'))}, {isi: 'menjaganya.', p: p(m('b20') + 36)}];
  const ujang = (o: Prop = {}) => <>{Ujang({x: 550, y: 1515, tunduk: 0.8, alis: -0.3, ...DEPAN, ...o})}<g transform="translate(550 1318)">{kertas}</g></>;
  const karto = (o: Prop = {}) => Karto({x: 340, y: 1490, lihat: 0.6, tunduk: 0.3, alis: -0.7, senyum: -0.3, ...o});
  if (f < m('b18') + 24) return <Layar x={550} y={1240} z={2.5}><RumahDepan terbuka={1} />{karto()}{ujang()}</Layar>;
  if (f < a('b18') + 6) return <SuratDekat baris={isi} />;
  if (f < m('b19') + 50) return <Layar x={350} y={1090} z={geser(f, a('b18') + 6, m('b19') + 50, 2.4, 2.6)}><RumahDepan terbuka={1} />{karto({tunduk: 0, lihat: 0.8, alis: 0.7, senyum: -0.1})}</Layar>;
  if (f < a('b19') + 12) return <SuratDekat baris={isi} />;
  if (f < m('b20') - 6) return <Layar x={350} y={1090} z={geser(f, a('b19') + 12, m('b20'), 2.8, 3.1)}><RumahDepan terbuka={1} />{karto({alis: -1, senyum: -0.5, air: tangis(f, a('b19') + 12)})}</Layar>;
  if (f < a('b20') + 14) return <SuratDekat baris={isi} />;
  return <Layar x={550} y={1240} z={geser(f, a('b20') + 14, adegan('haru').dari, 2.4, 2.7)}><RumahDepan terbuka={1} />{karto({air: 1})}{ujang({tunduk: 0, lihat: -0.8, alis: -0.8, senyum: 0.3, air: tangis(f, a('b20') + 14)})}</Layar>;
};

const Haru: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('haru');
  const nisa = (o: Prop = {}) => Nisa({x: 750, y: 1490, lihat: -0.7, alis: -0.6, senyum: 0.5, air: 1, ...DEPAN, ...o});
  // Pak Karto berjongkok dan merangkul Ujang.
  const peluk = <>{Karto({x: 390, y: 1495, pose: 'jongkok', lihat: 0.6, alis: -1, senyum: 0.4, air: 1, pejam: f < m('b22') - 12, kanan: [74, 96]})}{Ujang({x: 535, y: 1510, lihat: -0.5, alis: -0.5, senyum: 0.6, air: 1, kiri: [60, 96]})}</>;
  if (f < m('b21') + 70) return <Layar x={480} y={1230} z={geser(f, dari, m('b21') + 70, 1.8, 2.05)}><RumahDepan terbuka={1} />{peluk}{nisa()}</Layar>;
  if (f < m('b22') - 6) return <Layar x={740} y={1075} z={geser(f, m('b21') + 70, m('b22'), 2.5, 2.7)}><RumahDepan terbuka={1} />{nisa({alis: f > m('b21') + 90 ? 0.3 : -0.8})}</Layar>;
  const akhir = f > a('b22') - 44;
  if (!akhir) return <Layar x={geser(f, m('b22') - 6, a('b22') - 44, 480, 420)} y={1200} z={geser(f, m('b22') - 6, a('b22') - 44, 1.75, 2.2)}><RumahDepan terbuka={1} />{peluk}{nisa()}</Layar>;
  return <Layar x={740} y={1075} z={geser(f, a('b22') - 44, sampai, 2.6, 3)}><RumahDepan terbuka={1} />{nisa({senyum: 1, alis: -0.2, pejam: f > a('b22') + 24})}</Layar>;
};

const Jawab: React.FC = () => {
  const f = useCurrentFrame();
  const {sampai} = adegan('jawab');
  const teks = 'Aku jadi ibu. Dan dapurku jadi sekolah.';
  const kirim = a('b24') - 22;
  const p = (t: number) => jalan(f, [t, t + 8], [0, 1]);
  if (f < m('b24') - 12) return <Layar x={540} y={1090} z={geser(f, adegan('jawab').dari, m('b24'), 2, 2.2)} warna="#e6dcec"><KamarLemari malam buka={0} />{Nisa({tunduk: 0.7, senyum: 0.9, alis: 0.3, ...DEPAN})}<g transform="translate(540 1262)"><rect x={-24} y={-40} width={48} height={76} rx={9} fill="#1b1d28" /></g></Layar>;
  const lama = {...NAMA.tika, isi: 'Nisa sekarang jadi apa?', p: 1};
  return <GrupAlumni pesan={[lama, ...(f >= kirim ? [{nama: 'Nisa', warna: '#525890', isi: teks, saya: true, p: p(kirim)}, {...NAMA.maya, isi: 'MasyaAllah, Nis', p: p(Math.min(a('b24') + 10, sampai - 30))}, {...NAMA.tika, isi: 'Maafkan aku, ya', p: p(Math.min(a('b24') + 26, sampai - 16))}] : [])]} draf={f < kirim ? teks.slice(0, Math.floor(geser(f, m('b24') - 6, kirim - 8, 0, teks.length))) : ''} />;
};

const Hikmah: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('hikmah');
  const potong = m('b26') - 10;
  const bingkai = <g transform="translate(540 450) scale(.62)"><rect x={-224} y={-164} width={448} height={328} rx={8} fill="#6a4329" /><LembarIjazah /></g>;
  if (f < potong) return <Layar x={540} y={geser(f, dari, potong, 560, 830)} z={geser(f, dari, potong, 1.75, 1.3)}><Dapur suasana="pagi" h={KINI} />{bingkai}{Nisa({y: 1530, s: 0.8, tunduk: -0.7, senyum: 1, alis: 0.2, lihat: 0.1})}</Layar>;
  const murid: [React.ComponentProps<typeof Orang>['siapa'], number][] = [['raka', 120], ['hana', 300], ['ujang', 480], ['salsa', 660], ['dimas', 830], ['alya', 985]];
  return (
    <Layar x={540} y={geser(f, potong, DURASI - 70, 1120, 1060)} z={geser(f, potong, DURASI - 70, 1.25, 0.98)} warna="#fff1df">
      <Dapur suasana="pagi" h={KINI} />{bingkai}
      {Karto({x: 40, y: 1450, s: 0.84, lihat: 0.6, senyum: 1, alis: 0.3, bawaKanan: <Bayam />, kanan: [24, 60]})}
      {Nisa({x: 540, y: 1440, s: 0.86, senyum: 1, alis: 0.3, kiri: [50, 60], kanan: [50, 60], lihat: Math.sin(f / 30) * 0.5})}
      {murid.map(([siapa, x], i) => <Orang key={siapa} siapa={siapa} x={x} y={1530} s={0.56} tunduk={(f + i * 37) % 120 > 60 ? 0.6 : 0} senyum={0.9} alis={0.4} kiri={[16, -30]} kanan={[16, -30]} />)}
      <MejaBelajar buku={[180, 440, 690, 930]} />
    </Layar>
  );
};

const ISI: Record<string, React.FC> = {sindir: Sindir, lemari: Lemari, grup: Grup, sayur: Sayur, belajar: Belajar, tanya: Tanya, doa: Doa, surat: Surat, baca: Baca, haru: Haru, jawab: Jawab, hikmah: Hikmah};

export const Adegan: React.FC = () => {
  const f = useCurrentFrame();
  const {id, dari} = ADEGAN.find((x) => f >= x.dari && f < x.sampai) ?? ADEGAN[ADEGAN.length - 1];
  const Isian = ISI[id];
  const lompat = ['lemari', 'sayur', 'belajar', 'tanya', 'surat', 'jawab', 'hikmah'].includes(id);
  return (
    <AbsoluteFill style={{background: '#05080f'}}>
      <Isian />
      {f < 90 && <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(30,24,44,.78),transparent 34%)', opacity: jalan(f, [70, 88], [1, 0])}} />}
      {lompat && <AbsoluteFill style={{background: '#05080f', opacity: jalan(f, [dari, dari + 12], [1, 0])}} />}
    </AbsoluteFill>
  );
};
