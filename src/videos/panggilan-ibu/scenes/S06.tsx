import {AbsoluteFill, Easing, random, useCurrentFrame} from 'remotion';
import {Teks, jalan} from '../../../bersama/gaya';
import {ADEGAN, NARASI, relatif} from '../timeline';

const r = relatif('S06');
const akhir = r(ADEGAN.S06.sampai);

/** Satu-satunya jendela yang menyala, lalu padam. */
export const S06: React.FC = () => {
  const f = useCurrentFrame();
  const lampu = jalan(f, [58, 84], [1, 0], Easing.in(Easing.quad));
  const z = jalan(f, [0, akhir], [1.12, 1], Easing.linear);
  return (
    <AbsoluteFill style={{background: '#04060c'}}>
      <svg width={1080} height={1920} style={{opacity: jalan(f, [0, 14], [0, 1])}}>
        <defs>
          <linearGradient id="rm-langit" x1={0} y1={0} x2={0} y2={1}>
            <stop offset="0" stopColor="#060b19" />
            <stop offset="1" stopColor="#1a2947" />
          </linearGradient>
          <radialGradient id="rm-lampu">
            <stop offset="0" stopColor="#ffc766" stopOpacity={0.6} />
            <stop offset="1" stopColor="#ffb84d" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#rm-langit)" />
        {Array.from({length: 70}, (_, i) => (
          <circle key={i} cx={random(`s${i}`) * 1080} cy={random(`t${i}`) * 1100} r={1 + random(`u${i}`) * 2} fill="#dfe8ff" opacity={0.2 + 0.4 * Math.abs(Math.sin(f / 30 + i))} />
        ))}
        <g transform={`translate(540 1450) scale(${z}) translate(-540 -1450)`}>
          <path d="M-100 1560 Q300 1480 560 1530 Q850 1580 1200 1500 V2100 H-100Z" fill="#070d1b" />
          <rect x={310} y={1290} width={460} height={290} fill="#0c1529" />
          <path d="M250 1300 L390 1130 H690 L830 1300Z" fill="#080f1f" />
          <rect x={600} y={1390} width={100} height={190} fill="#060b17" />
          <circle cx={440} cy={1430} r={260} fill="url(#rm-lampu)" opacity={lampu} />
          <rect x={380} y={1370} width={120} height={120} rx={5} fill="#060b17" />
          <rect x={380} y={1370} width={120} height={120} rx={5} fill="#ffcf7a" opacity={lampu} />
          <path d="M440 1370V1490M380 1430H500" stroke="#2c1d14" strokeWidth={7} />
          <path d="M884 1580 Q880 1400 890 1230" stroke="#080f1f" strokeWidth={16} fill="none" />
          {[-150, -115, -70, -30, 10, 50].map((a) => (
            <path key={a} d="M0 0 Q80 -46 170 26 Q80 -10 0 0Z" fill="#080f1f" transform={`translate(890 1232) rotate(${a + Math.sin(f / 40) * 3})`} />
          ))}
        </g>
      </svg>
      <Teks mulai={r(NARASI.n7)} selesai={akhir} atas={400} ukuran={104}>“Nak, ibumu sudah berpulang tadi malam.”</Teks>
    </AbsoluteFill>
  );
};
