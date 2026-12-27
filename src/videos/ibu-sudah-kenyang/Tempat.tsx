import {AbsoluteFill, useCurrentFrame} from 'remotion';

/** Meja kerja di depan tokoh: tokoh berdiri di belakangnya. Permukaan di y=1330. */
const Konter: React.FC<{warna?: string; children: React.ReactNode}> = ({warna = '#8f5d3b', children}) => (
  <g>
    <rect x={-300} y={1330} width={1700} height={40} fill="#e8dfcd" /><rect x={-300} y={1368} width={1700} height={900} fill={warna} />
    {[-60, 220, 500, 780, 1060].map((x) => <g key={x}><rect x={x} y={1400} width={250} height={420} rx={8} fill="#000" opacity={0.1} /><rect x={x + 100} y={1420} width={50} height={10} rx={5} fill="#e8dfcd" /></g>)}
    {children}
  </g>
);

const Uap: React.FC<{x: number; y: number; warna?: string; kuat?: number}> = ({x, y, warna = '#fff', kuat = 0.45}) => {
  const f = useCurrentFrame();
  return <g>{Array.from({length: 7}, (_, i) => { const p = ((f * 0.9 + i * 13) % 90) / 90; return <circle key={i} cx={x + Math.sin(i * 2.1 + p * 4) * 34} cy={y - p * 240} r={16 + p * 46} fill={warna} opacity={(1 - p) * kuat} />; })}</g>;
};

export const Kompor: React.FC<{gosong?: boolean}> = ({gosong}) => (
  <Konter>
    <rect x={400} y={1296} width={320} height={40} rx={8} fill="#39424b" /><circle cx={440} cy={1318} r={9} fill="#c1573b" /><circle cx={680} cy={1318} r={9} fill="#c1573b" />
    <path d="M500 1296q10-26 20 0q10-30 20 0q10-30 20 0q10-26 20 0Z" fill="#5fb4ff" />
    <path d="M430 1230H690Q676 1282 620 1284H500Q444 1282 430 1230Z" fill="#23282e" /><rect x={684} y={1230} width={130} height={18} rx={9} fill="#23282e" />
    <ellipse cx={560} cy={1230} rx={130} ry={18} fill={gosong ? '#1a1512' : '#d99a4a'} />
    <Uap x={560} y={1210} warna={gosong ? '#4a4a4e' : '#fff'} kuat={gosong ? 0.7 : 0.4} />
    <g transform="translate(190 1330)"><rect x={-60} y={-26} width={150} height={26} rx={5} fill="#c99a62" /><circle cx={-20} cy={-42} r={18} fill="#c1573b" /><path d="M20 -26q30-40 60 0Z" fill="#5d9a63" /></g>
  </Konter>
);

export const CuciPiring: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Konter warna="#6f8d92">
      <rect x={350} y={1322} width={400} height={50} rx={10} fill="#b9c6cb" /><path d="M700 1322v-110q0-34-44-34" stroke="#9aa9af" strokeWidth={16} fill="none" /><path d="M656 1186v130" stroke="#bfe4f5" strokeWidth={9} opacity={0.8} />
      {Array.from({length: 12}, (_, i) => <circle key={i} cx={390 + i * 28} cy={1318 + Math.sin(i * 2 + f / 14) * 7} r={15 + (i % 3) * 6} fill="#fff" opacity={0.85} />)}
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={200} cy={1322 - i * 16} rx={86} ry={16} fill={i % 2 ? '#e6ecec' : '#fff'} stroke="#b9c6cb" strokeWidth={3} />)}
    </Konter>
  );
};

