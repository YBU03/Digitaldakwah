import {useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';

const Kardus: React.FC<{x: number; y: number; l: number; t: number; w?: string}> = ({x, y, l, t, w = '#c1905a'}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect y={-t} width={l} height={t} rx={4} fill={w} />
    <rect x={l * 0.7} y={-t} width={l * 0.3} height={t} fill="#000" opacity={0.1} />
    <rect x={l * 0.42} y={-t} width={l * 0.16} height={t} fill="#e8cf9e" opacity={0.75} />
    <path d={`M${l * 0.1} ${-t * 0.22}h${l * 0.2}`} stroke="#7d5730" strokeWidth={5} />
  </g>
);

export const Gudang: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="gd-d" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#4c5f70" /><stop offset="1" stopColor="#8ea2ac" /></linearGradient>
      <linearGradient id="gd-l" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#fff2c8" stopOpacity={0.5} /><stop offset="1" stopColor="#fff2c8" stopOpacity={0} /></linearGradient>
    </defs>
    <rect x={-700} y={-500} width={2500} height={1850} fill="url(#gd-d)" />
    {Array.from({length: 26}, (_, i) => <path key={i} d={`M${-700 + i * 96} -500V1340`} stroke="#3c4c5a" strokeOpacity={0.3} strokeWidth={6} />)}
    <rect x={-700} y={1330} width={2500} height={1300} fill="#8a8578" />
    <path d="M-700 1332H1800" stroke="#5f5b52" strokeWidth={14} />
    <path d="M-700 1620H1800" stroke="#e2b23c" strokeWidth={16} opacity={0.7} />
    {[-90, 760].map((x) => (
      <g key={x}>
        {[620, 850, 1080, 1310].map((y) => <rect key={y} x={x} y={y} width={420} height={20} fill="#c9562f" />)}
        <path d={`M${x + 8} 560V1345M${x + 412} 560V1345`} stroke="#33566e" strokeWidth={18} />
        <Kardus x={x + 30} y={850} l={150} t={120} /><Kardus x={x + 200} y={850} l={180} t={160} w="#ad7c49" />
        <Kardus x={x + 40} y={1080} l={200} t={150} w="#cf9f69" /><Kardus x={x + 260} y={1080} l={120} t={110} />
        <Kardus x={x + 26} y={1310} l={130} t={140} w="#ad7c49" /><Kardus x={x + 176} y={1310} l={200} t={170} />
      </g>
    ))}
    {[200, 540, 880].map((x) => (
      <g key={x}>
        <path d={`M${x} -500V380`} stroke="#2c3943" strokeWidth={5} /><path d={`M${x - 56} 420Q${x} 330 ${x + 56} 420Z`} fill="#2c3943" /><ellipse cx={x} cy={420} rx={44} ry={9} fill="#fff4cf" />
        <path d={`M${x - 44} 420H${x + 44}L${x + 220} 1400H${x - 220}Z`} fill="url(#gd-l)" />
      </g>
    ))}
  </g>
);

