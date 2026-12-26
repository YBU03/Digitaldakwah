import {Composition} from 'remotion';
import {TesInstalasi} from './TesInstalasi';
import {PanggilanIbu} from './videos/panggilan-ibu';
import * as waktuIbu from './videos/panggilan-ibu/timeline';
import {YunusAkhirTahun} from './videos/yunus-akhir-tahun';
import {DURASI, FPS} from './videos/yunus-akhir-tahun/timeline';

export const Root: React.FC = () => (
  <>
    <Composition
      id="PanggilanIbu"
      component={PanggilanIbu}
      durationInFrames={waktuIbu.DURASI}
      fps={waktuIbu.FPS}
      width={1080}
      height={1920}
    />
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
