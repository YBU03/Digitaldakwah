import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';
import {Layar} from '../../bersama/film/Panggung';
import {RuangMakan, RumahDepan} from '../berangkat-kerja/Tempat';
import {Dapur} from '../halaman-terakhir/Tempat';
import {Ranjang} from '../ibu-sudah-kenyang/Tempat';
import {KamarLemari} from '../ijazah-di-lemari/Tempat';
import {Alas, Fikri, FotoCetak, Galeri, IsiFoto, LembarTugas, Nala, Pantai, Ratna, Yudi} from './Tempat';
import {ADEGAN, DURASI, baris} from './waktu';

const m = (id: string) => baris(id).dari;
const a = (id: string) => baris(id).dari + baris(id).lama;
const geser = (f: number, dari: number, sampai: number, x: number, y: number) => interpolate(f, [dari, sampai], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const adegan = (id: string) => ADEGAN.find((x) => x.id === id)!;
type Prop = Parameters<typeof Ratna>[0];

const HARI = {tgl: 14, hari: 'Senin', bulan: 'DESEMBER 2026'};
const DEPAN: Prop = {kiri: [16, -46], kanan: [16, -46]};
const tangis = (f: number, t: number) => (f > t ? jalan(f, [t, t + 42], [0.01, 1]) : undefined);
const Ponsel: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-26} y={-44} width={52} height={88} rx={9} fill="#1b1d28" /><rect x={-21} y={-38} width={42} height={74} rx={4} fill="#8fc7d9" /></g>;

const Foto: React.FC = () => {
  const f = useCurrentFrame();
  const {sampai} = adegan('foto');
  if (f < m('b02') - 6) return <Layar x={500} y={1120} z={geser(f, 0, m('b02'), 1.5, 1.7)}><RuangMakan />{Fikri({x: 380, y: 1510, s: 0.66, lihat: 0.6, alis: 0.6, senyum: -0.1, ...DEPAN})}{Ratna({x: 680, y: 1500, s: 0.84, lihat: -0.6, senyum: 0.5})}<g transform="translate(380 1274) rotate(-6)"><rect x={-44} y={-46} width={88} height={92} fill="#fdfaf2" /><svg x={-38} y={-40} width={76} height={70} viewBox="40 620 1000 1000" preserveAspectRatio="xMidYMid slice"><IsiFoto jenis="pantai" /></svg></g></Layar>;
  const luntur = jalan(f, [a('b02') + 8, a('b02') + 32], [1, -0.6]);
  return <Layar x={680} y={1070} z={geser(f, m('b02') - 6, sampai, 2.3, 2.8)}><RuangMakan />{Ratna({x: 680, y: 1500, s: 0.84, lihat: luntur > 0 ? -0.6 : 0.2, tunduk: luntur > 0 ? 0 : 0.7, senyum: luntur, alis: luntur < 0 ? -0.7 : 0.4})}</Layar>;
};

const Album: React.FC = () => {
  const f = useCurrentFrame();
  const t = m('b03');
  const p = (x: number) => jalan(f, [x, x + 8], [0, 1]);
  return (
    <Alas>
      <FotoCetak jenis="ultah" x={500} y={730} lebar={800} putar={-5} teks="Ulang tahun Fikri" p={p(t - 8)} />
      {f >= t + 100 && <FotoCetak jenis="lebaran" x={580} y={800} lebar={800} putar={4} teks="Lebaran" p={p(t + 100)} />}
      {f >= t + 182 && <FotoCetak jenis="pantai" x={530} y={760} lebar={800} putar={-2} teks="Liburan" p={p(t + 182)} />}
      {[8, 110, 192].map((k) => <AbsoluteFill key={k} style={{background: '#fff', opacity: f >= t + k - 8 && f < t + k + 4 ? jalan(f, [t + k - 8, t + k + 4], [0.6, 0]) : 0}} />)}
    </Alas>
  );
};

