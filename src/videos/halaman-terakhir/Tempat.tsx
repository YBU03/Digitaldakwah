import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';

export type Halaman = {tgl: number; hari: string; bulan: string; tulisan?: string};

/** Kalender kecil di dinding dapur, pusatnya di (270, 1040). */
export const KalenderDinding: React.FC<{h: Halaman; x?: number; y?: number; s?: number}> = ({h, x = 270, y = 1040, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} textAnchor="middle">
    <rect x={-74} y={-98} width={156} height={206} rx={6} fill="#000" opacity={0.18} />
    <rect x={-78} y={-104} width={156} height={206} rx={6} fill="#fffaf0" /><rect x={-78} y={-104} width={156} height={36} rx={6} fill="#b8432f" />
    <text y={-79} fontFamily="Poppins" fontWeight={600} fontSize={h.bulan.length > 13 ? 16 : 20} fill="#fff">{h.bulan}</text>
    <text y={14} fontFamily="Fraunces" fontWeight={600} fontSize={84} fill={h.hari === 'Minggu' ? '#b8432f' : '#2b2b33'}>{h.tgl}</text>
    {h.tulisan && <path d="M-54 46q18-10 34 0t34 0 34 0M-54 68q18-10 34 0t30 0" stroke="#34559a" strokeWidth={3.4} fill="none" strokeLinecap="round" />}
  </g>
);

const Kembang: React.FC<{x: number; y: number; r: number; mulai: number; warna: string}> = ({x, y, r, mulai, warna}) => {
  const f = useCurrentFrame();
  const t = (((f - mulai) % 84) + 84) % 84;
  const naik = Math.min(1, t / 20);
  const p = jalan(t, [20, 52], [0, 1]);
  const pudar = jalan(t, [40, 76], [1, 0]);
  return (
    <g>
      {t < 20 && <path d={`M${x} ${y + (1 - naik) * 420}v60`} stroke={warna} strokeWidth={5} strokeLinecap="round" opacity={0.8} />}
      {t >= 20 && Array.from({length: 18}, (_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const q = r * p * (i % 2 ? 1 : 0.68);
        return <path key={i} d={`M${x + Math.cos(a) * q * 0.72} ${y + Math.sin(a) * q * 0.72 + p * 14}L${x + Math.cos(a) * q} ${y + Math.sin(a) * q + p * 20}`} stroke={i % 3 ? warna : '#fff6d8'} strokeWidth={9} strokeLinecap="round" opacity={pudar} />;
      })}
    </g>
  );
};
export const KembangApi: React.FC<{skala?: number; mundur?: number}> = ({skala = 1, mundur = 0}) => (
  <g transform={`scale(${skala})`}>
    <Kembang x={180} y={210} r={190} mulai={mundur} warna="#ffcf6b" /><Kembang x={860} y={130} r={220} mulai={26 + mundur} warna="#ff9a8a" /><Kembang x={520} y={-20} r={240} mulai={50 + mundur} warna="#8fd8ff" /><Kembang x={1010} y={420} r={130} mulai={66 + mundur} warna="#b7f0b0" />
  </g>
);

