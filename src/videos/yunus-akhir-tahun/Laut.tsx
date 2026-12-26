import {AbsoluteFill, Easing, random, useCurrentFrame} from 'remotion';
import {ADEGAN, KATA} from './timeline';
import {jalan} from '../../bersama/gaya';

const L = 1080;
const PERMUKAAN = 1180;
const DASAR = 5200;

const ombak = (y: number, amp: number, panjang: number, fase: number) => {
  let d = `M0 ${DASAR} L0 ${y}`;
  for (let x = 0; x <= L; x += 20) {
    const h =
      Math.sin((x / panjang) * Math.PI * 2 + fase) * amp +
      Math.sin((x / panjang) * Math.PI * 4.6 + fase * 1.7) * amp * 0.35;
    d += ` L${x} ${(y + h).toFixed(1)}`;
  }
  return `${d} L${L} ${DASAR} Z`;
};

const Kapal: React.FC = () => (
  <g>
    <path d="M-150 0 Q-130 62 -80 70 L88 70 Q142 58 172 -14 Q90 14 0 12 Q-90 12 -150 0Z" fill="#1d120d" />
    <path d="M-146 8 Q0 34 164 -2" stroke="#6b4527" strokeWidth={5} fill="none" />
    <path d="M-8 14 L-2 -250" stroke="#1d120d" strokeWidth={9} />
    <path d="M-86 -62 L74 -292" stroke="#1d120d" strokeWidth={6} />
    <path d="M-82 -60 L72 -286 Q112 -130 128 -34 Q20 -22 -82 -60Z" fill="#d9c39a" />
    <path d="M-82 -60 L72 -286 Q50 -140 34 -32 Q-30 -40 -82 -60Z" fill="#b89c70" />
    <circle cx={-112} cy={-22} r={8} fill="#ffd98a" />
    <circle cx={-112} cy={-22} r={34} fill="#ffb84d" opacity={0.22} />
  </g>
);

