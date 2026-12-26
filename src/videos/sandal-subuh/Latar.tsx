import {random, useCurrentFrame} from 'remotion';

export type Waktu = 'hujan' | 'fajar' | 'pagi';

const WARNA: Record<Waktu, {langit: string[]; dinding: string; dindingGelap: string; atap: string; atapTerang: string; tanah: string[]; pohon: string; lampu: number}> = {
  hujan: {langit: ['#12213a', '#2a4668', '#54779a'], dinding: '#7791a8', dindingGelap: '#566d82', atap: '#2f3d52', atapTerang: '#455873', tanah: ['#52697f', '#24344a'], pohon: '#152430', lampu: 1},
  fajar: {langit: ['#1d3158', '#7a6488', '#f3a878'], dinding: '#b99c98', dindingGelap: '#8d7580', atap: '#4d3644', atapTerang: '#6b4a56', tanah: ['#8f7a78', '#3d3445'], pohon: '#2f3a46', lampu: 0.75},
  pagi: {langit: ['#5fa6c9', '#a9d3dc', '#fbe6bd'], dinding: '#f2e7d2', dindingGelap: '#d3c3a6', atap: '#a24e36', atapTerang: '#c0654a', tanah: ['#d5c3a2', '#a58f6c'], pohon: '#3f7a58', lampu: 0.25},
};

const Pohon: React.FC<{x: number; y: number; s: number; warna: string}> = ({x, y, s, warna}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={warna}>
      <path d="M-14 0 L-8 -230 H8 L14 0Z" />
      <g transform={`rotate(${Math.sin(f / 40 + x) * 0.9})`}>
        <circle cx={0} cy={-330} r={118} />
        <circle cx={-86} cy={-262} r={82} />
        <circle cx={88} cy={-268} r={86} />
        <circle cx={-46} cy={-392} r={70} />
        <circle cx={56} cy={-396} r={64} />
      </g>
    </g>
  );
};

const lengkungan = (x: number, dasar: number, l: number, t: number) =>
  `M${x - l / 2} ${dasar} V${dasar - t * 0.62} Q${x - l / 2} ${dasar - t * 0.86} ${x} ${dasar - t} Q${x + l / 2} ${dasar - t * 0.86} ${x + l / 2} ${dasar - t * 0.62} V${dasar}Z`;

