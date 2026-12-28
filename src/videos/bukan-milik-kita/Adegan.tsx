import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';
import {Orang} from '../../bersama/film/Orang';
import {Layar} from '../../bersama/film/Panggung';
import {Ranjang} from '../ibu-sudah-kenyang/Tempat';
import {Bangsal, Ember, Gelang, IsiSaku, Kursi, MejaPos, Pel, PosSatpam, Terminal} from './Tempat';
import {ADEGAN, DURASI, baris} from './waktu';

const m = (id: string) => baris(id).dari;
const a = (id: string) => baris(id).dari + baris(id).lama;
/** Frame di dalam satu baris, sebagai bagian dari panjangnya. */
const di = (id: string, bagian: number) => Math.round(baris(id).dari + baris(id).lama * bagian);
const geser = (f: number, dari: number, sampai: number, x: number, y: number) => interpolate(f, [dari, sampai], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const adegan = (id: string) => ADEGAN.find((x) => x.id === id)!;
type Prop = Partial<React.ComponentProps<typeof Orang>>;

const Darma = (o: Prop = {}) => <Orang siapa="darma" x={540} y={1500} s={0.84} alas="#2a2320" {...o} />;
const Jaka = (o: Prop = {}) => <Orang siapa="jaka" x={540} y={1500} s={0.86} alas="#15171f" {...o} />;
const Nenek = (o: Prop = {}) => <Orang siapa="nenek" x={540} y={1500} s={0.74} alas="#6b4a4f" {...o} />;
const Lila = (o: Prop = {}) => <Orang siapa="lila" x={540} y={1500} s={0.5} {...o} />;
const DEPAN: Prop = {kiri: [16, -46], kanan: [16, -46]};
const tangis = (f: number, t: number) => (f > t ? jalan(f, [t, t + 42], [0.01, 1]) : undefined);
const gelang = (x: number, y: number, s: number) => <g transform={`translate(${x} ${y}) scale(${s})`}><Gelang /></g>;
const TERLETAK = gelang(700, 1500, 0.26);
/** Terminal dengan bangku; lantainya kosong. */
const Ruang: React.FC<{children?: React.ReactNode; g?: boolean; polos?: boolean}> = ({children, g, polos}) => <><Terminal sepi polos={polos} /><Kursi x={210} y={1420} s={0.9} /><Kursi x={880} y={1420} s={0.9} />{g && TERLETAK}{children}</>;

const Temu: React.FC = () => {
  const f = useCurrentFrame();
  const t = di('b01', 0.52);
  if (f < t) return <Layar x={700} y={1500} z={geser(f, 0, t, 7.5, 6)}><Ruang g /></Layar>;
  return <Layar x={600} y={geser(f, t, adegan('temu').sampai, 1200, 1160)} z={geser(f, t, adegan('temu').sampai, 1.7, 1.45)}><Ruang g>{Darma({x: 520, y: 1490, lihat: f > a('b01') - 20 ? Math.sin(f / 9) : 0.8, tunduk: f > a('b01') - 20 ? 0 : 0.8, alis: 0.6, kanan: [18, -20]})}<g transform="translate(592 1440) rotate(5) scale(.72)"><Pel /></g></Ruang></Layar>;
};

const Kenal: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('kenal');
  const g = Math.sin(f / 9);
  if (f < m('b03') - 8) return <Layar x={540} y={1130} z={geser(f, dari, m('b03'), 1.05, 1.3)}><Ruang><g transform="translate(300 1520) scale(.8)"><Ember /></g>{Darma({y: 1490, tunduk: 0.6, senyum: 0.4, miring: g * 2, kiri: [20 + g * 8, -30], kanan: [30 + g * 8, 6]})}<g transform={`translate(${640 + g * 34} 1440) rotate(${-g * 8}) scale(.78)`}><Pel /></g></Ruang></Layar>;
  if (f < di('b03', 0.14)) return <Layar x={540} y={1110} z={2}><Ruang>{Darma({y: 1490, tunduk: 0.9, alis: -0.6, senyum: -0.3, kanan: [22, -26]})}</Ruang></Layar>;
  return <IsiSaku resep={jalan(f, [di('b03', 0.52), di('b03', 0.62)], [0, 1])} />;
};

