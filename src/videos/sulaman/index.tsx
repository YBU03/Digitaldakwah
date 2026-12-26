import {Audio} from '@remotion/media';
import {AbsoluteFill, Easing, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {jalan} from '../../bersama/gaya';
import {Sulaman} from './Sulaman';
import {DURASI, NARASI, W} from './timeline';

const TANDA_TANGAN = 'SJ';
const HIJAU = '#12403a';
const KREM = '#fbf3e2';

/** Label kain bertepi jahitan: terang di atas kain, gelap di atas meja. */
const Label: React.FC<{mulai: number; selesai?: number; atas: number; gelap?: boolean; ukuran?: number; miring?: number; children: React.ReactNode}> = ({mulai, selesai = DURASI + 20, atas, gelap, ukuran = 76, miring = 0, children}) => {
  const f = useCurrentFrame();
  if (f < mulai || f >= selesai) return null;
  const p = jalan(f, [mulai, mulai + 9], [0, 1], Easing.out(Easing.back(1.4)));
  const keluar = jalan(f, [selesai - 6, selesai], [1, 0]);
  return (
    <div style={{position: 'absolute', top: atas, left: 60, right: 60, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          background: gelap ? HIJAU : KREM,
          color: gelap ? KREM : HIJAU,
          padding: '34px 54px 38px',
          borderRadius: 14,
          textAlign: 'center',
          textWrap: 'balance',
          fontFamily: 'Fraunces',
          fontWeight: 600,
          fontSize: ukuran,
          lineHeight: 1.14,
          opacity: Math.min(1, p) * keluar,
          transform: `scale(${1.12 - 0.12 * p}) rotate(${miring}deg)`,
          outline: `4px dashed ${gelap ? '#efc05a' : '#d9694a'}`,
          outlineOffset: -16,
          boxShadow: '0 14px 34px rgba(20,20,10,.32)',
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const SisiBelakangSulaman: React.FC = () => (
  <AbsoluteFill>
    <Sulaman />
    <Label mulai={-12} selesai={NARASI.n2 - 6} atas={360} ukuran={92} miring={-1.5}>Pernah merasa hidupmu kusut?</Label>
    <Label mulai={NARASI.n2} selesai={NARASI.n3 - 5} atas={400} miring={1.5}>Rencana yang putus.</Label>
    <Label mulai={NARASI.n3} selesai={NARASI.n4 - 5} atas={360} miring={-1}>Doa yang terasa belum dijawab.</Label>
    <Label mulai={NARASI.n4} selesai={W.menjauh + 6} atas={400} miring={1.2}>Orang yang pergi.</Label>
    <Label mulai={NARASI.n5 + 18} selesai={W.balik + 10} atas={215} gelap ukuran={64}>
      Mungkin, kamu hanya sedang melihat sisi belakangnya.
    </Label>
    <Label mulai={NARASI.n6} selesai={NARASI.n7 - 8} atas={190} gelap ukuran={62}>
      “Allah mengetahui, sedang kamu tidak mengetahui.”
      <div style={{fontSize: 34, fontWeight: 400, fontStyle: 'italic', marginTop: 14, color: '#efc05a'}}>QS. Al-Baqarah: 216</div>
    </Label>
    <Label mulai={NARASI.n7} atas={205} gelap ukuran={64}>
      Sabar. <br />
      Sulamannya belum selesai.
    </Label>
    <Label mulai={W.belumSelesai + 30} atas={1590} ukuran={58} miring={-2}>
      <span style={{fontFamily: 'Great Vibes', fontWeight: 400, fontSize: 74, lineHeight: 0.8}}>{TANDA_TANGAN}</span>
    </Label>
    {Object.entries(NARASI).map(([id, dari]) => (
      <Sequence key={id} name={id} from={dari}>
        <Audio src={staticFile(`audio/sulaman/${id}.wav`)} volume={0.9} />
      </Sequence>
    ))}
    <Audio src={staticFile('audio/sulaman/suasana.wav')} />
  </AbsoluteFill>
);
