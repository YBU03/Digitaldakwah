import {useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';

const Pot: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g fill="#4f8d5d"><ellipse cx={-28} cy={-120} rx={18} ry={58} transform="rotate(-24 -28 -90)" /><ellipse cx={28} cy={-120} rx={18} ry={58} transform="rotate(24 28 -90)" /><ellipse cy={-136} rx={18} ry={66} fill="#64a672" /></g>
    <path d="M-38 -72H38L28 0H-28Z" fill="#b9643f" /><rect x={-44} y={-82} width={88} height={18} rx={4} fill="#cf7a52" />
  </g>
);

/** Rumah Arif. Pintu di x=540, lantai teras y=1330, tanah mulai y=1370. */
export const RumahDepan: React.FC<{cuaca?: 'pagi' | 'hujan'; terbuka?: number; papan?: boolean}> = ({cuaca = 'pagi', terbuka = 0, papan}) => {
  const h = cuaca === 'hujan';
  const id = `rd-${cuaca}`;
  return (
    <g>
      <defs>
        <linearGradient id={id} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={h ? '#5f7486' : '#6fb4d2'} /><stop offset="1" stopColor={h ? '#a4b4bd' : '#fde9c4'} /></linearGradient>
        <linearGradient id={`${id}-t`} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={h ? '#7f8a8c' : '#c9b592'} /><stop offset="1" stopColor={h ? '#4d5a62' : '#a08a66'} /></linearGradient>
        <linearGradient id={`${id}-p`} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#ffcf87" /><stop offset="1" stopColor="#ffe9bd" /></linearGradient>
      </defs>
      <rect x={-900} y={-900} width={2900} height={2290} fill={`url(#${id})`} />
      {!h && <circle cx={200} cy={420} r={70} fill="#fff3cc" />}
      {/* Rumah tetangga */}
      <g opacity={0.6}><rect x={-420} y={900} width={400} height={470} fill={h ? '#7d8b90' : '#dcb894'} /><path d="M-470 910L-220 740L30 910Z" fill={h ? '#59686f' : '#a8694c'} /><rect x={1090} y={860} width={460} height={510} fill={h ? '#76878d' : '#b9cdb5'} /><path d="M1040 870L1320 690L1600 870Z" fill={h ? '#56646c' : '#8d6a58'} /></g>
      <path d="M10 780L540 500L1070 780Z" fill={h ? '#7c5148' : '#b5593f'} /><path d="M540 500L1070 780H640Z" fill="#000" opacity={0.12} />
      <rect x={0} y={772} width={1080} height={26} fill={h ? '#5c3b35' : '#8c412d'} />
      <rect x={80} y={798} width={920} height={536} fill={h ? '#c3cbb9' : '#f1ead0'} /><rect x={80} y={798} width={920} height={44} fill="#000" opacity={0.14} />
      <rect x={80} y={1230} width={920} height={104} fill={h ? '#7f9a90' : '#8fbdaa'} />
      {[215, 865].map((x) => (
        <g key={x}><rect x={x - 88} y={900} width={176} height={230} rx={6} fill="#7a5233" /><rect x={x - 72} y={916} width={144} height={198} fill={h ? '#ffdf9f' : '#cfe8ea'} /><path d={`M${x} 916V1114M${x - 72} 1012H${x + 72}`} stroke="#7a5233" strokeWidth={10} /><path d={`M${x - 72} 916h40q0 110-40 170Z M${x + 72} 916h-40q0 110 40 170Z`} fill="#e9a6a0" opacity={0.85} /></g>
      ))}
      <rect x={424} y={866} width={232} height={468} fill="#6a4329" /><rect x={442} y={884} width={196} height={450} fill={`url(#${id}-p)`} />
      <path d={`M442 884H${638 - terbuka * 150}L${638 - terbuka * 150} ${1334 + terbuka * 0}H442Z`} fill="#94623c" />
      <g transform={`translate(442 0) scale(${1 - terbuka * 0.765} 1) translate(-442 0)`}><rect x={468} y={920} width={144} height={150} rx={6} fill="#7d4f2e" /><rect x={468} y={1110} width={144} height={180} rx={6} fill="#7d4f2e" /><circle cx={618} cy={1110} r={9} fill="#e9c46a" /></g>
      {papan && <g transform="translate(540 806) scale(.86)"><rect x={-170} y={-14} width={340} height={92} rx={16} fill="#fff6df" stroke="#c9788c" strokeWidth={8} /><text y={48} textAnchor="middle" fontFamily="Fraunces" fontWeight={600} fontSize={52} fill="#a4485f">Dapur Naya</text></g>}
      <rect x={40} y={1330} width={1000} height={44} fill={h ? '#9aa39c' : '#dccfb0'} /><rect x={40} y={1362} width={1000} height={14} fill="#000" opacity={0.2} />
      <rect x={-900} y={1374} width={2900} height={1300} fill={`url(#${id}-t)`} />
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M-900 ${1410 + i * i * 10 + i * 24}H2000`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}
      <Pot x={110} y={1344} /><Pot x={975} y={1348} s={1.15} /><Pot x={380} y={1338} s={0.7} />
      {h && [[240, 1520, 150], [830, 1600, 190]].map(([x, y, l]) => <ellipse key={x} cx={x} cy={y} rx={l} ry={l * 0.16} fill="#d4e4ec" opacity={0.25} />)}
    </g>
  );
};

export const Kantor: React.FC = () => (
  <g>
    <defs><linearGradient id="kt" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#6f8296" /><stop offset="1" stopColor="#b9c5cd" /></linearGradient></defs>
    <rect x={-600} y={-300} width={2300} height={1650} fill="url(#kt)" />
    {[-240, 60, 360, 660, 960].map((x, i) => <g key={x}><rect x={x} y={420} width={250} height={480} fill="#dbe7ee" /><path d={`M${x + 30} 900V${640 + (i % 3) * 60}h80V${720 - (i % 2) * 90}h90V900Z`} fill="#a3b5c2" /></g>)}
    <rect x={-600} y={1330} width={2300} height={1300} fill="#7d8791" />
    {[0, 1, 2].map((b) => [-160, 150, 700, 1010].map((x) => (
      <g key={`${b}${x}`} transform={`translate(${540 + (x + 60 - 540) * (0.62 + b * 0.24)} ${1290 + b * 110}) scale(${0.62 + b * 0.24})`}>
        <path d="M60 -10v-70h-34a30 30 0 0 1 0 0h100v70" fill="#3d4853" /><rect x={-20} y={-132} width={220} height={18} rx={4} fill="#e7ddc9" /><path d="M-6 -114V20M186 -114V20" stroke="#59636d" strokeWidth={12} /><rect x={44} y={-222} width={110} height={74} rx={6} fill="#2b333b" /><rect x={90} y={-150} width={18} height={20} fill="#2b333b" />
      </g>
    )))}
  </g>
);

export const PomBensin: React.FC = () => (
  <g>
    <defs><linearGradient id="pb" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#7fb7cf" /><stop offset="1" stopColor="#fbe4bd" /></linearGradient></defs>
    <rect x={-700} y={-600} width={2500} height={1960} fill="url(#pb)" />
    <path d="M-700 1340V1060h160v-90h140v130h180v-190h130v220h200v-120h170v90h220v-210h150v260h200v-130h180v110h200v210Z" fill="#8ba4ae" opacity={0.55} />
    <rect x={40} y={640} width={1000} height={120} rx={12} fill="#f4f1e6" /><rect x={40} y={700} width={1000} height={34} fill="#3f8f8a" />
    <rect x={150} y={760} width={46} height={590} fill="#d8d3c3" /><rect x={884} y={760} width={46} height={590} fill="#d8d3c3" />
    <rect x={-700} y={1340} width={2500} height={1300} fill="#9b978d" /><rect x={60} y={1326} width={960} height={26} fill="#c9c4b6" />
    {[250, 760].map((x) => <g key={x}><rect x={x} y={1060} width={120} height={270} rx={12} fill="#f4f1e6" /><rect x={x} y={1060} width={120} height={50} rx={12} fill="#c1573b" /><rect x={x + 20} y={1126} width={80} height={52} fill="#2c3943" /><path d={`M${x + 120} 1150q40 20 26 90t-26 40`} stroke="#2c3943" strokeWidth={9} fill="none" /></g>)}
  </g>
);

/** Motor dilihat dari depan; titik nol di roda. Setang di y=-170. */
export const Motor: React.FC<{x: number; y: number; s?: number; lampu?: boolean}> = ({x, y, s = 1, lampu}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={8} rx={90} ry={14} fill="#000" opacity={0.3} />
    <rect x={-20} y={-118} width={40} height={126} rx={18} fill="#1d2126" /><rect x={-7} y={-112} width={14} height={114} rx={7} fill="#3b424a" />
    <path d="M-30 -66 Q0 -132 30 -66 L26 -112 H-26Z" fill="#a83c34" />
    <path d="M-112 -172 Q-60 -186 0 -178 Q60 -186 112 -172" stroke="#22272d" strokeWidth={13} fill="none" strokeLinecap="round" />
    <path d="M-86 -176L-104 -236M86 -176L104 -236" stroke="#22272d" strokeWidth={6} /><ellipse cx={-108} cy={-246} rx={24} ry={16} fill="#22272d" /><ellipse cx={108} cy={-246} rx={24} ry={16} fill="#22272d" />
    <path d="M-62 -92 Q-72 -160 -44 -214 Q0 -236 44 -214 Q72 -160 62 -92 Q30 -66 0 -78 Q-30 -66 -62 -92Z" fill="#c9483e" /><path d="M-44 -214 Q0 -236 44 -214 L38 -188 Q0 -202 -38 -188Z" fill="#26303a" />
    <ellipse cy={-150} rx={30} ry={22} fill={lampu ? '#fffbe0' : '#dfe8ea'} />{lampu && <circle cy={-150} r={58} fill="#fff3b8" opacity={0.16} />}
    <circle cx={-48} cy={-138} r={8} fill="#ffb454" /><circle cx={48} cy={-138} r={8} fill="#ffb454" />
  </g>
);

/** Jalan kota yang bergerak ke arah penonton. */
export const JalanKota: React.FC<{hujan?: boolean; laju?: number}> = ({hujan, laju = 1}) => {
  const f = useCurrentFrame();
  const n = 9;
  const tepi = Array.from({length: n * 2}, (_, i) => ({i, q: Math.pow((Math.floor(i / 2) / n + f * 0.011 * laju) % 1, 2.4)})).sort((a, b) => a.q - b.q);
  return (
    <g>
      <defs><linearGradient id={`jk${hujan ? 'h' : ''}`} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={hujan ? '#4b6074' : '#6fb4d2'} /><stop offset="1" stopColor={hujan ? '#a5b5bd' : '#fde9c4'} /></linearGradient></defs>
      <rect x={-900} y={-900} width={2900} height={1850} fill={`url(#jk${hujan ? 'h' : ''})`} />
      <path d="M-900 950V720h170v-130h150v190h180V560h160v150h170V640h120v180h120V880h140V800h110V640h150v120h170V520h150v200h170V610h180v340Z" fill={hujan ? '#75899a' : '#9db9c0'} />
      <rect x={-900} y={940} width={2900} height={1700} fill={hujan ? '#66786f' : '#9db07c'} />
      <path d="M500 940H580L1900 2300H-820Z" fill={hujan ? '#4a5560' : '#6d747b'} />
      {Array.from({length: 7}, (_, i) => { const q = Math.pow((i / 7 + f * 0.011 * laju) % 1, 2.4); const y = 940 + q * 1360; const l = 3 + q * 34; return <path key={i} d={`M${540 - l / 2} ${y}h${l}l${l * 0.3} ${20 + q * 200}h${-l * 1.6}Z`} fill="#f2efe2" opacity={0.75} />; })}
      {tepi.map(({i, q}) => {
        const k = i % 2 ? 1 : -1;
        return (
          <g key={i} transform={`translate(${540 + k * (90 + q * 1500)} ${945 + q * 900}) scale(${0.12 + q * 2})`} opacity={Math.min(1, q * 30)}>
            {Math.floor(i / 2) % 3 === 0 ? <><path d={`M0 0V-420q0-30 ${-k * 70}-30`} stroke="#4c5660" strokeWidth={14} fill="none" /><ellipse cx={-k * 80} cy={-446} rx={30} ry={10} fill="#ffe7a5" /></> : <><rect x={-11} y={-150} width={22} height={150} fill="#6a4c37" /><circle cy={-250} r={104} fill={hujan ? '#44695a' : '#5d9a63'} /><circle cx={-58} cy={-196} r={66} fill={hujan ? '#3b5d50' : '#4f8957'} /></>}
          </g>
        );
      })}
    </g>
  );
};

export const Emperan: React.FC = () => (
  <g>
    <rect x={-700} y={-500} width={2500} height={1880} fill="#8a9ba6" />
    <rect x={-700} y={700} width={2500} height={680} fill="#7f8b8c" />
    {Array.from({length: 34}, (_, i) => <path key={i} d={`M-700 ${712 + i * 20}H1800`} stroke="#5f6b6e" strokeWidth={5} />)}
    <path d="M-700 560H1800V690H-700Z" fill="#b9643f" />
    {Array.from({length: 14}, (_, i) => <path key={i} d={`M${-700 + i * 180} 560h90v130a45 26 0 0 1-90 0Z`} fill="#f0e3c8" />)}
    <rect x={-700} y={1330} width={2500} height={60} fill="#b5b3a8" /><rect x={-700} y={1386} width={2500} height={1200} fill="#4f5b66" />
    <rect x={260} y={1226} width={560} height={30} rx={6} fill="#6a4329" /><rect x={300} y={1254} width={26} height={110} fill="#543420" /><rect x={754} y={1254} width={26} height={110} fill="#543420" />
    {[[120, 1540, 160], [900, 1620, 200]].map(([x, y, l]) => <ellipse key={x} cx={x} cy={y} rx={l} ry={l * 0.16} fill="#b8cbd6" opacity={0.3} />)}
  </g>
);

export const Bekal: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-104} y={-62} width={208} height={124} rx={22} fill="#3f8f8a" /><rect x={-94} y={-52} width={188} height={104} rx={16} fill="#f6efdf" />
    <path d="M-86 -44h84v88h-84a10 10 0 0 1-8-10v-68a10 10 0 0 1 8-10Z" fill="#fff" /><g fill="#e6dfcd">{Array.from({length: 14}, (_, i) => <ellipse key={i} cx={-80 + (i * 23) % 72} cy={-34 + (i * 17) % 70} rx={5} ry={2.4} />)}</g>
    <circle cx={40} cy={-18} r={29} fill="#fffaf0" stroke="#eadfc2" strokeWidth={3} /><circle cx={40} cy={-18} r={13} fill="#f3b33d" />
    <path d="M8 22q20-14 38 0t38 0v22H8Z" fill="#5d9a63" /><rect x={62} y={12} width={26} height={20} rx={5} fill="#b9643f" />
  </g>
);

