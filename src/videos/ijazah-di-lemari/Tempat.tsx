import {AbsoluteFill, useCurrentFrame} from 'remotion';

/** Kamar dengan lemari pakaian; buka 0..1 menggeser kedua pintunya. */
export const KamarLemari: React.FC<{malam?: boolean; buka?: number}> = ({malam, buka = 0}) => (
  <g>
    <rect x={-700} y={-500} width={2500} height={1920} fill={malam ? '#4d5172' : '#e4d6c4'} />
    {Array.from({length: 16}, (_, i) => <rect key={i} x={-700 + i * 160} y={-500} width={70} height={1900} fill="#fff" opacity={malam ? 0.03 : 0.14} />)}
    <rect x={-700} y={1400} width={2500} height={1200} fill={malam ? '#453a4c' : '#a8794f'} /><rect x={-700} y={1384} width={2500} height={18} fill="#000" opacity={0.2} />
    <rect x={560} y={640} width={440} height={780} rx={10} fill="#6a4329" /><rect x={584} y={666} width={392} height={724} fill="#3f281b" />
    {[860, 1060, 1240].map((y) => <rect key={y} x={584} y={y} width={392} height={14} fill="#7d5233" />)}
    {[['#c9a0b8', 0], ['#8fbdaa', 1], ['#f2e6d2', 2], ['#a9c4e4', 3]].map(([w, i]) => <rect key={i} x={610} y={820 - (i as number) * 36} width={220} height={34} rx={10} fill={w as string} />)}
    {[['#6a71b0', 0], ['#e3b04b', 1], ['#d9826f', 2]].map(([w, i]) => <rect key={i} x={700} y={1024 - (i as number) * 36} width={230} height={34} rx={10} fill={w as string} />)}
    <rect x={620} y={1130} width={150} height={110} rx={8} fill="#a4754a" /><rect x={800} y={1290} width={140} height={100} rx={8} fill="#c1573b" opacity={0.7} />
    {/* Ijazah menyembul di bawah tumpukan seprai */}
    <rect x={600} y={848} width={250} height={10} fill="#fff6df" /><rect x={838} y={842} width={16} height={18} rx={3} fill="#c1372b" />
    {[0, 1].map((i) => { const w = 200 * (1 - buka * 0.72); return <g key={i}><rect x={i ? 980 - w : 580} y={660} width={w} height={736} fill="#8f5d3b" stroke="#5d3a24" strokeWidth={5} /><rect x={(i ? 980 - w : 580) + w * 0.14} y={700} width={w * 0.72} height={656} rx={6} fill="#000" opacity={0.1} /><circle cx={i ? 980 - w + 14 : 566 + w} cy={1030} r={9} fill="#e2b23c" /></g>; })}
  </g>
);

const Toga: React.FC = () => <g><path d="M0 -34L70 -6L0 22L-70 -6Z" fill="#2b2b43" /><path d="M-36 10v30q36 22 72 0V10L0 24Z" fill="#3d3d5c" /><path d="M58 -2v44" stroke="#e2b23c" strokeWidth={5} /><circle cx={58} cy={46} r={8} fill="#e2b23c" /></g>;

/** Lembar ijazah, dipakai besar maupun kecil di dinding (400x280). */
export const LembarIjazah: React.FC = () => (
  <g>
    <rect x={-200} y={-140} width={400} height={280} rx={4} fill="#fffaf0" /><rect x={-184} y={-124} width={368} height={248} fill="none" stroke="#c9a24b" strokeWidth={5} /><rect x={-174} y={-114} width={348} height={228} fill="none" stroke="#c9a24b" strokeWidth={1.6} />
    <g transform="translate(0 -84) scale(.42)"><Toga /></g>
    <text y={-18} textAnchor="middle" fontFamily="Fraunces" fontWeight={600} fontSize={38} fill="#2b2b43">IJAZAH</text>
    <text y={24} textAnchor="middle" fontFamily="Great Vibes" fontSize={42} fill="#2f4f95">Nisa</text><path d="M-90 36H90" stroke="#b9b09a" strokeWidth={2} />
    <text y={60} textAnchor="middle" fontFamily="Poppins" fontSize={16} fill="#6f6a5f">Sarjana Pendidikan</text>
    <circle cx={120} cy={84} r={20} fill="#c1372b" /><path d="M110 98l-6 24l16-8l16 8l-6-24Z" fill="#9b2a20" />
  </g>
);

