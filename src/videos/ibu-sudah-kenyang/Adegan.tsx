import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';
import {Sandal} from '../../bersama/film/Latar';
import {Orang} from '../../bersama/film/Orang';
import {Layar} from '../../bersama/film/Panggung';
import {RuangMakan, RumahDepan} from '../berangkat-kerja/Tempat';
import {Dapur} from '../halaman-terakhir/Tempat';
import {BukuBelanja, Cucian, CuciPiring, Formulir, Jemuran, Kompor, KURSI, MejaMakan, PapanHarga, Pasar, Ranjang, Sapu, Setrika} from './Tempat';
import {ADEGAN, DURASI, baris} from './waktu';

const m = (id: string) => baris(id).dari;
const a = (id: string) => baris(id).dari + baris(id).lama;
const geser = (f: number, dari: number, sampai: number, x: number, y: number) => interpolate(f, [dari, sampai], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const adegan = (id: string) => ADEGAN.find((x) => x.id === id)!;
type Prop = Partial<React.ComponentProps<typeof Orang>>;

const TGL = {tgl: 21, hari: 'Senin', bulan: 'DESEMBER 2026'};
const ESOK = {...TGL, tgl: 22, hari: 'Selasa'};
const PEKAN = {...TGL, tgl: 28};
const LUSUH = '#8a7f74';
const Sari = (o: Prop = {}) => <Orang siapa="sari" x={540} y={1500} s={0.78} alas={LUSUH} {...o} />;
const Dani = (o: Prop = {}) => <Orang siapa="dani" x={540} y={1500} s={0.84} alas="#2a2320" {...o} />;
const Raka = (o: Prop = {}) => <Orang siapa="raka" x={540} y={1500} s={0.54} {...o} />;
const Alya = (o: Prop = {}) => <Orang siapa="alya" x={540} y={1500} s={0.42} {...o} />;

/** Air mata yang turun pelan mulai frame t. */
const tangis = (f: number, t: number) => (f > t ? jalan(f, [t, t + 42], [0.01, 1]) : undefined);

const Form: React.FC = () => {
  const f = useCurrentFrame();
  if (f < m('b02') - 4) return <Formulir isi="" tulis={0} />;
  if (f < m('b03') - 6) return <Layar x={540} y={1090} z={geser(f, m('b02'), m('b03'), 2.3, 2.45)} warna="#eef1f4"><RumahDepan />{Sari({lihat: 0.3, senyum: 0.8, alis: 0.4})}</Layar>;
  if (f < m('b04') - 4) return <Formulir isi="Tidak bekerja" tulis={jalan(f, [m('b03') + 24, m('b03') + 62], [0, 1])} />;
  const p = [m('b04') - 4, adegan('kerja').dari] as const;
  return <Layar x={540} y={1080} z={geser(f, ...p, 2.5, 3.0)} warna="#e3e8ee"><RumahDepan />{Sari({lihat: -0.2, tunduk: jalan(f, [p[0], p[0] + 30], [0, 0.9]), senyum: jalan(f, [p[0], p[0] + 30], [0.6, -0.7]), alis: jalan(f, [p[0], p[0] + 30], [0.3, -0.9])})}</Layar>;
};

const Jam: React.FC<{teks: string; mulai: number}> = ({teks, mulai}) => {
  const f = useCurrentFrame();
  const p = jalan(f, [mulai, mulai + 7], [0, 1]);
  return <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(14,18,34,.6),transparent 27%)'}}><div style={{position: 'absolute', top: 210, width: 1080, textAlign: 'center', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 128, color: '#fff6e2', textShadow: '0 4px 26px rgba(0,0,0,.7)', opacity: p, transform: `scale(${1.18 - p * 0.18})`}}>{teks}</div></AbsoluteFill>;
};

