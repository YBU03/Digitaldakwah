import {Composition} from 'remotion';
import {TesInstalasi} from './TesInstalasi';

export const Root: React.FC = () => (
  <Composition
    id="TesInstalasi"
    component={TesInstalasi}
    durationInFrames={90}
    fps={30}
    width={1080}
    height={1920}
  />
);