export const Setrika: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d="M140 1330H880q60 0 60 24t-60 24H140Z" fill="#d6dfe8" /><path d="M300 1376L720 1900M720 1376L300 1900" stroke="#77828c" strokeWidth={18} />
      <path d="M330 1332q90-26 380 0Z" fill="#5b8ec4" />
      <g transform={`translate(${560 + Math.sin(f / 9) * 60} 1322)`}><path d="M-70 0H66Q60 -56 -10 -58H-52Z" fill="#c1573b" /><path d="M-46 -58q4-40 50-36t40 40" stroke="#33383f" strokeWidth={14} fill="none" /><rect x={-72} y={-6} width={140} height={12} rx={4} fill="#d9e2e8" /></g>
      {[0, 1, 2].map((i) => <rect key={i} x={170} y={1300 - i * 30} width={130} height={28} rx={8} fill={['#e3b04b', '#a4564c', '#f2e6d2'][i]} />)}
    </g>
  );
};

export const Jemuran: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d="M60 1040V1480M1020 1040V1480" stroke="#7a5233" strokeWidth={18} /><path d="M60 1060Q540 1100 1020 1060" stroke="#e8dfcd" strokeWidth={6} fill="none" />
      {[[150, '#5b8ec4'], [300, '#f2e6d2'], [720, '#a4564c'], [870, '#e3b04b']].map(([x, w], i) => <g key={x as number} transform={`translate(${x} 1078) rotate(${Math.sin(f / 18 + i) * 3})`}><path d="M-52 0L-20 -8h40L52 0L70 46L42 58L38 40V160H-38V40L-42 58L-70 46Z" fill={w as string} /></g>)}
    </g>
  );
};

export const Sapu: React.FC = () => <g><path d="M0 -210V170" stroke="#c99a62" strokeWidth={12} strokeLinecap="round" /><path d="M-16 160h32l44 110h-120Z" fill="#d9a441" /><path d="M-30 268l12-90M0 268v-92M30 268l-12-90" stroke="#a9772c" strokeWidth={4} /></g>;