const Kerja: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = m('b05');
  const batas = [adegan('kerja').dari, t0 + 105, t0 + 139, t0 + 181, t0 + 218, t0 + 260, adegan('pasar').dari];
  const i = Math.max(0, batas.filter((b) => f >= b).length - 1);
  const [d, s] = [batas[Math.min(i, 5)], batas[Math.min(i, 5) + 1]];
  const z = (x: number, y: number) => geser(f, d, s, x, y);
  const g = Math.sin(f / 5);
  const belakang: Prop = {y: 1580, s: 0.88, alas: null};
  const isi = [
    <Layar key={0} x={500} y={1090} z={z(1.35, 1.6)} warna="#c9d0ea"><Ranjang />{Sari({x: 500, y: 1470, s: 0.86, pose: 'bangku', alas: null, tunduk: 0.6 - jalan(f, [t0 + 40, t0 + 60], [0, 0.6]), pejam: f < t0 + 44, senyum: -0.1, alis: -0.4, kiri: [12, -20], kanan: [12, -20]})}</Layar>,
    <Layar key={1} x={540} y={1190} z={z(1.6, 1.7)}><Dapur suasana="malam" h={TGL} />{Sari({...belakang, tunduk: 0.7, kiri: [14, -36], kanan: [26, 30 + g * 10]})}<Kompor /></Layar>,
    <Layar key={2} x={540} y={1190} z={z(1.4, 1.5)}><RumahDepan />{Sari({x: 520, y: 1520, kiri: [100, 150 + g * 5], kanan: [100, 150 - g * 5], tunduk: -0.5})}<Jemuran /></Layar>,
    <Layar key={3} x={540} y={1180} z={z(1.6, 1.7)}><Dapur suasana="pagi" h={TGL} />{Sari({tunduk: 0.8, miring: g * 2, kiri: [20 + g * 8, -30], kanan: [30 + g * 8, 6]})}<g transform={`translate(${612 + g * 30} 1290) rotate(${-g * 9})`}><Sapu /></g></Layar>,
    <Layar key={4} x={540} y={1190} z={z(1.55, 1.65)}><RuangMakan />{Sari({...belakang, tunduk: 0.8, kiri: [16, -20], kanan: [18 + g * 6, 0]})}<Setrika /></Layar>,
    <Layar key={5} x={540} y={1130} z={z(1.5, 1.9)} warna="#c3c4dc"><Dapur suasana="malam" h={TGL} /><g fill="#6a4329"><rect x={440} y={1150} width={200} height={24} /><rect x={430} y={1326} width={220} height={24} rx={6} /><rect x={440} y={1150} width={20} height={380} /><rect x={620} y={1150} width={20} height={380} /></g>{Sari({y: 1500, s: 0.86, pose: 'bangku', pejam: f > d + 40, tunduk: 0.9, alis: -0.6, senyum: -0.3, miring: jalan(f, [d + 40, d + 80], [0, 9])})}</Layar>,
  ][Math.min(i, 5)];
  return <>{isi}<Jam key={i} teks={['04.00', '04.30', '07.00', '10.00', '20.00', '23.00'][Math.min(i, 5)]} mulai={d} /></>;
};

const PasarAdegan: React.FC = () => {
  const f = useCurrentFrame();
  const t = m('b06');
  if (f >= a('b06') + 6) {
    // Sandalnya sudah tipis dan talinya diikat peniti.
    return <Layar x={540} y={1488} z={geser(f, a('b06') + 6, adegan('makan').dari, 4.6, 5.2)}><Pasar />{Sari()}<g transform="translate(570 1487) rotate(38) scale(.62)"><rect x={-10} y={-2.5} width={20} height={5} rx={2.5} fill="none" stroke="#e9eef2" strokeWidth={1.6} /></g></Layar>;
  }
  const uang = f >= t + 86;
  return (
    <>
      <Layar x={540} y={uang ? 1160 : 1090} z={uang ? geser(f, t + 86, a('b06') + 6, 2.2, 2.4) : geser(f, adegan('pasar').dari, t + 86, 1.2, 1.4)}>
        <Pasar />
        {Sari({lihat: uang ? 0 : Math.sin(f / 18) * 0.8, tunduk: uang ? 0.9 : 0.2, alis: uang ? -0.8 : -0.3, senyum: -0.4, kiri: [16, -48], kanan: [16, -48]})}
        <g transform="translate(540 1262)"><rect x={-62} y={-36} width={124} height={62} rx={5} fill="#6f9fd0" /><rect x={-54} y={-28} width={108} height={46} rx={3} fill="none" stroke="#e5f0fa" strokeWidth={3} /><text y={6} textAnchor="middle" fontFamily="Poppins" fontWeight={600} fontSize={26} fill="#fff">50.000</text></g>
      </Layar>
      {!uang && [['Beras', 70, 250], ['Telur', 390, 190], ['Cabai', 710, 250]].map(([s, x, y], i) => <PapanHarga key={s} teks={s as string} x={x as number} y={y as number} p={jalan(f, [t + 34 + i * 12, t + 44 + i * 12], [0, 1])} />)}
    </>
  );
};