export const KotakKue: React.FC = () => (
  <g transform="translate(6 -4)"><rect x={-74} y={-20} width={148} height={56} rx={6} fill="#fff6df" /><rect x={-74} y={-74} width={148} height={56} rx={6} fill="#fbeccb" /><path d="M0 -74V36M-74 -46H74" stroke="#c9788c" strokeWidth={9} /><path d="M0 -74q-34-30-28 0Z M0 -74q34-30 28 0Z" fill="#c9788c" /></g>
);

export const Celengan: React.FC = () => (
  <g transform="translate(0 -20)"><ellipse rx={46} ry={36} fill="#ef9fae" /><circle cx={38} cy={-6} r={20} fill="#ef9fae" /><ellipse cx={54} cy={-3} rx={8} ry={10} fill="#d77f91" /><circle cx={36} cy={-13} r={3.4} fill="#3a2226" /><path d="M22 -26l4-20 14 14Z" fill="#d77f91" /><rect x={-16} y={-34} width={26} height={5} rx={2} fill="#8d4756" /><path d="M-26 28v14M22 28v14" stroke="#d77f91" strokeWidth={12} strokeLinecap="round" /></g>
);

export const RuangMakan: React.FC = () => (
  <g>
    <defs><linearGradient id="rm" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#7d5a48" /><stop offset="1" stopColor="#d3a26f" /></linearGradient><radialGradient id="rm-l"><stop offset="0" stopColor="#ffe3a0" stopOpacity={0.75} /><stop offset="1" stopColor="#ffe3a0" stopOpacity={0} /></radialGradient></defs>
    <rect x={-600} y={-300} width={2300} height={1760} fill="url(#rm)" />
    <rect x={-600} y={1450} width={2300} height={1200} fill="#7b4f36" /><path d="M-600 1452H1700" stroke="#543420" strokeWidth={16} />
    {Array.from({length: 6}, (_, i) => <path key={i} d={`M-600 ${1500 + i * i * 14 + i * 34}H1700`} stroke="#543420" strokeOpacity={0.5} strokeWidth={5} />)}
    <rect x={90} y={620} width={210} height={270} fill="#4b2f22" /><rect x={106} y={636} width={178} height={238} fill="#25355a" /><circle cx={240} cy={690} r={20} fill="#f7efcf" /><path d="M195 636V874M106 755H284" stroke="#4b2f22" strokeWidth={9} />
    <g transform="translate(850 740)"><rect x={-80} y={-64} width={160} height={128} rx={6} fill="#4b2f22" /><rect x={-68} y={-52} width={136} height={104} fill="#f6ecd4" /><circle cx={-26} cy={-6} r={15} fill="#c08a5e" /><circle cx={24} cy={-8} r={16} fill="#f0d3c6" /><circle cx={0} cy={14} r={12} fill="#f7dc8e" /><path d="M-50 52q24-50 48 0q20-48 50 0Z" fill="#6fa8a0" /></g>
    <path d="M540 -300V560" stroke="#3a241a" strokeWidth={6} /><path d="M450 640Q540 500 630 640Z" fill="#b9643f" /><ellipse cx={540} cy={640} rx={70} ry={13} fill="#fff6d6" /><circle cx={540} cy={680} r={560} fill="url(#rm-l)" />
  </g>
);

