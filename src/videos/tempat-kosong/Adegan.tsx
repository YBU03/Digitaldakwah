import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';
import {MasjidDalam, MasjidLuar, Sandal} from '../../bersama/film/Latar';
import {Orang} from '../../bersama/film/Orang';
import {Deret, Layar, MENYUSUN} from '../../bersama/film/Panggung';
import {Debu, Gudang, Kamar, PonselDekat} from './Tempat';
import {ADEGAN, DURASI, baris} from './waktu';

const m = (id: string) => baris(id).dari;
const a = (id: string) => baris(id).dari + baris(id).lama;
/** Nilai yang bergerak lurus dari awal sampai akhir satu bidikan. */
const geser = (f: number, dari: number, sampai: number, x: number, y: number) => interpolate(f, [dari, sampai], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const CELAH = 3;
const CELAH_X = 330 + CELAH * 84;
const Cahaya: React.FC<{y: number; kuat?: number}> = ({y, kuat = 1}) => {
  const f = useCurrentFrame();
  return (
    <g opacity={kuat * (0.75 + 0.2 * Math.sin(f / 16))}>
      <defs><radialGradient id="celah"><stop offset="0" stopColor="#ffe6a3" stopOpacity={0.85} /><stop offset="1" stopColor="#ffe6a3" stopOpacity={0} /></radialGradient></defs>
      <ellipse cx={CELAH_X} cy={y} rx={52} ry={30} fill="url(#celah)" />
    </g>
  );
};

const HpKecil: React.FC<{putar?: number}> = ({putar = 0}) => (
  <g transform={`rotate(${putar})`}><rect x={-17} y={-34} width={34} height={64} rx={7} fill="#12151d" /><rect x={-13} y={-29} width={26} height={54} rx={4} fill="#9fd6ff" /></g>
);

const Kini: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= m('b02') + 34 && f < m('b03') - 8) return <PonselDekat mode="kerja" mulai={m('b02') + 38} />;
  if (f < m('b03') - 8) {
    const p = jalan(f, [0, m('b02') + 10], [0, 1], Easing.linear);
    return (
      <Layar x={540} y={geser(f, 0, m('b02') + 34, 620, 1000)} z={geser(f, 0, m('b02') + 34, 0.95, 1.2)}>
        <Gudang />
        <Orang siapa="farhan" busana="kerja" x={130 + p * 400} y={1540} s={0.92} lihat={p < 1 ? 0.7 : 0.2} senyum={0.6} langkah={p < 1 ? f / 5 : 0} kanan={[16, 78]} bawaKanan={<HpKecil putar={10} />} />
      </Layar>
    );
  }
  return (
    <Layar x={550} y={1060} z={geser(f, m('b03'), a('b03') + 20, 1.7, 1.95)}>
      <Gudang />
      <Orang siapa="farhan" busana="kerja" x={540} y={1540} s={0.92} lihat={-0.4} alis={-0.4} senyum={-0.3} miring={5} kanan={[108, -128]} bawaKanan={<HpKecil putar={-14} />} />
    </Layar>
  );
};

const Tidur: React.FC<{melek?: boolean}> = ({melek}) => {
  const f = useCurrentFrame();
  const napas = Math.sin(f / 26) * 3;
  return (
    <>
      <g transform="translate(700 1172) rotate(-90)"><Orang siapa="farhan" busana="rumah" x={0} y={0} s={0.86} alas={null} pejam={!melek} lihat={0} alis={-0.5} senyum={-0.4} /></g>
      <path d={`M316 ${1110 - napas} Q420 ${1066 - napas} 560 ${1082 - napas} Q760 1070 912 1130 L926 1290 Q600 1320 300 1290 Q296 1190 316 ${1110 - napas}Z`} fill="#3d6f86" />
      <path d={`M316 ${1110 - napas} Q340 1200 326 1294 L388 1300 Q400 1190 372 ${1088 - napas}Z`} fill="#5b93aa" />
      <path d="M480 1130 Q520 1200 500 1290 M680 1110 Q720 1200 690 1296" stroke="#2c566a" strokeWidth={7} fill="none" />
    </>
  );
};

