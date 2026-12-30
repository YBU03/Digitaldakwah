import {AbsoluteFill, random, useCurrentFrame} from 'remotion';

/** Langit malam, stadion bercahaya, dan keramaian di kejauhan. Tanah mulai y=1340. */
export const Stadion: React.FC<{gerbang?: boolean; mulai?: boolean}> = ({gerbang, mulai}) => {
  const f = useCurrentFrame();
  const w = mulai ? 1 : 0.5;
  return (
    <g>
      <defs>
        <linearGradient id="sd" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#151638" /><stop offset="0.6" stopColor="#4a3a78" /><stop offset="1" stopColor="#b4668c" /></linearGradient>
        <radialGradient id="sd-c"><stop offset="0" stopColor="#ffd9f2" stopOpacity={0.75} /><stop offset="1" stopColor="#c58cff" stopOpacity={0} /></radialGradient>
        <linearGradient id="sd-s" x1={0} y1={1} x2={0} y2={0}><stop offset="0" stopColor="#f3d6ff" stopOpacity={0.55} /><stop offset="1" stopColor="#f3d6ff" stopOpacity={0} /></linearGradient>
        <linearGradient id="sd-t" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#6d5f86" /><stop offset="1" stopColor="#3a3350" /></linearGradient>
      </defs>
      <rect x={-900} y={-1100} width={2900} height={2500} fill="url(#sd)" />
      {Array.from({length: 40}, (_, i) => <circle key={i} cx={-800 + random(`sx${i}`) * 2700} cy={-500 + random(`sy${i}`) * 1200} r={2.4} fill="#fff" opacity={0.5} />)}
      {[-420, -210, 0, 210, 420].map((x, i) => <path key={x} transform={`translate(${540 + x} 930) rotate(${x / 14 + Math.sin(f / (mulai ? 14 : 40) + i) * (mulai ? 16 : 6)})`} d="M-16 0L-80 -1100H80L16 0Z" fill="url(#sd-s)" opacity={w} />)}
      <ellipse cx={540} cy={920} rx={900} ry={360} fill="url(#sd-c)" opacity={mulai ? 0.8 + Math.sin(f / 6) * 0.2 : 0.6} />
      <path d="M-260 1130Q-270 900 540 868Q1350 900 1340 1130V1345H-260Z" fill="#3b3560" /><path d="M-260 960Q540 760 1340 960L1300 1010Q540 830 -220 1010Z" fill="#d9d0ea" /><path d="M-220 1012Q540 834 1300 1012V1050Q540 880 -220 1050Z" fill="#ffd9a0" opacity={0.85} />
      {Array.from({length: 17}, (_, i) => <path key={i} d={`M${-220 + i * 95} 1060V1345`} stroke="#5a5288" strokeWidth={16} />)}
      {gerbang && <g><rect x={330} y={1080} width={420} height={270} fill="#ffe2ae" /><rect x={320} y={1040} width={440} height={76} rx={10} fill="#7d6bb0" /><text x={540} y={1093} textAnchor="middle" fontFamily="Poppins" fontWeight={600} fontSize={44} letterSpacing={4} fill="#fff">PINTU MASUK</text></g>}
      <rect x={-900} y={1340} width={2900} height={1400} fill="url(#sd-t)" />
      {Array.from({length: 34}, (_, i) => { const x = -300 + i * 52 + random(`o${i}`) * 26; const y = 1366 + random(`p${i}`) * 26; return <g key={i} fill={['#2c2748', '#352e56', '#262140'][i % 3]}><circle cx={x} cy={y - 78} r={17} /><path d={`M${x - 26} ${y}q0-62 26-62t26 62Z`} />{i % 3 === 0 && <g transform={`rotate(${Math.sin(f / 10 + i) * 14} ${x + 20} ${y - 50})`}><path d={`M${x + 20} ${y - 50}v-50`} stroke="#d9d0ea" strokeWidth={5} /><circle cx={x + 20} cy={y - 108} r={12} fill={i % 2 ? '#f7c3ff' : '#c9b4ff'} opacity={0.95} /></g>}</g>; })}
      {[1430, 1510, 1630].map((y) => <path key={y} d={`M-900 ${y}H2000`} stroke="#000" strokeOpacity={0.14} strokeWidth={5} />)}
    </g>
  );
};