/** Sekeluarga di belakang meja makan. */
const Keluarga: React.FC<{isi: number[]; dani?: Prop; raka?: Prop; alya?: Prop; sari?: Prop}> = ({isi, dani, raka, alya, sari}) => (
  <>
    <RuangMakan />
    {Dani({x: KURSI[0], y: 1520, s: 0.88, pose: 'bangku', kiri: [16, -40], kanan: [16, -40], ...dani})}
    {Raka({x: KURSI[1], y: 1500, s: 0.66, lihat: 0.5, senyum: 0.8, kiri: [16, -40], kanan: [16, -40], ...raka})}
    {Alya({x: KURSI[2], y: 1470, s: 0.58, senyum: 0.9, kiri: [16, -40], kanan: [16, -40], ...alya})}
    {Sari({x: KURSI[3], y: 1520, s: 0.86, pose: 'bangku', lihat: -0.6, senyum: 0.6, kiri: [16, -40], kanan: [16, -40], ...sari})}
    <MejaMakan isi={isi} />
  </>
);

const Makan: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('makan');
  const isi: number[] = [...[0, 1, 2].map((i) => (f > dari + 26 + i * 18 ? 2 : 1)), 0];
  let k: [number, number, number];
  let o = {};
  if (f < m('b07') + 104) k = [540, 1180, geser(f, dari, m('b07') + 104, 1.0, 1.12)];
  else if (f < m('b08') - 6) k = [820, 1330, geser(f, m('b07') + 104, m('b08'), 2.5, 2.8)];
  else if (f < m('b09') - 6) { k = [470, 1190, 2.3]; o = {raka: {lihat: 0.9, alis: 0.7, senyum: -0.2}}; }
  else { k = [880, 1165, geser(f, m('b09') - 6, sampai, 2.4, 3.0)]; const luntur = jalan(f, [a('b09') + 8, a('b09') + 30], [1, -0.7]); o = {sari: {senyum: luntur, alis: luntur < 0 ? luntur : 0.3, tunduk: jalan(f, [a('b09') + 8, a('b09') + 30], [0, 0.9])}}; }
  return <Layar x={k[0]} y={k[1]} z={k[2]}><Keluarga isi={isi} {...o} /></Layar>;
};

const Lelah: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('lelah');
  const piring = (o: Prop = {}) => <>{Sari({y: 1580, s: 0.88, alas: null, tunduk: 0.8, alis: -0.5, senyum: -0.4, kiri: [14, -28 + Math.sin(f / 16) * 4], kanan: [14, -28 - Math.sin(f / 16) * 6], ...o})}<CuciPiring /></>;
  let k: [number, number, number];
  let isi: React.ReactNode;
  if (f < m('b11') - 12) {
    const dekat = f > m('b10') + 52;
    k = dekat ? [545, 1120, geser(f, m('b10') + 52, m('b11'), 2.3, 2.5)] : [640, 1130, geser(f, dari, m('b10') + 52, 1.35, 1.45)];
    isi = <>{Dani({x: 880, y: 1470, s: 0.84, lihat: -0.8, alis: -0.1, senyum: -0.7, kiri: [30, 80 + Math.sin(f / 7) * 8], kanan: [12, 6]})}{piring({alis: dekat ? -1 : -0.4, tunduk: 1})}</>;
  } else if (f < m('b12') - 10) {
    const tangan = f > m('b11') + 60;
    k = tangan ? [540, 1310, geser(f, m('b11') + 60, m('b12'), 2.6, 2.8)] : [540, 1110, geser(f, m('b11') - 12, m('b11') + 60, 2.4, 2.6)];
    isi = piring();
  } else {
    k = [540, 1100, geser(f, m('b12') - 10, a('b12') + 30, 2.5, 3.1)];
    isi = piring({tunduk: -0.7, alis: -1, air: tangis(f, m('b12') + 50), pejam: f > a('b12') + 8});
  }
  return <Layar x={k[0]} y={k[1]} z={k[2]}><Dapur suasana="malam" h={TGL} />{isi}</Layar>;
};

