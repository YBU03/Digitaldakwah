// Semua waktu dalam frame. Harus selalu sama dengan TREATMENT.md.
export const FPS = 30;
export const DURASI = 900;

export const ADEGAN = {
  S01: {dari: 0, sampai: 93},
  S02: {dari: 93, sampai: 276},
  S03: {dari: 276, sampai: 384},
  S04: {dari: 384, sampai: 606},
  S05: {dari: 606, sampai: 690},
  S06: {dari: 690, sampai: 843},
  S07: {dari: 843, sampai: 900},
} as const;

export const NARASI = {
  n1: 6,
  n2: 96,
  n3: 279,
  n4: 387,
  n5: 447,
  n6: 612,
  n7: 693,
} as const;

// Frame absolut saat frasa mulai terdengar.
export const KATA = {
  sesali: 49,
  ikan: 210,
  malam: 279,
  lautan: 315,
  perut: 353,
  berdoa: 413,
  mahasuci: 497,
  sungguh: 534,
  menyelamatkan: 656,
  akui: 736,
  ampun: 769,
  pintu: 801,
} as const;
