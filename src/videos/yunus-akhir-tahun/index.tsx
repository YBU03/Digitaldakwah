import {Audio} from '@remotion/media';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Laut} from './Laut';
import {S01} from './scenes/S01';
import {S02} from './scenes/S02';
import {S03} from './scenes/S03';
import {S04} from './scenes/S04';
import {S05} from './scenes/S05';
import {S06} from './scenes/S06';
import {S07} from './scenes/S07';
import {ADEGAN, NARASI} from './timeline';

const SCENES = {S01, S02, S03, S04, S05, S06, S07};
const audio = (nama: string) => staticFile(`audio/yunus-akhir-tahun/${nama}.wav`);

export const YunusAkhirTahun: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#04141c'}}>
      {f < ADEGAN.S02.sampai && <Laut />}
      {f >= ADEGAN.S05.dari && <Laut fajar />}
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
      <Audio src={audio('suasana')} volume={0.35} />
    </AbsoluteFill>
  );
};