const Alarm: React.FC = () => {
  const f = useCurrentFrame();
  const {dari} = ADEGAN.find((x) => x.id === 'alarm')!;
  if (f < m('b04') + 62) {
    // Kilas balik hangat: Farhan yang dulu.
    return (
      <Layar x={geser(f, dari, m('b04') + 62, 500, 560)} y={1190} z={1.75} warna="#ffeac9">
        <MasjidLuar waktu="fajar" />
        <Orang siapa="farhan" x={450} y={1436} pose="jongkok" lihat={0.3} tunduk={1} senyum={1} alis={0.4} kiri={MENYUSUN(f)[0]} kanan={MENYUSUN(f)[1]} />
        <Deret y={1462} />
      </Layar>
    );
  }
  if (f < m('b05') - 6) return <PonselDekat mode="alarm" mulai={dari} hari="Hari ke-1" />;
  if (f < m('b06') - 8) {
    return <Layar x={geser(f, m('b05'), m('b06'), 520, 440)} y={1090} z={geser(f, m('b05'), m('b06'), 1.35, 1.75)}><Kamar hp={f < a('b05')} selimut={<Tidur melek={f < a('b05') - 6} />} /></Layar>;
  }
  const p = (a('b06') + 16 - m('b06') + 8) / 3;
  const k = Math.min(2, Math.max(0, Math.floor((f - m('b06') + 8) / p)));
  const mulai = m('b06') - 8 + k * p;
  return <PonselDekat mode="alarm" mulai={mulai} hari={['Hari ke-2', 'Hari ke-15', 'Hari ke-40'][k]} ketuk={mulai + 30} />;
};

const Kosong: React.FC = () => {
  const f = useCurrentFrame();
  const [ki, ka] = MENYUSUN(f);
  const dimas = (o: {senyum?: number; alis?: number; tunjuk?: boolean; tunduk?: number; lihat?: number} = {}) => <Orang siapa="dimas" x={420} y={1440} s={0.47} lihat={o.lihat ?? 0.8} senyum={o.senyum ?? 0.3} alis={o.alis ?? 0.4} tunduk={o.tunduk ?? 0} alas="#c14b3a" kanan={o.tunjuk ? [34, 52 + Math.sin(f / 8) * 5] : [10, 5]} />;
  const salim = (o: {senyum?: number; alis?: number; tunduk?: number; lihat?: number; diam?: boolean} = {}) => <Orang siapa="salim" x={690} y={1440} s={0.69} pose="jongkok" lihat={o.lihat ?? -0.7} senyum={o.senyum ?? 0.7} alis={o.alis ?? 0.2} tunduk={o.tunduk ?? 0} alas="#2f7d74" kiri={o.diam ? [14, -12] : ki} kanan={o.diam ? [14, -12] : ka} />;
  const der = <Deret y={1466} kosong={CELAH} />;
  let k: [number, number, number];
  let isi: React.ReactNode;
  if (f < m('b08') - 8) {
    const p = [m('b07') - 14, m('b08') - 8] as const;
    k = [540, geser(f, ...p, 980, 1190), geser(f, ...p, 1.05, 1.65)];
    isi = <>{dimas({tunduk: 0.5})}{salim({tunduk: 1})}{der}</>;
  } else if (f < m('b08') + 34) {
    k = [CELAH_X, 1452, geser(f, m('b08') - 8, m('b08') + 34, 3.6, 4.1)];
    isi = <><Cahaya y={1470} />{der}</>;
  } else if (f < m('b09') - 8) {
    k = [440, 1230, 2.7];
    isi = <>{dimas({tunjuk: true, alis: 0.9})}{der}</>;
  } else if (f < m('b10') - 8) {
    k = [670, 1200, 2.3];
    isi = <>{salim({tunduk: 0.3, diam: true})}{der}</>;
  } else if (f < m('b11') - 12) {
    k = [430, 1215, geser(f, m('b10'), m('b11'), 2.8, 3.0)];
    isi = <>{dimas({alis: -0.8, senyum: -0.7})}{der}</>;
  } else if (f < a('b11') + 6) {
    k = [690, 1180, geser(f, m('b11') - 12, a('b11') + 6, 2.6, 3.1)];
    const jauh = jalan(f, [m('b11') + 36, m('b11') + 52], [0, 1]);
    isi = salim({diam: true, senyum: 0.8, alis: 0.3 + jauh * 0.4, lihat: -0.7 + jauh * 0.8, tunduk: -jauh * 0.3});
  } else {
    k = [CELAH_X, 1456, geser(f, a('b11') + 6, a('b11') + 48, 4.0, 4.4)];
    isi = <><Cahaya y={1470} />{der}</>;
  }
  return <Layar x={k[0]} y={k[1]} z={k[2]} warna="#fff0e2"><MasjidLuar waktu="fajar" />{isi}</Layar>;
};

