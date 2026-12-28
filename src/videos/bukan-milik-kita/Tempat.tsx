import {AbsoluteFill, useCurrentFrame} from 'remotion';

const Bus: React.FC<{x: number; y: number; w: string}> = ({x, y, w}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-190} y={-210} width={380} height={190} rx={22} fill={w} /><rect x={-190} y={-90} width={380} height={22} fill="#fff" opacity={0.7} />
    {[-160, -88, -16, 56].map((a) => <rect key={a} x={a} y={-186} width={60} height={70} rx={8} fill="#d5ecf2" />)}<rect x={128} y={-186} width={54} height={96} rx={8} fill="#d5ecf2" />
    {[-110, 110].map((a) => <g key={a}><circle cx={a} cy={-20} r={34} fill="#2a2c33" /><circle cx={a} cy={-20} r={14} fill="#b9c0c7" /></g>)}
  </g>
);

/** Ruang tunggu terminal. Lantai mulai y=1330. */
export const Terminal: React.FC<{sepi?: boolean; polos?: boolean}> = ({sepi, polos}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="tm" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#9fc9d8" /><stop offset="1" stopColor="#fdeccb" /></linearGradient><linearGradient id="tm-l" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#dcd6c8" /><stop offset="1" stopColor="#a9a294" /></linearGradient></defs>
      <rect x={-900} y={-900} width={2900} height={2300} fill="#d9d2c0" />
      <rect x={-900} y={820} width={2900} height={440} fill="url(#tm)" /><rect x={-900} y={1210} width={2900} height={60} fill="#8d8f90" />
      <Bus x={sepi ? 60 : 60 + Math.sin(f / 200) * 14} y={1236} w="#c1573b" /><Bus x={520} y={1236} w="#3f8f8a" /><Bus x={980} y={1236} w="#d9a441" />
      {[-460, -100, 260, 620, 980, 1340].map((x) => <rect key={x} x={x} y={800} width={24} height={540} fill="#7f8b90" />)}
      <rect x={-900} y={800} width={2900} height={26} fill="#7f8b90" /><rect x={-900} y={1256} width={2900} height={80} fill="#b9b19d" />
      {!polos && <g><rect x={230} y={610} width={620} height={120} rx={14} fill="#2f5d7c" /><path d="M330 -300V610M750 -300V610" stroke="#7f8b90" strokeWidth={8} />
      <text x={540} y={690} textAnchor="middle" fontFamily="Poppins" fontWeight={600} fontSize={58} letterSpacing={6} fill="#fff">RUANG TUNGGU</text></g>}
      <rect x={-900} y={1330} width={2900} height={1400} fill="url(#tm-l)" />
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M-900 ${1336 + i * i * 13 + i * 26}H2000`} stroke="#8b8474" strokeOpacity={0.35} strokeWidth={4} />)}
      {Array.from({length: 17}, (_, i) => <path key={i} d={`M${540 + (i - 8) * 110} 1330L${540 + (i - 8) * 320} 2600`} stroke="#8b8474" strokeOpacity={0.28} strokeWidth={4} />)}
    </g>
  );
};

export const Kursi: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={190} ry={14} fill="#040a14" opacity={0.25} />
    {[-120, 0, 120].map((a) => <g key={a}><path d={`M${a - 52} -210q52-16 104 0l-6 110h-92Z`} fill="#3f7fb5" /><rect x={a - 56} y={-108} width={112} height={22} rx={10} fill="#2f6494" /></g>)}
    <rect x={-180} y={-88} width={360} height={12} fill="#6b737a" /><path d="M-140 -80V0M140 -80V0" stroke="#6b737a" strokeWidth={14} />
  </g>
);

/** Gelang emas, lebar sekitar 100. */
export const Gelang: React.FC<{kilau?: boolean}> = ({kilau = true}) => {
  const f = useCurrentFrame();
  const k = kilau ? Math.max(0, Math.sin(f / 11)) : 0;
  return (
    <g>
      <ellipse rx={50} ry={28} fill="none" stroke="#a87416" strokeWidth={15} /><ellipse cy={-3} rx={50} ry={28} fill="none" stroke="#f0be3f" strokeWidth={11} /><path d="M-46 -12Q-30 -30 0 -31" stroke="#fff3c0" strokeWidth={5} fill="none" strokeLinecap="round" />
      {[0, 40, 80, 100, 140, 180].map((d) => { const r = (d * Math.PI) / 180; return <circle key={d} cx={Math.cos(r) * 50} cy={Math.sin(r) * 28 - 2} r={4} fill="#c98f1e" />; })}
      <path transform={`translate(34 -26) scale(${k})`} d="M0 -26L5 -5L26 0L5 5L0 26L-5 5L-26 0L-5 -5Z" fill="#fffbe6" />
    </g>
  );
};

export const Pel: React.FC = () => <g><path d="M0 -330V60" stroke="#c99a62" strokeWidth={13} strokeLinecap="round" /><rect x={-52} y={52} width={104} height={16} rx={6} fill="#3f7fb5" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-46 + i * 11.5} 66q${(i - 4) * 5} 30 ${(i - 4) * 7} 52`} stroke={i % 2 ? '#e9e6dc' : '#cfcabb'} strokeWidth={13} strokeLinecap="round" fill="none" />)}</g>;

