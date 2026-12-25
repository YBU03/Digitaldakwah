import {existsSync} from 'node:fs';
import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);

// Di sesi cloud Claude Code, Chromium sudah tersedia di path ini.
// Di komputer sendiri, Remotion mengunduh browsernya otomatis.
const cloudChromium = '/opt/pw-browsers/chromium';
if (existsSync(cloudChromium)) {
  Config.setBrowserExecutable(cloudChromium);
  Config.setChromeMode('chrome-for-testing');
}