const Sepatu: React.FC = () => {
  const f = useCurrentFrame();
  const t = m('b04');
  const {dari, sampai} = adegan('sepatu');
  if (f < t + 108) {
    const baru = f > t + 56;
    const l = baru ? Math.abs(Math.sin(f / 5)) * 16 : 0;
    return <Layar x={540} y={1445} z={geser(f, dari, t + 108, 3.4, 3.7)}><RumahDepan />{Fikri({y: 1490 - l, s: 0.7, alas: null})}{[519, 561].map((x, i) => <g key={x} transform={`translate(${x} ${1490 - l})`}><path d="M-15 -26H15L19 4Q0 10 -19 4Z" fill={baru ? '#d8483a' : '#8a8074'} /><path d="M-20 2Q0 8 20 2V9Q0 15 -20 9Z" fill={baru ? '#fff' : '#c9c0b0'} /><path d="M-8 -20H8M-9 -13H9M-10 -6H10" stroke={baru ? '#fff' : '#5d554b'} strokeWidth={2.4} />{!baru && i === 0 && <path d="M-15 3l5-10l6 7l6-8l6 11Z" fill="#c68f65" stroke="#4a4238" strokeWidth={1.6} />}</g>)}</Layar>;
  }
  const jahit = Math.sin(f / 7);
  return (
    <Layar x={500} y={1160} z={geser(f, t + 108, sampai, 1.9, 2.3)} warna="#d3d2e8">
      <KamarLemari malam />
      {Ratna({x: 480, y: 1500, s: 0.86, pose: 'duduk', alas: null, tunduk: 0.9, alis: -0.3, senyum: -0.1, kiri: [16, -40], kanan: [30 + jahit * 10, -30 - jahit * 16]})}
      <path d="M400 1370Q440 1290 490 1300Q550 1296 570 1370Q490 1410 400 1370Z" fill="#c9a0b8" /><path d="M470 1310l10 16l-8 14l12 14" stroke="#7d5a70" strokeWidth={4} fill="none" /><path d={`M482 1340Q520 1300 ${548 + jahit * 10} ${1300 - jahit * 16}`} stroke="#fff" strokeWidth={2} fill="none" />
    </Layar>
  );
};

const Demam: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('demam');
  const ibu = (o: Prop = {}) => Ratna({x: 640, y: 1490, s: 0.82, lihat: -0.7, tunduk: 0.6, alis: -0.7, senyum: -0.3, kiri: [70, 60], ...o});
  const latar = <Ranjang><g transform="translate(560 1190) rotate(-90)">{Nala({x: 0, y: 0, s: 0.6, alas: null, pejam: true, alis: -0.8, senyum: -0.5})}</g><path d="M330 1130Q460 1080 620 1120L650 1290Q480 1320 320 1290Z" fill="#8a9ac4" /><path d="M150 1160q-10 26 0 54h34q8-28 0-54Z" fill="#e8f3f7" /></Ranjang>;
  if (f < m('b06') - 8) return <Layar x={geser(f, dari, m('b06'), 440, 480)} y={1150} z={geser(f, dari, m('b06'), 1.5, 1.75)}>{latar}{ibu({pejam: f % 90 > 62})}</Layar>;
  if (f < m('b07') - 6) return <Layar x={740} y={1130} z={1.7}>{latar}{ibu({lihat: 0.6, tunduk: 0})}{Yudi({x: 880, y: 1500, lihat: -0.7, alis: -0.4, senyum: -0.3})}</Layar>;
  const s = jalan(f, [a('b07') + 8, a('b07') + 28], [0.8, -0.6]);
  return <Layar x={640} y={1070} z={geser(f, m('b07') - 6, sampai, 2.5, 2.9)}>{latar}{ibu({lihat: s > 0 ? 0.6 : -0.5, tunduk: s > 0 ? 0 : 0.7, senyum: s, alis: s > 0 ? 0.1 : -0.9, kiri: [9, 4]})}</Layar>;
};

const memotret = (o: Prop = {}) => <>{Ratna({y: 1500, s: 0.84, senyum: 0.6, kiri: [30, -128], kanan: [30, -128], ...o})}</>;
const PantaiAdegan: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('pantai');
  const t = m('b09');
  if (f < t - 8) return <Layar x={560} y={1130} z={geser(f, dari, t, 1.15, 1.35)}><Pantai />{Yudi({x: 300, y: 1480, lihat: 0.8, senyum: 0.9, alis: 0.4, kanan: [50, 100]})}{Fikri({x: 490, y: 1490, lihat: 0.6, senyum: 1, alis: 0.6})}{Nala({x: 620, y: 1490, lihat: 0.6, senyum: 1, alis: 0.6})}{Ratna({x: 830, y: 1500, lihat: -0.7, senyum: 0.6})}</Layar>;
  if (f < t + 62) return <Layar x={540} y={1110} z={geser(f, t - 8, t + 62, 2, 2.2)}><Pantai />{memotret({senyum: 0.8})}<Ponsel x={540} y={1190} r={90} /></Layar>;
  if (f < t + 98) return <Alas><FotoCetak jenis="pantai" lebar={920} /><AbsoluteFill style={{background: '#fff', opacity: jalan(f, [t + 62, t + 76], [0.8, 0])}} /></Alas>;
  const sisa = jalan(f, [t + 110, t + 150], [0.5, -0.6]);
  return <Layar x={540} y={geser(f, t + 98, sampai, 1090, 1130)} z={geser(f, t + 98, sampai, 2.3, 1.4)}><Pantai />{Ratna({y: 1500, s: 0.84, senyum: sisa, alis: sisa > 0 ? 0 : -0.9, tunduk: 0.6, ...DEPAN})}<Ponsel x={540} y={1262} s={0.8} /></Layar>;
};