const Terbaring: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.sin(f / 26) * 3;
  return (
    <>
      <g transform="translate(690 1174) rotate(-90)">{Sari({x: 0, y: 0, s: 0.86, alas: null, pejam: f % 170 < 110, alis: -0.9, senyum: -0.6})}</g>
      <path d={`M322 ${1106 - n} Q430 ${1060 - n} 560 ${1078 - n} Q760 1066 922 1130 L932 1290 Q600 1322 306 1290 Q300 1190 322 ${1106 - n}Z`} fill="#b98a9c" /><path d="M480 1130 Q520 1200 500 1290 M690 1110 Q730 1200 700 1296" stroke="#97687b" strokeWidth={7} fill="none" />
    </>
  );
};

const Sakit: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('sakit');
  return <Layar x={geser(f, dari, sampai, 520, 400)} y={1100} z={geser(f, dari, sampai, 1.2, 1.7)}><Ranjang siang pagi><Terbaring /></Ranjang></Layar>;
};

const Kacau: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('kacau');
  const goyang = Math.sin(f / 3) * 10;
  if (f < m('b14') + 140) {
    return (
      <Layar x={540} y={1160} z={geser(f, dari, m('b14') + 140, 1.2, 1.45)}>
        <Dapur suasana="pagi" h={ESOK} />
        {Alya({x: 240, y: 1490, s: 0.5, pejam: true, alis: -1, senyum: -1, air: 1, kiri: [100, 160 + goyang], kanan: [100, 160 - goyang]})}
        {Dani({y: 1600, s: 0.92, alas: null, lihat: Math.sin(f / 12), alis: 0.9, senyum: -0.8, kiri: [60, 120 + goyang], kanan: [26, 30 + goyang]})}
        <Kompor gosong />
      </Layar>
    );
  }
  return (
    <>
      <Layar x={540} y={1200} z={geser(f, m('b14') + 140, a('b14') + 14, 1.4, 1.6)}>
        <Dapur suasana="pagi" h={ESOK} />
        <Cucian x={260} y={1500} /><Cucian x={830} y={1520} />
        {Dani({y: 1510, s: 0.86, pose: 'duduk', alas: null, tunduk: 0.3, pejam: f % 50 > 34, alis: -0.9, senyum: -0.9, miring: -5, kiri: [24, 6], kanan: [24, 6]})}
        {Alya({x: 700, y: 1560, s: 0.44, senyum: 1, alis: 0.4, lihat: -0.6})}
      </Layar>
      {f > m('b14') + 140 && <Jam teks="10.00" mulai={m('b14') + 140} />}
    </>
  );
};