const Sakit = (o: Prop = {}) => <><g transform="translate(560 1190) rotate(-90)">{Lila({x: 0, y: 0, s: 0.62, alas: null, alis: -0.7, senyum: -0.4, ...o})}</g><path d="M330 1130Q460 1080 620 1120L650 1290Q480 1320 320 1290Z" fill="#c9a0b8" /></>;
const Rumah: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('rumah');
  const ayah = (o: Prop = {}) => Darma({x: 650, y: 1490, lihat: -0.7, tunduk: 0.6, alis: -0.8, senyum: -0.4, kiri: [70, 62], ...o});
  if (f < m('b05') - 6) return <Layar x={430} y={1160} z={geser(f, dari, m('b05'), 1.8, 2.05)}><Ranjang><Sakit />{ayah()}</Ranjang></Layar>;
  const dekat = f > di('b05', 0.5);
  return <Layar x={dekat ? 650 : 480} y={dekat ? 1070 : 1140} z={dekat ? geser(f, di('b05', 0.5), sampai, 2.4, 2.8) : 1.35}><Ranjang><Sakit pejam />{ayah(dekat ? {lihat: 0, tunduk: 0.8, alis: -1, senyum: -0.7} : {})}</Ranjang></Layar>;
};

const Bimbang: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('bimbang');
  // Gelang di telapak tangan.
  if (f < m('b07') - 10) return <Layar x={540} y={1250} z={geser(f, dari, m('b07'), 3, 3.6)}><Ruang>{Darma({y: 1490, tunduk: 1, alis: -0.4, ...DEPAN})}{gelang(540, 1254, 0.5)}</Ruang></Layar>;
  const toleh = f < di('b07', 0.36) ? 1 : f < di('b07', 0.7) ? -1 : 0;
  if (f < m('b08') - 4) return <Layar x={540} y={1090} z={toleh ? 1.9 : geser(f, di('b07', 0.7), m('b08'), 2.4, 2.8)}><Ruang>{Darma({y: 1490, lihat: toleh, alis: 0.2, senyum: -0.4, ...DEPAN})}{gelang(540, 1254, 0.3)}</Ruang></Layar>;
  // Dari atas: ia sendirian di ruang yang luas.
  if (f < a('b08') + 6) return <Layar x={540} y={geser(f, m('b08') - 4, a('b08') + 6, 1130, 1060)} z={geser(f, m('b08') - 4, a('b08') + 6, 0.95, 0.82)} warna="#ffe9c4"><Ruang>{Darma({y: 1490, tunduk: -0.6, alis: 0.2, ...DEPAN})}</Ruang></Layar>;
  return <Layar x={540} y={1085} z={geser(f, a('b08') + 6, sampai, 2.6, 3)}><Ruang>{Darma({y: 1490, tunduk: 0.7, alis: -1, senyum: -0.2, pejam: f > a('b08') + 16, air: tangis(f, a('b08') + 16), ...DEPAN})}</Ruang></Layar>;
};

const Lapor: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('lapor');
  const jaka = (o: Prop = {}) => Jaka({x: 720, y: 1500, lihat: -0.7, ...o});
  const darma = (o: Prop = {}) => Darma({x: 340, y: 1500, lihat: 0.7, ...o});
  const pos = (isi: React.ReactNode) => <><PosSatpam />{isi}<MejaPos /></>;
  if (f < m('b10') - 6) return <Layar x={530} y={1130} z={geser(f, dari, m('b10'), 1.35, 1.5)}>{pos(<>{jaka({alis: 0.5})}{darma({kanan: [48, 78], alis: 0.1})}</>)}{gelang(510, 1278, 0.36)}</Layar>;
  if (f < m('b11') - 6) return <Layar x={700} y={1080} z={geser(f, m('b10') - 6, m('b11'), 2.1, 2.3)}>{pos(jaka({alis: -0.7, senyum: -0.4}))}</Layar>;
  return <Layar x={350} y={1080} z={geser(f, m('b11') - 6, sampai, 2.2, 2.6)}>{pos(darma({alis: -0.5, senyum: f > a('b11') ? 0.5 : 0, tunduk: f < di('b11', 0.5) ? 0.5 : 0}))}</Layar>;
};

const NenekAdegan: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('nenek');
  const g = Math.sin(f / 2.5) * 2;
  const nenek = (o: Prop = {}) => Nenek({x: 350, y: 1500, lihat: 0.7, alis: -0.8, senyum: -0.3, kiri: [16, -46 + g], kanan: [16, -46 - g], ...o});
  const darma = (o: Prop = {}) => Darma({x: 640, y: 1500, lihat: -0.7, ...o});
  const latar = (isi: React.ReactNode) => <><PosSatpam />{isi}</>;
  if (f < m('b13') - 6) {
    const maju = geser(f, dari, di('b12', 0.6), -330, 0);
    return <Layar x={510} y={1130} z={geser(f, dari, m('b13'), 1.3, 1.5)}>{latar(<>{nenek({x: 350 + maju, langkah: maju < 0 ? f / 8 : 0})}{darma({alis: 0.3})}{Jaka({x: 860, y: 1500, lihat: -0.7})}</>)}</Layar>;
  }
  if (f < m('b14') - 6) return <Layar x={350} y={1130} z={geser(f, m('b13') - 6, m('b14'), 2.2, 2.4)}>{latar(nenek())}{gelang(350, 1290 + g * 0.4, 0.36)}</Layar>;
  if (f < a('b14') + 10) return <Layar x={350} y={1100} z={geser(f, m('b14') - 6, a('b14') + 10, 2.4, 2.8)}>{latar(nenek({alis: -1, air: tangis(f, di('b14', 0.4))}))}{gelang(350, 1290 + g * 0.4, 0.36)}</Layar>;
  const lega = f > m('b15') + 30;
  return <Layar x={640} y={1080} z={geser(f, a('b14') + 10, sampai, 2.2, 3)}>{latar(darma({lihat: lega ? 0 : -0.7, tunduk: lega ? 0.7 : 0, alis: lega ? -1 : 0.7, senyum: -0.4, air: tangis(f, di('b15', 0.5)), pejam: f > a('b15') + 8}))}</Layar>;
};

