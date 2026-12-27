import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';
import {Orang} from '../../bersama/film/Orang';
import {Layar} from '../../bersama/film/Panggung';
import {RuangMakan, RumahDepan} from '../berangkat-kerja/Tempat';
import {Bangku, Dapur, type Halaman, KalenderDekat, KalenderDinding, KembangApi, MejaTulis} from './Tempat';
import {ADEGAN, DURASI, baris} from './waktu';

const m = (id: string) => baris(id).dari;
const a = (id: string) => baris(id).dari + baris(id).lama;
const geser = (f: number, dari: number, sampai: number, x: number, y: number) => interpolate(f, [dari, sampai], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const adegan = (id: string) => ADEGAN.find((x) => x.id === id)!;
type Prop = Partial<React.ComponentProps<typeof Orang>>;

const H = {
  maret: {tgl: 12, hari: 'Kamis', bulan: 'MARET 2026', tulisan: 'Hari ini Bima pulang cepat. Alhamdulillah.'},
  september: {tgl: 28, hari: 'Senin', bulan: 'SEPTEMBER 2026', tulisan: 'Hujan pertama. Alhamdulillah, sejuk.'},
  oktober: {tgl: 1, hari: 'Kamis', bulan: 'OKTOBER 2026', tulisan: 'Jangan lupa sarapan, Nak. Adikmu juga.'},
  november: {tgl: 10, hari: 'Selasa', bulan: 'NOVEMBER 2026', tulisan: 'Salsa ulang tahun. Buatkan nasi kuning, ya.'},
  desember: {tgl: 20, hari: 'Minggu', bulan: 'DESEMBER 2026', tulisan: 'Kalau rindu Ibu, kirimkan doa. Allah pasti mendengarnya.'},
  akhir: {tgl: 31, hari: 'Kamis', bulan: 'DESEMBER 2026', tulisan: 'Kamu sudah melewati tahun yang berat. Ibu bangga padamu.'},
  januari: {tgl: 1, hari: 'Jumat', bulan: 'JANUARI 2027', tulisan: 'Hari ini, Salsa tertawa lagi. Alhamdulillah.'},
} satisfies Record<string, Halaman>;
const kosong = (h: Halaman): Halaman => ({...h, tulisan: undefined});

const Bima = (o: Prop = {}) => <Orang siapa="bima" x={440} y={1500} s={0.8} alas={null} {...o} />;
const Ibu = (o: Prop = {}) => <Orang siapa="ibu" x={450} y={1500} s={0.76} {...o} />;
const Salsa = (o: Prop = {}) => <Orang siapa="salsa" x={330} y={1400} s={0.5} alas={null} {...o} />;
const menulis = (f: number): Prop => ({kiri: [70 + Math.sin(f / 5) * 1.5, 130 + Math.sin(f / 3.5) * 4]});
const pena = (f: number) => <path d="M0 0l26-46" stroke="#2f4f95" strokeWidth={8} strokeLinecap="round" transform={`translate(${272 + Math.sin(f / 3.5) * 5} ${1112 + Math.cos(f / 5) * 3})`} />;

const Kini: React.FC = () => {
  const f = useCurrentFrame();
  if (f < m('b02') - 8) {
    // Dekat ke tulisan, lalu berhenti pada kalimat pertama.
    return <KalenderDekat h={H.maret} tulis={jalan(f, [0, 80], [0.1, 1])} turun={jalan(f, [72, 100], [1, 0])} />;
  }
  const p = [m('b02') - 8, adegan('dulu').dari] as const;
  return <Layar x={geser(f, ...p, 520, 400)} y={geser(f, ...p, 1040, 1080)} z={geser(f, ...p, 1.05, 1.55)} warna="#fff1d6"><Dapur suasana="pagi" h={H.maret} />{Ibu({...menulis(f), lihat: -0.8, senyum: 0.9, alis: 0.2})}{pena(f)}</Layar>;
};

const Dulu: React.FC = () => {
  const f = useCurrentFrame();
  let k: [number, number, number];
  let isi: React.ReactNode;
  const tulis = f < m('b04');
  const ibu = Ibu({...(tulis ? menulis(f) : {kiri: [12, 4]}), lihat: tulis ? -0.8 : 0.8, senyum: 0.9, alis: 0.2});
  const bima = Bima({x: 720, lihat: -0.8, senyum: 0.8, alis: 0.6, kiri: f > m('b04') ? [30, 78 + Math.sin(f / 8) * 6] : [9, 4]});
  if (f < m('b04') - 8) { k = [390, 1100, geser(f, m('b03') - 14, m('b04'), 1.95, 2.25)]; isi = <>{ibu}{pena(f)}</>; }
  else if (f < m('b05') - 8) { k = [590, 1110, geser(f, m('b04') - 8, m('b05'), 1.6, 1.7)]; isi = <>{ibu}{bima}</>; }
  else { k = [455, 1070, geser(f, m('b05') - 8, a('b05') + 20, 2.4, 2.9)]; isi = ibu; }
  return <Layar x={k[0]} y={k[1]} z={k[2]} warna="#fff1d6"><Dapur suasana="pagi" h={H.maret} />{isi}</Layar>;
};

const Pergi: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('pergi');
  if (f < m('b07') - 10) {
    // Kursi Ibu, hanya kerudungnya yang tertinggal.
    return <Layar x={640} y={geser(f, dari, m('b07'), 1160, 1190)} z={geser(f, dari, m('b07'), 1.5, 1.9)} warna="#e3e7ec"><Dapur suasana="sepi" h={H.september} kursiKosong /></Layar>;
  }
  const p = [m('b07') - 10, sampai] as const;
  return <Layar x={geser(f, ...p, 420, 285)} y={geser(f, ...p, 1080, 1045)} z={geser(f, ...p, 1.4, 3.7)} warna="#e3e7ec"><Dapur suasana="sepi" h={H.september} kursiKosong /></Layar>;
};

