import {Composition} from 'remotion';
import {TesInstalasi} from './TesInstalasi';
import * as kata from './videos/kata-kehidupan';
import {KONTEN} from './videos/kata-kehidupan/konten';
import {PanggilanIbu} from './videos/panggilan-ibu';
import * as waktuIbu from './videos/panggilan-ibu/timeline';
import {MukenaIbu} from './videos/mukena-ibu';
import * as waktuMukena from './videos/mukena-ibu/waktu';
import {BukanMilikKita} from './videos/bukan-milik-kita';
import * as waktuMilik from './videos/bukan-milik-kita/waktu';
import {FotoTanpaIbu} from './videos/foto-tanpa-ibu';
import * as waktuFoto from './videos/foto-tanpa-ibu/waktu';
import {IjazahDiLemari} from './videos/ijazah-di-lemari';
import * as waktuIjazah from './videos/ijazah-di-lemari/waktu';
import {IbuSudahKenyang} from './videos/ibu-sudah-kenyang';
import * as waktuKenyang from './videos/ibu-sudah-kenyang/waktu';
import {HalamanTerakhir} from './videos/halaman-terakhir';
import * as waktuHalaman from './videos/halaman-terakhir/waktu';
import {BerangkatKerja} from './videos/berangkat-kerja';
import * as waktuBerangkat from './videos/berangkat-kerja/waktu';
import {TempatKosong} from './videos/tempat-kosong';
import * as waktuTempat from './videos/tempat-kosong/waktu';
import {SandalSubuh} from './videos/sandal-subuh';
import * as waktuSandal from './videos/sandal-subuh/waktu';
import {SisiBelakangSulaman} from './videos/sulaman';
import * as waktuSulaman from './videos/sulaman/timeline';
import {YunusAkhirTahun} from './videos/yunus-akhir-tahun';
import {DURASI, FPS} from './videos/yunus-akhir-tahun/timeline';

export const Root: React.FC = () => (
  <>
    <Composition
      id="MukenaIbu"
      component={MukenaIbu}
      durationInFrames={waktuMukena.DURASI}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="BukanMilikKita"
      component={BukanMilikKita}
      durationInFrames={waktuMilik.DURASI}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="FotoTanpaIbu"
      component={FotoTanpaIbu}
      durationInFrames={waktuFoto.DURASI}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="IjazahDiLemari"
      component={IjazahDiLemari}
      durationInFrames={waktuIjazah.DURASI}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="IbuSudahKenyang"
      component={IbuSudahKenyang}
      durationInFrames={waktuKenyang.DURASI}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="HalamanTerakhir"
      component={HalamanTerakhir}
      durationInFrames={waktuHalaman.DURASI}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="BerangkatKerja"
      component={BerangkatKerja}
      durationInFrames={waktuBerangkat.DURASI}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="TempatKosong"
      component={TempatKosong}
      durationInFrames={waktuTempat.DURASI}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="SandalSubuh"
      component={SandalSubuh}
      durationInFrames={waktuSandal.DURASI}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="SisiBelakangSulaman"
      component={SisiBelakangSulaman}
      durationInFrames={waktuSulaman.DURASI}
      fps={waktuSulaman.FPS}
      width={1080}
      height={1920}
    />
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