const Malam: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('malam');
  const ayah = (o: Prop = {}) => Darma({x: 640, y: 1490, lihat: -0.7, tunduk: 0.4, senyum: 0.3, kiri: [70, 62], ...o});
  if (f < m('b17') - 6) return <Layar x={430} y={1160} z={geser(f, dari, m('b17'), 1.7, 1.85)}><Ranjang><Sakit alis={0.4} />{ayah()}</Ranjang></Layar>;
  if (f < m('b18') - 6) return <Layar x={640} y={1080} z={geser(f, m('b17') - 6, m('b18'), 2.3, 2.5)}><Ranjang><Sakit />{ayah({senyum: 0.6, alis: -0.2})}</Ranjang></Layar>;
  if (f < m('b19') - 14) return <Layar x={300} y={1180} z={geser(f, m('b18') - 6, m('b19'), 2.7, 3)}><Ranjang><Sakit alis={-0.6} /></Ranjang></Layar>;
  // Berdoa di sisi ranjang.
  return <Layar x={450} y={1160} z={geser(f, m('b19') - 14, sampai, 1.45, 1.65)}><Ranjang><Sakit pejam={f > a('b19')} senyum={0.3} alis={0} /></Ranjang>{Darma({x: 640, y: 1500, pose: 'duduk', alas: null, tunduk: -0.7, alis: -0.8, senyum: 0.1, air: tangis(f, di('b19', 0.4)), pejam: f > a('b19') + 6, kiri: [14, -140], kanan: [14, -140]})}</Layar>;
};

const EmberAdegan: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('ember');
  const ember = <g transform="translate(560 1290) scale(.8)"><Ember isi={1} /></g>;
  const pos = (isi: React.ReactNode) => <><PosSatpam />{isi}<MejaPos />{ember}</>;
  const jaka = (o: Prop = {}) => Jaka({x: 760, y: 1500, lihat: -0.7, senyum: 0.8, alis: 0.4, ...o});
  const darma = (o: Prop = {}) => Darma({x: 320, y: 1500, lihat: 0.7, ...o});
  const t1 = di('b20', 0.4);
  const t2 = di('b20', 0.68);
  if (f < t1) return <Layar x={500} y={1160} z={geser(f, dari, t1, 1.35, 1.5)}><Ruang>{Darma({x: 500, y: 1490, lihat: Math.sin(f / 10), tunduk: 0.4, alis: 0.5, kiri: [40, 70]})}<g transform="translate(640 1440) rotate(6) scale(.76)"><Pel /></g></Ruang></Layar>;
  if (f < t2) return <Layar x={510} y={1120} z={1.35}>{pos(<>{jaka()}{darma({alis: 0.5})}</>)}</Layar>;
  if (f < m('b21') - 8) return <Layar x={560} y={1190} z={geser(f, t2, m('b21'), 3, 4)}>{pos(null)}</Layar>;
  if (f < m('b22') - 8) return (
    <Layar x={530} y={1100} z={geser(f, m('b21') - 8, m('b22'), 1.02, 1.12)}>
      <PosSatpam />
      <Orang siapa="arif" x={60} y={1470} s={0.8} lihat={0.6} senyum={0.9} alis={0.3} /><Orang siapa="karto" x={960} y={1470} s={0.8} lihat={-0.6} senyum={0.9} alis={0.3} /><Orang siapa="rina" x={190} y={1480} s={0.76} lihat={0.6} senyum={0.9} alis={0.3} /><Orang siapa="hendra" x={870} y={1490} s={0.8} lihat={-0.6} senyum={0.9} alis={0.3} />
      {jaka({x: 720})}{darma({x: 350, alis: 0.7, lihat: 0.4})}<MejaPos x={620} />{ember}
    </Layar>
  );
  if (f < di('b22', 0.62)) return <Layar x={740} y={1080} z={geser(f, m('b22') - 8, di('b22', 0.62), 2.1, 2.3)}>{pos(jaka({senyum: 0.6}))}</Layar>;
  return <Layar x={330} y={1080} z={geser(f, di('b22', 0.62), sampai, 2.2, 2.9)}>{pos(darma({tunduk: 0.6, lihat: 0.3, alis: -1, senyum: 0.3, air: tangis(f, di('b22', 0.62) + 6), pejam: f > a('b22') + 6, ...DEPAN}))}</Layar>;
};