const Buku: React.FC = () => {
  const f = useCurrentFrame();
  const muncul = (t: number) => jalan(f, [t, t + 8], [0, 1]);
  const buku = <g transform="translate(0 -14)"><rect x={-46} y={-34} width={92} height={68} rx={5} fill="#a4564c" /><rect x={-40} y={-28} width={80} height={56} rx={3} fill="#fffcf1" /><path d="M0 -28V28" stroke="#c9c2b2" strokeWidth={3} /></g>;
  if (f < m('b16') - 10) {
    const beri = f > m('b15') + 50;
    return (
      <Layar x={540} y={1170} z={geser(f, adegan('buku').dari, m('b16'), 1.5, 1.75)}>
        <Dapur suasana="pagi" h={ESOK} />
        {Dani({x: 690, y: 1500, pose: 'jongkok', lihat: -0.8, alis: 0.5, senyum: -0.2})}
        {Raka({x: 420, lihat: 0.8, senyum: 0.3, alis: 0.4, kanan: beri ? [40, 84] : [20, 50], bawaKanan: buku})}
      </Layar>
    );
  }
  if (f < m('b17') - 6) return <BukuBelanja judul="Belanja Maret" isi={[{kiri: 'Susu Alya', kanan: '42.000', p: muncul(m('b16'))}, {kiri: 'Buku tulis Raka', kanan: '18.000', p: muncul(m('b16') + 38)}, {kiri: 'Vitamin Ayah', kanan: '35.000', p: muncul(m('b16') + 84)}]} />;
  if (f < m('b18') - 6) return <BukuBelanja judul="Belanja Maret" isi={[{kiri: 'Susu Alya', kanan: '42.000', p: 1}, {kiri: 'Buku tulis Raka', kanan: '18.000', p: 1}, {kiri: 'Vitamin Ayah', kanan: '35.000', p: 1}, {kiri: 'Sandal Ibu', kanan: 'bulan depan', p: muncul(m('b17')), tebal: true}]} />;
  if (f < m('b18') + 75) {
    const bulan = ['April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November'];
    const i = Math.min(7, Math.max(0, Math.floor(((f - m('b18') + 6) / 81) * 8)));
    return <BukuBelanja judul={`Belanja ${bulan[i]}`} isi={[{kiri: 'Susu Alya', kanan: `${43 + i}.000`, p: 1}, {kiri: ['Beras', 'Token listrik', 'Seragam Raka', 'Beras', 'Obat Alya', 'Token listrik', 'Sepatu Raka', 'Beras'][i], kanan: `${[74, 50, 95, 76, 28, 50, 120, 79][i]}.000`, p: 1}, {kiri: 'Vitamin Ayah', kanan: '35.000', p: 1}, {kiri: 'Sandal Ibu', kanan: 'bulan depan', p: 1, tebal: true}]} />;
  }
  if (f < m('b19') - 8) return <Layar x={540} y={1090} z={geser(f, m('b18') + 75, m('b19'), 2.3, 2.7)}><Dapur suasana="pagi" h={ESOK} />{Dani({tunduk: 0.8, alis: -0.9, senyum: -0.7, kiri: [16, -48], kanan: [16, -48]})}</Layar>;
  if (f < a('b19') + 10) return <BukuBelanja judul="Senin malam" isi={[{kiri: 'Ayam', kanan: '3 potong', p: muncul(m('b19'))}, {kiri: 'Ayah', kanan: '1', p: muncul(m('b19') + 30)}, {kiri: 'Raka', kanan: '1', p: muncul(m('b19') + 38)}, {kiri: 'Alya', kanan: '1', p: muncul(m('b19') + 46)}, {kiri: 'Ibu', kanan: 'sudah kenyang', p: muncul(m('b19') + 62), tebal: true}]} />;
  return <Layar x={540} y={1085} z={geser(f, a('b19') + 10, adegan('maaf').dari, 2.7, 3.2)}><Dapur suasana="pagi" h={ESOK} />{Dani({tunduk: 0.6, alis: -1, senyum: -0.9, air: tangis(f, a('b19') + 14), pejam: f > a('b19') + 44})}</Layar>;
};

const Maaf: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('maaf');
  const sari = (o: Prop = {}) => Sari({x: 640, y: 1470, s: 0.86, pose: 'bangku', alas: null, lihat: -0.7, tunduk: 0.2, alis: -0.5, senyum: 0.2, kiri: [14, -24], kanan: [14, -24], ...o});
  const dani = Dani({x: 370, y: 1500, s: 0.84, pose: 'jongkok', lihat: 0.85, tunduk: f > m('b21') + 60 ? 0.6 : -0.3, alis: -1, senyum: -0.6, air: 1, kanan: [44, 74]});
  let k: [number, number, number];
  let isi = <>{sari()}{dani}</>;
  if (f < a('b20') + 6) k = [510, 1140, geser(f, dari, a('b20') + 6, 1.55, 1.75)];
  else if (f < m('b21') - 6) { k = [640, 1060, geser(f, a('b20') + 6, m('b21'), 2.6, 2.8)]; isi = sari({alis: -1, senyum: -0.3, air: tangis(f, a('b20') + 8)}); }
  else if (f < m('b21') + 100) k = [400, 1195, geser(f, m('b21') - 6, m('b21') + 100, 2.2, 2.5)];
  else { k = [520, 1130, geser(f, m('b21') + 100, sampai, 1.75, 1.95)]; isi = <>{sari({air: 1, senyum: 0.9, alis: -0.3})}{dani}</>; }
  return <Layar x={k[0]} y={k[1]} z={k[2]}><Ranjang siang />{isi}</Layar>;
};

