import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {Teks, WARNA, jalan} from '../../../bersama/gaya';
import {ADEGAN, KATA, NARASI, relatif} from '../timeline';

const r = relatif('S07');
const akhir = r(ADEGAN.S07.sampai);

const Kursi: React.FC<{x: number; arah: 1 | -1}> = ({x, arah}) => (
  <g transform={`translate(${x} 0) scale(${arah} 1)`} fill="#3a2119">
    <rect x={-78} y={1140} width={20} height={520} rx={6} />
    <rect x={-78} y={1420} width={170} height={22} rx={6} />
    <rect x={74} y={1430} width={18} height={230} rx={6} />
    <rect x={-74} y={1180} width={14} height={200} fill="#4d2e22" />
  </g>
);

const Piring: React.FC<{x: number; terang: number}> = ({x, terang}) => (
  <g transform={`translate(${x} 1310)`}>
    <ellipse cx={0} cy={-10} rx={230} ry={130} fill="url(#mj-piring)" opacity={terang} />
    <path d="M-112 0 Q-86 28 -40 30 H40 Q86 28 112 0Z" fill="#f2ead9" />
    <ellipse cx={0} cy={0} rx={112} ry={14} fill="#fffaf0" />
    <path d="M-64 0 Q-46 -46 0 -48 Q46 -46 64 0Z" fill="#fffdf6" />
    <circle cx={26} cy={-24} r={13} fill="#d98a3d" />
    <path d="M-44 -10 q14 -20 30 -4" stroke="#5f9a4e" strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);

/** Meja makan yang tetap disiapkan untuk dua orang. */
export const S07: React.FC = () => {
  const f = useCurrentFrame();
  const z = jalan(f, [0, akhir], [1, 1.12], Easing.linear);
  const ayun = Math.sin(f / 32) * 1.6;
  const ibu = jalan(f, [r(KATA.piringIbu), r(KATA.piringIbu) + 12], [0, 1]);
  const raka = jalan(f, [r(KATA.piringRaka), r(KATA.piringRaka) + 12], [0, 1]);
  return (
    <AbsoluteFill style={{background: '#140c0b'}}>
      <svg width={1080} height={1920} style={{opacity: jalan(f, [0, 16], [0, 1])}}>
        <defs>
          <radialGradient id="mj-dinding" cx="0.5" cy="0.6" r="0.62">
            <stop offset="0" stopColor="#8a5536" />
            <stop offset="0.6" stopColor="#40261d" />
            <stop offset="1" stopColor="#170d0c" />
          </radialGradient>
          <linearGradient id="mj-kerucut" x1={0} y1={0} x2={0} y2={1}>
            <stop offset="0" stopColor="#ffe2a0" stopOpacity={0.55} />
            <stop offset="1" stopColor="#ffd07a" stopOpacity={0.04} />
          </linearGradient>
          <radialGradient id="mj-piring">
            <stop offset="0" stopColor="#ffe0a0" stopOpacity={0.6} />
            <stop offset="1" stopColor="#ffe0a0" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#mj-dinding)" />
        <g transform={`translate(540 1300) scale(${z}) translate(-540 -1300)`}>
          <rect x={-200} y={1650} width={1500} height={500} fill="#1c100d" />
          <g transform={`rotate(${ayun} 540 0)`}>
            <path d="M540 -100V800" stroke="#1a0f0c" strokeWidth={7} />
            <polygon points="470,880 610,880 960,1330 120,1330" fill="url(#mj-kerucut)" />
            <path d="M430 884 Q446 800 540 796 Q634 800 650 884Z" fill="#24140f" />
            <ellipse cx={540} cy={884} rx={52} ry={20} fill="#fff1c4" />
          </g>
          <Kursi x={170} arah={1} />
          <Kursi x={910} arah={-1} />
          <Piring x={350} terang={ibu} />
          <Piring x={730} terang={raka} />
          <path d="M512 1340 L504 1236 H576 L568 1340Z" fill="#cfe3e4" opacity={0.45} />
          <rect x={170} y={1338} width={740} height={30} rx={8} fill="#7a4a30" />
          <rect x={240} y={1368} width={26} height={290} fill="#5a3423" />
          <rect x={814} y={1368} width={26} height={290} fill="#5a3423" />
        </g>
      </svg>
      <Teks mulai={r(NARASI.n8)} selesai={r(KATA.piringIbu)} atas={330} ukuran={96}>Di meja makan, masih ada dua piring.</Teks>
      <Teks mulai={r(KATA.piringIbu)} selesai={akhir} atas={340} ukuran={104}>Satu untuk Ibu.</Teks>
      <Teks mulai={r(KATA.piringRaka)} selesai={akhir} atas={480} ukuran={104} warna={WARNA.emas}>Satu untuk Raka.</Teks>
    </AbsoluteFill>
  );
};
