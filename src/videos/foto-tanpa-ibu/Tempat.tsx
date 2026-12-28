import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Orang} from '../../bersama/film/Orang';
import {RumahDepan, RuangMakan} from '../berangkat-kerja/Tempat';

export type Jenis = 'ultah' | 'lebaran' | 'pantai' | 'tengah';
type Prop = Partial<React.ComponentProps<typeof Orang>>;
export const Ratna = (o: Prop = {}) => <Orang siapa="ratna" x={540} y={1500} s={0.78} alas="#6b4a4f" {...o} />;
export const Yudi = (o: Prop = {}) => <Orang siapa="yudi" x={540} y={1500} s={0.84} alas="#2a2320" {...o} />;
export const Fikri = (o: Prop = {}) => <Orang siapa="fikri" x={540} y={1500} s={0.54} {...o} />;
export const Nala = (o: Prop = {}) => <Orang siapa="nala" x={540} y={1500} s={0.44} {...o} />;

export const Pantai: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="pt" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#6fbfdf" /><stop offset="1" stopColor="#fdeccb" /></linearGradient></defs>
      <rect x={-900} y={-900} width={2900} height={1950} fill="url(#pt)" /><circle cx={250} cy={760} r={64} fill="#fff4cf" />
      <rect x={-900} y={1040} width={2900} height={260} fill="#3f9fb5" />
      {[1080, 1140, 1210].map((y, i) => <path key={y} d={`M-900 ${y}${Array.from({length: 15}, () => 'q50 -14 100 0t100 0').join('')}`} transform={`translate(${Math.sin(f / 40 + i) * 30} 0)`} stroke="#fff" strokeOpacity={0.45} strokeWidth={6} fill="none" />)}
      <path d={`M-900 1290q360 ${24 + Math.sin(f / 30) * 8} 725 0t725 0t725 0t725 0V2700H-900Z`} fill="#fff" opacity={0.8} /><path d="M-900 1312q360 26 725 0t725 0t725 0t725 0V2700H-900Z" fill="#ecd3a0" />
      <path d="M900 1330Q930 1050 880 820" stroke="#8a5f3c" strokeWidth={34} fill="none" strokeLinecap="round" />
      {[-150, -110, -60, -20, 30].map((r) => <path key={r} transform={`translate(880 820) rotate(${r})`} d="M0 0Q120 -70 240 30Q120 -14 0 0Z" fill="#4c8a4f" />)}
      {[[160, 1420], [760, 1600], [300, 1660], [980, 1520]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={22} ry={7} fill="#cfb07a" />)}
    </g>
  );
};

/** Bayangan Ratna di pasir: berkerudung, satu tangan mengangkat ponsel. */
const Bayangan: React.FC = () => (
  <g transform="translate(560 1600) skewX(-7)" fill="#5d4a3a" opacity={0.45}>
    <path d="M0 -140C-44 -140 -52 -104 -48 -72C-46 -46 -58 -34 -70 -20Q-98 -8 -106 60H106Q100 -2 74 -18C58 -34 46 -46 48 -72C52 -104 44 -140 0 -140Z" />
    <path d="M84 4L132 -52L112 -104" stroke="#5d4a3a" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /><rect x={74} y={-150} width={76} height={40} rx={6} />
  </g>
);

