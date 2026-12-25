import {Composition} from 'remotion';
import {TesInstalasi} from './TesInstalasi';
import {YunusAkhirTahun} from './videos/yunus-akhir-tahun';
import {DURASI, FPS} from './videos/yunus-akhir-tahun/timeline';

export const Root: React.FC = () => (
  <>
    <Composition
      id="YunusAkhirTahun"
      component={YunusAkhirTahun}
      durationInFrames={DURASI}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="TesInstalasi"
      component={TesInstalasi}
      durationInFrames={90}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