const Malam: React.FC = () => {
  const f = useCurrentFrame();
  const lama = <g opacity={0.92}><Sandal x={800} y={1500} s={0.3} warna="#6b4a35" tali="#a98a60" /><Debu x={800} y={1500} /></g>;
  if (f >= m('b14') + 34) {
    return <Layar x={geser(f, m('b14') + 34, a('b14') + 34, 770, 800)} y={1482} z={geser(f, m('b14') + 34, a('b14') + 34, 4.0, 4.9)}><Kamar />{lama}</Layar>;
  }
  const toleh = jalan(f, [m('b14') + 4, m('b14') + 18], [0, 1]);
  const dekat = f >= m('b13') + 66;
  return (
    <Layar x={dekat ? 520 : 540} y={dekat ? 1010 : geser(f, m('b12'), m('b13') + 66, 960, 1040)} z={dekat ? geser(f, m('b13') + 66, m('b14') + 34, 2.0, 2.3) : geser(f, m('b12') - 14, m('b13') + 66, 1.05, 1.4)}>
      <Kamar />
      <Orang siapa="farhan" busana="rumah" x={510} y={1450} s={0.92} pose="bangku" alas={null} lihat={toleh * 0.9} tunduk={0.8} alis={-1} senyum={-0.8} kiri={[12, -22]} kanan={[12, -22]} />
      {lama}
    </Layar>
  );
};

const Lari: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = ADEGAN.find((x) => x.id === 'lari')!;
  const x = geser(f, dari, sampai - 24, -520, 400);
  return (
    <Layar x={x + 130} y={geser(f, dari, sampai, 1130, 1080)} z={geser(f, dari, sampai, 1.6, 1.35)} warna="#dfe6f1" hujan={0.6}>
      <MasjidLuar waktu="hujan" />
      <Deret kosong={CELAH} />
      <Orang siapa="farhan" x={x} y={1490} s={0.76} condong={f < sampai - 24 ? 9 : 0} lihat={0.9} alis={-0.7} senyum={-0.3} langkah={f < sampai - 24 ? f / 2.7 : 0} kiri={[22, 60]} kanan={[22, 60]} />
    </Layar>
  );
};

const Celah: React.FC = () => {
  const f = useCurrentFrame();
  const farhan = (o: {alis?: number; tunduk?: number; air?: number; senyum?: number} = {}) => <Orang siapa="farhan" x={400} y={1470} lihat={0.8} alis={o.alis ?? 0} tunduk={o.tunduk ?? 0.7} senyum={o.senyum ?? -0.4} air={o.air} />;
  const dimas = (tunjuk = false) => <Orang siapa="dimas" x={730} y={1446} s={0.47} lihat={-0.8} tunduk={-0.4} senyum={0.8} alis={0.6} alas="#c14b3a" kiri={tunjuk ? [30, 40 + Math.sin(f / 8) * 5] : [10, 5]} />;
  const der = <Deret kosong={CELAH} y={1376} />;
  let k: [number, number, number];
  let isi: React.ReactNode;
  if (f < m('b16') + 62) {
    const p = [m('b16') - 14, m('b16') + 62] as const;
    k = [540, 1130, geser(f, ...p, 1.5, 1.7)];
    isi = <>{der}{farhan()}</>;
  } else if (f < m('b17') - 8) {
    const p = [m('b16') + 62, m('b17') - 30] as const;
    k = [geser(f, ...p, 420, CELAH_X), 1376, geser(f, ...p, 3.3, 4.5)];
    isi = <><Cahaya y={1378} kuat={jalan(f, [p[0] + 50, p[1]], [0, 1])} />{der}</>;
  } else if (f < m('b18') - 8) {
    k = [725, 1235, geser(f, m('b17') - 8, m('b18'), 2.6, 2.85)];
    isi = <>{der}{dimas(f > m('b17') + 34)}</>;
  } else if (f < m('b19') - 10) {
    k = [560, 1170, geser(f, m('b18') - 8, m('b19'), 1.7, 1.9)];
    isi = <><Cahaya y={1378} kuat={0.8} />{der}{farhan({alis: 0.6, tunduk: 0})}{dimas(f < m('b18') + 60)}</>;
  } else {
    k = [410, 1095, geser(f, m('b19') - 10, a('b19') + 28, 2.6, 3.2)];
    isi = farhan({alis: -1, tunduk: jalan(f, [a('b19'), a('b19') + 16], [0, 0.9]), senyum: -0.8});
  }
  return <Layar x={k[0]} y={k[1]} z={k[2]} warna="#dfe6f1" hujan={0.35}><MasjidLuar waktu="hujan" />{isi}</Layar>;
};