const Doa: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('doa');
  return <Layar x={480} y={1100} z={geser(f, dari, sampai, 1.9, 2.6)} warna="#c3c8e6"><KamarLemari malam />{Ratna({x: 480, y: 1500, s: 0.86, pose: 'duduk', alas: null, tunduk: -0.7, alis: -0.9, senyum: -0.2, air: tangis(f, m('b10') + 60), pejam: f > a('b10') + 4, kiri: [14, -140], kanan: [14, -140]})}</Layar>;
};

const Tugas: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('tugas');
  const t = m('b11') + 137;
  if (f < t) return <Layar x={540} y={1150} z={geser(f, dari, t, 1.35, 1.65)}><RuangMakan />{Fikri({x: 420, y: 1510, s: 0.68, lihat: 0.7, alis: 0.4, senyum: 0.3, ...DEPAN})}{Yudi({x: 700, y: 1500, lihat: -0.6, tunduk: 0.5, senyum: 0.6})}<rect x={376} y={1250} width={88} height={70} rx={3} fill="#fffefa" stroke="#c9bfae" strokeWidth={3} /></Layar>;
  return <AbsoluteFill style={{transform: `scale(${geser(f, t, sampai, 1, 1.07)})`}}><LembarTugas /></AbsoluteFill>;
};

const Cari: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('cari');
  const berdua = (y: Prop, k: Prop) => <><RuangMakan />{Yudi({x: 620, y: 1500, tunduk: 0.7, ...DEPAN, ...y})}{Fikri({x: 420, y: 1510, s: 0.68, lihat: 0.8, ...k})}<Ponsel x={620} y={1246} /></>;
  if (f < a('b12') - 20) return <Layar x={540} y={1130} z={geser(f, dari, a('b12'), 1.7, 1.8)}>{berdua({senyum: 0.8, alis: 0.4}, {senyum: 0.6})}</Layar>;
  if (f < m('b13') - 10) return <Galeri gulir={jalan(f, [a('b12') - 20, m('b13') - 10], [0, 3000])} />;
  if (f < m('b14') - 6) return <Layar x={620} y={1080} z={geser(f, m('b13') - 10, m('b14'), 2.3, 2.6)}>{berdua({alis: -0.8, senyum: -0.7}, {})}</Layar>;
  // Ibu ternyata ada di ambang pintu.
  return <Alas><FotoCetak jenis="lebaran" lebar={920} z={jalan(f, [m('b14') + 40, a('b14') + 10], [1, 3.1])} fx={570} fy={1090} /><AbsoluteFill style={{background: '#05080f', opacity: f > sampai - 6 ? 0.2 : 0}} /></Alas>;
};

const Temu: React.FC = () => {
  const f = useCurrentFrame();
  const {sampai} = adegan('temu');
  if (f < m('b16') - 8) return <Alas><FotoCetak jenis="ultah" lebar={920} z={jalan(f, [m('b15') - 4, a('b15')], [1, 2.4])} fx={290} fy={1390} /></Alas>;
  if (f < m('b17') - 14) return <Alas><FotoCetak jenis="pantai" lebar={920} z={jalan(f, [m('b16') - 2, a('b16') + 4], [1, 2.3])} fx={590} fy={1600} /></Alas>;
  const sadar = f > m('b17') + 55;
  return <Layar x={sadar ? 620 : 540} y={sadar ? 1070 : 1110} z={sadar ? geser(f, m('b17') + 55, sampai, 2.4, 3) : 1.8}><RuangMakan />{Yudi({x: 620, y: 1500, tunduk: sadar ? 0.7 : 0.2, lihat: sadar ? 0 : -0.5, alis: -1, senyum: -0.6, air: tangis(f, m('b17') + 80), pejam: f > a('b17') + 30, ...DEPAN})}{Fikri({x: 420, y: 1510, s: 0.68, lihat: 0.7, alis: -0.4})}</Layar>;
};

