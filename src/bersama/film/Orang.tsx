import {useContext} from 'react';
import {random, useCurrentFrame} from 'remotion';
import type {Pemeran} from './waktu';
import {DialogContext, bukaanMulut} from './waktu';

export type Lengan = [number, number];
type Pose = 'berdiri' | 'jongkok' | 'duduk' | 'bangku';

type Rupa = {
  kulit: string;
  kulitGelap: string;
  baju: string;
  bajuGelap: string;
  sarung: [string, string, string];
  rambut: string;
};

const RUPA: Record<Pemeran, Rupa> = {
  farhan: {kulit: '#c98d62', kulitGelap: '#a86d47', baju: '#3f8f8a', bajuGelap: '#2d6d6a', sarung: ['#24406b', '#3b5f96', '#c9d6ea'], rambut: '#1d1716'},
  salim: {kulit: '#b67b54', kulitGelap: '#93593a', baju: '#e6dcc6', bajuGelap: '#c3b697', sarung: ['#6d3a2c', '#94553f', '#e3b67f'], rambut: '#f1eee8'},
  hendra: {kulit: '#cf9668', kulitGelap: '#ab7248', baju: '#5d6d8c', bajuGelap: '#46546f', sarung: ['#33383f', '#33383f', '#33383f'], rambut: '#2c2726'},
  arif: {kulit: '#c08a5e', kulitGelap: '#9c6a43', baju: '#a9c4e4', bajuGelap: '#86a3c6', sarung: ['#33383f', '#33383f', '#33383f'], rambut: '#231c1a'},
  rina: {kulit: '#d2a077', kulitGelap: '#b07f58', baju: '#c9788c', bajuGelap: '#a85c70', sarung: ['#c9788c', '#c9788c', '#c9788c'], rambut: '#f0d3c6'},
  naya: {kulit: '#cf9a70', kulitGelap: '#ab7850', baju: '#6fa8a0', bajuGelap: '#538880', sarung: ['#6fa8a0', '#6fa8a0', '#6fa8a0'], rambut: '#f7dc8e'},
  bima: {kulit: '#c48e62', kulitGelap: '#a06c46', baju: '#46618c', bajuGelap: '#344a6e', sarung: ['#3a3f48', '#3a3f48', '#3a3f48'], rambut: '#1f1918'},
  ibu: {kulit: '#c9976e', kulitGelap: '#a57450', baju: '#8d7bb0', bajuGelap: '#6f5f92', sarung: ['#8d7bb0', '#8d7bb0', '#8d7bb0'], rambut: '#d3e2d8'},
  salsa: {kulit: '#cb966c', kulitGelap: '#a87650', baju: '#d9826f', bajuGelap: '#b96554', sarung: ['#d9826f', '#d9826f', '#d9826f'], rambut: '#fbeee0'},
  sari: {kulit: '#cd9a71', kulitGelap: '#aa7852', baju: '#4f9a80', bajuGelap: '#3a7a64', sarung: ['#4f9a80', '#4f9a80', '#4f9a80'], rambut: '#f2e6d2'},
  dani: {kulit: '#bd865a', kulitGelap: '#996640', baju: '#a4564c', bajuGelap: '#83413a', sarung: ['#39404a', '#39404a', '#39404a'], rambut: '#1f1a19'},
  raka: {kulit: '#c78f64', kulitGelap: '#a36d47', baju: '#5b8ec4', bajuGelap: '#4371a3', sarung: ['#8a5a3c', '#8a5a3c', '#8a5a3c'], rambut: '#211a18'},
  alya: {kulit: '#cf9b72', kulitGelap: '#ab7952', baju: '#e3b04b', bajuGelap: '#c09034', sarung: ['#e3b04b', '#e3b04b', '#e3b04b'], rambut: '#f6cfc4'},
  nisa: {kulit: '#cf9c73', kulitGelap: '#ac7a54', baju: '#6a71b0', bajuGelap: '#525890', sarung: ['#6a71b0', '#6a71b0', '#6a71b0'], rambut: '#e6e2f2'},
  tika: {kulit: '#d6a57c', kulitGelap: '#b3835c', baju: '#c65f80', bajuGelap: '#a24865', sarung: ['#3d3a4a', '#3d3a4a', '#3d3a4a'], rambut: '#f7e3e0'},
  karto: {kulit: '#a86f49', kulitGelap: '#865434', baju: '#8b8a5c', bajuGelap: '#6d6c44', sarung: ['#4b4238', '#4b4238', '#4b4238'], rambut: '#6d6762'},
  ujang: {kulit: '#b57c53', kulitGelap: '#92603c', baju: '#7fa85a', bajuGelap: '#638742', sarung: ['#5a4a3c', '#5a4a3c', '#5a4a3c'], rambut: '#1e1816'},
  hana: {kulit: '#cf9c73', kulitGelap: '#ac7a54', baju: '#e59a4d', bajuGelap: '#c27c34', sarung: ['#e59a4d', '#e59a4d', '#e59a4d'], rambut: '#fdeccb'},
  ratna: {kulit: '#cb976d', kulitGelap: '#a87650', baju: '#94506f', bajuGelap: '#753c57', sarung: ['#94506f', '#94506f', '#94506f'], rambut: '#f0d5dd'},
  yudi: {kulit: '#c08a5f', kulitGelap: '#9c6a44', baju: '#3f7f92', bajuGelap: '#2f6474', sarung: ['#39404a', '#39404a', '#39404a'], rambut: '#241d1b'},
  fikri: {kulit: '#c68f65', kulitGelap: '#a26e48', baju: '#dda63a', bajuGelap: '#b98726', sarung: ['#4a5563', '#4a5563', '#4a5563'], rambut: '#231b19'},
  nala: {kulit: '#cd9a71', kulitGelap: '#aa7852', baju: '#7fae6a', bajuGelap: '#638f50', sarung: ['#7fae6a', '#7fae6a', '#7fae6a'], rambut: '#fbf0d9'},
  darma: {kulit: '#b67c52', kulitGelap: '#935f3b', baju: '#d9772e', bajuGelap: '#b35c1e', sarung: ['#39404a', '#39404a', '#39404a'], rambut: '#2a2220'},
  jaka: {kulit: '#ad744b', kulitGelap: '#8a5835', baju: '#3f5488', bajuGelap: '#2f406b', sarung: ['#23283a', '#23283a', '#23283a'], rambut: '#4a4441'},
  nenek: {kulit: '#c08c63', kulitGelap: '#9a6b47', baju: '#7d6a9a', bajuGelap: '#62527c', sarung: ['#6b4a3a', '#8a6248', '#d9b88a'], rambut: '#e9e4ee'},
  lila: {kulit: '#c99168', kulitGelap: '#a5714a', baju: '#d9778f', bajuGelap: '#b75b73', sarung: ['#d9778f', '#d9778f', '#d9778f'], rambut: '#fbe6ea'},
  dinda: {kulit: '#d0a078', kulitGelap: '#ad7d57', baju: '#4b4a78', bajuGelap: '#38375c', sarung: ['#7d6bb0', '#7d6bb0', '#7d6bb0'], rambut: '#d9ccf5'},
  vio: {kulit: '#d6a981', kulitGelap: '#b2865f', baju: '#e8e4f0', bajuGelap: '#c3bdd2', sarung: ['#4f8f8a', '#4f8f8a', '#4f8f8a'], rambut: '#7fbfb0'},
  mama: {kulit: '#c6936a', kulitGelap: '#a2714c', baju: '#b57a45', bajuGelap: '#935f32', sarung: ['#7a4a36', '#7a4a36', '#7a4a36'], rambut: '#f3e4c8'},
  kakak: {kulit: '#c28d63', kulitGelap: '#9e6c47', baju: '#c0604f', bajuGelap: '#9c493b', sarung: ['#3d3a4a', '#3d3a4a', '#3d3a4a'], rambut: '#f1c9bb'},
  dimas: {kulit: '#c48a60', kulitGelap: '#a16a45', baju: '#e08a4a', bajuGelap: '#bd6c33', sarung: ['#2f6b4f', '#4a8f6b', '#e9dfb8'], rambut: '#1d1716'},
};