/** Isi foto dalam koordinat dunia; jejak Ibu selalu ada di dalamnya. */
export const IsiFoto: React.FC<{jenis: Jenis}> = ({jenis}) => {
  if (jenis === 'ultah') {
    return (
      <g>
        <RuangMakan />
        <path d="M-100 700Q250 800 540 720T1200 700" stroke="#fff6df" strokeWidth={5} fill="none" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${-40 + i * 105} ${726 + Math.sin(i * 0.9) * 24}h60l-30 56Z`} fill={['#c1573b', '#3f8f8a', '#e3b04b', '#8d7bb0'][i % 4]} />)}
        {Yudi({x: 830, y: 1520, lihat: -0.4, senyum: 1, alis: 0.4})}{Nala({x: 270, y: 1520, s: 0.6, lihat: 0.5, senyum: 1, alis: 0.6})}{Fikri({x: 550, y: 1520, s: 0.7, senyum: 1, alis: 0.7})}
        <path d="M-300 1360H1400V2000H-300Z" fill="#8f5d3b" /><path d="M-300 1360H1400" stroke="#6a4329" strokeWidth={10} />
        <g transform="translate(520 1370)"><ellipse cx={0} cy={0} rx={150} ry={20} fill="#eef1ee" /><rect x={-105} y={-86} width={210} height={84} rx={12} fill="#f6dcc6" /><path d="M-105 -66q26 34 52 0t52 0t52 0t54 0v-20H-105Z" fill="#a4564c" />{[-50, 0, 50].map((x) => <g key={x}><rect x={x - 5} y={-128} width={10} height={42} fill="#8fc7d9" /><path d={`M${x} -154q-13 18 0 26q13-8 0-26Z`} fill="#ffc64a" /></g>)}</g>
        {/* Tangan Ibu memegangi piring kue */}
        <path d="M-60 1590L190 1440L300 1392" stroke="#753c57" strokeWidth={78} fill="none" strokeLinejoin="round" /><path d="M-60 1590L190 1440L300 1392" stroke="#94506f" strokeWidth={68} fill="none" strokeLinejoin="round" />
        <path d="M296 1394L372 1370" stroke="#cb976d" strokeWidth={42} strokeLinecap="round" /><path d="M372 1356l34 2M374 1370l36 4M370 1384l32 6" stroke="#cb976d" strokeWidth={13} strokeLinecap="round" />
      </g>
    );
  }
  if (jenis === 'pantai') return <g><Pantai />{Yudi({x: 330, y: 1440, senyum: 1, alis: 0.4, kiri: [70, 160]})}{Fikri({x: 540, y: 1445, senyum: 1, alis: 0.7, kiri: [100, 160], kanan: [100, 160]})}{Nala({x: 700, y: 1445, senyum: 1, alis: 0.6, kanan: [70, 160]})}<Bayangan /></g>;
  if (jenis === 'lebaran') {
    return (
      <g>
        <RumahDepan terbuka={1} />
        {/* Ibu di ambang pintu, membawa nampan */}
        <clipPath id="ambang"><rect x={460} y={800} width={152} height={560} /></clipPath>
        <g clipPath="url(#ambang)"><g transform="translate(52 0)" opacity={0.62} style={{filter: 'blur(1.8px)'}}>{Ratna({x: 545, y: 1330, s: 0.6, senyum: 0.6, lihat: -0.3, alas: null, kiri: [16, -60], kanan: [16, -60]})}<ellipse cx={545} cy={1146} rx={74} ry={11} fill="#c9a24b" />{[-42, 0, 42].map((x) => <path key={x} d={`M${545 + x - 14} 1142v-26h28v26Z`} fill="#dff0f2" />)}</g></g>
        {Yudi({x: 270, y: 1490, senyum: 1, alis: 0.4})}{Fikri({x: 790, y: 1500, s: 0.62, senyum: 1, alis: 0.7})}{Nala({x: 940, y: 1500, s: 0.5, senyum: 1, alis: 0.6})}
      </g>
    );
  }
  return <g><RumahDepan terbuka={1} />{Yudi({x: 310, y: 1490, lihat: 0.5, senyum: 1, alis: 0.5})}{Ratna({x: 540, y: 1490, s: 0.8, senyum: 1, alis: 0.4, air: 1, kiri: [16, -30], kanan: [16, -30]})}{Nala({x: 420, y: 1515, s: 0.46, lihat: 0.4, senyum: 1, alis: 0.7})}{Fikri({x: 740, y: 1505, s: 0.58, lihat: -0.5, senyum: 1, alis: 0.7, kiri: [70, 100]})}</g>;
};

/** Foto cetak satu layar; z memperbesar ke titik (fx, fy) di dalam foto. */
export const FotoCetak: React.FC<{jenis: Jenis; x?: number; y?: number; lebar?: number; putar?: number; p?: number; z?: number; fx?: number; fy?: number; teks?: string}> = ({jenis, x = 540, y = 800, lebar = 900, putar = 0, p = 1, z = 1, fx = 540, fy = 1120, teks}) => {
  const u = 1000 / z;
  const k = 1 - 1 / z;
  const cx = Math.max(40 + u / 2, Math.min(1040 - u / 2, 540 + (fx - 540) * Math.min(1, k * 2)));
  const cy = Math.min(1620 - u / 2, 1120 + (fy - 1120) * Math.min(1, k * 2));
  return (
    <div style={{position: 'absolute', left: x - lebar / 2, top: y - lebar * 0.56, width: lebar, height: lebar * 1.12, boxSizing: 'border-box', padding: lebar * 0.045, background: '#fdfaf2', boxShadow: '0 18px 50px rgba(0,0,0,.45)', opacity: p, transform: `rotate(${putar}deg) scale(${1.15 - p * 0.15})`}}>
      <svg viewBox={`${cx - u / 2} ${cy - u / 2} ${u} ${u}`} style={{width: '100%', aspectRatio: '1', display: 'block'}}><IsiFoto jenis={jenis} /></svg>
      {teks && <div style={{fontFamily: 'Great Vibes', fontSize: lebar * 0.074, lineHeight: 1.45, textAlign: 'center', color: '#4a3a34'}}>{teks}</div>}
    </div>
  );
};

export const Alas: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%,#a47a58,#3f2b22 80%)'}}>{children}</AbsoluteFill>;

/** Galeri ponsel yang digulir. */
export const Galeri: React.FC<{gulir: number}> = ({gulir}) => {
  const urut: Jenis[] = ['ultah', 'pantai', 'lebaran', 'pantai', 'lebaran', 'ultah'];
  const L = 384;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%,#6a5a78,#1c1826 80%)', fontFamily: 'Poppins'}}>
      <div style={{position: 'absolute', left: 130, top: 190, width: 820, height: 1160, borderRadius: 64, background: '#11131c', padding: 20, boxSizing: 'border-box'}}>
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 46, overflow: 'hidden', background: '#fff'}}>
          {Array.from({length: 8}, (_, i) => { const r = Math.floor(i / 2); const y = ((((r * L - gulir) % (L * 4)) + L * 4) % (L * 4)) - L * 0.6; return y > 1160 ? null : <svg key={i} viewBox="40 620 1000 1000" width={L} height={L} style={{position: 'absolute', left: 4 + (i % 2) * (L + 4), top: y + 60}}><IsiFoto jenis={urut[i % 6]} /></svg>; })}
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, background: '#fff', padding: '34px 40px 20px', fontSize: 44, fontWeight: 600, color: '#2b2b33'}}>Galeri Keluarga<div style={{fontSize: 28, fontWeight: 400, color: '#7c7884'}}>2.014 foto</div></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Lembar tugas sekolah satu layar. */
export const LembarTugas: React.FC = () => (
  <Alas>
    <div style={{position: 'absolute', left: 110, top: 330, width: 860, height: 960, background: '#fffefa', boxShadow: '0 20px 50px rgba(0,0,0,.4)', transform: 'rotate(-1.5deg)', padding: '54px 60px', boxSizing: 'border-box', fontFamily: 'Poppins', textAlign: 'center', color: '#2b2b33'}}>
      <div style={{fontSize: 38, color: '#7c7468'}}>Tugas Kelas 4</div><div style={{fontSize: 62, fontWeight: 600}}>Aku dan Ibuku</div>
      <div style={{margin: '36px auto 0', width: 560, height: 460, border: '6px dashed #c9bfae', borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, color: '#a39a8a', lineHeight: 1.4}}>Tempel foto<br />bersama Ibu<br />di sini</div>
      <div style={{fontSize: 38, marginTop: 34, textAlign: 'left'}}>Nama: Fikri</div>
    </div>
  </Alas>
);
