import {useCurrentFrame} from 'remotion';

export const LP = 600;
export const TP = 1180;

/** Getaran ponsel: dua denyut, lalu jeda. Sama polanya dengan suara di suasana.wav. */
export const getar = (frameAbsolut: number) => {
  const p = frameAbsolut % 36;
  return p < 11 || (p >= 15 && p < 26) ? Math.sin(frameAbsolut * 2.6) : 0;
};

export const Ponsel: React.FC<{
  atas?: number;
  geser?: number;
  putar?: number;
  balik?: number;
  skala?: number;
  layar?: string;
  cahaya?: string;
  children?: React.ReactNode;
}> = ({atas = 590, geser = 0, putar = 0, balik = 0, skala = 1, layar = '#0c1526', cahaya = 'rgba(110,160,255,.28)', children}) => {
  const bingkai: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    borderRadius: 78,
    backfaceVisibility: 'hidden',
    boxSizing: 'border-box',
  };
  return (
    <div style={{position: 'absolute', left: (1080 - LP) / 2, top: atas, width: LP, height: TP, perspective: 2200}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transformStyle: 'preserve-3d',
          transform: `translateX(${geser}px) scale(${skala}) rotate(${putar}deg) rotateY(${balik}deg)`,
        }}
      >
        <div style={{...bingkai, background: '#05070c', border: '4px solid #39424f', padding: 14, boxShadow: `0 0 150px 20px ${cahaya}, 0 40px 80px rgba(0,0,0,.5)`}}>
          <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 60, overflow: 'hidden', background: layar, fontFamily: 'Poppins', color: '#fff'}}>
            {children}
            <div style={{position: 'absolute', top: 18, left: '50%', marginLeft: -55, width: 110, height: 28, borderRadius: 14, background: '#05070c'}} />
          </div>
        </div>
        <div style={{...bingkai, transform: 'rotateY(180deg)', background: 'linear-gradient(150deg,#2a3342,#141a25 60%)', border: '4px solid #414b5b'}}>
          <div style={{position: 'absolute', left: 44, top: 44, width: 190, height: 190, borderRadius: 54, background: '#0d121b'}}>
            {[[28, 28], [100, 100]].map(([x, y]) => (
              <div key={x} style={{position: 'absolute', left: x, top: y, width: 62, height: 62, borderRadius: 31, background: 'radial-gradient(circle at 35% 35%,#41597e,#06080d 60%)', border: '4px solid #2c3646', boxSizing: 'border-box'}} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Foto: React.FC<{ukuran: number}> = ({ukuran}) => (
  <div style={{width: ukuran, height: ukuran, borderRadius: ukuran, flexShrink: 0, background: 'linear-gradient(140deg,#f0b978,#cf6f5b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: ukuran * 0.44, color: '#fff'}}>
    I
  </div>
);

const Gagang: React.FC<{tolak?: boolean}> = ({tolak}) => (
  <svg width={64} height={64} viewBox="0 0 24 24" style={{transform: tolak ? 'rotate(135deg)' : undefined}}>
    <path fill="#fff" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
  </svg>
);

export const Tombol: React.FC<{tolak?: boolean; denyut?: boolean; besar?: number}> = ({tolak, denyut, besar = 130}) => {
  const f = useCurrentFrame();
  const p = (f % 30) / 30;
  const warna = tolak ? '#e5484d' : '#2fb866';
  return (
    <div style={{position: 'relative', width: besar, height: besar, borderRadius: besar, background: warna, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {denyut && <div style={{position: 'absolute', inset: 0, borderRadius: besar, border: `6px solid ${warna}`, transform: `scale(${1 + p * 0.8})`, opacity: 1 - p}} />}
      <Gagang tolak={tolak} />
    </div>
  );
};

/** Layar panggilan dengan foto, nama, dan status. */
export const LayarPanggilan: React.FC<{status: string; children?: React.ReactNode}> = ({status, children}) => (
  <div style={{position: 'absolute', inset: 0, paddingTop: 170, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    <Foto ukuran={220} />
    <div style={{fontSize: 76, fontWeight: 600, marginTop: 34}}>Ibu</div>
    <div style={{fontSize: 36, opacity: 0.75, marginTop: 4, fontVariantNumeric: 'tabular-nums'}}>{status}</div>
    <div style={{position: 'absolute', bottom: 110, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 130}}>{children}</div>
  </div>
);
