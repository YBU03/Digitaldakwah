import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';

export type Suasana = 'senja' | 'malam' | 'subuh';

const L = 1080;
const T = 1920;

type Palet = {
  langit: [string, string, string, string];
  gunung: string[];
  kabut: string;
  cahaya: string;
  depan: string;
};

const PALET: Record<Suasana, Palet> = {
  senja: {
    langit: ['#1f2350', '#553a6c', '#b5586a', '#ffb870'],
    gunung: ['#8c5478', '#663f69', '#432e58'],
    kabut: '#ffb98a',
    cahaya: '#ffd08a',
    depan: '#170f24',
  },
  malam: {
    langit: ['#050a1c', '#0c1838', '#1b3460', '#3f6690'],
    gunung: ['#2b4a74', '#1b3357', '#10213d'],
    kabut: '#7fa6cc',
    cahaya: '#dfe9ff',
    depan: '#050b18',
  },
  subuh: {
    langit: ['#17424f', '#2f6a70', '#7fa593', '#fbdca6'],
    gunung: ['#6f9a92', '#477a76', '#27575a'],
    kabut: '#fff0cf',
    cahaya: '#fff0c0',
    depan: '#0d2a2e',
  },
};

/** Garis punggung gunung yang tidak beraturan, tetapi selalu sama untuk benih yang sama. */
const punggung = (benih: string, dasar: number, tinggi: number, puncak: [number, number][], geser: number) => {
  let d = `M-20 ${T}`;
  for (let x = -20; x <= L + 20; x += 12) {
    const px = x + geser;
    let h = 0;
    for (const [cx, lebar] of puncak) h = Math.max(h, 1 - Math.abs(px - cx) / lebar);
    const kasar = [0.012, 0.031, 0.077].reduce((s, k, i) => s + (Math.sin(px * k + random(`${benih}${i}`) * 9) * 0.07) / (i + 1), 0);
    const bulat = h * h * (3 - 2 * h);
    d += ` L${x} ${(dasar - (bulat + kasar) * tinggi).toFixed(1)}`;
  }
  return `${d} L${L + 20} ${T}Z`;
};