export const Pasar: React.FC = () => (
  <g>
    <defs><linearGradient id="ps" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#8fbfcf" /><stop offset="1" stopColor="#fbe9c8" /></linearGradient></defs>
    <rect x={-700} y={-600} width={2500} height={2000} fill="url(#ps)" /><rect x={-700} y={1390} width={2500} height={1300} fill="#a3937c" />
    {[-260, 540, 1340].map((x, k) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <rect x={-370} y={760} width={18} height={640} fill="#7a5233" /><rect x={352} y={760} width={18} height={640} fill="#7a5233" />
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M${-400 + i * 100} 700h100v110a50 30 0 0 1-100 0Z`} fill={i % 2 ? '#fff6df' : ['#c1573b', '#3f8f8a', '#d9a441'][k]} />)}
        <rect x={-380} y={1160} width={760} height={40} fill="#a8754a" /><rect x={-360} y={1200} width={720} height={200} fill="#8f5d3b" />
        {[[-290, '#c1372b'], [-170, '#f2e6d2'], [-50, '#5d9a63'], [70, '#e8a13c'], [190, '#c1573b'], [300, '#7a9a4a']].map(([a, w], i) => <g key={i}><path d={`M${(a as number) - 54} 1160q54-92 108 0Z`} fill={w as string} />{[-24, 0, 24].map((d) => <circle key={d} cx={(a as number) + d} cy={1136 - (d ? 0 : 18)} r={15} fill="#fff" opacity={0.18} />)}</g>)}
      </g>
    ))}
  </g>
);

/** Papan harga yang naik, digambar di ruang layar. */
export const PapanHarga: React.FC<{teks: string; x: number; y: number; p: number}> = ({teks, x, y, p}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300, height: 100, borderRadius: 14, background: '#2c4a3e', border: '8px solid #a8754a', color: '#fdf6e0', fontFamily: 'Poppins', fontWeight: 600, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: p, transform: `translateY(${(1 - p) * -60}px) rotate(${(1 - p) * 8 - 1}deg)`}}>
    {teks}<svg width={32} height={40}><path d="M16 38V6M4 18L16 4L28 18" stroke="#ff8a70" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>
);

const Ayam: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`}><path d="M-40 4Q-44 -34 -4 -36Q34 -34 30 -6Q22 14 -8 14Q-34 14 -40 4Z" fill="#b8682f" /><path d="M-30 -8Q-22 -28 0 -28" stroke="#e09a56" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M26 -8L56 -22" stroke="#f6ecd4" strokeWidth={11} strokeLinecap="round" /><circle cx={58} cy={-28} r={8} fill="#f6ecd4" /><circle cx={63} cy={-19} r={8} fill="#f6ecd4" /></g>;

export const KURSI = [170, 420, 640, 890];
/** Meja makan. isi per kursi: 0 kosong, 1 nasi, 2 nasi dan ayam. */
export const MejaMakan: React.FC<{isi: number[]}> = ({isi}) => (
  <g>
    <path d="M20 1290H1060L1130 1420H-50Z" fill="#8f5d3b" /><rect x={-50} y={1418} width={1180} height={34} fill="#6a4329" /><rect x={10} y={1450} width={44} height={600} fill="#543420" /><rect x={1026} y={1450} width={44} height={600} fill="#543420" />
    {KURSI.map((x, i) => <g key={x}><ellipse cx={x} cy={1378} rx={92} ry={23} fill="#eef1ee" /><ellipse cx={x} cy={1376} rx={64} ry={14} fill="#dbe2de" />{isi[i] > 0 && <path d={`M${x - 58} 1374q50-58 104 0Z`} fill="#fff" />}{isi[i] > 1 && <Ayam x={x + 26} y={1362} />}</g>)}
    {[290, 530, 765].map((x) => <path key={x} d={`M${x} 1300h34l-5 48h-24Z`} fill="#dff0f2" opacity={0.75} />)}
  </g>
);

export const Ranjang: React.FC<{children?: React.ReactNode; siang?: boolean; pagi?: boolean}> = ({children, siang, pagi}) => (
  <g>
    <defs><linearGradient id={`rj${siang ? 's' : ''}`} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={siang ? '#c9b9a6' : '#3b4465'} /><stop offset="1" stopColor={siang ? '#efe0c6' : '#66698a'} /></linearGradient></defs>
    <rect x={-600} y={-400} width={2300} height={1850} fill={`url(#rj${siang ? 's' : ''})`} />
    <rect x={600} y={520} width={320} height={360} rx={8} fill="#7a5233" /><rect x={622} y={542} width={276} height={316} fill={siang ? '#bfe0e4' : '#6d7fa8'} /><path d="M760 542V858M622 690H898" stroke="#7a5233" strokeWidth={12} />
    <path d="M590 505Q670 640 620 890H580V505Z M930 505Q850 640 900 890H940V505Z" fill={siang ? '#e8b89a' : '#8a7690'} />
    <g transform="translate(260 760)"><circle r={74} fill="#7a5233" /><circle r={62} fill="#fff6df" /><path d={pagi ? 'M0 0L-19 33M0 0V-48' : siang ? 'M0 0L-19 -33M0 0V-48' : 'M0 0L24 32M0 0V-48'} stroke="#2b2b33" strokeWidth={8} strokeLinecap="round" /></g>
    <rect x={-600} y={1380} width={2300} height={1200} fill={siang ? '#a8794f' : '#4b4058'} />
    <rect x={70} y={1010} width={34} height={430} rx={8} fill="#6a4329" /><rect x={920} y={1130} width={30} height={310} rx={8} fill="#6a4329" /><rect x={90} y={1270} width={840} height={84} fill="#7d5233" /><rect x={96} y={1196} width={830} height={92} rx={26} fill="#eef0f2" /><rect x={112} y={1130} width={220} height={92} rx={40} fill="#fff" />
    {children}
  </g>
);

export const Cucian: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`}>{[['#5b8ec4', -70, 0], ['#e3b04b', 40, 6], ['#a4564c', -10, -40], ['#f2e6d2', 60, -44], ['#4f9a80', -50, -70], ['#c9a0b8', 10, -92]].map(([w, a, b], i) => <path key={i} transform={`translate(${a} ${b}) rotate(${i * 37})`} d="M-62 -10Q-40 -50 10 -40Q70 -34 62 8Q40 44 -14 36Q-66 32 -62 -10Z" fill={w as string} />)}</g>;

/** Formulir sekolah satu layar. isi: jawaban di kolom pekerjaan ibu. */
export const Formulir: React.FC<{isi: string; tulis: number; tangan?: boolean}> = ({isi, tulis, tangan}) => {
  const f = useCurrentFrame();
  const kolom: [string, string][] = [['Nama siswa', 'Raka'], ['Kelas', '3'], ['Nama ibu', 'Sari']];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%,#b98d63,#5b3f2d 80%)'}}>
      <div style={{position: 'absolute', left: 110, top: 430, width: 860, height: 860, background: 'linear-gradient(175deg,#fffefa,#f3eee2)', borderRadius: 10, boxShadow: '0 20px 50px rgba(0,0,0,.4)', transform: `rotate(${-1.5 + Math.sin(f / 60) * 0.3}deg)`, padding: '46px 60px', fontFamily: 'Poppins', color: '#2b2b33'}}>
        <div style={{fontSize: 46, fontWeight: 600, textAlign: 'center', borderBottom: '5px solid #2b2b33', paddingBottom: 20}}>FORMULIR DATA SISWA</div>
        {kolom.map(([k, v]) => <div key={k} style={{display: 'flex', fontSize: 40, marginTop: 34, borderBottom: '3px solid #c9c2b2', paddingBottom: 12}}><span style={{width: 330, color: '#6f6a5f'}}>{k}</span><span>{v}</span></div>)}
        <div style={{marginTop: 38, padding: '20px 24px', margin: '38px -24px 0', background: '#fff3cf', borderRadius: 12}}>
          <div style={{fontSize: 40, color: '#6f6a5f'}}>Pekerjaan ibu</div>
          <div style={{height: 120, fontFamily: tangan ? 'Great Vibes' : 'Poppins', fontWeight: tangan ? 400 : 600, fontSize: tangan ? 112 : 66, lineHeight: '120px', color: tangan ? '#2f4f95' : '#2b2b33'}}>{isi.slice(0, Math.ceil(isi.length * tulis))}{tulis < 1 && !tangan && f % 20 < 11 ? '|' : ''}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Buku belanja satu layar; baris muncul sesuai p masing-masing. */
export const BukuBelanja: React.FC<{judul: string; isi: {kiri: string; kanan: string; p: number; tebal?: boolean}[]}> = ({judul, isi}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%,#a47a58,#4a3530 78%)'}}>
      <div style={{position: 'absolute', left: 96, top: 250, width: 888, height: 1060, borderRadius: '10px 26px 26px 10px', background: 'repeating-linear-gradient(180deg,#fffcf1 0 111px,#bcd0e2 111px 114px)', boxShadow: '-16px 0 0 #a4564c, 0 22px 54px rgba(0,0,0,.45)', transform: `rotate(${1 + Math.sin(f / 60) * 0.3}deg)`, fontFamily: 'Great Vibes', color: '#2f4f95'}}>
        <div style={{position: 'absolute', left: 96, top: 0, bottom: 0, width: 4, background: '#e29a90'}} />
        <div style={{height: 114, lineHeight: '128px', paddingLeft: 124, fontFamily: 'Poppins', fontWeight: 600, fontSize: 42, color: '#83413a'}}>{judul}</div>
        {isi.map((b, i) => <div key={i} style={{height: 114, lineHeight: '132px', padding: '0 44px 0 124px', display: 'flex', justifyContent: 'space-between', fontSize: 74, opacity: b.p, color: b.tebal ? '#a4372b' : undefined, whiteSpace: 'nowrap'}}><span>{b.kiri}</span><span>{b.kanan}</span></div>)}
      </div>
    </AbsoluteFill>
  );
};