/** Halaman masjid. Ruang dunia: tangga di x=540, tanah mulai y=1320. */
export const MasjidLuar: React.FC<{waktu: Waktu}> = ({waktu}) => {
  const f = useCurrentFrame();
  const w = WARNA[waktu];
  const id = `ml-${waktu}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-langit`} x1={0} y1={0} x2={0} y2={1}>
          {w.langit.map((c, i) => <stop key={c} offset={i / 2} stopColor={c} />)}
        </linearGradient>
        <linearGradient id={`${id}-tanah`} x1={0} y1={0} x2={0} y2={1}>
          <stop offset="0" stopColor={w.tanah[0]} />
          <stop offset="0.75" stopColor={w.tanah[1]} />
        </linearGradient>
        <radialGradient id={`${id}-lampu`}>
          <stop offset="0" stopColor="#ffcf7a" stopOpacity={0.6} />
          <stop offset="1" stopColor="#ffb84d" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${id}-pintu`} x1={0} y1={0} x2={0} y2={1}>
          <stop offset="0" stopColor="#ffb95c" />
          <stop offset="1" stopColor="#ffe3a4" />
        </linearGradient>
        <linearGradient id={`${id}-pantul`} x1={0} y1={0} x2={0} y2={1}>
          <stop offset="0" stopColor="#ffcf7a" stopOpacity={0.5} />
          <stop offset="1" stopColor="#ffcf7a" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={-900} y={-900} width={2900} height={900} fill={w.langit[0]} />
      <rect x={-900} y={0} width={2900} height={1330} fill={`url(#${id}-langit)`} />
      {waktu !== 'hujan' && (
        <>
          <circle cx={180} cy={waktu === 'pagi' ? 520 : 980} r={420} fill={`url(#${id}-lampu)`} />
          <circle cx={180} cy={waktu === 'pagi' ? 520 : 980} r={60} fill="#fff4d6" />
        </>
      )}
      {[[-200, 380, 1], [500, 200, 1.3], [1100, 440, 0.9]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x + f * 0.16 * s} ${y}) scale(${s})`} fill="#fff" opacity={waktu === 'hujan' ? 0.07 : 0.28}>
          <ellipse rx={190} ry={34} /><ellipse cx={-60} cy={-26} rx={80} ry={38} /><ellipse cx={50} cy={-32} rx={96} ry={46} />
        </g>
      ))}
      <path d="M-900 1330 V1090 Q-500 1030 -200 1080 Q200 1130 600 1070 Q1000 1020 2000 1090 V1330Z" fill={w.pohon} opacity={0.6} />
      <Pohon x={-110} y={1330} s={1.35} warna={w.pohon} />
      <Pohon x={1230} y={1330} s={1.5} warna={w.pohon} />
      {/* Menara */}
      <g>
        <rect x={1010} y={560} width={74} height={770} fill={w.dindingGelap} />
        <rect x={992} y={620} width={110} height={24} fill={w.atapTerang} />
        <path d="M1000 562 Q998 500 1047 440 Q1096 500 1094 562Z" fill={w.atap} />
        <rect x={1044} y={396} width={6} height={50} fill="#d9b45a" />
      </g>
      {/* Atap tumpang khas Nusantara */}
      <path d="M400 474 H680 L540 300Z" fill={w.atapTerang} />
      <path d="M540 300 L680 474 H560Z" fill={w.atap} />
      <circle cx={540} cy={292} r={15} fill="#d9b45a" /><rect x={536} y={236} width={8} height={50} fill="#d9b45a" />
      <rect x={400} y={470} width={280} height={36} fill={w.dindingGelap} />
      <path d="M250 622 H830 L700 496 H380Z" fill={w.atapTerang} /><path d="M700 496 L830 622 H590 L560 496Z" fill={w.atap} opacity={0.7} />
      <rect x={250} y={616} width={580} height={32} fill={w.dindingGelap} />
      <path d="M36 784 H1044 L856 642 H224Z" fill={w.atapTerang} /><path d="M856 642 L1044 784 H640 L590 642Z" fill={w.atap} opacity={0.7} />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${60 + i * 8} ${766 - i * 19} H${1020 - i * 26}`} stroke="#000" strokeOpacity={0.14} strokeWidth={4} />)}
      {/* Dinding, jendela, pintu */}
      <rect x={110} y={784} width={860} height={400} fill={w.dinding} />
      <rect x={110} y={784} width={860} height={46} fill="#000" opacity={0.2} />
      {[255, 825].map((x) => (
        <g key={x}>
          <path d={lengkungan(x, 1120, 134, 250)} fill={w.dindingGelap} />
          <path d={lengkungan(x, 1112, 108, 226)} fill={waktu === 'pagi' ? '#5f8a94' : `url(#${id}-pintu)`} opacity={waktu === 'pagi' ? 1 : 0.82} />
          <path d={`M${x} 890V1112 M${x - 54} 980H${x + 54} M${x - 54} 1048H${x + 54}`} stroke={w.dindingGelap} strokeWidth={8} />
        </g>
      ))}
      <path d={lengkungan(540, 1184, 252, 360)} fill={w.dindingGelap} />
      <path d={lengkungan(540, 1184, 212, 326)} fill={`url(#${id}-pintu)`} opacity={0.4 + 0.6 * w.lampu} />
      <circle cx={540} cy={1060} r={430} fill={`url(#${id}-lampu)`} opacity={w.lampu} />
      {[150, 400, 680, 930].map((x) => (
        <g key={x}>
          <rect x={x - 17} y={784} width={34} height={400} fill={w.dinding} /><rect x={x + 3} y={784} width={14} height={400} fill="#000" opacity={0.14} />
          <rect x={x - 27} y={784} width={54} height={20} fill={w.dindingGelap} /><rect x={x - 27} y={1160} width={54} height={24} fill={w.dindingGelap} />
        </g>
      ))}
      {/* Serambi dan tangga */}
      <rect x={70} y={1184} width={940} height={40} fill={w.dinding} /><rect x={70} y={1214} width={940} height={110} fill={w.dindingGelap} />
      <rect x={330} y={1224} width={420} height={50} fill={w.dinding} /><rect x={330} y={1258} width={420} height={18} fill="#000" opacity={0.2} />
      <rect x={300} y={1274} width={480} height={50} fill={w.dinding} /><rect x={300} y={1308} width={480} height={18} fill="#000" opacity={0.2} />
      <rect x={-900} y={1322} width={2900} height={1300} fill={`url(#${id}-tanah)`} />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M-900 ${1350 + i * i * 9 + i * 22} H2000`} stroke="#000" strokeOpacity={0.1} strokeWidth={3 + i * 0.4} />)}
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M${540 + (i - 6) * 150} 1324 L${540 + (i - 6) * 430} 2300`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}
      <path d="M430 1326 H650 L760 1900 H320Z" fill={`url(#${id}-pantul)`} opacity={w.lampu} />
      {waktu === 'hujan' && (
        <g>
          {[[200, 1470, 130], [820, 1540, 170], [470, 1640, 150]].map(([x, y, l], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y} rx={l} ry={l * 0.17} fill="#8fb2cc" opacity={0.2} />
              {[0, 1].map((k) => {
                const p = ((f + k * 17 + i * 11) % 34) / 34;
                return <ellipse key={k} cx={x + (k - 0.5) * l * 0.8} cy={y} rx={p * 44} ry={p * 8} fill="none" stroke="#d3e6f2" strokeWidth={2} opacity={(1 - p) * 0.6} />;
              })}
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

/** Hujan digambar di ruang layar, jadi tidak ikut membesar bersama kamera. */
export const Hujan: React.FC<{deras?: number}> = ({deras = 1}) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {Array.from({length: Math.round(150 * deras)}, (_, i) => {
        const d = 0.4 + random(`hd${i}`) * 0.6;
        const v = 34 + d * 34;
        const y = ((random(`hy${i}`) * 2200 + f * v) % 2200) - 140;
        const x = random(`hx${i}`) * 1240 - 60 - y * 0.09;
        return <line key={i} x1={x} y1={y} x2={x - 7 * d} y2={y + 78 * d} stroke="#cfe2f0" strokeWidth={1 + d * 1.8} opacity={0.12 + d * 0.22} strokeLinecap="round" />;
      })}
    </svg>
  );
};

export const MasjidDalam: React.FC<{hangat?: boolean}> = ({hangat}) => {
  const id = hangat ? 'md-h' : 'md-d';
  const c = hangat ? {a: '#8a5a3c', b: '#5b3628', c: '#c88c56', cahaya: '#ffd28a'} : {a: '#33495f', b: '#1a2838', c: '#4c6a84', cahaya: '#bcd6ec'};
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-dinding`} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={c.b} /><stop offset="1" stopColor={c.a} /></linearGradient>
        <linearGradient id={`${id}-sinar`} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={c.cahaya} stopOpacity={0.5} /><stop offset="1" stopColor={c.cahaya} stopOpacity={0} /></linearGradient>
        <pattern id={`${id}-karpet`} width={120} height={60} patternUnits="userSpaceOnUse">
          <rect width={120} height={60} fill={hangat ? '#8d2f2b' : '#4a2a38'} />
          <path d="M60 6 L104 30 L60 54 L16 30Z" fill="none" stroke="#d9a95a" strokeOpacity={0.5} strokeWidth={4} /><circle cx={60} cy={30} r={7} fill="#d9a95a" opacity={0.5} />
        </pattern>
      </defs>
      <rect x={-600} y={-300} width={2300} height={1640} fill={`url(#${id}-dinding)`} />
      {[60, 540, 1020].map((x, i) => (
        <g key={x}>
          <path d={lengkungan(x, 1190, 330, 800)} fill={c.b} opacity={0.7} />
          <path d={lengkungan(x, 1190, 270, 730)} fill={i === 1 ? c.c : c.cahaya} opacity={i === 1 ? 0.55 : 0.5} />
          {i !== 1 && <path d={`M${x} 470V1190M${x - 135} 760H${x + 135}M${x - 135} 960H${x + 135}`} stroke={c.b} strokeWidth={14} />}
        </g>
      ))}
      <path d="M-600 1180 H1700" stroke={c.c} strokeWidth={14} />
      <rect x={-600} y={1300} width={2300} height={1200} fill={`url(#${id}-karpet)`} />
      <rect x={-600} y={1296} width={2300} height={90} fill="#000" opacity={0.25} />
      <path d="M925 470 H1115 L760 1900 H220Z" fill={`url(#${id}-sinar)`} opacity={0.6} />
      <path d="M540 -300V300" stroke="#1a1210" strokeWidth={6} />
      <path d="M470 316 Q540 250 610 316 L590 350 H490Z" fill="#c79a4a" />
      <circle cx={540} cy={350} r={24} fill="#fff0c4" /><circle cx={540} cy={350} r={170} fill={c.cahaya} opacity={0.12} />
    </g>
  );
};

export const RumahSalim: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="rs-dinding" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#7d9a86" /><stop offset="1" stopColor="#b9c7a4" /></linearGradient>
      <linearGradient id="rs-sinar" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#fff0bd" stopOpacity={0.65} /><stop offset="1" stopColor="#fff0bd" stopOpacity={0} /></linearGradient>
    </defs>
    <rect x={-600} y={-300} width={2300} height={1650} fill="url(#rs-dinding)" />
    {Array.from({length: 24}, (_, i) => <path key={i} d={`M${-600 + i * 96} -300V1350`} stroke="#5f7c69" strokeOpacity={0.3} strokeWidth={4} />)}
    <rect x={90} y={560} width={300} height={380} fill="#7a5233" /><rect x={112} y={582} width={256} height={336} fill="#cdeaf0" />
    <circle cx={180} cy={860} r={70} fill="#6fa36d" /><circle cx={300} cy={880} r={84} fill="#5a9060" />
    <path d="M240 582V918M112 750H368" stroke="#7a5233" strokeWidth={14} />
    <path d="M78 548 Q130 700 96 960 H66 V548Z M402 548 Q350 700 384 960 H414 V548Z" fill="#e8d3a8" />
    {/* Hiasan geometri di dinding */}
    <g transform="translate(760 660)">
      <rect x={-105} y={-105} width={210} height={210} rx={8} fill="#7a5233" /><rect x={-90} y={-90} width={180} height={180} fill="#f6ecd4" />
      <g fill="none" stroke="#2f7d74" strokeWidth={8}><rect x={-48} y={-48} width={96} height={96} /><rect x={-48} y={-48} width={96} height={96} transform="rotate(45)" /></g>
      <circle r={14} fill="#d9a441" />
    </g>
    <rect x={-600} y={1340} width={2300} height={1200} fill="#8b6243" />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M-600 ${1370 + i * i * 12 + i * 26}H1700`} stroke="#5f3f29" strokeOpacity={0.5} strokeWidth={5} />)}
    <rect x={-600} y={1318} width={2300} height={26} fill="#5f7c69" />
    <path d="M112 582 H368 L980 1700 H420Z" fill="url(#rs-sinar)" />
    {/* Bangku kayu */}
    <rect x={500} y={1236} width={420} height={34} rx={8} fill="#6a4329" /><rect x={530} y={1268} width={28} height={170} fill="#543420" /><rect x={862} y={1268} width={28} height={170} fill="#543420" />
    <rect x={500} y={1080} width={420} height={26} rx={8} fill="#7a5033" /><rect x={520} y={1080} width={20} height={160} fill="#6a4329" /><rect x={880} y={1080} width={20} height={160} fill="#6a4329" />
  </g>
);

/** Sepasang sandal jepit dilihat agak dari atas. putar=0: ujungnya menghadap penonton (ke luar masjid). */
export const Sandal: React.FC<{x: number; y: number; s?: number; warna: string; tali: string; putar?: number; pisah?: number; acak?: number}> = ({x, y, s = 0.3, warna, tali, putar = 0, pisah = 0, acak = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * 0.62})`}>
    {[-1, 1].map((k) => (
      <g key={k} transform={`translate(${k * (50 + pisah * 40)} ${k * acak * 46}) rotate(${putar + k * acak * 62}) scale(${k} 1)`}>
        <path d="M-6 -118 C34 -118 38 -60 32 -10 C30 30 48 70 34 104 C22 132 -26 132 -38 100 C-48 66 -34 30 -36 -10 C-40 -62 -40 -118 -6 -118Z" fill="#05080f" opacity={0.4} transform="translate(8 22)" />
        <path d="M-6 -118 C34 -118 38 -60 32 -10 C30 30 48 70 34 104 C22 132 -26 132 -38 100 C-48 66 -34 30 -36 -10 C-40 -62 -40 -118 -6 -118Z" fill="#1f1812" transform="translate(0 12)" />
        <path d="M-6 -118 C34 -118 38 -60 32 -10 C30 30 48 70 34 104 C22 132 -26 132 -38 100 C-48 66 -34 30 -36 -10 C-40 -62 -40 -118 -6 -118Z" fill={warna} />
        <path d="M-5 -104 C22 -104 26 -58 21 -10 C19 30 34 68 24 96 C14 116 -20 116 -28 94 C-36 66 -24 30 -26 -10 C-29 -60 -27 -104 -5 -104Z" fill="#fff" opacity={0.13} />
        <path d="M-34 -22 Q-30 30 -10 74 Q16 36 33 -18" fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={17} strokeLinecap="round" transform="translate(2 8)" />
        <path d="M-34 -22 Q-30 30 -10 74 Q16 36 33 -18" fill="none" stroke={tali} strokeWidth={16} strokeLinecap="round" />
        <circle cx={-10} cy={76} r={9} fill={tali} />
      </g>
    ))}
  </g>
);
