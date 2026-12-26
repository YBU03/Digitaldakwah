import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';
import {KUSUT, UBIN, keJalur, sepanjang} from './pola';
import {DURASI, W} from './timeline';

const R = 440;
const KAIN = '#12403a';
const BENANG = ['#e9b44c', '#f3e6c8', '#d9694a', '#5fa8a0', '#e58f6b'];
const EMAS = '#efc05a';

const Benang: React.FC<{d: string; warna: string; tebal?: number; muncul?: number; pilin?: number}> = ({d, warna, tebal = 8, muncul = 1, pilin = 1}) => {
  if (muncul <= 0) return null;
  const garis = {d, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const potong = muncul < 1 ? {pathLength: 1, strokeDasharray: `${muncul} 2`} : {};
  return (
    <g>
      <path {...garis} {...potong} stroke="#051a17" strokeOpacity={0.45} strokeWidth={tebal + 2} transform="translate(3 5)" />
      <path {...garis} {...potong} stroke={warna} strokeWidth={tebal} />
      {/* Pilinan benang. */}
      {muncul >= 1 && <path {...garis} stroke="#fff" strokeOpacity={0.32 * pilin} strokeWidth={tebal * 0.5} strokeDasharray={`${tebal * 0.3} ${tebal * 0.75}`} />}
    </g>
  );
};

const Pemidangan: React.FC<{id: string; children: React.ReactNode}> = ({id, children}) => (
  <svg width={1080} height={1080} viewBox="-540 -540 1080 1080" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
    <defs>
      <clipPath id={`${id}-klip`}><circle r={R - 14} /></clipPath>
      <pattern id={`${id}-tenun`} width={8} height={8} patternUnits="userSpaceOnUse">
        <rect width={8} height={8} fill={KAIN} />
        <path d="M0 2H4M4 6H8" stroke="#1d574f" strokeWidth={2} />
        <path d="M2 4V8M6 0V4" stroke="#0c322d" strokeWidth={2} />
      </pattern>
      <linearGradient id={`${id}-kayu`} x1={0} y1={0} x2={1} y2={1}>
        <stop offset="0" stopColor="#e8bd84" />
        <stop offset="0.5" stopColor="#bf8650" />
        <stop offset="1" stopColor="#94602f" />
      </linearGradient>
      <radialGradient id={`${id}-tepi`}>
        <stop offset="0.8" stopColor="#000" stopOpacity={0} />
        <stop offset="1" stopColor="#000" stopOpacity={0.42} />
      </radialGradient>
    </defs>
    <g clipPath={`url(#${id}-klip)`}>
      <circle r={R} fill={`url(#${id}-tenun)`} />
      {children}
      <circle r={R} fill={`url(#${id}-tepi)`} />
    </g>
    <circle r={R} fill="none" stroke={`url(#${id}-kayu)`} strokeWidth={34} />
    <circle r={R - 4} fill="none" stroke="#7d4f27" strokeOpacity={0.6} strokeWidth={3} />
    <circle r={R + 13} fill="none" stroke="#fbdcae" strokeOpacity={0.55} strokeWidth={3} />
    <rect x={-34} y={-R - 38} width={68} height={34} rx={7} fill="#c9a24a" />
    <rect x={-9} y={-R - 62} width={18} height={30} rx={5} fill="#a37d2e" />
  </svg>
);

const Belakang: React.FC = () => {
  const f = useCurrentFrame();
  const tegang = jalan(f, [96, W.putus], [0, 1]);
  const lepas = jalan(f, [W.putus, W.putus + 16], [0, 1], Easing.out(Easing.back(1.6)));
  const naik = jalan(f, [W.naik, W.naik + 62], [0, 1], Easing.out(Easing.quad));
  const pergi = jalan(f, [W.pergi, W.pergi + 50], [0, 1], Easing.in(Easing.quad));
  const ayun = Math.sin(f / 13) * 12;
  const kendur = 60 * (1 - tegang);
  return (
    <Pemidangan id="blk">
      {KUSUT.map(({d, warna}, i) => {
        const mulai = -50 + random(`m${i}`) * 85;
        return <Benang key={i} d={d} warna={BENANG[warna]} tebal={i % 4 === 0 ? 9 : 6.5} muncul={jalan(f, [mulai, mulai + 62], [0, 1])} pilin={jalan(f, [mulai + 62, mulai + 92], [0, 1])} />;
      })}
      {KUSUT.slice(0, 16).map((_, i) => (
        <circle key={i} cx={(random(`kx${i}`) - 0.5) * 640} cy={(random(`ky${i}`) - 0.5) * 640} r={9 + random(`kr${i}`) * 5} fill={BENANG[i % 5]} stroke="#0a2a26" strokeOpacity={0.5} strokeWidth={2} />
      ))}
      {f < W.pergi + 52 && (
        <g>
          <path d="M-190 210 C-60 60 40 330 120 130 S260 -120 700 -260" fill="none" stroke="#051a17" strokeOpacity={0.45} strokeWidth={17} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={-pergi * 1.02} transform="translate(3 6)" />
          <path d="M-190 210 C-60 60 40 330 120 130 S260 -120 700 -260" fill="none" stroke="#8fc7e8" strokeWidth={15} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={-pergi * 1.02} />
        </g>
      )}
      {f < W.putus ? (
        <Benang d={`M-300 90 Q0 ${10 + kendur + (tegang > 0.7 ? Math.sin(f * 3) * 3 : 0)} 300 -70`} warna="#e2573b" tebal={15 - tegang * 5} />
      ) : (
        <>
          <Benang d={`M-300 90 Q${-150 - lepas * 10} ${50 + lepas * 70} ${-6 - lepas * 118} ${10 + lepas * 130 + ayun * 0.4}`} warna="#e2573b" tebal={14} />
          <Benang d={`M300 -70 Q${160 + lepas * 12} ${-40 + lepas * 90} ${6 + lepas * 126} ${10 + lepas * 96 - ayun * 0.4}`} warna="#e2573b" tebal={14} />
        </>
      )}
      <Benang d={`M-40 420 C-150 260 110 230 10 100 S${-70 + ayun} -20 ${26 + ayun * 2} ${-96}`} warna={EMAS} tebal={15} muncul={naik} pilin={jalan(f, [W.naik + 62, W.naik + 92], [0, 1])} />
    </Pemidangan>
  );
};

const Depan: React.FC = () => {
  const f = useCurrentFrame();
  const kilau = jalan(f, [W.selesaiBalik - 6, W.selesaiBalik + 44], [-900, 900], Easing.inOut(Easing.quad));
  const maju = interpolate(f, [W.menyulam, DURASI], [0.12, 0.9], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const belum = UBIN.find(({pusat, jenis}) => jenis === 'delapan' && pusat[0] === 0 && pusat[1] > 0 && pusat[1] < 300)!;
  const [jx, jy] = sepanjang(belum.bintang, maju);
  const tusuk = Math.sin(f / 4);
  return (
    <Pemidangan id="dpn">
      <defs>
        {[0, 1].map((i) => (
          <pattern key={i} id={`satin${i}`} width={5} height={5} patternUnits="userSpaceOnUse" patternTransform={`rotate(${i ? -45 : 45})`}>
            <path d="M0 0V5" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
            <path d="M3 0V5" stroke="#000" strokeOpacity={0.2} strokeWidth={1.5} />
          </pattern>
        ))}
        <linearGradient id="kilau" gradientUnits="userSpaceOnUse" x1={kilau - 130} y1={-130} x2={kilau + 130} y2={130}>
          <stop offset="0" stopColor="#fff8dc" stopOpacity={0} />
          <stop offset="0.5" stopColor="#fff8dc" stopOpacity={0.85} />
          <stop offset="1" stopColor="#fff8dc" stopOpacity={0} />
        </linearGradient>
      </defs>
      {UBIN.map((u, i) => {
        const d = keJalur(u.bintang);
        const inti = keJalur(u.inti);
        if (u === belum) {
          return (
            <g key={i}>
              {/* Garis kapur: pola yang sudah direncanakan, tetapi belum disulam. */}
              <path d={d} fill="none" stroke="#f3e6c8" strokeOpacity={0.55} strokeWidth={3} strokeDasharray="9 9" />
              <path d={inti} fill="none" stroke="#f3e6c8" strokeOpacity={0.4} strokeWidth={3} strokeDasharray="7 8" />
              <Benang d={d} warna={EMAS} tebal={9} muncul={maju} />
            </g>
          );
        }
        const isi = u.jenis === 'empat' ? '#d9694a' : (Math.round(u.pusat[0] / 270) + Math.round(u.pusat[1] / 270)) % 2 ? '#2f8a80' : '#b8432f';
        const isiInti = u.jenis === 'empat' ? '#f3e6c8' : EMAS;
        return (
          <g key={i}>
            <path d={d} fill="#051a17" opacity={0.4} transform="translate(4 7)" />
            <path d={d} fill={isi} />
            <path d={d} fill={`url(#satin${i % 2})`} />
            <path d={inti} fill="#051a17" opacity={0.35} transform="translate(2 4)" />
            <path d={inti} fill={isiInti} />
            <path d={inti} fill={`url(#satin${(i + 1) % 2})`} />
            <Benang d={d} warna={EMAS} tebal={9} />
            {u.jenis === 'delapan' && <circle cx={u.pusat[0]} cy={u.pusat[1]} r={15} fill="#12403a" stroke="#f3e6c8" strokeWidth={5} />}
          </g>
        );
      })}
      {UBIN.map((u, i) => u !== belum && <path key={i} d={keJalur(u.bintang)} fill="url(#kilau)" fillOpacity={0.35} stroke="url(#kilau)" strokeWidth={10} />)}
      <g transform={`translate(${jx} ${jy})`}>
        <path d={`M0 0 Q70 ${60 + tusuk * 8} 190 40 T460 130`} fill="none" stroke={EMAS} strokeWidth={6} strokeLinecap="round" />
        <g transform={`rotate(${-38 + tusuk * 7}) translate(${-6 + tusuk * 8} 0)`}>
          <path d="M0 0 L120 -5 Q136 0 120 5Z" fill="#eef1f4" stroke="#6b7680" strokeWidth={1.5} />
          <ellipse cx={116} cy={0} rx={9} ry={2} fill="#55606a" />
        </g>
      </g>
    </Pemidangan>
  );
};

const Kelos: React.FC<{x: number; y: number; warna: string; putar: number}> = ({x, y, warna, putar}) => (
  <g transform={`translate(${x} ${y}) rotate(${putar})`}>
    <ellipse cx={10} cy={98} rx={92} ry={16} fill="#5b4326" opacity={0.18} />
    <rect x={-70} y={-92} width={140} height={28} rx={9} fill="#cf9a60" />
    <rect x={-70} y={66} width={140} height={28} rx={9} fill="#b57f47" />
    <rect x={-54} y={-66} width={108} height={134} rx={10} fill={warna} />
    {Array.from({length: 12}, (_, i) => <path key={i} d={`M-54 ${-58 + i * 11} L54 ${-54 + i * 11}`} stroke="#000" strokeOpacity={0.16} strokeWidth={3} />)}
    <rect x={-40} y={-66} width={14} height={134} fill="#fff" opacity={0.16} />
  </g>
);

export const Sulaman: React.FC = () => {
  const f = useCurrentFrame();
  const mundur = jalan(f, [W.menjauh, W.terlihatUtuh], [0, 1], Easing.inOut(Easing.cubic));
  const dekat = interpolate(f, [0, W.menjauh], [2.75, 2.95], {extrapolateRight: 'clamp'});
  const akhir = jalan(f, [W.belumSelesai - 30, DURASI], [0, 0.07]);
  const skala = dekat + (1 - dekat) * mundur + akhir;
  const putar = interpolate(f, [0, W.menjauh], [-7, 3], {extrapolateRight: 'clamp'}) * (1 - mundur);
  const balik = jalan(f, [W.balik, W.selesaiBalik], [0, 180], Easing.inOut(Easing.cubic));
  const angkat = Math.sin((balik / 180) * Math.PI);
  const wajah: React.CSSProperties = {position: 'absolute', inset: 0, backfaceVisibility: 'hidden'};
  return (
    <AbsoluteFill style={{background: '#efe3cd'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <defs>
          <pattern id="meja" width={14} height={14} patternUnits="userSpaceOnUse">
            <path d="M0 3H14M0 10H14" stroke="#dccbac" strokeWidth={1.6} />
            <path d="M4 0V14M11 0V14" stroke="#f8efdf" strokeWidth={1.6} />
          </pattern>
          <radialGradient id="terang" cx="0.4" cy="0.35" r="0.9">
            <stop offset="0" stopColor="#fff" stopOpacity={0.4} />
            <stop offset="1" stopColor="#a98658" stopOpacity={0.32} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#meja)" />
        <rect width={1080} height={1920} fill="url(#terang)" />
        <Kelos x={150} y={1690} warna="#c4492f" putar={-6} />
        <Kelos x={930} y={1720} warna="#2f8a80" putar={8} />
        <Kelos x={330} y={1770} warna="#e9b44c" putar={3} />
      </svg>
      <div style={{position: 'absolute', left: 0, top: 460, width: 1080, height: 1080, perspective: 2600}}>
        <div style={{position: 'absolute', left: 90 + angkat * 60, top: 108 + angkat * 70, width: 920, height: 920, borderRadius: 920, background: '#4a3315', opacity: (0.34 - angkat * 0.14) * mundur, filter: `blur(${26 + angkat * 26}px)`, transform: `scaleX(${Math.max(0.12, Math.abs(Math.cos((balik * Math.PI) / 180)))})`}} />
        <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `scale(${skala + angkat * 0.06}) rotate(${putar}deg) rotateY(${balik}deg)`}}>
          {balik < 90 ? <div style={wajah}><Belakang /></div> : <div style={{...wajah, transform: 'rotateY(180deg)'}}><Depan /></div>}
        </div>
      </div>
    </AbsoluteFill>
  );
};
