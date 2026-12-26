// Semua waktu dalam frame. Harus selalu sama dengan TREATMENT.md.
export const FPS = 30;
export const DURASI = 1800;

export const ADEGAN = {
  S01: {dari: 0, sampai: 150},
  S02: {dari: 150, sampai: 300},
  S03: {dari: 300, sampai: 486},
  S04: {dari: 486, sampai: 666},
  S05: {dari: 666, sampai: 819},
  S06: {dari: 819, sampai: 951},
  S07: {dari: 951, sampai: 1146},
  S08: {dari: 1146, sampai: 1470},
  S09: {dari: 1470, sampai: 1599},
  S10: {dari: 1599, sampai: 1752},
  S11: {dari: 1752, sampai: 1800},
} as const;

export const NARASI = {
  n1: 9,
  n2: 156,
  n3: 303,
  n4: 396,
  n5: 492,
  n6: 675,
  n7: 831,
  n8: 960,
  n9: 1152,
  n10: 1260,
  n11: 1476,
  n12: 1605,
} as const;

// Frame absolut saat frasa mulai terdengar.
export const KATA = {
  tujuhBelas: 51,
  semuanya: 110,
  nanti: 194,
  membalik: 247,
  kembangApi: 527,
  ponselItu: 567,
  berhenti: 606,
  menelepon: 703,
  mengangkat: 744,
  bukanIbu: 773,
  piringIbu: 1044,
  piringRaka: 1088,
  ibuCuma: 1327,
  sebelumTidur: 1409,
  telepon: 1524,
  jangan: 1561,
  kirimkan: 1646,
} as const;

/** Ubah frame absolut menjadi relatif terhadap awal adegan. */
export const relatif = (id: keyof typeof ADEGAN) => (frame: number) =>
  frame - ADEGAN[id].dari;
