// Semua waktu dalam frame. Harus selalu sama dengan TREATMENT.md.
export const FPS = 30;
export const DURASI = 1800;

export const ADEGAN = {
  S01: {dari: 0, sampai: 129},
  S02: {dari: 129, sampai: 324},
  S03: {dari: 324, sampai: 447},
  S04: {dari: 447, sampai: 600},
  S05: {dari: 600, sampai: 852},
  S06: {dari: 852, sampai: 1083},
  S07: {dari: 1083, sampai: 1152},
  S08: {dari: 1152, sampai: 1401},
  S09: {dari: 1401, sampai: 1566},
  S10: {dari: 1566, sampai: 1734},
  S11: {dari: 1734, sampai: 1800},
} as const;

export const NARASI = {
  n1: 6,
  n2: 132,
  n3: 327,
  n4: 453,
  n5: 603,
  n6: 669,
  n7: 855,
  n8: 963,
  n9: 1092,
  n10: 1161,
  n11: 1311,
  n12: 1407,
  n13: 1572,
} as const;

// Frame absolut saat frasa mulai terdengar.
export const KATA = {
  luka: 53,
  ikan: 250,
  malam: 327,
  lautan: 368,
  perut: 412,
  mendengar: 510,
  kecuali: 560,
  berdoa: 632,
  mahasuci: 724,
  sungguh: 765,
  menyelamatkan: 902,
  demikianlah: 1006,
  kotor: 1236,
  akui: 1437,
  ampun: 1472,
  pintu: 1507,
} as const;