type Suasana = 'pagi' | 'sepi' | 'malam';
/** Dapur. Kalender di dinding kiri, jendela di kanan, lantai mulai y=1400. */
export const Dapur: React.FC<{suasana: Suasana; h: Halaman; kembang?: boolean; kursiKosong?: boolean}> = ({suasana, h, kembang, kursiKosong}) => {
  const id = `dp-${suasana}`;
  const c = {pagi: ['#f3dfb6', '#f8edd2', '#a8d4e0', '#c28a57'], sepi: ['#8d9299', '#a9adb0', '#a9b4bb', '#7a6b60'], malam: ['#6d5a5c', '#93766a', '#1d2850', '#6d4a38']}[suasana];
  return (
    <g>
      <defs>
        <linearGradient id={id} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>
        <linearGradient id={`${id}-s`} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#fff3c4" stopOpacity={0.6} /><stop offset="1" stopColor="#fff3c4" stopOpacity={0} /></linearGradient>
        <radialGradient id={`${id}-l`}><stop offset="0" stopColor="#ffdc97" stopOpacity={0.62} /><stop offset="1" stopColor="#ffdc97" stopOpacity={0} /></radialGradient>
        <clipPath id={`${id}-j`}><rect x={652} y={632} width={296} height={336} /></clipPath>
      </defs>
      <rect x={-600} y={-400} width={2300} height={1820} fill={`url(#${id})`} />
      {/* Ubin dinding bawah */}
      <g opacity={suasana === 'pagi' ? 0.9 : 0.55}><rect x={-600} y={1160} width={2300} height={240} fill="#dfeae2" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${-600 + i * 96} 1160V1400`} stroke="#a9c2b4" strokeWidth={4} />)}<path d="M-600 1160H1700M-600 1240H1700M-600 1320H1700" stroke="#a9c2b4" strokeWidth={4} /></g>
      {/* Jendela */}
      <rect x={630} y={610} width={340} height={380} rx={8} fill="#7a5233" /><rect x={652} y={632} width={296} height={336} fill={c[2]} />
      <g clipPath={`url(#${id}-j)`}>
        {suasana === 'malam' ? <>{Array.from({length: 12}, (_, i) => <circle key={i} cx={660 + random(`bt${i}`) * 280} cy={640 + random(`by${i}`) * 200} r={2} fill="#fff" opacity={0.6} />)}{kembang && <g transform="translate(610 690) scale(.36)"><KembangApi /></g>}<path d="M640 968v-60h50v-34h60v50h70v-70h54v84h60v-40h40v70Z" fill="#10172f" /></> : <><circle cx={700} cy={930} r={80} fill={suasana === 'pagi' ? '#6fa36d' : '#7d8a80'} /><circle cx={890} cy={950} r={96} fill={suasana === 'pagi' ? '#5a9060' : '#6c7a70'} /></>}
      </g>
      <path d="M800 632V968M652 790H948" stroke="#7a5233" strokeWidth={12} />
      <path d="M622 600Q690 700 640 990H610V600Z M978 600Q910 700 960 990H990V600Z" fill={suasana === 'sepi' ? '#a7a29a' : '#e8b89a'} />
      {suasana === 'pagi' && <path d="M652 632H948L560 1800H-60Z" fill={`url(#${id}-s)`} />}
      {/* Rak */}
      <rect x={60} y={720} width={420} height={18} fill="#7a5233" />
      {[[90, '#c1573b', 70], [170, '#3f8f8a', 90], [255, '#d9a441', 62], [335, '#8d7bb0', 84], [410, '#5d9a63', 58]].map(([x, w, t]) => <g key={x as number}><rect x={x as number} y={720 - (t as number)} width={56} height={t as number} rx={8} fill={w as string} opacity={suasana === 'sepi' ? 0.55 : 1} /><rect x={(x as number) + 6} y={712 - (t as number)} width={44} height={12} rx={4} fill="#fff6df" opacity={0.8} /></g>)}
      {suasana === 'malam' && <circle cx={440} cy={900} r={760} fill={`url(#${id}-l)`} />}
      <KalenderDinding h={h} />
      {/* Lantai */}
      <rect x={-600} y={1400} width={2300} height={1200} fill={c[3]} /><path d="M-600 1402H1700" stroke="#000" strokeOpacity={0.3} strokeWidth={12} />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M-600 ${1440 + i * i * 12 + i * 28}H1700`} stroke="#000" strokeOpacity={0.14} strokeWidth={5} />)}
      {/* Meja dan kursi */}
      {kursiKosong && <g fill="#6a4329"><rect x={560} y={1140} width={22} height={390} /><rect x={712} y={1140} width={22} height={390} /><rect x={560} y={1150} width={174} height={26} /><rect x={560} y={1210} width={174} height={20} /><rect x={550} y={1330} width={196} height={26} rx={6} fill="#7a5033" /><path d="M590 1160q56 26 112 0l14 150q-70 30-140 0Z" fill="#d3e2d8" opacity={0.95} /><path d="M640 1172q-10 70 6 144" stroke="#a9bfb0" strokeWidth={5} fill="none" /></g>}
    </g>
  );
};

/** Halaman kalender satu layar penuh. tulis: 0-1 huruf yang sudah muncul; sobek: 0-1 lembar depan terlepas. */
export const KalenderDekat: React.FC<{h: Halaman; berikut?: Halaman; tulis?: number; sobek?: number; gelap?: boolean; besar?: boolean; turun?: number}> = ({h, berikut, tulis = 1, sobek = 0, gelap, besar, turun = 0}) => {
  const f = useCurrentFrame();
  const lembar = (x: Halaman, t: number) => (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(170deg,#fffdf6,#f6ecd6)', borderRadius: 18, boxShadow: '0 14px 40px rgba(0,0,0,.35)', textAlign: 'center', overflow: 'hidden'}}>
      <div style={{background: '#b8432f', color: '#fff', fontFamily: 'Poppins', fontWeight: 600, fontSize: 54, padding: '18px 0', letterSpacing: 2}}>{x.bulan}</div>
      <div style={{fontFamily: 'Fraunces', fontWeight: 600, fontSize: 300, lineHeight: 1.12, color: x.hari === 'Minggu' ? '#b8432f' : '#2b2b33'}}>{x.tgl}</div>
      <div style={{fontFamily: 'Poppins', fontSize: 40, color: '#7c7468', marginTop: -8}}>{x.hari}</div>
      <div style={{margin: '30px 44px 0', borderTop: '3px dashed #dccfb2', paddingTop: 26, fontFamily: 'Great Vibes', fontSize: 76, lineHeight: 1.16, color: '#2f4f95', transform: 'rotate(-1.6deg)', textWrap: 'balance'}}>
        <span>{(x.tulisan ?? '').slice(0, Math.ceil((x.tulisan ?? '').length * t))}</span><span style={{opacity: 0}}>{(x.tulisan ?? '').slice(Math.ceil((x.tulisan ?? '').length * t))}</span>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{background: gelap ? 'radial-gradient(circle at 50% 38%,#a47a58,#4a3530 75%)' : 'radial-gradient(circle at 50% 38%,#f8e6bd,#c79f6c 85%)'}}>
      <div style={{position: 'absolute', left: 160, top: 270, width: 760, height: 1020, transform: `translateY(${turun * 90}px) scale(${(besar ? 1.06 : 1) - turun * 0.2 + Math.sin(f / 50) * 0.006}) rotate(${Math.sin(f / 60) * 0.4}deg)`}}>
        <div style={{position: 'absolute', left: 14, right: 14, top: 26, bottom: -18, background: '#e2d3b2', borderRadius: 18}} />
        {berikut && lembar(berikut, 0)}
        {sobek < 1 && <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 0', transform: `translate(${sobek * 260}px, ${sobek * sobek * 1500}px) rotate(${sobek * 24}deg)`, opacity: 1 - sobek * 0.3}}>{lembar(h, tulis)}</div>}
        <div style={{position: 'absolute', left: -10, right: -10, top: -26, height: 40, borderRadius: 12, background: '#6a4329'}} />
      </div>
    </AbsoluteFill>
  );
};

export const MejaTulis: React.FC = () => (
  <g>
    <defs><radialGradient id="mt-l"><stop offset="0" stopColor="#ffdc97" stopOpacity={0.55} /><stop offset="1" stopColor="#ffdc97" stopOpacity={0} /></radialGradient></defs>
    <circle cx={860} cy={1200} r={520} fill="url(#mt-l)" />
    <rect x={60} y={1330} width={960} height={40} rx={6} fill="#8f5d3b" /><rect x={90} y={1368} width={900} height={500} fill="#6a4329" />
    <path d="M860 1330v-120" stroke="#3a241a" strokeWidth={12} /><path d="M790 1220q70-110 140 0Z" fill="#d9a441" /><rect x={818} y={1316} width={84} height={16} rx={6} fill="#3a241a" />
    <g transform="translate(540 1316) skewX(-14)"><rect x={-120} y={-14} width={240} height={30} rx={4} fill="#e2d3b2" /><rect x={-120} y={-24} width={240} height={26} rx={4} fill="#fffaf0" /><rect x={-120} y={-24} width={240} height={7} fill="#b8432f" /></g>
    <g transform="translate(250 1300)"><rect x={-22} y={-40} width={44} height={70} rx={8} fill="#e8f0ee" /><rect x={-22} y={-10} width={44} height={22} fill="#c1573b" /><rect x={-16} y={-54} width={32} height={18} rx={4} fill="#c1573b" /></g>
  </g>
);

export const Bangku: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`}><rect x={-62} y={-4} width={124} height={20} rx={5} fill="#8f5d3b" /><path d="M-46 14L-54 104M46 14L54 104" stroke="#6a4329" strokeWidth={14} /></g>;