/** Ember pel; isi: 0 air, 1 penuh amplop dan uang. */
export const Ember: React.FC<{isi?: number}> = ({isi = 0}) => (
  <g>
    <ellipse cx={0} cy={4} rx={86} ry={12} fill="#040a14" opacity={0.3} /><path d="M-78 -118Q0 -230 78 -118" stroke="#8b949b" strokeWidth={7} fill="none" />
    <ellipse cx={0} cy={-118} rx={82} ry={20} fill={isi ? '#2b5c86' : '#9fc3cf'} />
    {isi > 0 && <g>{[[-46, -148, -18, '#fff6df'], [40, -152, 16, '#f0e2c0'], [-8, -168, -4, '#fffaf0'], [-30, -136, 24, '#8fbf8a'], [22, -134, -20, '#d98a8a'], [58, -132, 34, '#8fb0d6'], [-64, -130, -36, '#d98a8a']].map(([x, y, r, w], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-30} y={-22} width={60} height={42} rx={3} fill={w as string} stroke="#000" strokeOpacity={0.16} strokeWidth={2} />{i < 3 ? <path d="M-30 -22L0 2L30 -22" stroke="#b9a67c" strokeWidth={2.5} fill="none" /> : <circle r={9} fill="#fff" opacity={0.55} />}</g>)}</g>}
    <path d="M-82 -118Q0 -92 82 -118L64 0Q0 12 -64 0Z" fill="#3f7fb5" /><path d="M-82 -118Q0 -92 82 -118" stroke="#6fa8d6" strokeWidth={7} fill="none" /><path d="M-66 -96L-54 -8" stroke="#fff" strokeOpacity={0.35} strokeWidth={9} strokeLinecap="round" />
  </g>
);