const Malam: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('malam');
  const hp = <g><rect x={-19} y={-38} width={38} height={70} rx={8} fill="#12151d" /><rect x={-14} y={-32} width={28} height={58} rx={4} fill="#9fd6ff" /></g>;
  const raih = f > m('b10') - 16;
  const salsa = Salsa({lihat: raih && f < m('b10') + 10 ? -0.5 : f < m('b09') + 34 ? 0.8 : -0.4, tunduk: -0.2, senyum: raih ? 0.3 : -0.3, alis: raih ? 0.9 : -0.3, kiri: [118, 166 + Math.sin(f / 7) * 3]});
  let k: [number, number, number];
  let isi: React.ReactNode;
  if (f < m('b08') + 92) {
    k = [640, 1070, geser(f, dari, m('b08') + 92, 1.2, 1.4)];
    isi = Bima({x: 600, lihat: 0.3, tunduk: 0.9, alis: -0.6, senyum: -0.6, kanan: [18, -80], bawaKanan: hp});
  } else if (f < m('b09') - 8) {
    k = [600, 1065, geser(f, m('b08') + 92, m('b09'), 2.4, 2.7)];
    isi = Bima({x: 600, lihat: 0.8, tunduk: 0.3, alis: -1, senyum: -0.8});
  } else if (f < m('b10') - 16) {
    k = [470, 1120, geser(f, m('b09') - 8, m('b10'), 1.6, 1.75)];
    isi = <><Bangku x={330} y={1396} />{salsa}{Bima({x: 670, lihat: -0.8, tunduk: 0.2, alis: -0.4, senyum: -0.4})}</>;
  } else {
    k = [320, 1130, geser(f, m('b10') - 16, a('b10') + 24, 2.5, 2.9)];
    isi = <><Bangku x={330} y={1396} />{salsa}</>;
  }
  const lepas = jalan(f, [m('b10') - 4, m('b10') + 18], [0, 1]);
  return (
    <Layar x={k[0]} y={k[1]} z={k[2]}>
      <Dapur suasana="malam" h={lepas > 0 ? H.oktober : H.september} kembang />
      {lepas > 0 && lepas < 1 && <g transform={`translate(${lepas * 70} ${lepas * lepas * 380}) rotate(${lepas * 20} 270 1040)`}><KalenderDinding h={H.september} /></g>}
      {isi}
    </Layar>
  );
};

