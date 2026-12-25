import {Audio} from '@remotion/media';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Kampung} from './Kampung';
import {Laut} from './Laut';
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
const audio = (nama: string) => staticFile(`audio/yunus-akhir-tahun/${nama}.wav`);

export const YunusAkhirTahun: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#04141c'}}>
      {f < ADEGAN.S02.sampai && <Laut />}
      {f >= ADEGAN.S06.dari && f < ADEGAN.S08.dari && <Laut fajar />}
      {f >= ADEGAN.S08.dari && <Kampung />}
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