export const Meja: React.FC<{telur?: number}> = ({telur = 0}) => (
  <g>
    <path d="M60 1290H1020L1090 1420H-10Z" fill="#8f5d3b" /><rect x={-10} y={1418} width={1100} height={34} fill="#6a4329" /><rect x={40} y={1450} width={44} height={600} fill="#543420" /><rect x={996} y={1450} width={44} height={600} fill="#543420" />
    {[250, 540, 830].map((x) => <g key={x}><ellipse cx={x} cy={1380} rx={88} ry={22} fill="#eef1ee" /><path d={`M${x - 56} 1376q56-54 112 0Z`} fill="#fff" /></g>)}
    <ellipse cx={540} cy={1318} rx={92} ry={20} fill="#cfe0dd" />
    {[-1, 0, 1].map((k) => <path key={k} transform={`translate(${540 + k * (26 + telur * 264)} ${1312 + (k === 0 ? telur * 50 : telur * 52)})`} d="M-22 4q0-20 22-22q22 2 22 22q-22 10-44 0Z M0 -14a9 7 0 1 0 .1 0Z" fill="#fffaf0" stroke="#f3b33d" strokeWidth={4} />)}
    {[150, 430, 940].map((x) => <path key={x} d={`M${x} 1310h34l-5 48h-24Z`} fill="#dff0f2" opacity={0.75} />)}
  </g>
);