const Buka: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('buka');
  if (f < m('b11') + 74) return <KalenderDekat gelap besar h={H.oktober} tulis={jalan(f, [dari, dari + 6], [0.9, 1])} />;
  return <Layar x={600} y={1060} z={geser(f, m('b11') + 74, a('b11') + 20, 2.3, 2.9)}><Dapur suasana="malam" h={H.oktober} />{Bima({x: 600, lihat: -0.8, alis: 1, senyum: -0.4})}</Layar>;
};

/** Lembar kosong beberapa hari sebelum atau sesudah h, dengan nama hari yang benar. */
const selang = (h: Halaman, beda: number): Halaman => {
  const bulan = ['JANUARI', 'FEBRUARI', 'MARET', 'APRIL', 'MEI', 'JUNI', 'JULI', 'AGUSTUS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DESEMBER'];
  const [nama, tahun] = h.bulan.split(' ');
  const t = new Date(Date.UTC(Number(tahun), bulan.indexOf(nama), h.tgl + beda));
  return {tgl: t.getUTCDate(), hari: ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][t.getUTCDay()], bulan: `${bulan[t.getUTCMonth()]} ${t.getUTCFullYear()}`};
};

/** Lembar-lembar kalender yang cepat berganti di antara dua tanggal. */
const Balik: React.FC<{mulai: number; sampai: number; dari: Halaman; ke: Halaman}> = ({mulai, sampai, dari, ke}) => {
  const f = useCurrentFrame();
  const n = 3;
  const l = (sampai - mulai) / n;
  const i = Math.min(n - 1, Math.max(0, Math.floor((f - mulai) / l)));
  const isi = [dari, selang(dari, 7), selang(ke, -2), ke];
  return <KalenderDekat gelap besar h={isi[i]} berikut={isi[i + 1]} sobek={jalan(f, [mulai + i * l, mulai + (i + 1) * l], [0, 1])} />;
};

const Baca: React.FC = () => {
  const f = useCurrentFrame();
  const duaan = (o: Prop = {}, os: Prop = {}) => <>{Bima({x: 610, y: 1500, lihat: -0.6, tunduk: 0.4, alis: -0.5, ...o})}{Salsa({x: 430, y: 1510, s: 0.5, lihat: 0.2, tunduk: 0.2, ...os})}</>;
  const ruang = (x: number, y: number, z: number, isi: React.ReactNode, h: Halaman) => <Layar x={x} y={y} z={z}><Dapur suasana="malam" h={h} />{isi}</Layar>;
  if (f < a('b12') + 6) return <KalenderDekat gelap besar h={H.oktober} tulis={1} />;
  if (f < m('b13') - 2) return <Balik mulai={a('b12') + 6} sampai={m('b13') - 2} dari={H.oktober} ke={H.november} />;
  if (f < a('b13') + 6) return <KalenderDekat gelap besar h={H.november} />;
  if (f < a('b14') + 10) return ruang(510, 1175, geser(f, a('b13'), a('b14') + 10, 2.0, 2.2), duaan({}, {alis: -1, senyum: -0.3, air: jalan(f, [m('b14'), m('b14') + 40], [0.01, 1])}), H.november);
  if (f < m('b15') - 2) return <Balik mulai={a('b14') + 10} sampai={m('b15') - 2} dari={H.november} ke={H.desember} />;
  if (f < m('b15') + 84) return <KalenderDekat gelap besar h={H.desember} />;
  return ruang(540, 1130, geser(f, m('b15') + 84, a('b15') + 34, 1.7, 2.0), duaan({air: 1, alis: -0.9, senyum: 0.3}, {air: 1, senyum: 0.4, alis: -0.5}), H.desember);
};