export const Kamar: React.FC<{selimut?: React.ReactNode; hp?: boolean}> = ({selimut, hp}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="km-d" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#25304f" /><stop offset="1" stopColor="#4a587d" /></linearGradient>
        <linearGradient id="km-b" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#cfe0ff" stopOpacity={0.38} /><stop offset="1" stopColor="#cfe0ff" stopOpacity={0} /></linearGradient>
        <radialGradient id="km-hp"><stop offset="0" stopColor="#bfe4ff" stopOpacity={0.75} /><stop offset="1" stopColor="#bfe4ff" stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-600} y={-400} width={2300} height={1850} fill="url(#km-d)" />
      <rect x={620} y={470} width={320} height={400} rx={6} fill="#1b2440" /><rect x={642} y={492} width={276} height={356} fill="#3c5486" />
      <circle cx={840} cy={580} r={40} fill="#f7efcf" /><circle cx={824} cy={570} r={36} fill="#3c5486" />
      {[[690, 560], [720, 700], [860, 740], [770, 620]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={3} fill="#fff" opacity={0.5 + 0.4 * Math.sin(f / 14 + i * 2)} />)}
      <path d="M780 492V848M642 670H918" stroke="#1b2440" strokeWidth={14} />
      <path d="M642 492H918L640 1750H60Z" fill="url(#km-b)" />
      {/* Baju kerja tergantung */}
      <path d="M150 610h170" stroke="#1b2440" strokeWidth={10} /><path d="M190 640l45-26 45 26 26 60-24 10-6-16V850H194V694l-6 16-24-10Z" fill="#6d7fa8" /><rect x={244} y={694} width={26} height={16} fill="#e2b23c" />
      <rect x={-600} y={1330} width={2300} height={1200} fill="#4b4058" />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M-600 ${1364 + i * i * 12 + i * 26}H1700`} stroke="#2f2840" strokeWidth={5} opacity={0.6} />)}
      {/* Ranjang */}
      <rect x={70} y={1010} width={34} height={420} rx={8} fill="#5d4050" /><rect x={900} y={1130} width={30} height={300} rx={8} fill="#5d4050" />
      <rect x={90} y={1270} width={830} height={80} fill="#6c4b59" /><rect x={96} y={1196} width={820} height={92} rx={26} fill="#c9d2e6" />
      <rect x={112} y={1130} width={220} height={92} rx={40} fill="#eef2fb" />
      {selimut}
      {hp && (
        <g>
          <circle cx={1010} cy={1150} r={260} fill="url(#km-hp)" opacity={0.7 + 0.3 * Math.sin(f / 3)} />
          <rect x={950} y={1190} width={150} height={240} rx={8} fill="#5d4050" /><rect x={940} y={1180} width={170} height={18} fill="#7a5668" />
          <rect x={985} y={1165} width={76} height={14} rx={5} fill="#dff2ff" transform={`rotate(${Math.sin(f * 1.7) * 2} 1023 1172)`} />
        </g>
      )}
    </g>
  );
};

/** Layar ponsel penuh. mode panggilan: tumpukan notifikasi; mode alarm: alarm subuh yang dimatikan. */
export const PonselDekat: React.FC<{mode: 'kerja' | 'alarm'; mulai: number; hari?: string; ketuk?: number}> = ({mode, mulai, hari, ketuk}) => {
  const f = useCurrentFrame();
  const getar = ketuk === undefined || f < ketuk ? Math.sin(f * 2.1) * 5 : 0;
  const tekan = ketuk === undefined ? 0 : jalan(f, [ketuk - 7, ketuk], [0, 1]);
  const mati = ketuk === undefined ? 0 : jalan(f, [ketuk + 3, ketuk + 9], [0, 1]);
  const pesan = ['Pak Hendra: Stok sudah dicek?', 'Grup Gudang: 27 pesan baru', 'Kiriman Bandung terlambat', 'Rapat dimajukan jam 7', 'Panggilan tak terjawab (3)'];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', background: mode === 'alarm' ? '#141c33' : '#33424f'}}>
      <defs>
        <radialGradient id="pd-c"><stop offset="0" stopColor="#8fc4ff" stopOpacity={0.45 * (1 - mati)} /><stop offset="1" stopColor="#8fc4ff" stopOpacity={0} /></radialGradient>
        <linearGradient id="pd-l" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={mode === 'alarm' ? '#1c2f5c' : '#2e6d78'} /><stop offset="1" stopColor={mode === 'alarm' ? '#d98a6a' : '#8fc3b5'} /></linearGradient>
      </defs>
      <circle cx={540} cy={800} r={900} fill="url(#pd-c)" />
      <g transform={`translate(${540 + getar} 790) rotate(${getar * 0.12})`} fontFamily="Poppins" textAnchor="middle">
        <rect x={-300} y={-560} width={600} height={1130} rx={74} fill="#0b0e16" /><rect x={-276} y={-536} width={552} height={1082} rx={54} fill="url(#pd-l)" />
        <rect x={-70} y={-516} width={140} height={30} rx={15} fill="#0b0e16" />
        {mode === 'alarm' ? (
          <g fill="#fff">
            {hari && <text y={-390} fontSize={40} fontWeight={600} fill="#ffdca6">{hari}</text>}
            <text y={-220} fontSize={156} fontWeight={600}>04.15</text>
            <text y={-140} fontSize={42}>Subuh di masjid</text>
            <path d="M-40 60 V10 Q-40 -50 0 -50 Q40 -50 40 10 V60 L56 80 H-56Z M-14 92 A14 14 0 0 0 14 92Z" fill="#ffdca6" transform={`rotate(${getar * 3} 0 -40)`} />
            <g transform={`translate(0 330) scale(${1 - tekan * 0.06})`}><rect x={-190} y={-62} width={380} height={124} rx={62} fill="#fff" opacity={0.94} /><text y={16} fontSize={46} fontWeight={600} fill="#1c2f5c">Besok saja</text></g>
          </g>
        ) : (
          <g>
            <text y={-370} fontSize={110} fontWeight={600} fill="#fff">21.40</text>
            {pesan.map((p, i) => {
              const m = jalan(f, [mulai + i * 13, mulai + i * 13 + 9], [0, 1]);
              return <g key={p} opacity={m} transform={`translate(0 ${-270 + i * 146 + (1 - m) * 60})`}><rect x={-252} width={504} height={124} rx={28} fill="#fff" opacity={0.93} /><circle cx={-206} cy={62} r={24} fill={['#3f8f8a', '#d9a441', '#c1573b', '#5d6d8c', '#b8432f'][i]} /><text x={-166} y={74} fontSize={24} fontWeight={600} fill="#22303a" textAnchor="start">{p}</text></g>;
            })}
          </g>
        )}
        <rect x={-276} y={-536} width={552} height={1082} rx={54} fill="#05070d" opacity={mati * 0.93} />
        {ketuk !== undefined && (
          <g transform={`translate(${90 + (1 - tekan) * 170} ${350 + (1 - tekan) * 260}) rotate(-24)`}>
            <rect x={-42} y={0} width={84} height={620} rx={42} fill="#c98d62" /><rect x={-26} y={10} width={52} height={62} rx={26} fill="#e8b894" />
          </g>
        )}
      </g>
    </svg>
  );
};

/** Debu di atas sandal lama. */
export const Debu: React.FC<{x: number; y: number}> = ({x, y}) => {
  const f = useCurrentFrame();
  return (
    <g fill="#dcd6cf">
      {Array.from({length: 26}, (_, i) => <circle key={i} cx={x + (i % 2 ? 15 : -15) + Math.sin(i * 7.3) * 7} cy={y + Math.cos(i * 2.7) * 16} r={1.1 + (i % 3) * 0.6} opacity={0.5} />)}
      {Array.from({length: 12}, (_, i) => <circle key={`t${i}`} cx={x + Math.sin(i * 3.7 + f / 60) * 90} cy={y - 20 - ((f * 0.25 + i * 17) % 130)} r={1.3} opacity={0.35} />)}
    </g>
  );
};
