import {AbsoluteFill, Easing, random, useCurrentFrame} from 'remotion';
import {Ayat, DoaYunus} from '../../../bersama/Ayat';
import {Teks, WARNA, jalan} from '../../../bersama/gaya';
import {ADEGAN, KATA, NARASI} from '../timeline';

const r = (f: number) => f - ADEGAN.S05.dari;

export const S05: React.FC = () => {
  const f = useCurrentFrame();
  const naik = jalan(f, [0, 34], [760, 470]);
  const terang = jalan(f, [0, 200], [380, 820]);
  const fajar = jalan(f, [r(ADEGAN.S05.sampai) - 12, r(ADEGAN.S05.sampai)], [0, 1]);

  return (
    <AbsoluteFill style={{backgroundColor: '#0b0a10'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="doa">
            <stop offset="0" stopColor="#f0c36a" stopOpacity={0.42} />
            <stop offset="0.5" stopColor="#b9762f" stopOpacity={0.14} />
            <stop offset="1" stopColor="#b9762f" stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={540} cy={naik} r={terang} fill="url(#doa)" />
        <circle cx={540} cy={naik} r={jalan(f, [0, 34], [46, 22]) + Math.sin(f / 9) * 2} fill="#fff3d0" />
        {Array.from({length: 34}, (_, i) => (
          <circle key={i} cx={random(`d${i}`) * 1080 + Math.sin(f / 30 + i) * 18} cy={1750 - ((random(`e${i}`) * 1500 + f * (1 + random(`g${i}`) * 2)) % 1500)} r={1.5 + random(`h${i}`) * 3} fill="#f0c36a" opacity={0.35 * Math.abs(Math.sin(f / 26 + i))} />
        ))}
      </svg>
      <Teks mulai={3} selesai={r(NARASI.n6) + 8} atas={1130} ukuran={64} font="Poppins" tebal={400}>
        Di sana, beliau berdoa:
      </Teks>
      <Ayat mulai={r(KATA.berdoa)} atas={560}>
        <DoaYunus />
      </Ayat>
      <Teks mulai={r(NARASI.n6) + 4} atas={1090} ukuran={50} font="Poppins" tebal={600}>
        Tidak ada tuhan selain Engkau.
      </Teks>
      <Teks mulai={r(KATA.mahasuci)} atas={1168} ukuran={50} font="Poppins" tebal={600}>
        Mahasuci Engkau.
      </Teks>
      <Teks mulai={r(KATA.sungguh)} atas={1246} ukuran={50} font="Poppins" tebal={600}>
        Sungguh, aku termasuk orang-orang yang zalim.
      </Teks>
      <Teks mulai={r(NARASI.n6) + 4} atas={1410} ukuran={36} font="Poppins" tebal={400} warna={WARNA.emas}>
        QS. Al-Anbiya: 87
      </Teks>
      <AbsoluteFill style={{backgroundColor: '#04141c', opacity: fajar}} />
    </AbsoluteFill>
  );
};