const Tahu: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('tahu');
  const dekat = f >= m('b16') + 118 && f < m('b17') - 8;
  const pagi = f >= m('b17') - 8;
  const t = f < m('b17') ? 0 : jalan(f, [m('b17') + 10, m('b17') + 34], [0, 1]);
  return (
    <Layar x={540} y={dekat ? 1090 : 1120} z={dekat ? geser(f, m('b16') + 118, m('b17'), 2.0, 2.3) : pagi ? geser(f, m('b17') - 8, sampai, 1.65, 1.45) : geser(f, dari, m('b16') + 118, 1.15, 1.45)} warna="#e6dcea">
      <RuangMakan />
      <Orang siapa="ibu" x={540} y={1500} s={0.95} pose="bangku" lihat={t * 0.4} tunduk={0.9 - t * 1.1} alis={-0.2} senyum={0.5 + t * 0.5} pejam={t > 0.6} air={f > m('b16') + 150 ? jalan(f, [m('b16') + 150, m('b16') + 190], [0.01, 1]) : undefined} kiri={[16, -44]} kanan={[14 + Math.sin(f / 6) * 2, -34 + Math.sin(f / 4) * 6]} />
      <MejaTulis />
      {!pagi && <path d="M0 0l22-50" stroke="#2f4f95" strokeWidth={9} strokeLinecap="round" transform={`translate(${566 + Math.sin(f / 4) * 14} 1300)`} />}
    </Layar>
  );
};

const Akhir: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('akhir');
  if (f < m('b19') - 6) {
    if (f < m('b19') - 34) return <Balik mulai={dari} sampai={m('b19') - 34} dari={H.desember} ke={{...H.akhir, tulisan: undefined}} />;
    return <KalenderDekat gelap besar h={H.akhir} tulis={jalan(f, [m('b19') - 30, m('b19') - 6], [0, 0.3])} />;
  }
  if (f < m('b19') + 124) return <KalenderDekat gelap besar h={H.akhir} tulis={jalan(f, [m('b19') - 6, m('b19') + 90], [0.3, 1])} />;
  if (f < m('b20') - 12) return <Layar x={600} y={1060} z={geser(f, m('b19') + 124, m('b20'), 2.6, 3.2)}><Dapur suasana="malam" h={H.akhir} />{Bima({x: 600, lihat: -0.3, tunduk: 0.6, alis: -1, senyum: -0.3, pejam: f > a('b19') + 14, air: jalan(f, [m('b19') + 130, m('b19') + 180], [0.01, 1])})}</Layar>;
  // Ibu dalam kenangan, tersenyum pada penonton.
  if (f < a('b20') + 14) return <Layar x={450} y={1070} z={geser(f, m('b20') - 12, a('b20') + 14, 2.3, 2.7)} warna="#fff1d6"><Dapur suasana="pagi" h={H.maret} />{Ibu({lihat: 0, senyum: 1, alis: 0.4})}</Layar>;
  return <KalenderDekat gelap besar h={H.akhir} berikut={{tgl: 1, hari: 'Jumat', bulan: 'JANUARI 2027'}} sobek={jalan(f, [a('b20') + 22, a('b20') + 48], [0, 1])} />;
};

const Hitung: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = adegan('hitung');
  const potong = m('b21') + 62;
  if (f < potong) {
    return (
      <Layar x={540} y={geser(f, dari, potong, 620, 760)} z={geser(f, dari, potong, 1.0, 1.1)}>
        <RumahDepan cuaca="hujan" />
        <defs><radialGradient id="hm-l"><stop offset="0" stopColor="#ffcf87" stopOpacity={0.55} /><stop offset="1" stopColor="#ffcf87" stopOpacity={0} /></radialGradient></defs>
        <rect x={-900} y={-900} width={2900} height={3500} fill="#0b1338" opacity={0.74} />
        {[215, 865].map((x) => <g key={x}><circle cx={x} cy={1015} r={230} fill="url(#hm-l)" /><rect x={x - 72} y={916} width={144} height={198} fill="#ffd894" /><path d={`M${x} 916V1114M${x - 72} 1012H${x + 72}`} stroke="#3a2a30" strokeWidth={10} /></g>)}
        <KembangApi /><g transform="translate(120 120)"><KembangApi skala={0.8} mundur={40} /></g>
      </Layar>
    );
  }
  return (
    <Layar x={540} y={1130} z={geser(f, potong, sampai, 1.25, 1.5)}>
      <Dapur suasana="malam" h={{tgl: 1, hari: 'Jumat', bulan: 'JANUARI 2027'}} kembang />
      <path d="M130 1530H930L1010 1700H50Z" fill="#8d2f2b" /><path d="M160 1546H905L960 1680H105Z" fill="none" stroke="#d9a95a" strokeWidth={6} />
      {Bima({x: 650, y: 1620, s: 0.86, pose: 'duduk', pejam: true, tunduk: 0.4, senyum: 0.6, alis: -0.3, kiri: [14, -146], kanan: [14, -146], air: 1})}
      {Salsa({x: 390, y: 1630, s: 0.58, pose: 'duduk', pejam: true, tunduk: 0.3, senyum: 0.8, kiri: [14, -146], kanan: [14, -146]})}
    </Layar>
  );
};