const Doa: React.FC = () => {
  const f = useCurrentFrame();
  const salim = <Orang siapa="salim" x={540} y={1560} s={0.95} pose="duduk" alas={null} kiri={[14, -146]} kanan={[14, -146]} tunduk={0.4} alis={-0.4} senyum={0} pejam />;
  if (f < m('b21') - 10 || f >= a('b22') + 4) {
    const nangis = f >= a('b22') + 4;
    return (
      <Layar x={nangis ? 432 : geser(f, m('b20') - 14, m('b21'), 500, 460)} y={nangis ? 905 : 960} z={nangis ? geser(f, a('b22'), a('b22') + 50, 3.4, 3.8) : geser(f, m('b20') - 14, m('b21'), 1.9, 2.2)} warna="#e6ebf3">
        <MasjidLuar waktu="hujan" />
        <Orang siapa="farhan" x={420} y={1222} s={0.6} alas={null} lihat={0.9} alis={nangis ? -1 : 0.5} tunduk={nangis ? 0.6 : 0} senyum={nangis ? -0.7 : -0.2} air={nangis ? jalan(f, [a('b22') + 8, a('b22') + 46], [0.01, 1]) : undefined} />
      </Layar>
    );
  }
  const jauh = f < m('b22') - 6;
  return <Layar x={540} y={jauh ? 1130 : 1090} z={jauh ? geser(f, m('b21') - 10, m('b22'), 1.15, 1.4) : geser(f, m('b22') - 6, a('b22') + 4, 2.0, 2.4)}><MasjidDalam hangat />{salim}</Layar>;
};

const Maaf: React.FC = () => {
  const f = useCurrentFrame();
  const pegang = jalan(f, [m('b26') - 16, m('b26') + 4], [0, 1]);
  const lega = f > m('b26') + 24;
  const farhan = <Orang siapa="farhan" x={395} y={1540} s={0.88} pose="duduk" alas={null} lihat={0.8} tunduk={lega ? 0 : f > m('b24') - 6 ? 1 : 0.4} alis={lega ? 0.2 : -1} senyum={lega ? 0.9 : -0.8} air={f > m('b24') ? jalan(f, [m('b24'), m('b24') + 40], [0.01, 1]) : undefined} kiri={[14, -30]} kanan={[14, -30]} />;
  const salim = <Orang siapa="salim" x={695} y={1540} s={0.85} pose="duduk" alas={null} lihat={-0.8} senyum={0.8} alis={0.3} tunduk={0.1} kiri={[14 + pegang * 58, -30 + pegang * 122]} kanan={[14, -30]} />;
  let k: [number, number, number];
  if (f < m('b23') + 40) k = [545, 1180, geser(f, m('b23') - 14, m('b23') + 40, 1.3, 1.4)];
  else if (f < m('b25') - 8) k = [410, 1175, geser(f, m('b23') + 40, m('b25'), 2.0, 2.45)];
  else if (f < m('b26') - 18) k = [680, 1170, geser(f, m('b25') - 8, m('b26'), 2.15, 2.4)];
  else k = [545, 1200, geser(f, m('b26') - 18, a('b26') + 40, 1.55, 1.8)];
  return <Layar x={k[0]} y={k[1]} z={k[2]}><MasjidDalam hangat />{f >= m('b26') - 18 ? <>{farhan}{salim}</> : <>{salim}{farhan}</>}</Layar>;
};

const Isi: React.FC = () => {
  const f = useCurrentFrame();
  const {dari, sampai} = ADEGAN.find((x) => x.id === 'isi')!;
  const taruh = jalan(f, [m('b27') + 24, m('b27') + 60], [0, 1]);
  const mundur = jalan(f, [m('b27') + 66, sampai], [0, 1]);
  return (
    <Layar x={CELAH_X - mundur * 42} y={1376 - mundur * 236} z={4.5 - mundur * 2.9} warna="#fff0e2">
      <MasjidLuar waktu="fajar" />
      {/* Bertiga di serambi, tanpa alas kaki */}
      <Orang siapa="farhan" x={400} y={1222} s={0.6} alas={null} lihat={0.6} senyum={1} alis={0.3} />
      <Orang siapa="salim" x={560} y={1222} s={0.58} alas={null} lihat={-0.4} senyum={1} alis={0.4} />
      <Orang siapa="dimas" x={680} y={1222} s={0.4} alas={null} lihat={-0.6} tunduk={-0.3} senyum={1} alis={0.7} />
      <Cahaya y={1378} kuat={1 - taruh * 0.5} />
      <Deret kosong={CELAH} y={1376} />
      {f > dari + 20 && <Sandal x={CELAH_X + (1 - taruh) * 6} y={1376 + (1 - taruh) * 150} s={0.27} warna="#6b4a35" tali="#c99a62" putar={(1 - taruh) * 24} />}
    </Layar>
  );
};

