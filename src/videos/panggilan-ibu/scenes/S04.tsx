import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {Teks, jalan} from '../../../bersama/gaya';
import {getar} from '../Ponsel';
import {ADEGAN, KATA, NARASI, relatif} from '../timeline';

const r = relatif('S04');
const akhir = r(ADEGAN.S04.sampai);
const LETUS: [number, number, number, string][] = [
  [527, 330, 760, '#ffd27a'], [541, 760, 640, '#ff8f8a'], [556, 540, 900, '#8fd3ff'], [572, 250, 620, '#c9a5ff'],
  [585, 820, 860, '#ffd27a'], [601, 480, 660, '#9df0c0'], [618, 700, 780, '#ff8f8a'], [634, 320, 860, '#8fd3ff'],
];

export const S04: React.FC = () => {
  const f = useCurrentFrame();
  const abs = f + ADEGAN.S04.dari;
  const bergetar = abs < KATA.berhenti;
  const g = bergetar ? getar(abs) : 0;
  const nyala = bergetar ? 0.45 + Math.abs(g) * 0.55 : jalan(abs, [KATA.berhenti, KATA.berhenti + 10], [0.45, 0]);
  return (
    <AbsoluteFill style={{background: '#060a14'}}>
      <svg width={1080} height={1920}>
        <defs>
          <linearGradient id="kt-langit" x1={0} y1={0} x2={0} y2={1}>
            <stop offset="0" stopColor="#0a1128" />
            <stop offset="1" stopColor="#34416e" />
          </linearGradient>
          <radialGradient id="kt-hp">
            <stop offset="0" stopColor="#8db8ff" stopOpacity={0.75} />
            <stop offset="1" stopColor="#8db8ff" stopOpacity={0} />
          </radialGradient>
          <clipPath id="kt-jendela"><rect x={60} y={0} width={960} height={1420} /></clipPath>
          {LETUS.map(([, , , w], i) => (
            <radialGradient key={i} id={`kt-kilau${i}`}>
              <stop offset="0" stopColor={w} stopOpacity={0.45} />
              <stop offset="1" stopColor={w} stopOpacity={0} />
            </radialGradient>
          ))}
        </defs>
        <g clipPath="url(#kt-jendela)">
          <rect x={60} y={-20} width={960} height={1440} fill="url(#kt-langit)" />
          {LETUS.map(([t, x, y, w], i) => {
            const u = abs - t;
            if (u < -14 || u > 48) return null;
            if (u < 0) return <circle key={i} cx={x} cy={interpolate(u, [-14, 0], [1250, y])} r={5} fill={w} />;
            const jauh = jalan(u, [0, 34], [0, 1], Easing.out(Easing.cubic));
            const pudar = jalan(u, [16, 48], [1, 0]);
            return (
              <g key={i} opacity={pudar}>
                <circle cx={x} cy={y} r={460} fill={`url(#kt-kilau${i})`} opacity={jalan(u, [0, 24], [1, 0])} />
                {Array.from({length: 42}, (_, k) => {
                  const a = (k / 42) * Math.PI * 2;
                  const R = (110 + random(`${i}-${k}`) * 130) * jauh;
                  const jatuh = u * u * 0.045;
                  return <line key={k} x1={x + Math.cos(a) * R * 0.82} y1={y + Math.sin(a) * R * 0.82 + jatuh * 0.8} x2={x + Math.cos(a) * R} y2={y + Math.sin(a) * R + jatuh} stroke={w} strokeWidth={5} strokeLinecap="round" />;
                })}
              </g>
            );
          })}
          {Array.from({length: 12}, (_, i) => {
            const h = 130 + random(`g${i}`) * 260;
            return (
              <g key={i}>
                <rect x={60 + i * 80} y={1420 - h} width={82} height={h} fill={i % 2 ? '#101934' : '#0c142b'} />
                {Array.from({length: 8}, (_, k) =>
                  random(`j${i}${k}`) > 0.45 && 60 + k * 32 < h ? (
                    <rect key={k} x={78 + i * 80 + (k % 2) * 28} y={1420 - h + 24 + k * 30} width={14} height={17} fill="#ffd38a" opacity={0.65} />
                  ) : null,
                )}
              </g>
            );
          })}
        </g>
        <path d="M60 0V1420H1020V0" fill="none" stroke="#1a2236" strokeWidth={26} />
        <rect x={0} y={1420} width={1080} height={46} fill="#26304a" />
        <rect x={0} y={1466} width={1080} height={460} fill="#0b1120" />
        <g transform={`translate(${540 + g * 8} 1408) rotate(${g * 0.7})`}>
          <ellipse cx={0} cy={14} rx={360} ry={70} fill="url(#kt-hp)" opacity={nyala} />
          <rect x={-210} y={-14} width={420} height={28} rx={13} fill="#05070c" stroke="#465066" strokeWidth={3} />
          <rect x={-190} y={14} width={380} height={5} fill="#a9c9ff" opacity={nyala} />
        </g>
      </svg>
      <Teks mulai={r(NARASI.n5)} selesai={r(KATA.ponselItu)} atas={300} ukuran={150}>00:00</Teks>
      <Teks mulai={r(KATA.ponselItu)} selesai={akhir} atas={270} ukuran={96}>Dan ponsel itu,</Teks>
      <Teks mulai={r(KATA.berhenti)} selesai={akhir} atas={395} ukuran={96}>berhenti bergetar.</Teks>
    </AbsoluteFill>
  );
};