/** Anak berbaring di ranjang bangsal, sudah diselimuti. */
const Pasien: React.FC<{siapa: 'lila' | 'raka'; o?: Prop}> = ({siapa, o}) => <><g transform="translate(250 1204) rotate(-90)"><Orang siapa={siapa} x={0} y={0} s={0.56} alas={null} senyum={0.9} alis={0.4} {...o} /></g><path d="M36 1156Q180 1110 370 1160L396 1282Q200 1306 40 1282Z" fill={siapa === 'lila' ? '#e8b3c4' : '#9cc0dc'} /></>;
const Sembuh: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('sembuh');
  const bangsal = <Bangsal kiri={<Pasien siapa="lila" o={{lihat: -0.2}} />} kanan={<Pasien siapa="raka" />} />;
  const dua = (d: Prop = {}, n: Prop = {}) => <>{bangsal}{Darma({x: 430, y: 1530, lihat: 0.6, senyum: 0.7, alis: 0.2, ...d})}{Nenek({x: 655, y: 1530, lihat: -0.6, senyum: 0.9, alis: 0.2, ...n})}</>;
  const t = di('b23', 0.64);
  if (f < t) return <Layar x={540} y={1130} z={geser(f, dari, t, 0.84, 0.94)}>{dua({lihat: 0.2}, {lihat: 0.5})}</Layar>;
  if (f < m('b24') - 6) return <Layar x={650} y={1130} z={geser(f, t, m('b24'), 2.2, 2.4)}>{dua({}, {})}</Layar>;
  if (f < a('b24') + 6) return <Layar x={545} y={1130} z={geser(f, m('b24') - 6, a('b24') + 6, 1.7, 1.85)}>{dua({alis: -0.4}, {...DEPAN})}</Layar>;
  return <Layar x={150} y={1190} z={geser(f, a('b24') + 6, sampai, 2.3, 2.7)}>{bangsal}</Layar>;
};

const Hikmah: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('hikmah');
  const potong = m('b26') - 10;
  const g = Math.sin(f / 9);
  const mengepel = <>{Darma({y: 1490, tunduk: f < potong ? 0.5 : -0.3, senyum: 0.9, alis: 0.2, miring: g * 2, kiri: [20 + g * 8, -30], kanan: [30 + g * 8, 6]})}<g transform={`translate(${640 + g * 34} 1440) rotate(${-g * 8}) scale(.78)`}><Pel /></g></>;
  if (f < potong) return <Layar x={540} y={1110} z={geser(f, dari, potong, 1.9, 1.6)}><Ruang>{mengepel}</Ruang></Layar>;
  // Lila sudah sehat dan menemani ayahnya bekerja.
  return <Layar x={540} y={geser(f, potong, DURASI - 70, 1130, 1050)} z={geser(f, potong, DURASI - 70, 1.3, 0.92)} warna="#ffeccd"><Ruang polos>{mengepel}<g transform="translate(300 1530) scale(.8)"><Ember /></g>{Lila({x: 830, y: 1500, lihat: -0.6, senyum: 1, alis: 0.6, kanan: [70, 160 + Math.sin(f / 6) * 14]})}</Ruang></Layar>;
};

const ISI: Record<string, React.FC> = {temu: Temu, kenal: Kenal, rumah: Rumah, bimbang: Bimbang, lapor: Lapor, nenek: NenekAdegan, malam: Malam, ember: EmberAdegan, sembuh: Sembuh, hikmah: Hikmah};

export const Adegan: React.FC = () => {
  const f = useCurrentFrame();
  const {id, dari} = ADEGAN.find((x) => f >= x.dari && f < x.sampai) ?? ADEGAN[ADEGAN.length - 1];
  const Isian = ISI[id];
  return (
    <AbsoluteFill style={{background: '#05080f'}}>
      <Isian />
      {f < 90 && <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(24,30,38,.75),transparent 34%)', opacity: jalan(f, [70, 88], [1, 0])}} />}
      {id !== 'temu' && <AbsoluteFill style={{background: '#05080f', opacity: jalan(f, [dari, dari + 12], [1, 0])}} />}
    </AbsoluteFill>
  );
};