/** Ponsel layar penuh: orderan masuk, lalu peta menuju rumah. */
export const PonselOrder: React.FC<{mulai: number; petaMulai: number; sampaiMulai: number}> = ({mulai, petaMulai, sampaiMulai}) => {
  const f = useCurrentFrame();
  const peta = f >= petaMulai;
  const masuk = jalan(f, [mulai, mulai + 14], [0, 1]);
  const getar = !peta && f < mulai + 40 ? Math.sin(f * 2.1) * 5 : 0;
  const p = jalan(f, [petaMulai + 8, sampaiMulai], [0, 1]);
  const tiba = jalan(f, [sampaiMulai, sampaiMulai + 14], [0, 1]);
  // Rute: atas, kiri, lurus.
  const titik = [[150, 330], [150, 60], [-110, 60], [-110, -210]];
  const pj = [270, 260, 270];
  let sisa = p * 800;
  let pos = titik[0];
  for (let i = 0; i < 3; i++) { const u = Math.min(1, sisa / pj[i]); if (sisa > 0) pos = [titik[i][0] + (titik[i + 1][0] - titik[i][0]) * u, titik[i][1] + (titik[i + 1][1] - titik[i][1]) * u]; sisa -= pj[i]; }
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', background: '#3a4854'}}>
      <defs><clipPath id="po"><rect x={-306} y={-546} width={612} height={1092} rx={56} /></clipPath></defs>
      <g transform={`translate(${540 + getar} 770) scale(${1 + tiba * 0.12})`} fontFamily="Poppins" textAnchor="middle">
        <rect x={-330} y={-570} width={660} height={1140} rx={76} fill="#0b0e16" />
        <g clipPath="url(#po)">
          <rect x={-306} y={-546} width={612} height={1092} fill="#e9e4d6" />
          {[[-290, -330, 150, 100], [-60, -500, 170, 240], [170, -330, 130, 330], [-290, -170, 140, 180], [-60, -170, 170, 180], [-290, 110, 360, 160], [200, 110, 100, 340], [-290, 330, 380, 200]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={10} fill={i % 3 === 0 ? '#bfd6ad' : '#d8d1bf'} />)}
          <path d="M150 560V60H-110V-560 M-310 60H310 M-310 290H310 M-310 -210H150V60" stroke="#fff" strokeWidth={36} fill="none" />
          {peta && <><path d="M150 330V60H-110V-210" stroke="#2f7dd1" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={pos[0]} cy={pos[1]} r={26} fill="#fff" /><circle cx={pos[0]} cy={pos[1]} r={18} fill="#e0702f" /></>}
          <g transform={`translate(-110 ${-236 - Math.abs(Math.sin(f / 9)) * 12}) scale(${1 + tiba * 0.5})`}><path d="M0 26Q-46 -22 -46 -52A46 46 0 0 1 46 -52Q46 -22 0 26Z" fill="#c9483e" /><path d="M-22 -46L0 -68 22 -46V-26H-22Z" fill="#fff" /></g>
          {!peta && (
            <g transform={`translate(0 ${(1 - masuk) * 700})`}>
              <rect x={-286} y={70} width={572} height={456} rx={40} fill="#fff" />
              <text y={140} fontSize={38} fontWeight={600} fill="#e0702f">Orderan masuk!</text><text y={222} fontSize={58} fontWeight={600} fill="#22303a">Dapur Naya</text><text y={280} fontSize={34} fill="#5b6770">Ambil kue · 3 kotak</text>
              <rect x={-230} y={372} width={460} height={110} rx={55} fill="#3f8f8a" /><text y={443} fontSize={44} fontWeight={600} fill="#fff">Terima</text>
            </g>
          )}
          {peta && <g><rect x={-286} y={390} width={572} height={130} rx={34} fill="#fff" /><text y={472} fontSize={42} fontWeight={600} fill="#22303a">{tiba > 0.4 ? 'Anda sudah sampai' : p < 0.34 ? 'Menuju Dapur Naya' : p < 0.67 ? 'Belok kiri' : 'Lurus'}</text></g>}
        </g>
      </g>
    </svg>
  );
};