/** Ijazah satu layar, setengah tertutup seprai. tutup 0..1 menaikkan seprai. */
export const IjazahDekat: React.FC<{tutup: number}> = ({tutup}) => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%,#7d5233,#2f1d13 82%)'}}>
    <svg viewBox="0 0 1080 1920"><g transform="translate(540 790) rotate(-2) scale(2.15)"><LembarIjazah /></g>
      <g transform={`translate(0 ${(1 - tutup) * 620})`}>{[['#a9c4e4', 0], ['#f2e6d2', 110], ['#8fbdaa', 220], ['#c9a0b8', 330]].map(([w, y]) => <g key={y}><rect x={40} y={820 + (y as number)} width={1000} height={112} rx={40} fill={w as string} /><path d={`M90 ${890 + (y as number)}Q540 ${912 + (y as number)} 990 ${886 + (y as number)}`} stroke="#000" strokeOpacity={0.12} strokeWidth={7} fill="none" /></g>)}</g>
    </svg>
  </AbsoluteFill>
);

type Pesan = {nama: string; warna: string; isi: string; p: number; foto?: 'kantor' | 'meja'; saya?: boolean};
/** Grup obrolan alumni di layar ponsel. */
export const GrupAlumni: React.FC<{pesan: Pesan[]; draf?: string}> = ({pesan, draf = ''}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%,#59608f,#171a2c 80%)', fontFamily: 'Poppins'}}>
      <div style={{position: 'absolute', left: 130, top: 190, width: 820, height: 1160, borderRadius: 64, background: '#11131c', padding: 20, boxSizing: 'border-box', boxShadow: '0 24px 70px rgba(0,0,0,.55)'}}>
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 46, overflow: 'hidden', background: '#efe9dd'}}>
          <div style={{background: '#3f6f73', color: '#fff', padding: '34px 40px 22px', fontSize: 42, fontWeight: 600}}>Alumni Angkatan 2015<div style={{fontSize: 28, fontWeight: 400, opacity: 0.8}}>42 anggota</div></div>
          {pesan.map((q, i) => (
            <div key={i} style={{opacity: q.p, transform: `translateY(${(1 - q.p) * 30}px)`, margin: '24px 30px 0', display: 'flex', justifyContent: q.saya ? 'flex-end' : 'flex-start'}}>
              <div style={{background: q.saya ? '#d5efc9' : '#fff', borderRadius: 24, padding: '16px 26px', maxWidth: 620, color: '#2b2b33', fontSize: 40, lineHeight: 1.3}}>
                <div style={{color: q.warna, fontWeight: 600, fontSize: 30}}>{q.nama}</div>
                {q.foto && <svg width={520} height={210} viewBox="0 0 520 210" style={{display: 'block', borderRadius: 14, margin: '6px 0'}}>{q.foto === 'kantor' ? <><rect width={520} height={210} fill="#a9cfe4" />{[40, 190, 340].map((x, k) => <g key={x}><rect x={x} y={30 + k * 18} width={130} height={200} fill={['#5d6d8c', '#7f93b5', '#46546f'][k]} />{Array.from({length: 9}, (_, j) => <rect key={j} x={x + 16 + (j % 3) * 36} y={50 + k * 18 + Math.floor(j / 3) * 44} width={24} height={26} fill="#ffe9a8" />)}</g>)}</> : <><rect width={520} height={210} fill="#e6dccb" /><rect y={150} width={520} height={60} fill="#8f5d3b" /><rect x={180} y={50} width={170} height={104} rx={8} fill="#33383f" /><rect x={190} y={60} width={150} height={84} fill="#8fc7d9" /><rect x={400} y={106} width={44} height={46} rx={6} fill="#c1573b" /></>}</svg>}
                {q.isi}
              </div>
            </div>
          ))}
          <div style={{position: 'absolute', left: 26, right: 26, bottom: 28, minHeight: 84, borderRadius: 42, background: '#fff', padding: '16px 34px', boxSizing: 'border-box', fontSize: 38, color: draf ? '#2b2b33' : '#a39d92'}}>{draf || 'Ketik pesan'}{draf && f % 20 < 11 ? '|' : ''}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Gerobak sayur, roda di y=0. */