const Kelapa: React.FC<{x: number; y: number; s: number; condong: number; warna: string; benih: number}> = ({x, y, s, condong, warna, benih}) => {
  const f = useCurrentFrame();
  const ayun = Math.sin(f / 38 + benih) * 2.2;
  const px = condong * 120;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${ayun * 0.35})`} stroke={warna} fill="none" strokeLinecap="round">
      <path d={`M0 0 Q${px * 0.1} -260 ${px} -520`} strokeWidth={19} />
      {[-168, -146, -118, -92, -66, -38, -14, 8, 188].map((sudut, i) => {
        const a = ((sudut + ayun * (1 + (i % 3) * 0.5)) * Math.PI) / 180;
        const r = 215 + random(`k${benih}${i}`) * 55;
        const cx = Math.cos(a) * r * 0.55;
        const cy = Math.sin(a) * r * 0.75;
        const ex = Math.cos(a) * r;
        const ey = Math.sin(a) * r * 0.62 + 92;
        return (
          <g key={sudut} transform={`translate(${px} -520)`}>
            <path d={`M0 0 Q${cx} ${cy} ${ex} ${ey}`} strokeWidth={6} />
            {Array.from({length: 19}, (_, k) => {
              const u = (k + 2) / 20;
              const bx = 2 * (1 - u) * u * cx + u * u * ex;
              const by = 2 * (1 - u) * u * cy + u * u * ey;
              const p = 64 * Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.1));
              const arah = Math.sign(ex) || 1;
              return <path key={k} d={`M${bx} ${by} q${arah * p * 0.28} ${p * 0.35} ${arah * p * 0.34} ${p} M${bx} ${by} q${arah * p * 0.5} ${-p * 0.02} ${arah * p * 0.72} ${p * 0.5}`} strokeWidth={4.2} />;
            })}
          </g>
        );
      })}
    </g>
  );
};

const Cemara: React.FC<{x: number; y: number; s: number; warna: string}> = ({x, y, s, warna}) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    fill={warna}
    d="M0 -200 L22 -146 L12 -148 L38 -96 L22 -100 L54 -40 L34 -46 L68 14 H7 V44 H-7 V14 H-68 L-34 -46 L-54 -40 L-22 -100 L-38 -96 L-12 -148 L-22 -146Z"
  />
);

const Masjid: React.FC<{x: number; y: number; s: number; warna: string}> = ({x, y, s, warna}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={warna}>
    <rect x={-105} y={-90} width={210} height={150} />
    <path d="M-84 -88 Q-96 -156 -44 -186 Q-12 -204 0 -240 Q12 -204 44 -186 Q96 -156 84 -88Z" />
    <rect x={-3} y={-276} width={6} height={42} />
    <rect x={138} y={-270} width={34} height={330} />
    <rect x={128} y={-216} width={54} height={10} />
    <path d="M136 -268 Q134 -296 155 -324 Q176 -296 174 -268Z" />
    <rect x={153} y={-350} width={4} height={30} />
    <path d="M-26 60 V-8 Q-26 -40 0 -52 Q26 -40 26 -8 V60Z" fill="#ffd58c" opacity={0.85} />
  </g>
);

/** Burung selalu terbang di bawah area teks. */
const Burung: React.FC<{warna: string}> = ({warna}) => {
  const f = useCurrentFrame();
  return (
    <g stroke={warna} strokeWidth={4} fill="none" strokeLinecap="round">
      {[[0, 0, 1], [58, 26, 0.8], [104, -8, 0.7], [-54, 34, 0.75], [160, 34, 0.6]].map(([dx, dy, s], i) => {
        const k = Math.sin(f / 5 + i * 1.7) * 9;
        return <path key={i} transform={`translate(${-60 + f * 2.1 + dx} ${1105 + dy - f * 0.12}) scale(${s})`} d={`M-22 ${-k} Q-9 ${-8 - k * 0.3} 0 0 Q9 ${-8 - k * 0.3} 22 ${-k}`} />;
      })}
    </g>
  );
};

export const Pemandangan: React.FC<{suasana: Suasana}> = ({suasana}) => {
  const f = useCurrentFrame();
  const p = PALET[suasana];
  const malam = suasana === 'malam';
  const matahariY = suasana === 'senja' ? jalan(f, [0, 360], [1190, 1262]) : jalan(f, [0, 360], [1290, 1165]);
  const mx = suasana === 'senja' ? 700 : 400;
  const AIR = 1430;
  const lapis: [number, number, [number, number][]][] = [
    [1400, 210, [[230, 420], [860, 380]]],
    [1440, 190, [[560, 380], [1080, 330], [-20, 300]]],
    [1480, 130, [[120, 380], [800, 420]]],
  ];

  return (
    <AbsoluteFill>
      <svg width={L} height={T}>
        <defs>
          <linearGradient id="kk-langit" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={0} y2={1400}>
            {/* Bagian terang ditahan di bawah y=1000 supaya teks tetap kontras. */}
            {p.langit.map((c, i) => (
              <stop key={c} offset={[0, 0.5, 0.78, 0.96][i]} stopColor={c} />
            ))}
          </linearGradient>
          <radialGradient id="kk-cahaya">
            <stop offset="0" stopColor={p.cahaya} stopOpacity={malam ? 0.4 : 0.85} />
            <stop offset="0.3" stopColor={p.cahaya} stopOpacity={malam ? 0.13 : 0.35} />
            <stop offset="1" stopColor={p.cahaya} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="kk-kabut" x1={0} y1={0} x2={0} y2={1}>
            <stop offset="0" stopColor={p.kabut} stopOpacity={0} />
            <stop offset="0.5" stopColor={p.kabut} stopOpacity={0.5} />
            <stop offset="1" stopColor={p.kabut} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="kk-air" x1={0} y1={0} x2={0} y2={1}>
            <stop offset="0" stopColor={malam ? '#3b6189' : '#f3a06c'} />
            <stop offset="0.35" stopColor={malam ? '#1a3154' : '#a5576f'} />
            <stop offset="1" stopColor={malam ? '#070f20' : '#2a1c40'} />
          </linearGradient>
          <radialGradient id="kk-lampu">
            <stop offset="0" stopColor="#ffb84d" stopOpacity={0.5} />
            <stop offset="1" stopColor="#ffb84d" stopOpacity={0} />
          </radialGradient>
          <mask id="kk-sabit">
            <circle cx={800} cy={1130} r={48} fill="#fff" />
            <circle cx={822} cy={1116} r={43} fill="#000" />
          </mask>
        </defs>

        <rect width={L} height={T} fill="url(#kk-langit)" />

        {(malam || suasana === 'senja') &&
          Array.from({length: malam ? 190 : 40}, (_, i) => [random(`b${i}`) * L, random(`c${i}`) * (malam ? 1150 : 420)])
            // Area teks dikosongkan supaya bintang tidak terbaca sebagai titik atau koma.
            .filter(([x, y]) => x < 130 || x > 950 || y < 170 || y > 1060)
            .map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={0.8 + random(`d${i}`) * (malam ? 2.2 : 1.4)} fill="#f0f4ff" opacity={(malam ? 0.8 : 0.4) * (0.3 + 0.7 * Math.abs(Math.sin(f / 30 + i * 2.1)))} />
          ))}

        {malam ? (
          <>
            <circle cx={800} cy={1130} r={340} fill="url(#kk-cahaya)" />
            <circle cx={800} cy={1130} r={48} fill="#fdf6e0" mask="url(#kk-sabit)" />
            {f > 214 && f < 246 && (
              <line
                x1={interpolate(f, [214, 246], [60, 560])}
                y1={interpolate(f, [214, 246], [1040, 1165])}
                x2={interpolate(f, [214, 246], [-60, 440])}
                y2={interpolate(f, [214, 246], [1010, 1135])}
                stroke="#fff"
                strokeWidth={3}
                strokeLinecap="round"
                opacity={interpolate(f, [214, 222, 246], [0, 0.9, 0])}
              />
            )}
          </>
        ) : (
          <>
            {suasana === 'subuh' &&
              Array.from({length: 9}, (_, i) => {
                const a = -165 + i * 19 + Math.sin(f / 70 + i) * 2;
                return <path key={i} d="M0 0 L1500 -46 L1500 46Z" fill={p.cahaya} opacity={0.05 + 0.03 * Math.sin(f / 26 + i * 2)} transform={`translate(${mx} ${matahariY}) rotate(${a})`} />;
              })}
            <circle cx={mx} cy={matahariY} r={560} fill="url(#kk-cahaya)" />
            <circle cx={mx} cy={matahariY} r={78} fill="#fff6dc" />
          </>
        )}

        {lapis.map(([dasar, tinggi, puncak], i) => (
          <g key={i}>
            <path d={punggung(`${suasana}${i}`, dasar, tinggi * 1.25, puncak, f * 0.05 * (i + 1))} fill={p.gunung[i]} />
            <rect x={-300 + Math.sin(f / 90 + i * 2) * 90} y={dasar - 150} width={1700} height={210} fill="url(#kk-kabut)" opacity={(suasana === 'subuh' ? 0.95 : 0.5) - i * 0.12} />
          </g>
        ))}

        {suasana === 'subuh' ? (
          <>
            <path d={punggung('bukit', 1590, 130, [[790, 560]], 0)} fill="#1b474a" />
            <Masjid x={770} y={1462} s={0.82} warna="#123a3e" />
            {Array.from({length: 13}, (_, i) => (
              <Cemara key={i} x={30 + i * 44 + random(`e${i}`) * 26} y={1590 - (i / 13) * 60 + random(`g${i}`) * 30} s={0.55 + random(`h${i}`) * 0.4} warna="#163f43" />
            ))}
            <rect x={-300 + Math.sin(f / 80) * 110} y={1540} width={1700} height={230} fill="url(#kk-kabut)" opacity={0.5} />
            {Array.from({length: 16}, (_, i) => (
              <Cemara key={i} x={i * 74 + random(`m${i}`) * 40 - 20} y={1850 - Math.abs(i - 7.5) * 16 + random(`n${i}`) * 50} s={1.15 + random(`o${i}`) * 0.7} warna={p.depan} />
            ))}
            <path d="M-20 1840 Q540 1790 1100 1830 V1940 H-20Z" fill={p.depan} />
          </>
        ) : (
          <>
            <rect x={0} y={AIR} width={L} height={T - AIR} fill="url(#kk-air)" />
            {Array.from({length: 46}, (_, i) => {
              const y = AIR + 10 + i * i * 0.23 + i * 3;
              const lebar = 36 + random(`q${i}`) * (40 + i * 5);
              const tengah = malam ? 800 : mx;
              return <rect key={i} x={tengah - lebar + Math.sin(f / 16 + i * 1.9) * (8 + i * 0.6)} y={y} width={lebar * 2} height={2 + i * 0.09} rx={2} fill={p.cahaya} opacity={(malam ? 0.45 : 0.75) * (1 - i / 48)} />;
            })}
            {Array.from({length: 40}, (_, i) => (
              <rect key={i} x={(random(`w${i}`) * 1300 + f * 0.35) % 1300 - 120} y={AIR + 14 + random(`v${i}`) * 420} width={40 + random(`z${i}`) * 130} height={2} rx={1} fill={p.cahaya} opacity={0.13} />
            ))}
            {malam ? (
              <>
                <path d="M-20 1760 Q240 1690 470 1748 Q720 1810 1100 1740 V1940 H-20Z" fill={p.depan} />
                <circle cx={262} cy={1690} r={230} fill="url(#kk-lampu)" opacity={0.9 + 0.1 * Math.sin(f / 7)} />
                <path d="M170 1735 V1660 L262 1602 L354 1660 V1735Z" fill="#0a1426" />
                <path d="M150 1668 L262 1592 L374 1668" stroke="#060d1b" strokeWidth={16} fill="none" strokeLinejoin="round" />
                <rect x={238} y={1662} width={48} height={42} rx={3} fill="#ffcf7a" opacity={0.93 + 0.07 * Math.sin(f / 6)} />
                <path d="M262 1662V1704M238 1683H286" stroke="#3a2416" strokeWidth={4} />
                {Array.from({length: 7}, (_, i) => (
                  <Cemara key={i} x={[-10, 60, 118, 790, 880, 965, 1060][i]} y={1760 + random(`t${i}`) * 26} s={1.1 + random(`u${i}`) * 0.7} warna={p.depan} />
                ))}
                {Array.from({length: 22}, (_, i) => (
                  <circle key={i} cx={random(`fx${i}`) * L + Math.sin(f / 33 + i * 2) * 34} cy={1590 + random(`fy${i}`) * 290 + Math.cos(f / 27 + i) * 22} r={3.4} fill="#ffe08a" opacity={Math.max(0, Math.sin(f / 17 + i * 1.3)) * 0.85} />
                ))}
              </>
            ) : (
              <>
                <g transform={`translate(${330 + f * 0.22} ${1522 + Math.sin(f / 24) * 3}) rotate(${Math.sin(f / 30) * 1.4})`} fill="#1d1230">
                  <path d="M-92 0 Q-60 26 0 27 Q60 26 96 -5 Q40 7 -92 0Z" />
                  <path d="M4 2 V-128 M4 -124 Q74 -62 62 -12 H4Z" stroke="#1d1230" strokeWidth={5} />
                </g>
                <path d="M-20 1800 Q260 1742 540 1802 Q800 1850 1100 1766 V1940 H-20Z" fill={p.depan} />
                <Kelapa x={62} y={1840} s={0.98} condong={0.7} warna={p.depan} benih={1} />
                <Kelapa x={1010} y={1830} s={0.86} condong={-0.55} warna={p.depan} benih={2} />
              </>
            )}
          </>
        )}
        {!malam && <Burung warna={suasana === 'senja' ? '#3a2348' : '#214f52'} />}
      </svg>
    </AbsoluteFill>
  );
};