const HIJAB: Pemeran[] = ['rina', 'naya', 'ibu', 'salsa', 'sari', 'alya', 'nisa', 'tika', 'hana', 'ratna', 'nala', 'nenek', 'lila', 'dinda', 'vio', 'mama', 'kakak'];
const CELANA: Pemeran[] = ['hendra', 'arif', 'bima', 'dani', 'raka', 'karto', 'ujang', 'yudi', 'fikri', 'darma', 'jaka'];
const ANAK: Pemeran[] = ['dimas', 'naya', 'salsa', 'raka', 'alya', 'ujang', 'hana', 'fikri', 'nala', 'lila'];

const TURUN: Record<Pose, number> = {berdiri: 0, jongkok: 150, duduk: 208, bangku: 96};

const Kaki: React.FC<{x: number; y: number; r: Rupa; alas: string | null}> = ({x, y, r, alas}) => (
  <g transform={`translate(${x} ${y})`}>
    {alas && <path d="M-27 4 Q-28 -20 0 -21 Q28 -20 27 4 Q24 15 0 15 Q-24 15 -27 4Z" fill={alas} />}
    <path d="M-15 -34 H15 L20 -4 Q18 8 0 8 Q-18 8 -20 -4Z" fill={r.kulit} />
    {[-13, -5, 3, 10].map((t, i) => (
      <path key={t} d={`M${t} ${1 + (i % 2)} v6`} stroke={r.kulitGelap} strokeWidth={1.6} strokeLinecap="round" />
    ))}
    {alas && <path d="M-22 -8 Q-8 -20 1 2 Q8 -20 22 -8" stroke="#2a1a12" strokeWidth={6} fill="none" strokeLinecap="round" />}
  </g>
);

