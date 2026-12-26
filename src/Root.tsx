import {Composition} from 'remotion';
import {TesInstalasi} from './TesInstalasi';
import * as kata from './videos/kata-kehidupan';
import {KONTEN} from './videos/kata-kehidupan/konten';
import {PanggilanIbu} from './videos/panggilan-ibu';
import * as waktuIbu from './videos/panggilan-ibu/timeline';
import {YunusAkhirTahun} from './videos/yunus-akhir-tahun';
import {DURASI, FPS} from './videos/yunus-akhir-tahun/timeline';

export const Root: React.FC = () => (
  <>
    {KONTEN.map((konten) => (
      <Composition
        key={konten.id}
        id={konten.id}
        component={kata.KataKehidupan}
        defaultProps={{konten}}
        durationInFrames={kata.DURASI}
        fps={kata.FPS}
        width={1080}
        height={1920}
      />
    ))}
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