export const Gerobak: React.FC<{x: number; y: number; s?: number; putar?: number}> = ({x, y, s = 1, putar = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={230} ry={18} fill="#040a14" opacity={0.3} />
    <rect x={-190} y={-470} width={12} height={270} fill="#6a4329" /><rect x={178} y={-470} width={12} height={270} fill="#6a4329" />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-217 + i * 62} -500h62v44a31 18 0 0 1-62 0Z`} fill={i % 2 ? '#fff6df' : '#3f8f6a'} />)}
    {[[-130, '#5d9a63'], [-50, '#e8a13c'], [30, '#c1372b'], [110, '#7a9a4a']].map(([a, w]) => <path key={a} d={`M${(a as number) - 48} -200q48-86 96 0Z`} fill={w as string} />)}
    {[-150, -128, -106].map((a) => <path key={a} d={`M${a} -230q-18-60 4-80q24 24 4 80Z`} fill="#4c8a4f" />)}
    <rect x={-205} y={-206} width={410} height={130} rx={8} fill="#a8754a" /><path d="M-205 -164H205M-205 -120H205" stroke="#7d5233" strokeWidth={5} /><path d="M205 -190H290" stroke="#6a4329" strokeWidth={14} strokeLinecap="round" />
    {[-120, 120].map((a) => <g key={a} transform={`translate(${a} -50) rotate(${putar})`}><circle r={50} fill="#33383f" /><circle r={37} fill="#c9b592" /><path d="M-37 0H37M0 -37V37" stroke="#33383f" strokeWidth={7} /></g>)}
  </g>
);

/** Seikat bayam dalam genggaman. */
export const Bayam: React.FC = () => <g>{[-26, -10, 8, 24].map((r) => <g key={r} transform={`rotate(${r})`}><path d="M0 10V-60" stroke="#8fb86a" strokeWidth={6} /><path d="M0 -112q-28 34 0 62q28-28 0-62Z" fill="#4c8a4f" /></g>)}<rect x={-14} y={-14} width={28} height={12} rx={4} fill="#c1573b" /></g>;

/** Meja belajar di depan anak-anak: buku, pensil, dan sepiring tempe. */
export const MejaBelajar: React.FC<{buku: number[]}> = ({buku}) => (
  <g>
    <path d="M20 1310H1060L1130 1430H-50Z" fill="#a8754a" /><rect x={-50} y={1428} width={1180} height={34} fill="#7d5233" /><rect x={10} y={1460} width={44} height={600} fill="#543420" /><rect x={1026} y={1460} width={44} height={600} fill="#543420" />
    {buku.map((x, i) => <g key={x} transform={`translate(${x} 1386)`}><path d="M-84 14L-66 -34H66L84 14Z" fill={['#c1573b', '#3f8f8a', '#8d7bb0', '#d9a441'][i % 4]} /><path d="M-76 8Q-40 -4 0 8Q40 -4 76 8L62 -34Q30 -42 0 -34Q-30 -42 -62 -34Z" fill="#fffcf1" /><path d="M0 8V-34M-56 -22H-14M-60 -8H-14M14 -22H56M14 -8H60" stroke="#a9b9cc" strokeWidth={3} /><path d="M92 6L130 -22" stroke="#e8a13c" strokeWidth={8} strokeLinecap="round" /></g>)}
  </g>
);

/** Halaman mengeja satu layar; suku 0..3: bu, ku, buku. */
export const EjaanDekat: React.FC<{suku: number}> = ({suku}) => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%,#c99a62,#5b3f2d 80%)', fontFamily: 'Poppins', fontWeight: 600, color: '#2f4f95'}}>
    <div style={{position: 'absolute', left: 90, top: 400, width: 900, height: 860, borderRadius: 24, background: 'repeating-linear-gradient(180deg,#fffcf1 0 140px,#bcd0e2 140px 144px)', boxShadow: '0 22px 54px rgba(0,0,0,.4)', transform: 'rotate(-1.5deg)', textAlign: 'center'}}>
      <div style={{fontSize: 190, marginTop: 110, lineHeight: 1.2}}><span style={{opacity: suku > 0 ? 1 : 0.2}}>bu</span><span style={{color: '#c9c2b2'}}> - </span><span style={{opacity: suku > 1 ? 1 : 0.2}}>ku</span></div>
      <div style={{fontSize: 230, color: '#c1573b', opacity: suku > 2 ? 1 : 0, transform: `scale(${suku > 2 ? 1 : 0.8})`, lineHeight: 1.3}}>buku</div>
    </div>
  </AbsoluteFill>
);

/** Amplop menguning, dipegang tokoh (kecil). */
export const Amplop: React.FC = () => <g><rect x={-52} y={-32} width={104} height={64} rx={3} fill="#dcc48e" stroke="#b0965c" strokeWidth={3} /><path d="M-52 -32L0 8L52 -32" stroke="#b0965c" strokeWidth={3} fill="none" /></g>;

/** Surat satu layar; tiap baris muncul sesuai p. */
export const SuratDekat: React.FC<{baris: {isi: string; p: number}[]}> = ({baris}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%,#a98a63,#3f2c20 80%)'}}>
      <div style={{position: 'absolute', left: 80, top: 330, width: 920, height: 960, background: 'linear-gradient(170deg,#f3e2b4,#dfc58a)', borderRadius: 8, boxShadow: '0 22px 54px rgba(0,0,0,.45)', transform: `rotate(${1 + Math.sin(f / 60) * 0.4}deg)`, padding: '80px 70px', boxSizing: 'border-box', fontFamily: 'Great Vibes', fontSize: 82, lineHeight: '124px', color: '#4a2f1c'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 478, height: 5, background: 'rgba(120,85,40,.25)'}} /><div style={{position: 'absolute', top: 0, bottom: 0, left: 458, width: 5, background: 'rgba(120,85,40,.18)'}} />
        {baris.map((b, i) => <div key={i} style={{opacity: 0.16 + b.p * 0.84, whiteSpace: 'nowrap'}}>{b.isi}</div>)}
      </div>
    </AbsoluteFill>
  );
};