const LenganGambar: React.FC<{sisi: 1 | -1; sudut: Lengan; r: Rupa; bawa?: React.ReactNode}> = ({sisi, sudut: [a1, a2], r, bawa}) => {
  const rad = Math.PI / 180;
  const sx = sisi * 64;
  const sy = -432;
  const ex = sx + sisi * Math.sin(a1 * rad) * 96;
  const ey = sy + Math.cos(a1 * rad) * 96;
  const hx = ex + sisi * Math.sin(a2 * rad) * 92;
  const hy = ey + Math.cos(a2 * rad) * 92;
  const mx = ex + (hx - ex) * 0.72;
  const my = ey + (hy - ey) * 0.72;
  const g = {fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <g>
      <path d={`M${mx} ${my} L${hx} ${hy}`} {...g} stroke={r.kulit} strokeWidth={27} />
      <circle cx={hx + (hx - ex) * 0.08} cy={hy + (hy - ey) * 0.08} r={19} fill={r.kulit} />
      <path d={`M${sx} ${sy} L${ex} ${ey} L${mx} ${my}`} {...g} stroke={r.bajuGelap} strokeWidth={50} />
      <path d={`M${sx} ${sy} L${ex} ${ey} L${mx} ${my}`} {...g} stroke={r.baju} strokeWidth={43} />
      {bawa && <g transform={`translate(${hx} ${hy})`}>{bawa}</g>}
    </g>
  );
};

