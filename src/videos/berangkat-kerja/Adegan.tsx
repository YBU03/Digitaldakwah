import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';
import {Orang} from '../../bersama/film/Orang';
import {Layar} from '../../bersama/film/Panggung';
import {Bekal, Celengan, Emperan, JalanKota, Kantor, KotakKue, Meja, Motor, PomBensin, PonselOrder, RuangMakan, RumahDepan} from './Tempat';
import {ADEGAN, DURASI, baris} from './waktu';

const m = (id: string) => baris(id).dari;
const a = (id: string) => baris(id).dari + baris(id).lama;
const geser = (f: number, dari: number, sampai: number, x: number, y: number) => interpolate(f, [dari, sampai], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
type Prop = Partial<React.ComponentProps<typeof Orang>>;

const Tas: React.FC = () => <g transform="translate(0 52)"><path d="M-16 -44v-14h32v14" stroke="#3a2a20" strokeWidth={7} fill="none" /><rect x={-54} y={-44} width={108} height={78} rx={8} fill="#5a3f2e" /><rect x={-8} y={-10} width={16} height={12} fill="#d9a441" /></g>;

const Pagi: React.FC = () => {
  const f = useCurrentFrame();
  const arif = (o: Prop = {}) => <Orang siapa="arif" x={360} y={1480} s={0.74} lihat={0.8} senyum={0.5} alis={0.2} alas="#2a2320" {...o} />;
  const rina = (o: Prop = {}) => <Orang siapa="rina" x={590} y={1440} s={0.69} lihat={-0.8} senyum={0.9} alis={0.3} {...o} />;
  const naya = (o: Prop = {}) => <Orang siapa="naya" x={770} y={1446} s={0.43} lihat={-0.8} tunduk={-0.2} senyum={1} alis={0.6} {...o} />;
  const bekal = <g transform="translate(8 -10)"><Bekal s={0.42} /></g>;
  let k: [number, number, number];
  let isi: React.ReactNode;
  if (f < m('b02') - 10) {
    k = [540, geser(f, 0, m('b02'), 700, 1130), geser(f, 0, m('b02'), 1.0, 1.4)];
    isi = <>{rina({kiri: [26, 62], bawaKanan: undefined})}{naya()}{arif()}</>;
  } else if (f < m('b03') - 6) {
    k = [500, 1130, geser(f, m('b02') - 10, m('b03'), 1.95, 2.1)];
    isi = <>{arif()}{rina({kiri: [34, 66], kanan: [12, -50]})}<g transform={`translate(${geser(f, m('b02') + 20, a('b02'), 478, 446)} 1206)`}>{bekal}</g></>;
  } else if (f < m('b04') - 8) {
    k = [765, 1210, geser(f, m('b03') - 6, m('b04'), 2.5, 2.7)];
    isi = naya({kanan: [120, 160 + Math.sin(f / 4) * 14]});
  } else if (f < m('b04') + 78) {
    const p = jalan(f, [m('b04') - 8, m('b04') + 78], [0, 1]);
    k = [430 - p * 60, 1130, 1.45];
    isi = <>{rina({kanan: [60, 150 + Math.sin(f / 5) * 12]})}{naya({kanan: [70, 160 + Math.sin(f / 4) * 14]})}{arif({x: 360 - p * 230, lihat: -0.8, langkah: f / 5.4, bawaKanan: <Tas />, senyum: 0.3})}</>;
  } else {
    k = [130, 1085, geser(f, m('b04') + 78, a('b04') + 20, 2.7, 3.1)];
    const luntur = jalan(f, [m('b04') + 96, m('b04') + 122], [0.6, -0.9]);
    isi = arif({x: 130, lihat: -0.3, senyum: luntur, alis: luntur, tunduk: jalan(f, [m('b04') + 96, m('b04') + 130], [0, 0.8])});
  }
  return <Layar x={k[0]} y={k[1]} z={k[2]}><RumahDepan terbuka={1} />{isi}</Layar>;
};

const Phk: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = ADEGAN.find((x) => x.id === 'phk')!;
  return (
    <Layar x={540} y={geser(f, dari, sampai, 1130, 1060)} z={geser(f, dari, sampai, 1.6, 1.05)} warna="#e3e8ee">
      <Kantor />
      <Orang siapa="arif" x={540} y={1590} s={0.92} tunduk={0.8} alis={-1} senyum={-0.8} alas="#2a2320" kiri={[24, -40]} kanan={[24, -40]} />
      <g transform="translate(540 1262)"><rect x={-94} y={-50} width={188} height={116} rx={5} fill="#c1905a" /><rect x={-104} y={-62} width={208} height={26} rx={4} fill="#cf9f69" /><rect x={-60} y={-108} width={46} height={48} fill="#f6ecd4" stroke="#7a5233" strokeWidth={6} /><path d="M20 -62q-10-50 10-66q24 20 10 66Z" fill="#5d9a63" /><rect x={-24} y={-4} width={48} height={12} rx={6} fill="#7d5730" /></g>
    </Layar>
  );
};

