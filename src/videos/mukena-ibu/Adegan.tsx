import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';
import {Orang} from '../../bersama/film/Orang';
import {Layar} from '../../bersama/film/Panggung';
import {RuangMakan, RumahDepan} from '../berangkat-kerja/Tempat';
import {AntreanDaring, DalamMusala, Lipatan, Musala, Stadion, Tabungan, TasDekat} from './Tempat';
import {ADEGAN, DURASI, baris} from './waktu';

const m = (id: string) => baris(id).dari;
const a = (id: string) => baris(id).dari + baris(id).lama;
/** Frame di dalam satu baris, sebagai bagian dari panjangnya. */
const di = (id: string, bagian: number) => Math.round(baris(id).dari + baris(id).lama * bagian);
const geser = (f: number, dari: number, sampai: number, x: number, y: number) => interpolate(f, [dari, sampai], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const adegan = (id: string) => ADEGAN.find((x) => x.id === id)!;
type Semua = React.ComponentProps<typeof Orang>;
type Prop = Partial<Semua>;

const Dinda = (o: Prop = {}) => <Orang siapa="dinda" x={540} y={1500} s={0.78} alas="#e8e4f0" {...o} />;
const Vio = (o: Prop = {}) => <Orang siapa="vio" x={540} y={1500} s={0.77} alas="#c65f80" {...o} />;
const Mama = (o: Prop = {}) => <Orang siapa="mama" x={540} y={1500} s={0.78} alas="#6b4a4f" {...o} />;
const DEPAN: Prop = {kiri: [16, -46], kanan: [16, -46]};
const DOA: Prop = {kiri: [14, -140], kanan: [14, -140]};
const tangis = (f: number, t: number) => (f > t ? jalan(f, [t, t + 42], [0.01, 1]) : undefined);
const lipat = (x: number, y: number, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`}><Lipatan /></g>;

/** Barisan perempuan yang antre menuju pintu musala. */
const ANTRE: [Semua['siapa'], number][] = [['tika', 760], ['rina', 640], ['kakak', 400], ['ratna', 280], ['nisa', 160], ['sari', 40], ['ibu', -80]];
const Antrean: React.FC<{tanpa?: string[]; geserX?: number}> = ({tanpa = [], geserX = 0}) => {
  const f = useCurrentFrame();
  return <>{ANTRE.filter(([n]) => !tanpa.includes(n)).map(([n, x], i) => <Orang key={n} siapa={n} x={x + geserX} y={1486 + (i % 2) * 10} s={0.74} lihat={0.6 + Math.sin(f / 40 + i * 2) * 0.3} tunduk={i % 3 ? 0 : 0.4} senyum={0.2} />)}</>;
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  if (f < m('b02') - 6) return <AntreanDaring p={jalan(f, [0, m('b02') - 14], [0.15, 1])} />;
  const t = di('b02', 0.5);
  if (f < t) return <Layar x={geser(f, m('b02') - 6, t, 240, 420)} y={1160} z={1.05}><Musala /><Antrean />{Dinda({x: 520, y: 1500, lihat: 0.6})}</Layar>;
  return <Layar x={520} y={1085} z={geser(f, t, adegan('hook').sampai, 2.1, 2.5)}><Musala /><Antrean />{Dinda({x: 520, y: 1500, lihat: -0.8, alis: -0.6, senyum: -0.5})}</Layar>;
};

const Tiket: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('tiket');
  const t = di('b03', 0.28);
  if (f < t) return <Layar x={540} y={1090} z={geser(f, dari, t, 2, 2.2)}><RuangMakan />{Dinda({y: 1500, s: 0.84, senyum: 1, alis: 0.6, ...DEPAN})}</Layar>;
  return <AbsoluteFill style={{transform: `scale(${geser(f, t, sampai, 1, 1.06)})`}}><Tabungan bulan={geser(f, t, di('b03', 0.66), 0.4, 8)} tiket={jalan(f, [di('b03', 0.68), di('b03', 0.76)], [0, 1])} /></AbsoluteFill>;
};

const Pamit: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('pamit');
  const ibu = (o: Prop = {}) => Mama({x: 360, y: 1490, lihat: 0.7, senyum: 0.6, ...o});
  const dinda = (o: Prop = {}) => Dinda({x: 690, y: 1490, lihat: -0.7, ...o});
  const latar = (isi: React.ReactNode) => <><RumahDepan terbuka={1} />{isi}</>;
  if (f < m('b05') - 6) return <Layar x={530} y={1130} z={geser(f, dari, m('b05'), 1.45, 1.6)}>{latar(<>{ibu({kanan: [40, 80]})}{dinda({senyum: 0.5})}{lipat(496, 1212, 0.8)}</>)}</Layar>;
  if (f < m('b06') - 6) return <Layar x={690} y={1080} z={geser(f, m('b05') - 6, m('b06'), 2.2, 2.4)}>{latar(dinda({alis: f > di('b05', 0.55) ? 0.8 : -0.2, senyum: 0.1}))}</Layar>;
  if (f < m('b07') - 6) return <Layar x={360} y={1090} z={geser(f, m('b06') - 6, m('b07'), 2.2, 2.5)}>{latar(<>{ibu({...DEPAN, senyum: 0.9, alis: 0.2})}{lipat(360, 1282, 0.8)}</>)}</Layar>;
  return <AbsoluteFill style={{transform: `scale(${geser(f, m('b07') - 6, sampai, 1, 1.06)})`}}><TasDekat masuk={jalan(f, [m('b07') + 26, m('b07') + 70], [0, 1])} /></AbsoluteFill>;
};

const Azan: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('azan');
  const t = di('b08', 0.56);
  if (f < t) return <Layar x={540} y={geser(f, dari, t, 1060, 1120)} z={geser(f, dari, t, 0.95, 1.2)}><Stadion gerbang />{Dinda({x: 460, y: 1500, lihat: f > di('b08', 0.3) ? 0.9 : 0, alis: 0.5, senyum: f > di('b08', 0.3) ? 0 : 0.9})}{Vio({x: 640, y: 1500, senyum: 1, alis: 0.6, kanan: [60, 160 + Math.sin(f / 6) * 14]})}</Layar>;
  if (f < m('b09') - 6) return <Layar x={geser(f, t, m('b09'), 700, 330)} y={1140} z={1.1}><Musala /><Antrean geserX={40} /></Layar>;
  if (f < m('b10') - 8) return <Layar x={560} y={1120} z={geser(f, m('b09') - 6, m('b10'), 1.7, 1.85)}><Stadion gerbang />{Dinda({x: 440, y: 1500, lihat: 0.6, alis: -0.4, senyum: -0.1})}{Vio({x: 680, y: 1500, lihat: -0.5, senyum: 0.9, alis: 0.8, kiri: [62, 84 + Math.sin(f / 5) * 8]})}</Layar>;
  // Ia menimbang: menoleh ke pintu masuk, lalu ke antrean musala.
  const u = di('b10', 0.24);
  const v = di('b10', 0.54);
  if (f < u) return <Layar x={440} y={1080} z={geser(f, m('b10') - 8, u, 2.3, 2.4)}><Stadion gerbang />{Dinda({x: 440, y: 1500, lihat: 0, tunduk: 0.5, alis: -0.5, senyum: -0.3})}</Layar>;
  if (f < v) return <Layar x={540} y={1150} z={geser(f, u, v, 1.9, 2.3)}><Stadion gerbang mulai /></Layar>;
  if (f < a('b10') - 24) return <Layar x={870} y={1160} z={geser(f, v, a('b10') - 24, 1.9, 2.3)}><Musala /><Antrean /></Layar>;
  if (f < m('b11') - 6) return <Layar x={440} y={1075} z={geser(f, a('b10') - 24, m('b11'), 2.8, 3.1)}><Stadion gerbang />{Dinda({x: 440, y: 1500, tunduk: 0.7, alis: -1, senyum: -0.4, pejam: f > a('b10') + 10})}</Layar>;
  const pergi = geser(f, a('b11') + 2, sampai, 0, -260);
  return <Layar x={540} y={1130} z={1.5}><Stadion gerbang />{Dinda({x: 440 + pergi, y: 1500, lihat: pergi ? -0.7 : 0.6, senyum: 0.6, alis: 0.1, langkah: pergi ? f / 6 : 0})}{Vio({x: 680, y: 1500, lihat: -0.6, alis: 0.8, senyum: -0.1})}</Layar>;
};

const Pinjam: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('pinjam');
  const kakak = (o: Prop = {}) => <Orang siapa="kakak" x={400} y={1490} s={0.78} lihat={0.7} {...o} />;
  if (f < m('b13') - 6) return <Layar x={470} y={1120} z={geser(f, dari, m('b13'), 1.8, 1.95)}><Musala /><Antrean tanpa={['kakak']} />{kakak({alis: -0.5, senyum: 0.2, kanan: [40, 60]})}{Dinda({x: 560, y: 1500, lihat: -0.7, alis: 0.5})}</Layar>;
  const t = di('b13', 0.4);
  if (f < t) return <Layar x={470} y={1140} z={geser(f, m('b13') - 6, t, 2, 2.1)}><Musala /><Antrean tanpa={['kakak']} />{kakak({senyum: 1, alis: 0.4, kanan: [36, 74]})}{Dinda({x: 560, y: 1500, lihat: -0.7, senyum: 0.8, kiri: [36, 74]})}{lipat(478, 1258, 0.7)}</Layar>;
  if (f < m('b14') - 8) {
    // Mukena yang sama berpindah dari satu orang ke orang lain.
    const urut: Semua['siapa'][] = ['kakak', 'ratna', 'nisa', 'sari', 'rina', 'tika', 'ibu', 'salsa'];
    const i = Math.min(urut.length - 1, Math.floor(((f - t) / (m('b14') - 8 - t)) * urut.length));
    return <Layar x={540} y={1130} z={2 + (f % 14) * 0.006}><DalamMusala /><Orang siapa={urut[i]} busana="mukena" x={540} y={1500} s={urut[i] === 'salsa' ? 0.62 : 0.84} alas={null} senyum={0.8} alis={0.2} lihat={i % 2 ? 0.3 : -0.3} {...DEPAN} /></Layar>;
  }
  const n = Math.round(jalan(f, [m('b14') - 6, di('b14', 0.85)], [8, 37]));
  return (
    <>
      <Layar x={500} y={1120} z={geser(f, m('b14') - 8, sampai, 1.25, 1.45)}><Musala /><Antrean geserX={geser(f, m('b14') - 8, sampai, 0, 60)} />{Dinda({x: 520, y: 1530, s: 0.8, senyum: 0.9, alis: 0.3, lihat: 0.3})}</Layar>
      <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(14,14,34,.65),transparent 36%)'}} /><div style={{position: 'absolute', top: 190, width: 1080, textAlign: 'center', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 210, lineHeight: 1, color: '#fff6e2', textShadow: '0 4px 26px rgba(0,0,0,.6)'}}>{n}</div>
    </>
  );
};

const Lagu: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('lagu');
  if (f < di('b15', 0.5)) return <Layar x={540} y={geser(f, dari, di('b15', 0.5), 960, 1040)} z={geser(f, dari, di('b15', 0.5), 0.92, 1.1)}><Stadion mulai /></Layar>;
  const lega = f > m('b16') - 4;
  return <Layar x={520} y={1085} z={lega ? geser(f, m('b16') - 4, sampai, 2.5, 2.8) : geser(f, di('b15', 0.5), m('b16'), 1.8, 2.1)}><Musala mulai /><Antrean geserX={60} />{Dinda({x: 520, y: 1510, lihat: lega ? 0.2 : -0.8, alis: lega ? 0.3 : -0.4, senyum: lega ? 0.9 : -0.1})}</Layar>;
};

/** Dinda bermukena, duduk berdoa di antara jamaah. */
const Doa: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('doa');
  const dekat = f > di('b17', 0.42);
  const jamaah: [Semua['siapa'], number][] = [['ratna', 60], ['nisa', 300], ['rina', 780], ['sari', 1020]];
  return (
    <Layar x={540} y={dekat ? 1200 : 1180} z={dekat ? geser(f, di('b17', 0.42), sampai, 2.2, 2.7) : geser(f, dari, di('b17', 0.42), 1.05, 1.25)}>
      <DalamMusala />
      {jamaah.map(([n, x]) => <Orang key={n} siapa={n} busana="mukena" pose="duduk" x={x} y={1510} s={0.8} alas={null} tunduk={0.8} pejam {...DOA} />)}
      {Dinda({busana: 'mukena', pose: 'duduk', y: 1580, s: 0.9, alas: null, tunduk: dekat ? -0.4 : 0.6, alis: -1, senyum: -0.2, air: tangis(f, di('b17', 0.5)), pejam: f > a('b17') + 4, ...DOA})}
    </Layar>
  );
};

const VioAdegan: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('vio');
  const maju = geser(f, dari, m('b18') + 6, -240, 0);
  const beri = f > a('b18') + 6;
  return <Layar x={470} y={1120} z={geser(f, dari, sampai, 1.5, 1.8)}><Musala mulai />{Vio({x: 370 + maju, y: 1500, lihat: 0.7, langkah: maju < 0 ? f / 5 : 0, senyum: 0.6, alis: -0.2, ...(beri ? {kanan: [36, 74]} : {})})}{Dinda({x: 580, y: 1500, lihat: -0.7, senyum: beri ? 1 : 0.2, alis: 0.7, kiri: beri ? [36, 74] : [16, -30]})}{lipat(beri ? 474 : 552, beri ? 1256 : 1290, 0.7)}</Layar>;
};

const Pulang: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('pulang');
  const ibu = (o: Prop = {}) => Mama({x: 370, y: 1500, lihat: 0.7, ...o});
  const dinda = (o: Prop = {}) => Dinda({x: 690, y: 1500, lihat: -0.7, ...o});
  if (f < m('b20') - 6) return <Layar x={530} y={1140} z={geser(f, dari, m('b20'), 1.6, 1.75)}><RuangMakan />{ibu({...DEPAN, tunduk: f < di('b19', 0.5) ? 0.8 : 0, alis: 0.6})}{lipat(370, 1290, 0.8)}{[0, 1, 2].map((i) => { const p = ((f + i * 14) % 42) / 42; return <ellipse key={i} cx={334 + i * 34} cy={1292 + p * 130} rx={4} ry={7} fill="#cfeefa" opacity={1 - p} />; })}{dinda({senyum: 0.5})}</Layar>;
  if (f < a('b20') + 10) return <Layar x={690} y={1085} z={geser(f, m('b20') - 6, a('b20') + 10, 2.2, 2.5)}><RuangMakan />{dinda({senyum: 0.9, alis: 0.2})}</Layar>;
  if (f < m('b22') - 6) return <Layar x={370} y={1090} z={geser(f, a('b20') + 10, m('b22'), 2.3, 2.7)}><RuangMakan />{ibu({...DEPAN, senyum: 0.8, alis: -0.5, air: tangis(f, a('b20') + 14)})}{lipat(370, 1290, 0.8)}</Layar>;
  if (f < a('b22') + 8) return <Layar x={690} y={1080} z={geser(f, m('b22') - 6, a('b22') + 8, 2.5, 2.8)}><RuangMakan />{dinda({alis: -0.9, senyum: 0.2, air: tangis(f, di('b22', 0.4))})}</Layar>;
  return <Layar x={530} y={1130} z={geser(f, a('b22') + 8, sampai, 1.8, 1.95)}><RuangMakan />{Mama({x: 450, y: 1500, lihat: 0.6, senyum: 1, alis: -0.3, air: 1, kanan: [66, 86]})}{Dinda({x: 620, y: 1500, lihat: -0.6, senyum: 0.9, alis: -0.4, air: 1, pejam: true, miring: -8})}</Layar>;
};

const Hikmah: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('hikmah');
  const potong = m('b24') - 10;
  if (f < potong) return <Layar x={540} y={1100} z={geser(f, dari, potong, 1.7, 1.5)}><Stadion mulai />{Dinda({x: 450, y: 1500, senyum: 1, alis: 0.5, lihat: 0.3})}{Vio({x: 640, y: 1500, senyum: 1, alis: 0.5, lihat: -0.3, kanan: [60, 160 + Math.sin(f / 6) * 14]})}</Layar>;
  return (
    <Layar x={540} y={geser(f, potong, DURASI - 70, 1200, 1060)} z={geser(f, potong, DURASI - 70, 1.7, 1.0)} warna="#fff1df">
      <DalamMusala />
      {([['ratna', 90], ['nisa', 990]] as [Semua['siapa'], number][]).map(([n, x]) => <Orang key={n} siapa={n} busana="mukena" pose="duduk" x={x} y={1500} s={0.8} alas={null} tunduk={0.8} pejam {...DOA} />)}
      {Vio({busana: 'mukena', pose: 'duduk', x: 700, y: 1560, s: 0.86, alas: null, tunduk: 0.6, pejam: true, senyum: 0.5, ...DOA})}{Dinda({busana: 'mukena', pose: 'duduk', x: 390, y: 1560, s: 0.86, alas: null, tunduk: -0.2, senyum: 0.8, ...DOA})}
    </Layar>
  );
};

const ISI: Record<string, React.FC> = {hook: Hook, tiket: Tiket, pamit: Pamit, azan: Azan, pinjam: Pinjam, lagu: Lagu, doa: Doa, vio: VioAdegan, pulang: Pulang, hikmah: Hikmah};

export const Adegan: React.FC = () => {
  const f = useCurrentFrame();
  const {id, dari} = ADEGAN.find((x) => f >= x.dari && f < x.sampai) ?? ADEGAN[ADEGAN.length - 1];
  const Isian = ISI[id];
  return (
    <AbsoluteFill style={{background: '#05080f'}}>
      <Isian />
      {id !== 'hook' && <AbsoluteFill style={{background: '#05080f', opacity: jalan(f, [dari, dari + 12], [1, 0])}} />}
    </AbsoluteFill>
  );
};