const Kepala: React.FC<{siapa: Pemeran; r: Rupa; lihat: number; tunduk: number; alis: number; senyum: number; buka: number; pejam?: boolean; air?: number; peci: boolean; helm?: boolean}> = ({siapa, r, lihat, tunduk, alis, senyum, buka, pejam, air = 0, peci, helm}) => {
  const f = useCurrentFrame();
  const blok = Math.floor(f / 84);
  const kedip = pejam || (f % 84) - Math.floor(random(`${siapa}${blok}`) * 70) in {0: 1, 1: 1, 2: 1, 3: 1};
  const dx = lihat * 17;
  const dy = tunduk * 11;
  return (
    <g>
      <ellipse cx={-55 + dx * 0.25} cy={4} rx={12} ry={17} fill={r.kulitGelap} />
      <ellipse cx={55 + dx * 0.25} cy={4} rx={12} ry={17} fill={r.kulitGelap} />
      <path d="M-55 -24 C-58 36 -34 72 0 74 C34 72 58 36 55 -24 C53 -74 -53 -74 -55 -24Z" fill={r.kulit} />
      <path d={`M${lihat >= 0 ? -55 : 55} -24 C${lihat >= 0 ? -58 : 58} 36 ${lihat >= 0 ? -34 : 34} 72 0 74 C${lihat >= 0 ? -30 : 30} 50 ${lihat >= 0 ? -36 : 36} 10 ${lihat >= 0 ? -34 : 34} -50Z`} fill={r.kulitGelap} opacity={0.4} />
      {siapa === 'salim' && (
        <>
          <path d="M-56 -10 Q-60 34 -40 62 Q-20 104 2 112 Q26 104 42 62 Q60 34 56 -10 Q48 30 26 34 Q0 26 -26 34 Q-48 30 -56 -10Z" fill={r.rambut} />
          <path d="M-30 60 Q-14 88 2 104 M30 60 Q18 86 4 104 M-6 66 Q-2 88 2 100" stroke="#d3cdc2" strokeWidth={3} fill="none" />
        </>
      )}
      <g transform={`translate(${dx} ${dy})`}>
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 23 * (1 - Math.abs(lihat) * (s === Math.sign(lihat) ? 0.14 : 0))} -6)`}>
            {kedip ? (
              <path d="M-9 1 Q0 8 9 1" stroke="#2a1a14" strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : (
              <>
                <ellipse rx={10.5} ry={9} fill="#fffaf2" />
                <circle cx={lihat * 3} cy={0.6 + tunduk * 2} r={6.4} fill="#2a1812" />
                <circle cx={lihat * 3 + 2} cy={-1.8 + tunduk * 2} r={1.9} fill="#fff" />
                <path d="M-11 -5 Q0 -13 11 -5" stroke="#2a1a14" strokeWidth={3.4} fill="none" strokeLinecap="round" />
              </>
            )}
            <path d={`M${-12 * s} ${-21 + alis * (alis < 0 ? 9 : -5)} Q0 ${-27 - alis * (alis < 0 ? 2 : 7)} ${13 * s} ${-19 - alis * 4}`} stroke={siapa === 'salim' ? '#eae5db' : '#2a1c18'} strokeWidth={siapa === 'salim' ? 7 : 6} fill="none" strokeLinecap="round" />
            {(siapa === 'salim' || siapa === 'ibu' || siapa === 'karto' || siapa === 'nenek' || siapa === 'mama') && <path d={`M${s * 14} 2 l${s * 9} -4 M${s * 14} 7 l${s * 9} 2`} stroke={r.kulitGelap} strokeWidth={2.4} strokeLinecap="round" />}
          </g>
        ))}
        {(siapa === 'hendra' || siapa === 'yudi') && (
          <g fill="none" stroke="#1c1c22" strokeWidth={4}>
            <rect x={-41} y={-19} width={34} height={27} rx={9} />
            <rect x={7} y={-19} width={34} height={27} rx={9} />
            <path d="M-7 -8H7" />
          </g>
        )}
        <path d={`M${lihat * 3} 2 q${lihat >= 0 ? 8 : -8} 14 ${lihat >= 0 ? -2 : 2} 17`} stroke={r.kulitGelap} strokeWidth={4} fill="none" strokeLinecap="round" />
        {[-1, 1].map((s) => <ellipse key={s} cx={s * 33} cy={20} rx={9} ry={6} fill="#d9694a" opacity={0.16 + Math.max(0, senyum) * 0.14} />)}
        {air > 0 && (
          <g fill="#d8f0ff" opacity={0.9}>
            <ellipse cx={-24} cy={6 + air * 30} rx={4} ry={6} />
            <path d={`M-24 5 V${4 + air * 28}`} stroke="#d8f0ff" strokeWidth={3} opacity={0.6} />
          </g>
        )}
        {siapa === 'salim' && <path d="M-25 34 Q-12 22 0 28 Q12 22 25 34 Q12 33 0 34 Q-12 33 -25 34Z" fill={r.rambut} />}
        {(siapa === 'hendra' || siapa === 'dani' || siapa === 'karto' || siapa === 'jaka') && <path d="M-21 32 Q-10 23 0 27 Q10 23 21 32 Q8 32 0 32 Q-8 32 -21 32Z" fill={r.rambut} />}
        {buka > 1 ? (
          <g>
            <ellipse cx={0} cy={41} rx={13 - buka * 0.25} ry={2.4 + buka * 1.05} fill="#4b1a1a" />
            <ellipse cx={0} cy={43 + buka * 0.55} rx={7} ry={buka * 0.42} fill="#c25a55" />
          </g>
        ) : (
          <path d={`M-13 ${40 - senyum * 2} Q0 ${40 + senyum * 9} 13 ${40 - senyum * 2}`} stroke="#5a2420" strokeWidth={4} fill="none" strokeLinecap="round" />
        )}
      </g>
      {(siapa === 'arif' || siapa === 'dani' || siapa === 'yudi') && <path d="M-57 -6 Q-64 -52 -46 -72 Q-20 -98 22 -92 Q64 -82 57 -6 Q54 -30 47 -44 Q20 -44 -4 -58 Q-24 -40 -46 -40 Q-53 -28 -57 -6Z" fill={r.rambut} />}
      {siapa === 'arif' && <path d="M-22 60 Q0 50 22 60 Q14 76 0 77 Q-14 76 -22 60Z" fill={r.rambut} opacity={0.75} />}
      {HIJAB.includes(siapa) && (
        <>
          <path fillRule="evenodd" d="M0 -98 C-62 -98 -78 -46 -74 6 C-72 52 -88 84 -98 112 Q-52 168 0 176 Q52 168 98 112 C88 84 72 52 74 6 C78 -46 62 -98 0 -98Z M0 -56 C40 -56 50 -30 48 6 C46 44 26 71 0 72 C-26 71 -46 44 -48 6 C-50 -30 -40 -56 0 -56Z" fill={r.rambut} />
          <path d="M-50 -20 Q-46 -62 0 -64 Q46 -62 50 -20" stroke="#000" strokeOpacity={0.14} strokeWidth={6} fill="none" />
          <path d="M-46 52 Q-10 104 58 120 M44 56 Q20 96 -30 128" stroke="#000" strokeOpacity={0.14} strokeWidth={6} fill="none" strokeLinecap="round" />
        </>
      )}
      {helm && (
        <>
          <path d="M-66 14 C-78 -70 -50 -112 0 -112 C50 -112 78 -70 66 14 L50 10 Q56 -34 40 -44 H-40 Q-56 -34 -50 10Z" fill="#e0702f" />
          <path d="M-12 -111 H12 V-45 H-12Z" fill="#f4f1e4" />
          <path d="M-46 -46 Q0 -60 46 -46 L50 -26 Q0 -40 -50 -26Z" fill="#cfe6f2" opacity={0.7} />
          <path d="M-52 10 Q-44 70 0 82 Q44 70 52 10" stroke="#222" strokeWidth={5} fill="none" />
        </>
      )}
      {(siapa === 'bima' || siapa === 'raka' || siapa === 'ujang' || siapa === 'fikri' || (siapa === 'farhan' && !peci)) && (
        <path d="M-57 -6 Q-68 -58 -42 -78 Q-10 -104 30 -88 Q68 -72 57 -6 Q54 -30 46 -42 Q30 -40 16 -54 Q-8 -36 -36 -44 Q-52 -30 -57 -6Z" fill={r.rambut} />
      )}
      {siapa === 'farhan' && peci && (
        <>
          <path d={`M-56 -12 Q-60 -44 -48 -58 L50 -58 Q60 -44 56 -12 Q50 -34 44 -40 L-44 -40 Q-50 -34 -56 -12Z`} fill={r.rambut} />
          <path d="M-52 -46 Q0 -60 52 -46 L46 -104 Q0 -116 -46 -104Z" fill="#17151b" />
          <path d="M-46 -104 Q0 -92 46 -104 Q0 -116 -46 -104Z" fill="#2e2b35" />
        </>
      )}
      {siapa === 'dimas' && (
        <>
          <path d="M-57 -8 Q-60 -44 -48 -56 L48 -56 Q60 -44 57 -8 Q50 -34 26 -36 L-26 -36 Q-50 -34 -57 -8Z" fill={r.rambut} />
          <path d="M-54 -42 Q-52 -96 0 -100 Q52 -96 54 -42 Q0 -58 -54 -42Z" fill="#fbf7ee" />
          <path d="M-52 -50 Q0 -66 52 -50" stroke="#e08a4a" strokeWidth={6} fill="none" />
        </>
      )}
      {siapa === 'salim' && (
        <>
          <path d="M-57 -4 Q-62 -34 -50 -48 H50 Q62 -34 57 -4 Q52 -26 48 -34 H-48 Q-52 -26 -57 -4Z" fill={r.rambut} />
          <path d="M-54 -38 Q-54 -98 0 -102 Q54 -98 54 -38 Q0 -54 -54 -38Z" fill="#f7f3ea" />
          <path d="M-53 -46 Q0 -62 53 -46 M-50 -60 Q0 -76 50 -60 M-42 -76 Q0 -92 42 -76" stroke="#cfc5b0" strokeWidth={3.5} fill="none" strokeDasharray="6 4" />
        </>
      )}
      {(siapa === 'darma' || siapa === 'jaka') && (
        <>
          <path d="M-57 -4 Q-62 -34 -50 -50 H50 Q62 -34 57 -4 Q52 -26 46 -34 H-46 Q-52 -26 -57 -4Z" fill={r.rambut} />
          <path d="M-58 -38 Q-58 -98 0 -102 Q58 -98 58 -38 Q0 -52 -58 -38Z" fill={siapa === 'darma' ? '#3f5f86' : '#23283a'} />
          <path d={`M-54 -44 Q0 -62 54 -44 L${62 + lihat * 14} -28 Q${lihat * 10} -44 ${-62 + lihat * 14} -28Z`} fill={siapa === 'darma' ? '#2f4868' : '#12151f'} />
          {siapa === 'jaka' && <circle cx={lihat * 8} cy={-72} r={9} fill="#e2b23c" />}
        </>
      )}
      {siapa === 'karto' && (
        <>
          <path d="M-57 -4 Q-62 -34 -50 -50 H50 Q62 -34 57 -4 Q52 -26 46 -34 H-46 Q-52 -26 -57 -4Z" fill={r.rambut} />
          <path d="M-118 -34 Q-30 -84 0 -132 Q30 -84 118 -34 Q0 -12 -118 -34Z" fill="#d8b36c" />
          <path d="M-86 -40 Q-20 -78 0 -126 M86 -40 Q20 -78 0 -126 M-40 -28 Q-10 -70 0 -126 M40 -28 Q10 -70 0 -126" stroke="#a9833f" strokeWidth={3} fill="none" opacity={0.7} />
        </>
      )}
      {siapa === 'hendra' && <path d="M-57 -8 Q-66 -56 -40 -74 Q0 -96 40 -76 Q66 -58 57 -8 Q54 -32 44 -42 Q10 -36 -14 -52 Q-30 -38 -46 -38 Q-54 -30 -57 -8Z" fill={r.rambut} />}
    </g>
  );
};

export const Orang: React.FC<{
  siapa: Pemeran;
  x: number;
  y: number;
  s?: number;
  pose?: Pose;
  condong?: number;
  lihat?: number;
  tunduk?: number;
  miring?: number;
  kiri?: Lengan;
  kanan?: Lengan;
  alis?: number;
  senyum?: number;
  langkah?: number;
  alas?: string | null;
  pejam?: boolean;
  /** Baju selain bawaan tokoh; mukena untuk tokoh berhijab. */
  busana?: 'kerja' | 'rumah' | 'ojek' | 'mukena';
  helm?: boolean;
  /** Air mata, 0 sampai 1. */
  air?: number;
  bawaKanan?: React.ReactNode;
}> = ({siapa, x, y, s = 0.72, pose = 'berdiri', condong = 0, lihat = 0, tunduk = 0, miring = 0, kiri = [9, 4], kanan = [9, 4], alis = 0, senyum = 0, langkah = 0, alas = '#4a3020', pejam, air, busana, helm, bawaKanan}) => {
  const f = useCurrentFrame();
  const dialog = useContext(DialogContext);
  const celana = CELANA.includes(siapa) || busana === 'kerja';
  const polos = CELANA.includes(siapa) || HIJAB.includes(siapa);
  const r = busana === 'mukena' ? {...RUPA[siapa], baju: '#f6f3ec', bajuGelap: '#d6d0c2', sarung: ['#f1ede3', '#f1ede3', '#f1ede3'] as [string, string, string], rambut: '#fffdf8'} : busana === 'ojek' ? {...RUPA[siapa], baju: '#e0702f', bajuGelap: '#b9541d'} : busana === 'kerja' ? {...RUPA[siapa], baju: '#6d7fa8', bajuGelap: '#53638a'} : busana === 'rumah' ? {...RUPA[siapa], baju: '#9aa7bd', bajuGelap: '#7b89a2'} : RUPA[siapa];
  const id = `sr-${siapa}${busana ?? ''}`;
  const napas = Math.sin(f / 24 + siapa.length) * 1.8;
  const ayun = Math.sin(langkah) * 1;
  const goyang = langkah ? Math.abs(Math.cos(langkah)) * -7 : 0;
  const turun = TURUN[pose];
  const jalanX = langkah ? ayun * 15 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <pattern id={id} width={44} height={44} patternUnits="userSpaceOnUse">
          <rect width={44} height={44} fill={r.sarung[0]} />
          {!polos && (
            <>
              <rect width={16} height={44} fill={r.sarung[1]} opacity={0.75} />
              <rect width={44} height={16} fill={r.sarung[1]} opacity={0.55} />
              <path d="M30 0V44M0 30H44" stroke={r.sarung[2]} strokeWidth={2} opacity={0.65} />
            </>
          )}
        </pattern>
      </defs>
      <ellipse cx={0} cy={6} rx={pose === 'berdiri' ? 104 : 165} ry={19} fill="#040a14" opacity={0.34} />
      {pose === 'berdiri' || pose === 'bangku' ? (
        <>
          {busana !== 'mukena' && <Kaki x={-30 - jalanX} y={langkah ? Math.min(0, -ayun * 16) : 0} r={r} alas={alas} />}
          {busana !== 'mukena' && <Kaki x={30 + jalanX} y={langkah ? Math.min(0, ayun * 16) : 0} r={r} alas={alas} />}
          {celana ? (
            <path d="M-62 -292 H62 L56 -20 H8 L0 -230 L-8 -20 H-56Z" fill="#33383f" />
          ) : pose === 'bangku' ? (
            <path d="M-78 -230 Q-100 -190 -92 -150 L-74 -22 Q0 -12 74 -22 L92 -150 Q100 -190 78 -230Z" fill={`url(#${id})`} />
          ) : (
            <>
              <path d={`M-66 -300 Q-84 -160 ${-70 - Math.abs(jalanX)} -24 Q0 -10 ${70 + Math.abs(jalanX)} -24 Q84 -160 66 -300Z`} fill={`url(#${id})`} />
              {busana === 'mukena' && <path d="M-70 -40 Q-84 0 -78 10 Q0 22 78 10 Q84 0 70 -40Z" fill="#f1ede3" />}
              <path d={`M8 -290 Q${18 + jalanX} -150 ${2 + jalanX} -18`} stroke="#000" strokeOpacity={0.25} strokeWidth={8} fill="none" />
            </>
          )}
        </>
      ) : pose === 'jongkok' ? (
        <>
          <Kaki x={-46} y={0} r={r} alas={alas} />
          <Kaki x={46} y={0} r={r} alas={alas} />
          <path d="M-58 -170 Q-132 -168 -124 -96 Q-116 -34 -72 -20 Q0 -6 72 -20 Q116 -34 124 -96 Q132 -168 58 -170Z" fill={`url(#${id})`} />
          <path d="M-100 -132 Q-60 -118 -30 -30 M100 -132 Q60 -118 30 -30" stroke="#000" strokeOpacity={0.25} strokeWidth={7} fill="none" />
        </>
      ) : (
        <>
          <path d="M-62 -110 Q-176 -92 -172 -34 Q-168 4 -100 6 H100 Q168 4 172 -34 Q176 -92 62 -110Z" fill={`url(#${id})`} />
          <path d="M-120 -56 Q0 -14 120 -56" stroke="#000" strokeOpacity={0.25} strokeWidth={8} fill="none" />
        </>
      )}
      <g transform={`translate(0 ${turun + goyang}) rotate(${condong} 0 -270)`}>
        <rect x={-21} y={-492} width={42} height={52} fill={r.kulitGelap} />
        <path d={`M-40 ${-458 + napas} Q-86 -450 -88 -412 L-76 -262 Q0 -242 76 -262 L88 -412 Q86 -450 40 ${-458 + napas} Q0 -436 -40 ${-458 + napas}Z`} fill={r.baju} />
        <path d="M-88 -412 L-76 -262 Q-40 -252 -34 -252 Q-54 -340 -52 -452 Q-86 -450 -88 -412Z" fill={r.bajuGelap} opacity={0.6} />
        <path d="M-26 -461 Q0 -440 26 -461" stroke={r.bajuGelap} strokeWidth={9} fill="none" />
        {busana === 'mukena' && <><path d="M-60 -470 Q-128 -350 -122 -214 Q0 -178 122 -214 Q128 -350 60 -470Z" fill="#fffdf8" stroke="#d6d0c2" strokeWidth={4} /><path d="M-118 -230 Q0 -194 118 -230" stroke="#b9a7dd" strokeWidth={7} strokeDasharray="10 7" fill="none" /></>}
        {busana === 'ojek' && <path d="M-84 -336 Q0 -318 84 -336 L82 -312 Q0 -294 -82 -312Z" fill="#f4f1e4" />}
        {busana === 'kerja' && <path d="M26 -392h34v22h-34z" fill="#e2b23c" />}
        <path d="M0 -446 V-352" stroke={r.bajuGelap} strokeWidth={12} />
        {[-432, -406, -380].map((b) => <circle key={b} cx={0} cy={b} r={3} fill="#fff7e4" />)}
        <g transform={`translate(${lihat * 4} ${-540 + napas}) rotate(${miring} 0 60) ${ANAK.includes(siapa) ? 'translate(0 -16) scale(1.32)' : ''}`}>
          <Kepala siapa={siapa} r={r} lihat={lihat} tunduk={tunduk} alis={alis} senyum={senyum} buka={bukaanMulut(dialog, siapa, f)} pejam={pejam} air={air} peci={!busana} helm={helm} />
        </g>
        <LenganGambar sisi={-1} sudut={langkah ? [kiri[0] + ayun * 12, kiri[1] + ayun * 16] : kiri} r={r} />
        <LenganGambar sisi={1} sudut={langkah ? [kanan[0] - ayun * 12, kanan[1] - ayun * 16] : kanan} r={r} bawa={bawaKanan} />
      </g>
    </g>
  );
};
