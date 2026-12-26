import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';
import {Hujan, MasjidDalam, MasjidLuar, RumahSalim, Sandal, type Waktu} from './Latar';
import {Orang, type Lengan} from './Orang';
import {ADEGAN, baris} from './waktu';

const m = (id: string) => baris(id).dari;
const a = (id: string) => baris(id).dari + baris(id).lama;
const lurus = Easing.linear;

/** Kamera: titik dunia (x, y) diletakkan di tengah layar bagian atas, dengan perbesaran z. */
const Layar: React.FC<{x: number; y: number; z: number; warna?: string; hujan?: number; children: React.ReactNode}> = ({x, y, z, warna, hujan, children}) => {
  const f = useCurrentFrame();
  // Gerak tangan sangat halus supaya gambar terasa direkam, bukan ditempel.
  const gx = Math.sin(f / 47) * 3 + Math.sin(f / 19) * 1.2;
  const gy = Math.cos(f / 41) * 3;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(${540 - x * z + gx} ${850 - y * z + gy}) scale(${z})`}>{children}</g>
      </svg>
      {warna && <AbsoluteFill style={{background: warna, mixBlendMode: 'multiply'}} />}
      {hujan && <Hujan deras={hujan} />}
    </AbsoluteFill>
  );
};

const JAJAR: [string, string][] = [['#3f6fa8', '#f4f0e4'], ['#c14b3a', '#f7d9b0'], ['#4f8f5f', '#e9e2c8'], ['#6b4a35', '#c99a62'], ['#d6a53d', '#3a2a20'], ['#5a5f78', '#dfe4f2']];

/** Deretan sandal di depan tangga. rapi: 0 berantakan, 1 lurus menghadap keluar. */
const Deret: React.FC<{rapi?: (i: number) => number; y?: number; jumlah?: number}> = ({rapi = () => 1, y = 1372, jumlah = 6}) => (
  <g>
    {JAJAR.slice(0, jumlah).map(([w, t], i) => {
      const r = rapi(i);
      const acak = 1 - r;
      return <Sandal key={i} x={330 + i * 84 + acak * (i % 2 ? 26 : -22)} y={y + acak * ((i % 3) * 26 - 14)} s={0.27} warna={w} tali={t} putar={acak * [150, -70, 200, 95, -130, 60][i]} acak={acak} pisah={acak * 0.8} />;
    })}
  </g>
);

const MENYUSUN = (f: number): [Lengan, Lengan] => [
  [16 + Math.sin(f / 9) * 9, -16 + Math.sin(f / 9) * 12],
  [16 + Math.cos(f / 11) * 9, -16 + Math.cos(f / 11) * 12],
];

const Hujanan: React.FC = () => {
  const f = useCurrentFrame();
  const p = jalan(f, [10, a('b02') - 10], [0, 1], lurus);
  const sampai = f > a('b02') - 40;
  return (
    <Layar x={540} y={jalan(f, [40, 130], [600, 860]) + jalan(f, [130, a('b02')], [0, 100])} z={interpolate(f, [0, a('b02')], [0.98, 1.28])} warna="#e1e7f1" hujan={1}>
      <MasjidLuar waktu="hujan" />
      <Deret />
      <Orang siapa="farhan" x={-60 + p * 590} y={1480 - p * 40} s={0.66} lihat={sampai ? 0 : 0.8} tunduk={0.9} alis={-0.8} senyum={-0.8} langkah={sampai ? 0 : f / 5.2} />
    </Layar>
  );
};

const Doa: React.FC<{hangat?: boolean; dari: number; sampai: number}> = ({hangat, dari, sampai}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [dari, sampai], hangat ? [1.75, 1.45] : [1.35, 1.85]);
  return (
    <Layar x={540} y={1170} z={z} warna={hangat ? undefined : '#e9eff6'}>
      <MasjidDalam hangat={hangat} />
      <Orang siapa="farhan" x={540} y={1560} s={0.95} pose="duduk" alas={null} kiri={[14, -146]} kanan={[14, -146]} tunduk={hangat ? -0.2 : 0.7} alis={hangat ? 0.5 : -1} senyum={hangat ? 1 : -1} pejam={hangat ? f > dari + 60 : f > sampai - 30} />
    </Layar>
  );
};

const SandalAneh: React.FC = () => {
  const f = useCurrentFrame();
  if (f < m('b05') - 8) {
    const turun = jalan(f, [m('b04') - 14, a('b04')], [0, 1]);
    return (
      <Layar x={540} y={1010 + turun * 110} z={1.5 + turun * 0.25} warna="#e1e7f1" hujan={0.7}>
        <MasjidLuar waktu="hujan" />
        <Orang siapa="farhan" x={540} y={1222} s={0.6} alas={null} tunduk={turun} alis={-0.5} senyum={-0.5} />
        <Deret />
      </Layar>
    );
  }
  if (f < m('b06') - 8) {
    return (
      <Layar x={interpolate(f, [m('b05'), a('b05')], [505, 545])} y={1376} z={interpolate(f, [m('b05'), a('b05')], [4.4, 5.2])} warna="#e8edf3" hujan={0.4}>
        <MasjidLuar waktu="hujan" />
        <Deret />
      </Layar>
    );
  }
  const toleh = jalan(f, [m('b06') + 24, m('b06') + 40], [-1, 1]);
  return (
    <Layar x={540} y={1090} z={2.35} warna="#e1e7f1" hujan={0.7}>
      <MasjidLuar waktu="hujan" />
      <Orang siapa="farhan" x={540} y={1450} lihat={toleh} alis={0.9} />
    </Layar>
  );
};

const LebihAwal: React.FC = () => {
  const f = useCurrentFrame();
  const [ki, ka] = MENYUSUN(f);
  const salim = <Orang siapa="salim" x={650} y={1440} s={0.68} pose="jongkok" alas={null} condong={-5} lihat={f > m('b09') + 20 ? -0.5 : -0.4} tunduk={f > m('b09') + 20 ? 0 : 1} senyum={0.8} kiri={ki} kanan={ka} />;
  const rapi = (i: number) => jalan(f, [m('b08') - 40 + (5 - i) * 34, m('b08') - 20 + (5 - i) * 34], [0, 1]);
  if (f < m('b08') - 8) {
    const p = jalan(f, [m('b07') - 14, a('b07') - 24], [0, 1]);
    return (
      <Layar x={interpolate(f, [m('b07'), a('b07')], [330, 480])} y={1080} z={1.32} warna="#dfe5f0" hujan={0.45}>
        <MasjidLuar waktu="hujan" />
        <Deret rapi={rapi} />
        {salim}
        <Orang siapa="farhan" x={-40 + p * 250} y={1500} s={0.72} lihat={0.9} alis={p > 0.95 ? 1 : 0} langkah={p < 0.98 ? f / 5 : 0} />
      </Layar>
    );
  }
  const dekat = f >= m('b09') - 8;
  return (
    <Layar x={dekat ? 650 : interpolate(f, [m('b08'), a('b08')], [520, 590])} y={dekat ? 1190 : 1250} z={dekat ? interpolate(f, [m('b09'), a('b09') + 27], [2.5, 2.8]) : interpolate(f, [m('b08'), a('b08')], [1.7, 2.05])} warna="#e3e9f2" hujan={0.4}>
      <MasjidLuar waktu="hujan" />
      {salim}
      <Deret rapi={rapi} y={1462} />
    </Layar>
  );
};

/** Percakapan dua orang; kamera berpindah ke yang sedang bicara. */
const Dialog: React.FC<{fase: 'dialog' | 'jawab'}> = ({fase}) => {
  const f = useCurrentFrame();
  const waktu: Waktu = 'hujan';
  const farhan = (senyum = -0.2, alis = 0.4, tunduk = 0) => <Orang siapa="farhan" x={405} y={1450} lihat={0.85} senyum={senyum} alis={alis} tunduk={tunduk} kanan={f > m('b10') && f < a('b10') ? [26, 78 + Math.sin(f / 9) * 8] : [9, 4]} />;
  const pandangAtas = jalan(f, [m('b11') + 18, m('b11') + 34], [0, -1]);
  const salim = (o: {senyum?: number; alis?: number; tunduk?: number; tangan?: Lengan; lihat?: number} = {}) => (
    <Orang siapa="salim" x={678} y={1450} s={0.69} alas={null} lihat={o.lihat ?? -0.85} senyum={o.senyum ?? 0.7} alis={o.alis ?? 0.2} tunduk={o.tunduk ?? 0} kiri={o.tangan ?? [12, -8]} kanan={[12, -8]} condong={-2} />
  );
  let k: [number, number, number] = [540, 1150, 1.72];
  let isi = <>{farhan()}{salim()}</>;
  if (fase === 'dialog') {
    if (f < m('b11') - 10) {
      k = [530, 1150, interpolate(f, [m('b10') - 14, m('b11')], [1.62, 1.8])];
    } else if (f < m('b12') - 8) {
      k = [672, 1085, interpolate(f, [m('b11') - 10, m('b12')], [2.6, 3.15])];
      isi = salim({tunduk: pandangAtas, lihat: -0.85 + (-pandangAtas) * 0.6, senyum: 1, alis: 0.7});
    } else if (f < m('b13') - 6) {
      k = [420, 1080, 2.5];
      isi = farhan(-0.3, 0.8);
    } else {
      const tengah = m('b13') + baris('b13').lama * 0.52;
      const goyang = [24, 64 + Math.sin(f / 13) * 9] as Lengan;
      if (f < tengah) {
        k = [640, 1130, interpolate(f, [m('b13') - 6, tengah], [1.95, 2.15])];
        isi = <>{farhan(0, 0.3)}{salim({tangan: goyang})}</>;
      } else {
        k = [540, 1150, interpolate(f, [tengah, a('b13') + 33], [1.75, 1.6])];
        isi = <>{farhan(0.2, 0.6, 0.3)}{salim({tangan: goyang, senyum: 1})}</>;
      }
    }
  } else if (f < m('b16') - 10) {
    k = [420, 1080, interpolate(f, [m('b15') - 14, m('b16')], [2.4, 2.6])];
    isi = farhan(-0.7, -0.7, 0.5);
  } else if (f < a('b16') + 4) {
    k = [668, 1090, interpolate(f, [m('b16') - 10, a('b16')], [2.4, 2.75])];
    isi = salim({senyum: 0.9, tunduk: 0.3});
  } else {
    k = [412, 1080, 2.75];
    isi = farhan(-0.4, -1, 0.8);
  }
  return (
    <Layar x={k[0]} y={k[1]} z={k[2]} warna="#e4eaf3" hujan={0.35}>
      <MasjidLuar waktu={waktu} />
      <Deret y={1376} />
      {isi}
    </Layar>
  );
};

const TanpaAlas: React.FC = () => {
  const f = useCurrentFrame();
  const potong = m('b14') + 44;
  if (f < potong) {
    return (
      <Layar x={415} y={1080} z={2.5} warna="#e4eaf3" hujan={0.35}>
        <MasjidLuar waktu="hujan" />
        <Orang siapa="farhan" x={405} y={1450} lihat={0.85} tunduk={jalan(f, [m('b14') + 14, m('b14') + 34], [0, 1])} alis={-0.2} senyum={-0.3} />
      </Layar>
    );
  }
  const turun = jalan(f, [potong, potong + 66], [0, 1]);
  return (
    <Layar x={678} y={1300 + turun * 112} z={2.6 + turun * 2.6} warna="#e1e7f1" hujan={0.35}>
      <MasjidLuar waktu="hujan" />
      <Orang siapa="farhan" x={405} y={1450} lihat={0.85} />
      <Orang siapa="salim" x={678} y={1450} s={0.69} alas={null} lihat={-0.85} />
    </Layar>
  );
};

const Berantakan: React.FC = () => {
  const f = useCurrentFrame();
  const paruh = m('b17') + baris('b17').lama * 0.62;
  if (f < paruh) {
    return (
      <Layar x={540} y={interpolate(f, [m('b17') - 14, paruh], [1376, 1330])} z={interpolate(f, [m('b17') - 14, paruh], [2.7, 1.7])} warna="#dde3ee" hujan={1}>
        <MasjidLuar waktu="hujan" />
        <Deret rapi={() => 0} />
      </Layar>
    );
  }
  return (
    <Layar x={540} y={1110} z={interpolate(f, [paruh, a('b17') + 24], [1.75, 1.95])} warna="#dde3ee" hujan={1}>
      <MasjidLuar waktu="hujan" />
      <Deret rapi={() => 0} />
      <Orang siapa="farhan" x={400} y={1460} lihat={0.7} tunduk={0.9} alis={-1} senyum={-0.9} />
    </Layar>
  );
};

const Montase: React.FC = () => {
  const f = useCurrentFrame();
  const [ki, ka] = MENYUSUN(f);
  const b = baris('b19');
  const hari = f < b.dari - 6 ? 0 : f < b.dari + b.lama * 0.33 ? 1 : f < b.dari + b.lama * 0.66 ? 2 : 3;
  if (f >= m('b20') - 8) {
    return (
      <Layar x={400} y={1160} z={interpolate(f, [m('b20') - 8, a('b20') + 27], [2.0, 2.45])} warna="#fff6f0">
        <MasjidLuar waktu="fajar" />
        <Orang siapa="farhan" x={400} y={1440} pose="jongkok" lihat={0.3} tunduk={jalan(f, [m('b20') + 40, m('b20') + 70], [1, -0.3])} senyum={1} alis={0.6} kiri={ki} kanan={ka} />
        <Deret y={1462} />
      </Layar>
    );
  }
  const waktu: Waktu = hari < 2 ? 'hujan' : hari === 2 ? 'fajar' : 'pagi';
  const mulai = [m('b18') + 10, b.dari - 14, b.dari + b.lama * 0.33 - 8, b.dari + b.lama * 0.66 - 8][hari];
  const rapi = (i: number) => jalan(f, [mulai + i * (hari ? 5 : 24), mulai + i * (hari ? 5 : 24) + (hari ? 10 : 20)], [0, 1]);
  return (
    <>
      <Layar x={[480, 500, 560, 540][hari]} y={[1230, 1255, 1230, 1130][hari]} z={[1.7, 2.1, 1.75, 1.35][hari] + jalan(f, [mulai, mulai + 130], [0, 0.14], lurus)} warna={waktu === 'hujan' ? '#e1e7f1' : waktu === 'fajar' ? '#ffe9da' : undefined} hujan={waktu === 'hujan' ? 0.6 : undefined}>
        <MasjidLuar waktu={waktu} />
        <Orang siapa="farhan" x={[400, 430, 620, 470][hari]} y={1436} pose="jongkok" lihat={[0.4, 0.3, -0.5, 0.3][hari]} tunduk={1} senyum={[-0.4, 0, 0.5, 0.9][hari]} alis={[-0.5, 0, 0.2, 0.4][hari]} kiri={ki} kanan={ka} />
        <Deret rapi={rapi} y={1462} />
      </Layar>
      {hari > 0 && (
        <div style={{position: 'absolute', top: 250, width: 1080, textAlign: 'center', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 86, color: '#fff6e2', textShadow: '0 4px 24px rgba(0,0,0,.6)'}}>
          Hari ke-{[0, 1, 2, 7][hari]}
        </div>
      )}
    </>
  );
};

const Tawaran: React.FC = () => {
  const f = useCurrentFrame();
  const masuk = jalan(f, [m('b21') - 14, m('b21') + 30], [0, 1], Easing.out(Easing.quad));
  const kaget = f > m('b24') + 30;
  const berdiri = f > m('b22') - 10;
  const hendra = (o: {senyum?: number; tangan?: Lengan} = {}) => <Orang siapa="hendra" x={860 - masuk * 180} y={1450} s={0.74} lihat={-0.85} senyum={o.senyum ?? 0.5} alis={0.3} alas="#2a2320" langkah={masuk < 0.97 ? f / 5 : 0} kiri={o.tangan ?? [9, 4]} />;
  const farhan = berdiri
    ? <Orang siapa="farhan" x={400} y={1450} lihat={0.85} alis={kaget ? 1 : -0.4} senyum={kaget ? 1 : -0.2} tunduk={kaget ? -0.3 : 0.4} />
    : <Orang siapa="farhan" x={400} y={1450} pose="jongkok" lihat={0.85} tunduk={-0.6} alis={0.8} />;
  let k: [number, number, number] = [540, 1160, 1.65];
  let isi = <>{farhan}{hendra()}</>;
  if (f >= m('b22') - 10 && f < m('b23') - 8) {
    k = [415, 1080, 2.45];
    isi = farhan;
  } else if (f >= m('b23') - 8 && f < m('b24') - 6) {
    k = [670, 1080, interpolate(f, [m('b23'), a('b23')], [2.3, 2.6])];
    isi = hendra({tangan: [22, 70 + Math.sin(f / 12) * 8]});
  } else if (f >= m('b24') - 6 && f < a('b24') + 2) {
    k = [540, 1150, 1.75];
    isi = <>{farhan}{hendra({senyum: 1, tangan: [30, 82]})}</>;
  } else if (f >= a('b24') + 2) {
    k = [412, 1078, interpolate(f, [a('b24'), a('b24') + 30], [2.6, 2.9])];
    isi = farhan;
  }
  return (
    <Layar x={k[0]} y={k[1]} z={k[2]}>
      <MasjidLuar waktu="pagi" />
      <Deret />
      {isi}
    </Layar>
  );
};

const Kotak: React.FC = () => (
  <g transform="translate(16 6)">
    <rect x={-62} y={-44} width={124} height={74} rx={7} fill="#d9a441" /><rect x={-68} y={-58} width={136} height={26} rx={6} fill="#efc05a" />
    <rect x={-10} y={-58} width={20} height={88} fill="#b8432f" /><path d="M0 -58 Q-40 -96 -34 -60Z M0 -58 Q40 -96 34 -60Z" fill="#b8432f" />
  </g>
);

const Rumah: React.FC = () => {
  const f = useCurrentFrame();
  const masuk = jalan(f, [m('b25') - 14, a('b25') - 14], [0, 1]);
  const beri = f >= m('b26') - 10;
  const pakai = f >= m('b27') + 14;
  const k: [number, number, number] =
    f < m('b26') - 10 ? [540, 1020, 1.12]
    : f < m('b27') - 8 ? [560, 1160, 1.55]
    : f < m('b27') + 62 ? [700, 1080, interpolate(f, [m('b27'), m('b27') + 62], [2.0, 2.2])]
    : [705, interpolate(f, [m('b27') + 62, a('b27') + 30], [1385, 1400]), interpolate(f, [m('b27') + 62, a('b27') + 30], [3.0, 3.6])];
  return (
    <Layar x={k[0]} y={k[1]} z={k[2]} warna="#fffaf1">
      <RumahSalim />
      <Orang siapa="salim" x={710} y={1430} s={0.88} pose="bangku" alas={pakai ? '#2f7d74' : null} lihat={-0.7} senyum={beri ? 1 : 0.2} alis={beri ? 0.8 : -0.2} tunduk={beri && !pakai ? 0.5 : 0} kiri={[14, -20]} kanan={[14, -20]} />
      {beri ? (
        <Orang siapa="farhan" x={400} y={1490} s={0.88} pose="jongkok" lihat={0.85} tunduk={-0.4} senyum={1} alis={0.5} kanan={pakai ? [20, 10] : [44, 74]} bawaKanan={pakai ? undefined : <Kotak />} />
      ) : (
        <Orang siapa="farhan" x={-80 + masuk * 400} y={1490} s={0.88} lihat={0.85} senyum={0.9} alis={0.4} langkah={masuk < 0.98 ? f / 5.4 : 0} kanan={[20, 78]} bawaKanan={<Kotak />} />
      )}
    </Layar>
  );
};

const DuaPasang: React.FC = () => {
  const f = useCurrentFrame();
  const p = [m('b29') - 10, a('b29') + 28];
  return (
    <Layar x={540} y={interpolate(f, p, [1366, 1350])} z={interpolate(f, p, [5.6, 4.6])} warna="#fff7f1">
      <MasjidLuar waktu="fajar" />
      <Sandal x={492} y={1366} s={0.29} warna="#6b4a35" tali="#c99a62" />
      <Sandal x={590} y={1366} s={0.29} warna="#2f7d74" tali="#f3e6c8" />
    </Layar>
  );
};

const Hikmah: React.FC = () => {
  const f = useCurrentFrame();
  const [ki, ka] = MENYUSUN(f);
  const p = [m('b30') - 10, m('b30') + 210];
  return (
    <Layar x={540} y={interpolate(f, p, [1140, 900], {extrapolateRight: 'clamp'})} z={interpolate(f, p, [1.55, 1.0], {extrapolateRight: 'clamp'})}>
      <MasjidLuar waktu="pagi" />
      <Orang siapa="farhan" x={390} y={1440} pose="jongkok" lihat={0.7} senyum={1} alis={0.4} tunduk={0.3} kiri={ki} kanan={ka} />
      <Orang siapa="salim" x={700} y={1440} s={0.69} pose="jongkok" lihat={-0.7} senyum={1} alis={0.4} tunduk={0.3} kiri={ka} kanan={ki} alas="#2f7d74" />
      <Deret y={1470} />
    </Layar>
  );
};

export const Adegan: React.FC = () => {
  const f = useCurrentFrame();
  const {id, dari, sampai} = ADEGAN.find((x) => f >= x.dari && f < x.sampai) ?? ADEGAN[ADEGAN.length - 1];
  const isi: Record<string, React.ReactNode> = {
    hujan: <Hujanan />,
    doa: <Doa dari={dari} sampai={sampai} />,
    sandal: <SandalAneh />,
    awal: <LebihAwal />,
    dialog: <Dialog fase="dialog" />,
    kaki: <TanpaAlas />,
    jawab: <Dialog fase="jawab" />,
    berantakan: <Berantakan />,
    montase: <Montase />,
    tawaran: <Tawaran />,
    rumah: <Rumah />,
    akhir: f < m('b29') - 10 ? <Doa hangat dari={dari} sampai={m('b29')} /> : <DuaPasang />,
    hikmah: <Hikmah />,
  };
  // Lompatan waktu memakai layar gelap singkat; percakapan memakai potongan langsung.
  const lompat = ['doa', 'sandal', 'awal', 'berantakan', 'tawaran', 'rumah', 'akhir'].includes(id);
  return (
    <AbsoluteFill style={{background: '#05080f'}}>
      {isi[id]}
      {lompat && <AbsoluteFill style={{background: '#05080f', opacity: jalan(f, [dari, dari + 12], [1, 0])}} />}
    </AbsoluteFill>
  );
};