/** Arif naik motor, dilihat dari depan. */
const Pengendara: React.FC<{x: number; y: number; s: number} & Prop> = ({x, y, s, ...o}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(0 ${Math.sin(f / 3) * 2}) rotate(${Math.sin(f / 26) * 1.4} ${x} ${y})`}>
      <Orang siapa="arif" busana="ojek" helm x={x} y={y - 6} s={s} pose="bangku" kiri={[30, -8]} kanan={[30, -8]} alas="#2a2320" {...o} />
      <Motor x={x} y={y} s={s} lampu />
    </g>
  );
};

const HARGA: [string, string][] = [['Uang sekolah', '#f7dc8e'], ['Token listrik', '#9fd6ff'], ['Harga beras', '#f4c79a']];
const Ganti: React.FC = () => {
  const f = useCurrentFrame();
  if (f < m('b07') - 10) {
    const jaket = f > m('b06') + 44;
    const helm = f > m('b06') + 80;
    return (
      <Layar x={540} y={1130} z={geser(f, m('b06') - 14, m('b07'), 1.45, 1.75)}>
        <PomBensin />
        <Motor x={740} y={1440} s={0.8} />
        <Orang siapa="arif" busana={jaket ? 'ojek' : undefined} helm={helm} x={500} y={1470} s={0.78} tunduk={0.5} alis={-0.6} senyum={-0.4} alas="#2a2320" kiri={jaket ? [14, -30 - Math.sin(f / 6) * 10] : [9, 4]} kanan={jaket ? [14, -30 + Math.sin(f / 6) * 10] : [9, 4]} />
        {f >= m('b06') + 42 && f < m('b06') + 50 && <rect x={-600} y={-300} width={2300} height={2600} fill="#fff" opacity={jalan(f, [m('b06') + 42, m('b06') + 50], [0.55, 0])} />}
      </Layar>
    );
  }
  const l = baris('b07').lama;
  return (
    <>
      <Layar x={540} y={geser(f, m('b07') - 10, a('b07') + 14, 1130, 1160)} z={geser(f, m('b07') - 10, a('b07') + 14, 1.25, 1.45)}>
        <JalanKota />
        <Pengendara x={540} y={1530} s={0.95} alis={-0.6} senyum={-0.3} />
      </Layar>
      {HARGA.map(([t, w], i) => {
        const p = jalan(f, [m('b07') + i * l * 0.17, m('b07') + i * l * 0.17 + 9], [0, 1]);
        return <div key={t} style={{position: 'absolute', left: [70, 560, 250][i], top: [210, 300, 430][i], width: 450, height: 96, borderRadius: 26, background: 'rgba(16,24,32,.82)', color: w, fontFamily: 'Poppins', fontWeight: 600, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, opacity: p, transform: `translateY(${(1 - p) * 50}px)`}}>{t}<svg width={34} height={40}><path d="M17 38V6M4 18L17 4L30 18" stroke="#ff7d66" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>;
      })}
    </>
  );
};

const HujanTurun: React.FC = () => {
  const f = useCurrentFrame();
  if (f < m('b09') - 10) {
    return (
      <Layar x={540} y={1130} z={geser(f, m('b08') - 14, m('b09'), 1.2, 1.4)} warna="#dfe6ee" hujan={1}>
        <JalanKota hujan laju={0.8} />
        <Pengendara x={540} y={1530} s={0.95} alis={-0.9} senyum={-0.7} />
      </Layar>
    );
  }
  const duduk = (o: Prop = {}) => <Orang siapa="arif" busana="ojek" x={540} y={1400} s={0.8} pose="bangku" tunduk={0.9} alis={-0.8} senyum={-0.6} alas="#2a2320" kiri={[16, -52]} kanan={[16, -52]} {...o} />;
  const bekal = <g transform="translate(540 1196)"><Bekal s={0.62} /></g>;
  let k: [number, number, number];
  let isi: React.ReactNode;
  if (f < m('b09') + 48) {
    k = [540, 1100, geser(f, m('b09') - 10, m('b09') + 48, 1.35, 1.5)];
    isi = <>{duduk()}{bekal}</>;
  } else if (f < m('b09') + 116) {
    k = [540, 1255, geser(f, m('b09') + 48, m('b09') + 116, 4.6, 5.2)];
    isi = <>{duduk()}{bekal}</>;
  } else {
    k = [540, 1045, geser(f, m('b09') + 116, a('b10') + 24, 2.3, 2.9)];
    const doa = f >= m('b10') - 8;
    isi = <>{duduk(doa ? {tunduk: -0.7, alis: -1, air: f > a('b10') - 20 ? jalan(f, [a('b10') - 20, a('b10') + 20], [0.01, 1]) : undefined} : {})}{bekal}</>;
  }
  return <Layar x={k[0]} y={k[1]} z={k[2]} warna="#e4e9f0" hujan={0.5}><Emperan /><Motor x={900} y={1440} s={0.8} />{isi}</Layar>;
};

const PAPAN_RUMAH: [number, number] = [540, 1000];
const Order: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = ADEGAN.find((x) => x.id === 'order')!;
  const berhenti = m('b12') + 122;
  if (f < berhenti) {
    const jalanDulu = f >= a('b11') + 2 && f < m('b12') + 26;
    if (jalanDulu) return <Layar x={540} y={1150} z={1.35} warna="#dfe6ee" hujan={0.6}><JalanKota hujan /><Pengendara x={540} y={1530} s={0.95} alis={0} senyum={0.2} /></Layar>;
    return <PonselOrder mulai={dari + 6} petaMulai={a('b11') + 2} sampaiMulai={berhenti - 26} />;
  }
  if (f < m('b13') - 6) {
    return (
      <Layar x={540} y={1060} z={geser(f, berhenti, m('b13'), 2.3, 2.8)} warna="#dfe6ee" hujan={0.45}>
        <JalanKota hujan laju={0} />
        <Pengendara x={540} y={1530} s={0.95} alis={1} senyum={-0.2} tunduk={-0.3} />
      </Layar>
    );
  }
  // Wajahnya sudah kita lihat; sekarang apa yang ia lihat.
  const p = [m('b13') - 6, a('b13') + 50] as const;
  return <Layar x={PAPAN_RUMAH[0]} y={geser(f, ...p, PAPAN_RUMAH[1], 1080)} z={geser(f, ...p, 0.95, 1.5)} warna="#e4e9f0" hujan={0.5}><RumahDepan cuaca="hujan" terbuka={jalan(f, [a('b13') + 18, a('b13') + 46], [0, 1])} /></Layar>;
};

const Pintu: React.FC = () => {
  const f = useCurrentFrame();
  const arif = (o: Prop = {}) => <Orang siapa="arif" busana="ojek" x={345} y={1480} s={0.74} lihat={0.85} alis={0.8} senyum={-0.2} alas="#2a2320" {...o} />;
  const helmTangan = <g transform="scale(.8) translate(0 60)"><path d="M-66 14 C-78 -70 -50 -112 0 -112 C50 -112 78 -70 66 14Z" fill="#e0702f" /><path d="M-12 -111H12V14H-12Z" fill="#f4f1e4" /></g>;
  const kue = <KotakKue />;
  const rina = (o: Prop = {}) => <Orang siapa="rina" x={600} y={1400} s={0.69} lihat={-0.85} alis={0.3} senyum={0.1} kiri={[16, -46]} kanan={[16, -46]} {...o} />;
  const kotak = <g transform="translate(600 1214)"><g transform="scale(.72)">{kue}</g></g>;
  const R = (o: Prop = {}) => <>{rina(o)}{kotak}</>;
  let k: [number, number, number];
  let isi: React.ReactNode;
  const T = (id: string) => f < m(id) - 8;
  if (T('b15')) { k = [600, 1075, geser(f, m('b14') - 14, m('b15'), 2.2, 2.4)]; isi = R({alis: 1, senyum: -0.2}); }
  else if (T('b16')) { k = [480, 1120, geser(f, m('b15'), m('b16'), 1.75, 1.85)]; isi = <>{R({alis: 0.7})}{arif({bawaKanan: helmTangan})}</>; }
  else if (T('b17')) { k = [600, 1070, 2.5]; isi = R({alis: -0.3, senyum: 0.5}); }
  else if (T('b18')) { k = [355, 1100, geser(f, m('b17'), m('b18'), 2.4, 2.7)]; isi = arif({alis: f > m('b17') + 40 ? -0.8 : 1}); }
  else if (T('b19')) { k = [600, 1065, geser(f, m('b18'), m('b19'), 2.5, 3.1)]; isi = R({alis: -0.2, senyum: 1, air: f > a('b18') - 10 ? jalan(f, [a('b18') - 10, a('b18') + 34], [0.01, 1]) : undefined}); }
  else if (T('b20')) { k = [355, 1090, 2.8]; isi = arif({alis: -1, senyum: -0.8}); }
  else {
    const jauh = f > m('b20') + 108;
    k = jauh ? [480, 1125, geser(f, m('b20') + 108, a('b20') + 30, 1.7, 1.85)] : [600, 1070, geser(f, m('b20') - 8, m('b20') + 108, 2.3, 2.7)];
    isi = jauh ? <>{R({alis: -0.4, senyum: 0.7, air: 1})}{arif({alis: -1, senyum: -0.7, tunduk: 0.7})}</> : R({alis: -0.6, senyum: 0.4, air: 1});
  }
  return <Layar x={k[0]} y={k[1]} z={k[2]} warna="#eef1f4" hujan={0.35}><RumahDepan cuaca="hujan" terbuka={1} />{f >= m('b15') - 8 && f < m('b16') - 8 && <Motor x={120} y={1500} s={0.8} />}{isi}</Layar>;
};

const Maaf: React.FC = () => {
  const f = useCurrentFrame();
  const peluk = jalan(f, [m('b22') - 14, m('b22') + 12], [0, 1]);
  const lega = f > m('b22') + 40;
  const arif = <Orang siapa="arif" busana="ojek" x={425} y={1430} s={0.74} lihat={0.7} tunduk={lega ? 0.2 : 1} alis={lega ? 0 : -1} senyum={lega ? 0.7 : -0.9} air={f > m('b21') + 20 ? jalan(f, [m('b21') + 20, m('b21') + 60], [0.01, 1]) : undefined} alas="#2a2320" />;
  const rina = <Orang siapa="rina" x={655} y={1420} s={0.69} lihat={-0.85} alis={0} senyum={0.8} air={1} kiri={[12 + peluk * 60, -40 + peluk * 132]} kanan={[12, -10]} />;
  const k: [number, number, number] = f < m('b22') - 16 ? [430, 1070, geser(f, m('b21') - 14, m('b22'), 2.4, 2.75)] : f < m('b22') + 62 ? [540, 1110, geser(f, m('b22') - 16, m('b22') + 62, 1.95, 2.1)] : [650, 1070, geser(f, m('b22') + 62, a('b22') + 36, 2.5, 2.9)];
  return <Layar x={k[0]} y={k[1]} z={k[2]} warna="#f4f4f2" hujan={0.2}><RumahDepan cuaca="hujan" terbuka={1} />{arif}{rina}</Layar>;
};

const NayaDatang: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = ADEGAN.find((x) => x.id === 'naya')!;
  const p = jalan(f, [dari, dari + 26], [0, 1]);
  const naya = <Orang siapa="naya" x={760 - p * 170} y={1440} s={0.43} lihat={-0.7} tunduk={-0.4} senyum={0.8} alis={0.4} langkah={p < 1 ? f / 3.5 : 0} kiri={[30, 70]} kanan={[30, -100]} />;
  const celeng = <g transform={`translate(${760 - p * 170 - 66} 1282) scale(.72)`}><Celengan /></g>;
  const reaksi = f > a('b23') + 4;
  const arif = <Orang siapa="arif" busana="ojek" x={390} y={1450} s={0.74} pose="jongkok" lihat={0.7} alis={-0.7} senyum={0.6} tunduk={0.1} alas="#2a2320" air={reaksi ? 1 : 0.6} />;
  const k: [number, number, number] = f < m('b23') + 30 ? [500, 1190, 1.8] : reaksi ? [400, 1175, geser(f, a('b23') + 4, a('b23') + 50, 2.7, 3.0)] : [570, 1250, geser(f, m('b23') + 30, a('b23') + 4, 2.8, 3.2)];
  return <Layar x={k[0]} y={k[1]} z={k[2]} warna="#fff4e6"><RumahDepan cuaca="hujan" terbuka={1} /><Orang siapa="rina" x={760} y={1400} s={0.69} lihat={-0.8} senyum={1} alis={-0.3} air={1} />{arif}{naya}{celeng}</Layar>;
};

const Malam: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = ADEGAN.find((x) => x.id === 'malam')!;
  const bagi = jalan(f, [m('b24') + 76, m('b24') + 104], [0, 1]);
  const dekat = f >= m('b24') + 60 && f < m('b25') - 6;
  return (
    <Layar x={540} y={dekat ? 1340 : 1110} z={dekat ? geser(f, m('b24') + 60, m('b25'), 1.75, 1.6) : geser(f, dari, sampai, 1.05, 1.3)}>
      <RuangMakan />
      <Orang siapa="arif" x={255} y={1500} s={0.88} pose="bangku" busana="rumah" lihat={0.7} senyum={1} alis={0.4} kiri={[16, -40]} kanan={[16, -40]} />
      <Orang siapa="naya" x={540} y={1470} s={0.62} lihat={Math.sin(f / 30) > 0 ? 0.6 : -0.6} senyum={1} alis={0.7} kiri={[16, -40]} kanan={[16, -40]} />
      <Orang siapa="rina" x={825} y={1500} s={0.86} pose="bangku" lihat={-0.7} senyum={1} alis={0.4} kiri={[16, -40]} kanan={[16, -40]} />
      <Meja telur={bagi} />
    </Layar>
  );
};

const Halaman: React.FC<{lambai?: boolean}> = ({lambai}) => {
  const f = useCurrentFrame();
  const g = lambai ? Math.sin(f / 4) * 14 : 0;
  return (
    <>
      <RumahDepan terbuka={1} papan />
      <Orang siapa="rina" x={650} y={1420} s={0.69} lihat={-0.7} senyum={1} alis={0.4} kanan={lambai ? [64, 156 + g] : [12, -40]} kiri={lambai ? [10, 4] : [12, -40]} />
      <Orang siapa="naya" x={820} y={1440} s={0.43} lihat={-0.7} senyum={1} alis={0.7} kanan={[70, 160 + Math.sin(f / 4) * 14]} />
    </>
  );
};

const Baru: React.FC = () => {
  const f = useCurrentFrame();
  const naik = f > m('b26') + 66;
  const pengendara = <><Pengendara x={330} y={1500} s={0.78} lihat={0.6} senyum={1} alis={0.5} /><g transform="translate(330 1322) scale(.6)"><KotakKue /></g></>;
  if (f >= m('b27') - 8) {
    return <Layar x={800} y={1210} z={geser(f, m('b27') - 8, a('b27') + 14, 2.5, 2.8)}><Halaman lambai /></Layar>;
  }
  return (
    <Layar x={naik ? 440 : 660} y={naik ? 1140 : 1110} z={naik ? geser(f, m('b26') + 66, m('b27'), 1.5, 1.65) : geser(f, m('b26') - 14, m('b26') + 66, 1.9, 2.1)}>
      <Halaman lambai={naik} />
      {naik ? pengendara : <g transform="translate(650 1238) scale(.72)"><KotakKue /></g>}
    </Layar>
  );
};

const Hikmah: React.FC = () => {
  const f = useCurrentFrame();
  const potong = m('b29') - 8;
  if (f < potong) {
    return <Layar x={540} y={1130} z={geser(f, m('b28') - 14, potong, 1.5, 1.25)}><JalanKota /><Pengendara x={540} y={1530} s={0.95} alis={0.5} senyum={1} /><g transform="translate(540 1312) scale(.72)"><KotakKue /></g></Layar>;
  }
  // Pulang: bertiga di depan rumah.
  return (
    <Layar x={540} y={geser(f, potong, DURASI - 70, 1120, 900)} z={geser(f, potong, DURASI - 70, 1.5, 1.0)} warna="#fff1df">
      <RumahDepan terbuka={1} papan />
      <Orang siapa="rina" x={660} y={1450} s={0.69} lihat={-0.4} senyum={1} alis={0.4} />
      <Orang siapa="arif" busana="ojek" x={420} y={1460} s={0.74} lihat={0.4} senyum={1} alis={0.4} alas="#2a2320" />
      <Orang siapa="naya" x={542} y={1475} s={0.43} senyum={1} alis={0.7} />
    </Layar>
  );
};

const ISI: Record<string, React.FC> = {pagi: Pagi, phk: Phk, ganti: Ganti, hujan: HujanTurun, order: Order, pintu: Pintu, maaf: Maaf, naya: NayaDatang, malam: Malam, baru: Baru, hikmah: Hikmah};

export const Adegan: React.FC = () => {
  const f = useCurrentFrame();
  const {id, dari} = ADEGAN.find((x) => f >= x.dari && f < x.sampai) ?? ADEGAN[ADEGAN.length - 1];
  const Isian = ISI[id];
  const lompat = ['phk', 'ganti', 'hujan', 'malam', 'baru'].includes(id);
  return (
    <AbsoluteFill style={{background: '#05080f'}}>
      <Isian />
      {f < 90 && <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(14,32,48,.72),transparent 34%)', opacity: jalan(f, [70, 88], [1, 0])}} />}
      {lompat && <AbsoluteFill style={{background: '#05080f', opacity: jalan(f, [dari, dari + 12], [1, 0])}} />}
    </AbsoluteFill>
  );
};
