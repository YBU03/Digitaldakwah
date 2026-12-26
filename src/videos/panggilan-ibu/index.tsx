import {Audio} from '@remotion/media';
import {AbsoluteFill, Sequence, random, staticFile, useCurrentFrame} from 'remotion';
import {S01} from './scenes/S01';
import {S02} from './scenes/S02';
import {S03} from './scenes/S03';
import {S04} from './scenes/S04';
import {S05} from './scenes/S05';
import {S06} from './scenes/S06';
import {S07} from './scenes/S07';
import {S08} from './scenes/S08';
import {S09} from './scenes/S09';
import {S10} from './scenes/S10';
import {S11} from './scenes/S11';
import {ADEGAN, NARASI} from './timeline';

const SCENES = {S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11};
const audio = (nama: string) => staticFile(`audio/panggilan-ibu/${nama}.wav`);

const Langit: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#070d1e,#14264a 65%,#3a4a72)'}}>
      <svg width={1080} height={1920}>
        {Array.from({length: 150}, (_, i) => {
          const y = (random(`y${i}`) * 1920 + f * 0.25) % 1920;
          // Kosongkan area ayat: bintang bisa terbaca sebagai titik huruf Arab.
          if (y > 540 && y < 1120) return null;
          return (
            <circle key={i} cx={random(`x${i}`) * 1080} cy={y} r={0.8 + random(`r${i}`) * 2.2} fill="#e8f0ff" opacity={0.2 + 0.5 * Math.abs(Math.sin(f / 28 + i))} />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const PanggilanIbu: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#070c18'}}>
    <Sequence name="Langit" from={ADEGAN.S10.dari}>
      <Langit />
    </Sequence>
    {(Object.keys(SCENES) as (keyof typeof SCENES)[]).map((id) => {
      const Adegan = SCENES[id];
      const {dari, sampai} = ADEGAN[id];
      return (
        <Sequence key={id} name={id} from={dari} durationInFrames={sampai - dari}>
          <Adegan />
        </Sequence>
      );
    })}
    {Object.entries(NARASI).map(([id, dari]) => (
      <Sequence key={id} name={id} from={dari}>
        <Audio src={audio(id)} volume={0.88} />
      </Sequence>
    ))}
    <Audio src={audio('suasana')} />
  </AbsoluteFill>
);