/** Bangunan musala di pinggir stadion; pintu di sekitar x=870. */
export const Musala: React.FC<{mulai?: boolean}> = ({mulai}) => (
  <g>
    <Stadion mulai={mulai} />
    <path d="M620 960L870 850L1120 960Z" fill="#3f7f6a" /><rect x={640} y={958} width={1400} height={440} fill="#f3ead2" /><rect x={640} y={1290} width={1400} height={108} fill="#8fbdaa" />
    <path d="M870 850v-40" stroke="#e2b23c" strokeWidth={8} /><path d="M856 806a18 18 0 1 0 26 -20a22 22 0 1 1 -26 20Z" fill="#e2b23c" />
    <path d="M770 1398V1130Q770 1040 870 1030Q970 1040 970 1130V1398Z" fill="#ffdf9f" /><path d="M770 1398V1130Q770 1040 870 1030Q970 1040 970 1130V1398" stroke="#7a5233" strokeWidth={14} fill="none" />
    <rect x={770} y={972} width={200} height={46} rx={8} fill="#3f7f6a" /><text x={870} y={1007} textAnchor="middle" fontFamily="Poppins" fontWeight={600} fontSize={34} letterSpacing={4} fill="#fff">MUSALA</text>
  </g>
);

/** Ruang dalam musala. */
export const DalamMusala: React.FC = () => (
  <g>
    <rect x={-900} y={-900} width={2900} height={2300} fill="#efe4c8" /><rect x={-900} y={1080} width={2900} height={320} fill="#a9cdbc" />
    <path d="M330 1400V900Q330 700 540 640Q750 700 750 900V1400Z" fill="#dcead9" /><path d="M330 1400V900Q330 700 540 640Q750 700 750 900V1400" stroke="#3f7f6a" strokeWidth={16} fill="none" />
    {[60, 1020].map((x) => <g key={x}><rect x={x - 90} y={720} width={180} height={240} rx={90} fill="#2c2b57" /><circle cx={x + 20} cy={790} r={5} fill="#fff" /><rect x={x - 90} y={720} width={180} height={240} rx={90} fill="none" stroke="#7a5233" strokeWidth={12} /><path d={`M${x - 80} 930q80-60 160 0`} stroke="#c58cff" strokeWidth={10} opacity={0.7} fill="none" /></g>)}
    <rect x={-900} y={1400} width={2900} height={1300} fill="#3f7f6a" />{Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${-660 + i * 200} 1420)`}><path d="M10 0H190V420H10Z" fill="#54967f" /><path d="M36 400V110Q36 50 100 30Q164 50 164 110V400" stroke="#e6d08e" strokeWidth={6} fill="none" /></g>)}
  </g>
);

/** Mukena terlipat. */
export const Lipatan: React.FC = () => <g><rect x={-60} y={-26} width={120} height={24} rx={9} fill="#e9e4d8" /><rect x={-58} y={-50} width={116} height={26} rx={10} fill="#fffdf8" stroke="#d6d0c2" strokeWidth={2} /><path d="M-54 -30H54" stroke="#b9a7dd" strokeWidth={5} strokeDasharray="7 5" /></g>;

/** Tas dari atas satu layar; masuk 0..1 menenggelamkan mukena. */
export const TasDekat: React.FC<{masuk: number}> = ({masuk}) => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%,#8f7a68,#3b2c2a 82%)'}}>
    <svg viewBox="0 0 1080 1920">
      <path d="M330 640Q340 330 540 330Q740 330 750 640" stroke="#4b3f78" strokeWidth={34} fill="none" /><ellipse cx={540} cy={690} rx={370} ry={120} fill="#241f3d" />
      <g transform={`translate(540 ${560 + masuk * 250}) rotate(${-6 + masuk * 10}) scale(4)`}><Lipatan /></g>
      <g opacity={masuk}><g transform={`translate(400 ${690 - (1 - masuk) * 200}) rotate(-24)`}><rect x={-13} y={-20} width={26} height={150} rx={12} fill="#e8e4f0" /><circle cy={-70} r={62} fill="#d6bcff" /><circle cx={-18} cy={-90} r={16} fill="#fff" opacity={0.7} /></g><g transform={`translate(660 ${690 - (1 - masuk) * 200}) rotate(16)`}><rect x={-46} y={-120} width={92} height={200} rx={16} fill="#8fc7d9" /><rect x={-30} y={-150} width={60} height={34} rx={8} fill="#3f7fb5" /></g></g>
      <path d="M170 690Q540 860 910 690L860 1230Q540 1320 220 1230Z" fill="#6a5aa5" /><path d="M170 690Q540 860 910 690" stroke="#8f7fcb" strokeWidth={18} fill="none" /><rect x={360} y={960} width={360} height={190} rx={24} fill="#5a4b92" /><path d="M360 1000H720" stroke="#d9ccf5" strokeWidth={8} strokeDasharray="16 10" />
    </svg>
  </AbsoluteFill>
);

/** Celengan bulan demi bulan lalu tiket konser. */
export const Tabungan: React.FC<{bulan: number; tiket: number}> = ({bulan, tiket}) => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%,#6f609c,#231d3a 82%)'}}>
    <svg viewBox="0 0 1080 1920">
      <g opacity={1 - tiket}>
        <path d="M330 560H750V1130Q750 1200 680 1200H400Q330 1200 330 1130Z" fill="#dff0f2" opacity={0.35} /><rect x={310} y={500} width={460} height={76} rx={18} fill="#d9a441" />
        {Array.from({length: Math.floor(bulan * 6)}, (_, i) => <g key={i} transform={`translate(${390 + (i % 6) * 60} ${1160 - Math.floor(i / 6) * 68}) rotate(${random(`k${i}`) * 50 - 25})`}><rect x={-44} y={-25} width={88} height={50} rx={5} fill={['#7fae8a', '#6f9fd0', '#d98a8a', '#c9a0d8'][i % 4]} /><circle r={12} fill="#fff" opacity={0.5} /></g>)}
        <path d="M330 560H750V1130Q750 1200 680 1200H400Q330 1200 330 1130Z" fill="none" stroke="#eef8fa" strokeWidth={12} opacity={0.8} /><rect x={390} y={760} width={300} height={104} rx={10} fill="#fffdf4" /><text x={540} y={828} textAnchor="middle" fontFamily="Poppins" fontWeight={600} fontSize={46} fill="#4b3f78">Bulan ke-{Math.max(1, Math.ceil(bulan))}</text>
      </g>
      <g opacity={tiket} transform={`translate(540 ${800 + (1 - tiket) * 90}) rotate(-5) scale(${0.9 + tiket * 0.1})`}>
        <path d="M-420 -200H420V-50a50 50 0 0 0 0 100V200H-420V50a50 50 0 0 0 0 -100Z" fill="#f3ecff" /><path d="M190 -200V200" stroke="#8f7fcb" strokeWidth={6} strokeDasharray="16 14" /><rect x={-380} y={-160} width={530} height={320} rx={16} fill="#7d6bb0" />
        <text x={-115} y={-30} textAnchor="middle" fontFamily="Fraunces" fontWeight={600} fontSize={92} fill="#fff">KONSER</text><text x={-115} y={40} textAnchor="middle" fontFamily="Poppins" fontSize={40} fill="#ecdfff">Malam ini, 19.00</text><text x={-115} y={110} textAnchor="middle" fontFamily="Poppins" fontSize={34} fill="#ecdfff">Festival</text>
        {Array.from({length: 11}, (_, i) => <rect key={i} x={236} y={-150 + i * 28} width={140} height={[10, 18, 8, 14][i % 4]} fill="#2c2748" />)}
      </g>
    </svg>
  </AbsoluteFill>
);

/** Layar antrean tiket daring di ponsel. */
export const AntreanDaring: React.FC<{p: number}> = ({p}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%,#6f609c,#1d1830 80%)', fontFamily: 'Poppins'}}>
      <div style={{position: 'absolute', left: 170, top: 430, width: 740, height: 860, borderRadius: 60, background: '#11131c', padding: 20, boxSizing: 'border-box'}}>
        <div style={{width: '100%', height: '100%', borderRadius: 42, background: '#f7f3ff', textAlign: 'center', paddingTop: 90, boxSizing: 'border-box', color: '#2c2748'}}>
          <div style={{fontSize: 44, fontWeight: 600}}>Kamu dalam antrean</div>
          <div style={{fontSize: 120, fontWeight: 600, color: '#7d6bb0', lineHeight: 1.5}}>{Math.round(48213 * (1 - p * 0.86)).toLocaleString('id-ID')}</div>
          <div style={{margin: '20px 70px', height: 30, borderRadius: 15, background: '#ddd2f3', overflow: 'hidden'}}><div style={{width: `${12 + p * 76}%`, height: '100%', background: '#7d6bb0'}} /></div>
          <div style={{fontSize: 40, marginTop: 34}}>Sudah menunggu</div><div style={{fontSize: 72, fontWeight: 600}}>{Math.floor(p * 6)} jam {String(Math.floor((p * 360) % 60)).padStart(2, '0')} menit</div>
          <div style={{fontSize: 34, marginTop: 26, color: '#8a80a8'}}>Jangan tutup halaman ini{'.'.repeat(1 + (Math.floor(f / 10) % 3))}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