const Ulang: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('ulang');
  const BARU = '#d9826f';
  if (f < m('b22') + 52) {
    // Sandal baru, akhirnya.
    const maju = jalan(f, [dari, m('b22') + 44], [0, 1]);
    return <Layar x={540} y={1440 + maju * 30} z={4.2}><RumahDepan />{Sari({y: 1450 + maju * 40, alas: BARU, langkah: maju < 1 ? f / 5 : 0})}</Layar>;
  }
  if (f < m('b23') - 8) return <Layar x={540} y={1130} z={geser(f, m('b22') + 52, m('b23'), 1.6, 1.8)}><RumahDepan />{Dani({x: 720, y: 1490, lihat: -0.6, senyum: 0.9, alis: 0.3})}{Sari({x: 330, y: 1490, alas: BARU, lihat: 0.6, senyum: 0.9, alis: 0.3})}{Raka({x: 530, y: 1510, tunduk: 0.8, senyum: 0.9, kiri: [16, -46], kanan: [16, -46]})}<rect x={492} y={1300} width={76} height={56} rx={4} fill="#fffefa" stroke="#c9c2b2" strokeWidth={3} /></Layar>;
  if (f < a('b23') + 14) return <Formulir isi="Semuanya" tulis={jalan(f, [m('b23') + 34, m('b23') + 66], [0, 1])} tangan />;
  return <Layar x={340} y={1090} z={geser(f, a('b23') + 14, a('b23') + 44, 2.7, 2.9)}><RumahDepan />{Sari({x: 330, y: 1490, alas: BARU, lihat: 0.4, senyum: 1, alis: -0.3, air: 1})}</Layar>;
};

const Duluan: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('duluan');
  const dekat = f > a('b24') + 4;
  return <Layar x={dekat ? 850 : 540} y={dekat ? 1200 : 1180} z={dekat ? geser(f, a('b24') + 4, sampai, 2.1, 2.4) : geser(f, dari, a('b24') + 4, 1.0, 1.15)}><Keluarga isi={[1, 1, 1, 2]} dani={{lihat: 0.8, senyum: 1, alis: 0.4}} raka={{lihat: 0.8, senyum: 1, alis: 0.6}} alya={{lihat: 0.8, senyum: 1, alis: 0.6}} sari={{lihat: -0.4, senyum: 1, alis: -0.2, air: dekat ? 1 : undefined}} /></Layar>;
};

const Hikmah: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('hikmah');
  const potong = m('b26') - 10;
  if (f < potong) return <Layar x={540} y={1120} z={geser(f, dari, potong, 2.1, 1.7)} warna="#ffe9cf"><Dapur suasana="pagi" h={PEKAN} />{Sari({senyum: 1, alis: 0.3, lihat: 0, alas: '#d9826f'})}</Layar>;
  return (
    <Layar x={540} y={geser(f, potong, DURASI - 70, 1080, 960)} z={geser(f, potong, DURASI - 70, 1.35, 1.0)} warna="#fff1df">
      <RumahDepan terbuka={1} />
      {Dani({x: 340, y: 1480, s: 0.78, lihat: 0.4, senyum: 1, alis: 0.3})}{Sari({x: 660, y: 1480, s: 0.74, lihat: -0.4, senyum: 1, alis: 0.3, alas: '#d9826f'})}
      {Raka({x: 480, y: 1500, s: 0.5, senyum: 1, alis: 0.5})}{Alya({x: 800, y: 1500, senyum: 1, alis: 0.5, lihat: -0.4})}
      <Sandal x={210} y={1420} s={0.24} warna={LUSUH} tali="#5d554d" />
    </Layar>
  );
};

const ISI: Record<string, React.FC> = {form: Form, kerja: Kerja, pasar: PasarAdegan, makan: Makan, lelah: Lelah, sakit: Sakit, kacau: Kacau, buku: Buku, maaf: Maaf, ulang: Ulang, duluan: Duluan, hikmah: Hikmah};

export const Adegan: React.FC = () => {
  const f = useCurrentFrame();
  const {id, dari} = ADEGAN.find((x) => f >= x.dari && f < x.sampai) ?? ADEGAN[ADEGAN.length - 1];
  const Isian = ISI[id];
  const lompat = ['kerja', 'pasar', 'makan', 'lelah', 'sakit', 'maaf', 'ulang', 'duluan'].includes(id);
  return (
    <AbsoluteFill style={{background: '#05080f'}}>
      <Isian />
      {f < 90 && <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(40,24,16,.7),transparent 30%)', opacity: jalan(f, [70, 88], [1, 0])}} />}
      {lompat && <AbsoluteFill style={{background: '#05080f', opacity: jalan(f, [dari, dari + 12], [1, 0])}} />}
    </AbsoluteFill>
  );
};
