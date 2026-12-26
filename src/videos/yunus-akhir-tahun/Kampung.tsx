import {AbsoluteFill, Easing, interpolateColors, random, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';
import {ADEGAN, KATA, NARASI} from './timeline';

// x, dasar, lebar, tinggi, jendela [dx, dy]
const RUMAH: [number, number, number, number, [number, number][]][] = [
  [-30, 1500, 190, 120, [[70, 45]]],
  [190, 1490, 160, 105, [[45, 40], [100, 40]]],
  [600, 1495, 150, 100, [[60, 38]]],
  [930, 1500, 190, 125, [[50, 48], [110, 48]]],
  [20, 1640, 230, 150, [[50, 55], [140, 55]]],
  [560, 1650, 250, 160, [[60, 58], [155, 58]]],
  [850, 1660, 260, 165, [[65, 60], [160, 60]]],
];
const JENDELA = RUMAH.flatMap(([x, dasar, , t, js]) => js.map(([dx, dy]) => [x + dx, dasar - t + dy]));

const Rumah: React.FC<{x: number; dasar: number; l: number; t: number; warna: string; atap: string}> = ({x, dasar, l, t, warna, atap}) => (
  <g>
    <rect x={x} y={dasar - t} width={l} height={t + 400} fill={warna} />
    <path d={`M${x - 24} ${dasar - t + 4} L${x + l * 0.22} ${dasar - t - l * 0.34} L${x + l * 0.78} ${dasar - t - l * 0.34} L${x + l + 24} ${dasar - t + 4}Z`} fill={atap} />
  </g>
);

const Kaca: React.FC<{x: number; y: number; s?: number; nyala: number}> = ({x, y, s = 1, nyala}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={19} cy={24} r={90} fill="url(#kp-lampu)" opacity={nyala} />
    <rect width={38} height={48} rx={3} fill="#050a16" />
    <rect width={38} height={48} rx={3} fill="#ffcf7a" opacity={nyala} />
    <path d="M19 0V48M0 24H38" stroke="#3a2416" strokeWidth={3} opacity={0.7} />
  </g>
);

/** Kampung yang tidur dengan satu jendela menyala, lalu fajar terbit. Frame absolut. */
export const Kampung: React.FC = () => {
  const f = useCurrentFrame();
  const pagi = jalan(f, [ADEGAN.S09.dari, KATA.pintu + 40], [0, 1], Easing.inOut(Easing.quad));
  const zoom = jalan(f, [ADEGAN.S08.dari, NARASI.n11 + 20], [2.1, 1], Easing.inOut(Easing.cubic));
  const surya = jalan(f, [ADEGAN.S09.dari, ADEGAN.S11.dari], [1560, 1190], Easing.out(Easing.quad));
  const c = (malam: string, siang: string) => interpolateColors(pagi, [0, 1], [malam, siang]);
  const kedip = 0.93 + 0.07 * Math.sin(f / 5);
  const masuk = jalan(f, [ADEGAN.S08.dari, ADEGAN.S08.dari + 14], [0, 1]);

  return (
    <AbsoluteFill style={{backgroundColor: '#050a16'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{opacity: masuk}}>
        <defs>
          <linearGradient id="kp-langit" x1={0} y1={0} x2={0} y2={1}>
            <stop offset="0" stopColor={c('#050a1a', '#173a56')} />
            <stop offset="0.42" stopColor={c('#0b1730', '#4b6b7b')} />
            <stop offset="0.68" stopColor={c('#14284a', '#e0a070')} />
            <stop offset="0.8" stopColor={c('#1d3860', '#fbd896')} />
          </linearGradient>
          <radialGradient id="kp-surya">
            <stop offset="0" stopColor="#fff0c4" stopOpacity={0.95} />
            <stop offset="0.35" stopColor="#ffc873" stopOpacity={0.42} />
            <stop offset="1" stopColor="#ffb15c" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="kp-lampu">
            <stop offset="0" stopColor="#ffc766" stopOpacity={0.6} />
            <stop offset="1" stopColor="#ffb84d" stopOpacity={0} />
          </radialGradient>
        </defs>
        <g transform={`translate(${540 - 540 * zoom + (540 - 418) * (zoom - 1)} ${1330 - 1330 * zoom + (1330 - 1560) * (zoom - 1)}) scale(${zoom})`}>
          <rect x={-600} y={-600} width={2300} height={600} fill={c('#050a1a', '#173a56')} />
          <rect x={-600} y={0} width={2300} height={1920} fill="url(#kp-langit)" />
          {Array.from({length: 150}, (_, i) => (
            <circle
              key={i}
              cx={random(`ka${i}`) * 1080}
              cy={random(`kb${i}`) * 1250}
              r={0.8 + random(`kc${i}`) * 2.3}
              fill="#e8f0ff"
              opacity={(1 - pagi) * (0.25 + 0.6 * Math.abs(Math.sin(f / 30 + i)))}
            />
          ))}
          <g opacity={pagi}>
            <circle cx={540} cy={surya} r={720} fill="url(#kp-surya)" />
            <circle cx={540} cy={surya} r={104} fill="#fff3d0" />
          </g>
          <path d="M-600 1400 Q-100 1290 200 1370 Q480 1430 760 1340 Q1000 1270 1700 1390 V2400 H-600Z" fill={c('#0f1f3c', '#8a6a68')} />
          <g fill={c('#0a1730', '#5c4450')}>
            <rect x={690} y={1330} width={210} height={200} />
            <path d="M700 1332 Q690 1262 744 1232 Q780 1212 795 1176 Q810 1212 846 1232 Q900 1262 890 1332Z" />
            <rect x={792} y={1140} width={6} height={42} />
            <rect x={926} y={1120} width={38} height={400} />
            <rect x={916} y={1180} width={58} height={12} />
            <path d="M924 1122 Q922 1092 945 1062 Q968 1092 966 1122Z" />
            <rect x={943} y={1034} width={4} height={34} />
          </g>
          <rect x={-600} y={1480} width={2300} height={400} fill={c('#0a1529', '#4a3843')} />
          {RUMAH.map(([x, dasar, l, t], i) => (
            <Rumah
              key={i}
              x={x}
              dasar={dasar}
              l={l}
              t={t}
              warna={i < 4 ? c('#0b1730', '#53404b') : c('#081124', '#3d303e')}
              atap={i < 4 ? c('#091228', '#45343f') : c('#060d1d', '#2f2633')}
            />
          ))}
          {JENDELA.map(([x, y], i) => {
            // Setelah "akui salahmu", rumah lain ikut menyala satu per satu.
            const m = KATA.akui + ((i * 5) % JENDELA.length) * 8;
            return <Kaca key={i} x={x} y={y} nyala={jalan(f, [m, m + 10], [0, 1])} />;
          })}
          <rect x={-600} y={1700} width={2300} height={900} fill={c('#050b19', '#2a2230')} />
          <Rumah x={270} dasar={1760} l={300} t={240} warna={c('#070e1f', '#33293a')} atap={c('#040914', '#251e2b')} />
          <Kaca x={390} y={1560 - 16} s={1.5} nyala={kedip} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