const Maaf: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('maaf');
  const ibu = (o: Prop = {}) => Ratna({x: 690, y: 1500, s: 0.82, lihat: -0.7, alis: 0.1, senyum: 0.2, ...DEPAN, ...o});
  const ayah = (o: Prop = {}) => Yudi({x: 390, y: 1500, lihat: 0.8, alis: -1, senyum: -0.5, air: 1, ...o});
  const latar = <Dapur suasana="pagi" h={HARI} />;
  if (f < m('b18') + 94) return <Layar x={540} y={1120} z={geser(f, dari, m('b18') + 94, 1.45, 1.65)}>{latar}{ibu()}{ayah()}</Layar>;
  if (f < m('b19') - 8) return <Layar x={390} y={1070} z={geser(f, m('b18') + 94, m('b19'), 2.3, 2.6)}>{latar}{ayah({tunduk: 0.5})}</Layar>;
  if (f < m('b20') - 6) return <Layar x={690} y={1070} z={geser(f, m('b19') - 8, m('b20'), 2.4, 2.6)}>{latar}{ibu({senyum: 0.7, alis: -0.6})}</Layar>;
  const luluh = f > a('b20') + 8;
  return <Layar x={luluh ? 690 : 540} y={luluh ? 1070 : 1120} z={luluh ? geser(f, a('b20') + 8, sampai, 2.6, 3) : 1.8}>{latar}{ibu({alis: -1, senyum: luluh ? 0.4 : -0.2, air: tangis(f, m('b20') + 20), pejam: f > a('b20') + 34})}{!luluh && ayah({kanan: [72, 84], senyum: 0.2})}</Layar>;
};

const Tengah: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('tengah');
  const jepret = a('b22') + 6;
  if (f >= jepret) return <Alas><FotoCetak jenis="tengah" lebar={920} teks="Lengkap" putar={geser(f, jepret, sampai, -2, 0)} /><AbsoluteFill style={{background: '#fff', opacity: jalan(f, [jepret, jepret + 16], [1, 0])}} /></Alas>;
  const t = m('b21') + 88;
  if (f < t) return <Layar x={geser(f, dari, t, 620, 560)} y={1130} z={1.3}><RumahDepan terbuka={1} />{Yudi({x: 310, y: 1490, lihat: 0.7, senyum: 1, kanan: [60, 90]})}{Ratna({x: geser(f, dari, t - 16, 820, 600), y: 1490, s: 0.8, lihat: -0.6, senyum: 0.5, alis: -0.2, langkah: f < t - 16 ? f / 6 : 0})}{Nala({x: geser(f, dari, t - 16, 690, 470), y: 1515, s: 0.46, lihat: 0.5, senyum: 1, alis: 0.6, langkah: f < t - 16 ? f / 5 : 0, kanan: [50, 100]})}</Layar>;
  return <Layar x={540} y={1110} z={geser(f, t, jepret, 1.35, 1.75)}><IsiFoto jenis="tengah" /></Layar>;
};

const Hikmah: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('hikmah');
  const potong = m('b24') - 10;
  if (f < potong) return <Layar x={540} y={geser(f, dari, potong, 1120, 1080)} z={geser(f, dari, potong, 1.5, 2.1)}><Dapur suasana="pagi" h={HARI} />{Ratna({senyum: 0.9, alis: 0.3, lihat: 0.1})}</Layar>;
  return (
    <Layar x={540} y={geser(f, potong, DURASI - 70, 900, 960)} z={geser(f, potong, DURASI - 70, 1.4, 1.02)} warna="#fff1df">
      <RuangMakan />
      <g transform="translate(540 800)"><rect x={-170} y={-170} width={340} height={340} rx={6} fill="#6a4329" /><rect x={-154} y={-154} width={308} height={308} fill="#fdfaf2" /><svg x={-140} y={-140} width={280} height={280} viewBox="40 620 1000 1000"><IsiFoto jenis="tengah" /></svg></g>
      {Yudi({x: 280, y: 1510, lihat: 0.5, senyum: 1, alis: 0.4})}{Ratna({x: 520, y: 1510, s: 0.8, lihat: 0.3, senyum: 1, alis: 0.3})}{Fikri({x: 720, y: 1520, s: 0.58, lihat: -0.4, senyum: 1, alis: 0.6})}{Nala({x: 860, y: 1520, s: 0.48, lihat: -0.5, senyum: 1, alis: 0.6})}
    </Layar>
  );
};

const ISI: Record<string, React.FC> = {foto: Foto, album: Album, sepatu: Sepatu, demam: Demam, pantai: PantaiAdegan, doa: Doa, tugas: Tugas, cari: Cari, temu: Temu, maaf: Maaf, tengah: Tengah, hikmah: Hikmah};

export const Adegan: React.FC = () => {
  const f = useCurrentFrame();
  const {id, dari} = ADEGAN.find((x) => f >= x.dari && f < x.sampai) ?? ADEGAN[ADEGAN.length - 1];
  const Isian = ISI[id];
  const lompat = ['album', 'sepatu', 'demam', 'pantai', 'doa', 'tugas', 'maaf', 'tengah', 'hikmah'].includes(id);
  return (
    <AbsoluteFill style={{background: '#05080f'}}>
      <Isian />
      {f < 90 && <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(40,24,30,.7),transparent 32%)', opacity: jalan(f, [70, 88], [1, 0])}} />}
      {lompat && <AbsoluteFill style={{background: '#05080f', opacity: jalan(f, [dari, dari + 12], [1, 0])}} />}
    </AbsoluteFill>
  );
};