export const Ikan: React.FC<{ekor: number}> = ({ekor}) => (
  <g>
    <g transform={`rotate(${ekor} -330 0)`}>
      <path d="M-300 -50 Q-450 -24 -520 -8 Q-590 -110 -668 -128 Q-650 -50 -590 6 Q-650 60 -662 128 Q-580 104 -516 22 Q-430 40 -300 62Z" fill="#04141c" />
    </g>
    <path d="M-340 -54 Q-120 -190 180 -176 Q420 -164 470 -40 Q486 10 452 44 Q250 60 150 78 Q250 98 420 82 Q360 156 150 164 Q-120 160 -340 62Z" fill="#04141c" />
    <path d="M-330 -56 Q-110 -186 180 -172 Q410 -160 462 -44" stroke="#2f7384" strokeWidth={5} fill="none" opacity={0.75} />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${330 - i * 26} ${104 + i * 11} Q180 ${120 + i * 12} ${-10 - i * 40} ${108 + i * 9}`} stroke="#1c4d5a" strokeWidth={3} fill="none" />
    ))}
    <path d="M40 110 Q-10 240 -120 262 Q-90 180 -50 104Z" fill="#061a23" />
    <circle cx={218} cy={22} r={9} fill="#9fd0d4" />
  </g>
);

/** Satu dunia utuh (langit, permukaan, dasar laut); hanya kameranya yang bergerak. */
export const Laut: React.FC<{fajar?: boolean}> = ({fajar = false}) => {
  // Selalu dipakai di luar <Sequence>, jadi frame di sini absolut.
  const f = useCurrentFrame();
  const kamera = fajar
    ? jalan(f, [ADEGAN.S06.dari, KATA.demikianlah], [2900, 0], Easing.inOut(Easing.quad))
    : jalan(f, [KATA.ikan - 12, 306], [0, 2500]);
  const w = fajar
    ? {
        langit: ['#12304a', '#3f6276', '#d99a6c', '#f8d59a'],
        air: ['#3d7d86', '#1a5563', '#0a2f3c', '#04141c'],
      }
    : {
        langit: ['#070d1e', '#0d1a33', '#1b3355', '#33567a'],
        air: ['#15415a', '#0c3245', '#072231', '#030c13'],
      };
  const id = fajar ? 'fj' : 'ml';
  const tenang = fajar ? 0.55 : 1;
  const tenggelam = jalan(f, [24, 126], [0, 520], Easing.in(Easing.quad));
  const matahari = jalan(f, [ADEGAN.S06.dari + 90, ADEGAN.S07.sampai], [150, -110], Easing.out(Easing.quad));
  // Sinar dan gelembung hanya terlihat setelah kamera masuk ke air.
  const bawahAir = jalan(kamera, [1540, 2050], [0, 1]);
  const dekat = jalan(f, [268, 322], [0, 1], Easing.in(Easing.cubic));

  return (
    <AbsoluteFill style={{backgroundColor: w.air[3]}}>
      <svg width={L} height={1920} viewBox={`0 ${kamera} ${L} 1920`}>
        <defs>
          <linearGradient id={`${id}-langit`} x1={0} y1={0} x2={0} y2={1}>
            {w.langit.map((c, i) => (
              <stop key={c} offset={[0, 0.45, 0.85, 1][i]} stopColor={c} />
            ))}
          </linearGradient>
          <linearGradient id={`${id}-air`} gradientUnits="userSpaceOnUse" x1={0} y1={PERMUKAAN} x2={0} y2={4300}>
            {w.air.map((c, i) => (
              <stop key={c} offset={[0, 0.22, 0.6, 1][i]} stopColor={c} />
            ))}
          </linearGradient>
          <radialGradient id={`${id}-cahaya`}>
            <stop offset="0" stopColor={fajar ? '#fff0c4' : '#dfeaff'} stopOpacity={fajar ? 0.95 : 0.5} />
            <stop offset="0.35" stopColor={fajar ? '#ffc873' : '#9fbbe6'} stopOpacity={fajar ? 0.45 : 0.16} />
            <stop offset="1" stopColor={fajar ? '#ffb15c' : '#9fbbe6'} stopOpacity={0} />
          </radialGradient>
          <linearGradient id={`${id}-sinar`} x1={0} y1={0} x2={0} y2={1}>
            <stop offset="0" stopColor={fajar ? '#ffe2a6' : '#9cc6dc'} stopOpacity={fajar ? 0.4 : 0.16} />
            <stop offset="1" stopColor="#9cc6dc" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="angka" x1={0} y1={0} x2={0} y2={1}>
            <stop offset="0" stopColor="#f6ead2" />
            <stop offset="1" stopColor="#d8a95a" />
          </linearGradient>
          <mask id="sabit">
            <circle cx={820} cy={300} r={74} fill="#fff" />
            <circle cx={852} cy={280} r={66} fill="#000" />
          </mask>
        </defs>

        <rect x={0} y={0} width={L} height={PERMUKAAN + 60} fill={`url(#${id}-langit)`} />

        {!fajar &&
          Array.from({length: 90}, (_, i) => (
            <circle
              key={i}
              cx={random(`x${i}`) * L}
              cy={random(`y${i}`) * 960}
              r={0.8 + random(`r${i}`) * 2}
              fill="#e8f0ff"
              opacity={0.25 + 0.55 * Math.abs(Math.sin(f / 28 + i))}
            />
          ))}

        {fajar ? (
          <>
            <circle cx={540} cy={PERMUKAAN + matahari} r={760} fill={`url(#${id}-cahaya)`} />
            <circle cx={540} cy={PERMUKAAN + matahari} r={120} fill="#fff3d0" />
          </>
        ) : (
          <>
            <circle cx={805} cy={308} r={330} fill={`url(#${id}-cahaya)`} />
            <circle cx={820} cy={300} r={74} fill="#f4ecd8" mask="url(#sabit)" />
          </>
        )}

        <path d={ombak(PERMUKAAN - 10, 9 * tenang, 620, f / 26)} fill={w.air[0]} opacity={0.75} />

        {!fajar && f < 129 && (
          <text
            x={540}
            y={PERMUKAAN + 44 + tenggelam}
            textAnchor="middle"
            fontFamily="Poppins"
            fontWeight={600}
            fontSize={410}
            letterSpacing={-14}
            fill="url(#angka)"
            transform={`rotate(${jalan(f, [24, 126], [0, -7])} 540 ${PERMUKAAN})`}
          >
            2026
          </text>
        )}

        {!fajar && f > 118 && (
          <g
            transform={`translate(${jalan(f, [122, 290], [-190, 640], Easing.out(Easing.quad))} ${
              PERMUKAAN - 32 + Math.sin(f / 13) * 11
            }) rotate(${Math.sin(f / 17) * 5}) scale(1.2)`}
          >
            <Kapal />
          </g>
        )}

        <path d={ombak(PERMUKAAN + 44, 17 * tenang, 780, -f / 21)} fill={`url(#${id}-air)`} />
        <path d={ombak(PERMUKAAN + 150, 24 * tenang, 980, f / 18)} fill={w.air[1]} opacity={0.32} />
        <path d={ombak(PERMUKAAN + 310, 28 * tenang, 1240, -f / 16)} fill={w.air[2]} opacity={0.3} />

        {fajar &&
          Array.from({length: 16}, (_, i) => (
            <rect
              key={i}
              x={540 - (40 + random(`p${i}`) * (90 + i * 13)) + Math.sin(f / 15 + i * 2) * 16}
              y={PERMUKAAN + 78 + i * 36}
              width={2 * (40 + random(`p${i}`) * (90 + i * 13))}
              height={5}
              rx={2.5}
              fill="#ffe3a8"
              opacity={0.55 - i * 0.03}
            />
          ))}

        <g opacity={bawahAir}>
        {[130, 330, 520, 760, 960].map((x, i) => (
          <polygon
            key={x}
            points={`${x},1560 ${x + 80},1560 ${x + 230 + Math.sin(f / 34 + i) * 50},4000 ${x - 170 + Math.sin(f / 34 + i) * 50},4000`}
            fill={`url(#${id}-sinar)`}
            opacity={0.5 + 0.4 * Math.sin(f / 24 + i * 2)}
          />
        ))}

        {Array.from({length: 80}, (_, i) => {
          const rentang = 3000;
          const y = 1700 + ((random(`by${i}`) * rentang - f * (3 + random(`v${i}`) * 7)) % rentang + rentang) % rentang;
          return (
            <circle
              key={i}
              cx={random(`bx${i}`) * L + Math.sin(f / 14 + i) * 12}
              cy={y}
              r={2 + random(`br${i}`) * 9}
              fill="#bfe4e6"
              fillOpacity={0.12}
              stroke="#cdeef0"
              strokeOpacity={0.4}
              strokeWidth={1.5}
            />
          );
        })}

        </g>

        {!fajar && f > 249 && (
          <g
            transform={`translate(${jalan(f, [249, 322], [-420, 540], Easing.out(Easing.quad))} ${
              kamera + jalan(f, [249, 322], [1330, 940])
            }) rotate(${jalan(f, [249, 322], [-14, 0])}) scale(${0.95 + dekat * 11})`}
          >
            <Ikan ekor={Math.sin(f / 6) * 12} />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
