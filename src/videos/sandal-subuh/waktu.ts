import {buatWaktu} from '../../bersama/film/waktu';
import naskah from './naskah.json';
import data from './waktu.json';

export const {DURASI, BARIS, ADEGAN, baris} = buatWaktu(naskah, data);