/** Pos satpam: meja depan; tokoh berdiri di belakang atau di sampingnya. */
export const PosSatpam: React.FC = () => (
  <g>
    <rect x={-900} y={-900} width={2900} height={2300} fill="#cfd8d6" /><rect x={-900} y={1100} width={2900} height={300} fill="#7f9aa6" />
    <rect x={130} y={640} width={360} height={240} rx={8} fill="#a8754a" /><rect x={146} y={656} width={328} height={208} fill="#d9b98a" />{[[190, 690, -4], [320, 700, 3], [220, 780, 3], [360, 780, -5]].map(([x, y, r]) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r})`}><rect width={84} height={62} fill="#fffaf0" /><path d="M10 18H70M10 32H70M10 46H48" stroke="#a9a294" strokeWidth={4} /><circle cx={42} cy={4} r={5} fill="#c1372b" /></g>)}
    <rect x={640} y={620} width={330} height={300} fill="#7f8b90" /><rect x={656} y={636} width={298} height={268} fill="#bfe0e4" /><path d="M805 636V904" stroke="#7f8b90" strokeWidth={10} />
    <rect x={-900} y={1400} width={2900} height={1300} fill="#a49c8c" /><path d="M-900 1402H2000" stroke="#000" strokeOpacity={0.25} strokeWidth={10} />{[1450, 1530, 1640, 1780].map((y) => <path key={y} d={`M-900 ${y}H2000`} stroke="#000" strokeOpacity={0.1} strokeWidth={5} />)}
  </g>
);
export const MejaPos: React.FC<{x?: number}> = ({x = 700}) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-230} y={1290} width={460} height={34} rx={6} fill="#a8754a" /><rect x={-214} y={1324} width={428} height={210} fill="#8f5d3b" /><rect x={-190} y={1348} width={380} height={160} fill="#000" opacity={0.1} />
    <path d="M130 1290v-20q0-60-44-78" stroke="#33383f" strokeWidth={8} fill="none" /><ellipse cx={80} cy={1188} rx={20} ry={14} fill="#33383f" transform="rotate(24 80 1188)" /><rect x={104} y={1274} width={52} height={16} rx={5} fill="#33383f" />
  </g>
);

/** Bangsal dengan dua ranjang; isi ranjang digambar lewat kiri dan kanan. */
export const Bangsal: React.FC<{kiri?: React.ReactNode; kanan?: React.ReactNode}> = ({kiri, kanan}) => (
  <g>
    <rect x={-900} y={-900} width={2900} height={2300} fill="#e3eeea" /><rect x={-900} y={1080} width={2900} height={320} fill="#b7d6cc" />
    <rect x={400} y={600} width={280} height={330} fill="#fff" /><rect x={416} y={616} width={248} height={298} fill="#bfe3ee" /><circle cx={480} cy={690} r={30} fill="#fff3cc" /><path d="M416 914q60-90 124-30t124-20v50Z" fill="#8fbf8a" /><path d="M540 616V914" stroke="#fff" strokeWidth={12} />
    <rect x={-900} y={1400} width={2900} height={1300} fill="#c9d3cf" /><path d="M-900 1402H2000" stroke="#7f9a90" strokeWidth={10} />
    {[[90, kiri, 1], [990, kanan, -1]].map(([x, isi, arah], i) => (
      <g key={i} transform={`translate(${x as number} 0) scale(${arah as number} 1)`}>
        <path d="M-90 760v640" stroke="#9aa9af" strokeWidth={8} /><rect x={-116} y={770} width={52} height={84} rx={12} fill="#e8f7ff" stroke="#9ac3d6" strokeWidth={4} /><path d="M-90 854Q-80 1060 60 1130" stroke="#bcd9e6" strokeWidth={5} fill="none" />
        <rect x={-60} y={1080} width={20} height={400} rx={6} fill="#9aa9af" /><rect x={390} y={1180} width={18} height={300} rx={6} fill="#9aa9af" /><rect x={-50} y={1270} width={450} height={34} fill="#9aa9af" /><rect x={-46} y={1210} width={440} height={66} rx={18} fill="#fff" /><rect x={-40} y={1150} width={130} height={76} rx={30} fill="#f4f8fa" />
        {isi as React.ReactNode}
      </g>
    ))}
  </g>
);

/** Isi saku: uang dua puluh ribu dan resep. */
export const IsiSaku: React.FC<{resep: number}> = ({resep}) => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%,#d9772e,#6b3410 82%)'}}>
    <svg viewBox="0 0 1080 1920">
      <g transform="translate(500 620) rotate(-7)"><rect x={-330} y={-150} width={660} height={300} rx={12} fill="#7fae8a" /><rect x={-306} y={-126} width={612} height={252} fill="none" stroke="#d5ead8" strokeWidth={5} /><circle cx={-190} cy={0} r={80} fill="#a9cdb0" /><text x={90} y={30} textAnchor="middle" fontFamily="Poppins" fontWeight={600} fontSize={86} fill="#fff">20.000</text></g>
      <g opacity={resep} transform={`translate(560 ${1000 + (1 - resep) * 80}) rotate(5)`}><rect x={-320} y={-250} width={640} height={500} rx={6} fill="#fffefa" /><text x={-270} y={-160} fontFamily="Poppins" fontWeight={600} fontSize={44} fill="#2f6f73">RESEP DOKTER</text><path d="M-270 -132H270" stroke="#2f6f73" strokeWidth={4} /><text x={-270} y={-50} fontFamily="Great Vibes" fontSize={74} fill="#2f4f95">Lila, 8 tahun</text><path d="M-270 20q30-24 60 0t60 0t60 0t60 0t60 0M-270 84q30-24 60 0t60 0t60 0t60 0" stroke="#2f4f95" strokeWidth={6} fill="none" /><g transform="translate(180 160) rotate(-12)"><rect x={-116} y={-36} width={232} height={72} rx={8} fill="none" stroke="#c1372b" strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily="Poppins" fontWeight={600} fontSize={36} fill="#c1372b">BELUM TEBUS</text></g></g>
    </svg>
  </AbsoluteFill>
);