const Esok: React.FC = () => {
  const f = useCurrentFrame();
  const [ki, ka] = MENYUSUN(f);
  const mulai = m('b28') + 6;
  const rapi = (i: number) => jalan(f, [mulai + i * 22, mulai + i * 22 + 18], [0, 1]);
  const der = <Deret y={1466} kosong={CELAH} rapi={rapi} />;
  const farhan = (bicara: boolean) => <Orang siapa="farhan" x={410} y={1440} pose="jongkok" lihat={bicara ? 0.8 : 0.4} tunduk={bicara ? 0 : 1} senyum={1} alis={0.4} kiri={bicara ? [14, -12] : ki} kanan={bicara ? [14, -12] : ka} />;
  const dimas = <Orang siapa="dimas" x={700} y={1430} s={0.47} lihat={-0.8} tunduk={0.2} senyum={0.7} alis={0.8} alas="#c14b3a" kiri={f > m('b29') - 6 ? [32, 46 + Math.sin(f / 8) * 5] : [10, 5]} />;
  let k: [number, number, number];
  let isi: React.ReactNode;
  if (f < m('b28') + 150) {
    k = [540, geser(f, m('b28') - 14, m('b28') + 150, 1150, 1210), geser(f, m('b28') - 14, m('b28') + 150, 1.35, 1.65)];
    isi = <>{farhan(false)}{dimas}{der}</>;
  } else if (f < m('b29') - 8) {
    k = [CELAH_X, 1456, geser(f, m('b28') + 150, m('b29'), 3.7, 4.2)];
    isi = <><Cahaya y={1470} kuat={0.8} />{der}</>;
  } else if (f < m('b30') - 8) {
    k = [690, 1220, 2.6];
    isi = <>{dimas}{der}</>;
  } else {
    k = [415, 1185, geser(f, m('b30') - 8, a('b30') + 30, 2.4, 2.75)];
    isi = <>{farhan(true)}{der}</>;
  }
  return <Layar x={k[0]} y={k[1]} z={k[2]}><MasjidLuar waktu="pagi" />{isi}</Layar>;
};

const Hikmah: React.FC = () => {
  const f = useCurrentFrame();
  const p = [m('b31') - 14, DURASI - 60] as const;
  const naik = jalan(f, [p[0] + 50, a('b31') + 10], [0, 1]);
  return (
    <Layar x={CELAH_X - naik * 42} y={1440 - naik * 540} z={3.6 - naik * 2.6}>
      <MasjidLuar waktu="pagi" />
      <Orang siapa="farhan" x={370} y={1440} pose="jongkok" lihat={0.6} senyum={1} alis={0.4} kiri={[14, -12]} kanan={[14, -12]} />
      <Orang siapa="dimas" x={540} y={1430} s={0.45} lihat={0.2} senyum={1} alis={0.7} alas="#c14b3a" />
      <Orang siapa="salim" x={715} y={1440} s={0.69} pose="jongkok" lihat={-0.6} senyum={1} alis={0.4} alas="#2f7d74" kiri={[14, -12]} kanan={[14, -12]} />
      <Cahaya y={1474} />
      <Deret y={1470} kosong={CELAH} />
    </Layar>
  );
};

const ISI: Record<string, React.FC> = {kini: Kini, alarm: Alarm, kosong: Kosong, malam: Malam, lari: Lari, celah: Celah, doa: Doa, maaf: Maaf, isi: Isi, esok: Esok, hikmah: Hikmah};

export const Adegan: React.FC = () => {
  const f = useCurrentFrame();
  const {id, dari} = ADEGAN.find((x) => f >= x.dari && f < x.sampai) ?? ADEGAN[ADEGAN.length - 1];
  const Isian = ISI[id];
  const lompat = ['alarm', 'kosong', 'malam', 'lari', 'isi', 'esok'].includes(id);
  return (
    <AbsoluteFill style={{background: '#05080f'}}>
      <Isian />
      {lompat && <AbsoluteFill style={{background: '#05080f', opacity: jalan(f, [dari, dari + 12], [1, 0])}} />}
    </AbsoluteFill>
  );
};