const Baru: React.FC = () => {
  const f = useCurrentFrame();
  const isi = f < m('b23') ? kosong(H.januari) : H.januari;
  if (f < m('b22') + 60) return <Layar x={geser(f, m('b22') - 14, m('b22') + 60, 330, 300)} y={1045} z={geser(f, m('b22') - 14, m('b22') + 60, 2.6, 3.2)} warna="#fff6e4"><Dapur suasana="pagi" h={isi} /></Layar>;
  if (f < m('b23') - 6) return <Layar x={400} y={1090} z={geser(f, m('b22') + 60, m('b23'), 1.8, 2.0)} warna="#fff6e4"><Dapur suasana="pagi" h={isi} />{Bima({...menulis(f), lihat: -0.8, senyum: 0.6, alis: 0})}{pena(f)}</Layar>;
  if (f < a('b23') - 14) return <KalenderDekat h={H.januari} tulis={jalan(f, [m('b23') - 6, a('b23') - 20], [0, 1])} />;
  const lompat = Math.abs(Math.sin(f / 5)) * 16;
  return <Layar x={560} y={1140} z={geser(f, a('b23') - 14, a('b23') + 40, 1.7, 1.85)} warna="#fff6e4"><Dapur suasana="pagi" h={H.januari} />{Bima({x: 440, lihat: 0.8, senyum: 1, alis: 0.5})}{Salsa({x: 690, y: 1510 - lompat, s: 0.52, lihat: -0.7, senyum: 1, alis: 0.8, pejam: true, kiri: [100, 160], kanan: [100, 160]})}</Layar>;
};

const Hikmah: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = adegan('hikmah');
  const p = [dari, DURASI - 80] as const;
  return (
    <Layar x={540} y={geser(f, ...p, 1120, 1000)} z={geser(f, ...p, 1.45, 1.0)} warna="#fff6e4">
      <Dapur suasana="pagi" h={H.januari} />
      {Bima({x: 500, lihat: -0.5, senyum: 1, alis: 0.4})}
      {Salsa({x: 700, y: 1510, s: 0.52, lihat: -0.6, senyum: 1, alis: 0.6})}
    </Layar>
  );
};

const ISI: Record<string, React.FC> = {kini: Kini, dulu: Dulu, pergi: Pergi, malam: Malam, buka: Buka, baca: Baca, tahu: Tahu, akhir: Akhir, hitung: Hitung, baru: Baru, hikmah: Hikmah};

export const Adegan: React.FC = () => {
  const f = useCurrentFrame();
  const {id, dari} = ADEGAN.find((x) => f >= x.dari && f < x.sampai) ?? ADEGAN[ADEGAN.length - 1];
  const Isian = ISI[id];
  const lompat = ['pergi', 'malam', 'tahu', 'hitung', 'baru'].includes(id);
  return (
    <AbsoluteFill style={{background: '#05080f'}}>
      <Isian />
      {f < 90 && <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(60,34,20,.85),transparent 32%)', opacity: jalan(f, [70, 88], [1, 0])}} />}
      {lompat && <AbsoluteFill style={{background: '#05080f', opacity: jalan(f, [dari, dari + 14], [1, 0])}} />}
    </AbsoluteFill>
  );
};
