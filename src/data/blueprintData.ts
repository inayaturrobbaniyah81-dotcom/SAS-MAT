import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas VI) Mata Pelajaran Matematika
 * Lingkup Materi: Bab 1 (Pecahan dan Desimal) & Bab 2 (Rasio)
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal sesuai 8 KKTP Matematika Kelas VI
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '1. Perkalian pecahan: Peserta didik mampu menyelesaikan perkalian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan gambar 4 gelas ukur yang masing-masing berisi 3/5 liter air, peserta didik dapat menentukan volume air seluruhnya menggunakan perkalian bilangan asli dengan pecahan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '1. Perkalian pecahan: Peserta didik mampu menyelesaikan perkalian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan konteks berat gula dalam 36 kantong masing-masing 3/4 kg, peserta didik dapat menghitung berat seluruh gula menggunakan perkalian pecahan dengan bilangan asli.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '1. Perkalian pecahan: Peserta didik mampu menyelesaikan perkalian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan masalah kontekstual luas lahan kebun yang sebagian (2/7 bagian) ditanami pohon mangga, peserta didik dapat menghitung luas bagian kebun tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '2. Pembagian pecahan: Peserta didik mampu menyelesaikan pembagian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan gambar pita sepanjang 6 meter yang dipotong menjadi bagian-bagian sama panjang berukuran 3/4 meter, peserta didik dapat menentukan banyak potongan pita yang dihasilkan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '2. Pembagian pecahan: Peserta didik mampu menyelesaikan pembagian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan permasalahan kontekstual 4/5 liter jus jeruk yang dituangkan sama banyak ke dalam 4 gelas, peserta didik dapat menentukan isi setiap gelas.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '3. Bilangan desimal: Peserta didik mampu membaca, menulis, menentukan nilai tempat, membandingkan, dan mengurutkan bilangan desimal.',
    indikatorSoal:
      'Disajikan nama bilangan desimal dalam bentuk kata-kata, peserta didik dapat menuliskan lambang bilangan desimal dengan memperhatikan nilai tempat persepuluhan, perseratusan, dan perseribuan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '3. Bilangan desimal: Peserta didik mampu membaca, menulis, menentukan nilai tempat, membandingkan, dan mengurutkan bilangan desimal.',
    indikatorSoal:
      'Disajikan gambar petak seratus (10 × 10) dengan 35 petak diarsir, peserta didik dapat mengubah nilai bagian yang diarsir menjadi bentuk bilangan desimal dan pecahan paling sederhana.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '3. Bilangan desimal: Peserta didik mampu membaca, menulis, menentukan nilai tempat, membandingkan, dan mengurutkan bilangan desimal.',
    indikatorSoal:
      'Disajikan data catatan waktu tempuh lomba lari 100 meter dalam bilangan desimal, peserta didik dapat membandingkan dan mengurutkan bilangan desimal dari terkecil ke terbesar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '4. Operasi desimal: Peserta didik mampu menyelesaikan operasi penjumlahan, pengurangan, perkalian, dan pembagian bilangan desimal.',
    indikatorSoal:
      'Disajikan permasalahan sehari-hari tentang berat belanjaan dalam bilangan desimal, peserta didik dapat menyelesaikan operasi penjumlahan dan pengurangan desimal.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '4. Operasi desimal: Peserta didik mampu menyelesaikan operasi penjumlahan, pengurangan, perkalian, dan pembagian bilangan desimal.',
    indikatorSoal:
      'Disajikan ukuran panjang dan lebar papan kayu dalam bilangan desimal, peserta didik dapat menghitung luas papan menggunakan operasi perkalian bilangan desimal.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '4. Operasi desimal: Peserta didik mampu menyelesaikan operasi penjumlahan, pengurangan, perkalian, dan pembagian bilangan desimal.',
    indikatorSoal:
      'Disajikan masalah sehari-hari pengemasan 7,5 liter minyak goreng ke dalam botol berkapasitas 0,25 liter beserta harga per botol, peserta didik dapat menentukan hasil penjualan seluruh minyak.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      '5. Konsep rasio: Peserta didik mampu memahami dan menyatakan perbandingan dua besaran dalam bentuk rasio.',
    indikatorSoal:
      'Disajikan gambar keranjang berisi 6 apel merah dan 9 jeruk, peserta didik dapat menentukan rasio bagian terhadap keseluruhan dalam bentuk paling sederhana.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      '5. Konsep rasio: Peserta didik mampu memahami dan menyatakan perbandingan dua besaran dalam bentuk rasio.',
    indikatorSoal:
      'Disajikan data jumlah seluruh siswa di kelas dan banyak siswa laki-laki, peserta didik dapat menentukan rasio keseluruhan siswa terhadap banyak siswa perempuan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      '6. Kesamaan rasio: Peserta didik mampu menentukan rasio senilai, rasio ekuivalen, dan menyederhanakan rasio.',
    indikatorSoal:
      'Disajikan jumlah dua kelompok kelereng (24 putih dan 36 biru), peserta didik dapat menentukan bentuk rasio paling sederhana beserta rasio ekuivalennya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      '6. Kesamaan rasio: Peserta didik mampu menentukan rasio senilai, rasio ekuivalen, dan menyederhanakan rasio.',
    indikatorSoal:
      'Disajikan gambar tabel takaran resep adonan kue, peserta didik dapat menentukan nilai yang belum diketahui pada kesamaan rasio.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      '7. Rasio satuan: Peserta didik mampu menentukan rasio satuan dan menggunakannya untuk menyelesaikan permasalahan sehari-hari.',
    indikatorSoal:
      'Disajikan gambar paket 4 buku tulis dengan harga total Rp24.000,00, peserta didik dapat menentukan harga satuan dan menghitung harga 7 buku tulis.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      '7. Rasio satuan: Peserta didik mampu menentukan rasio satuan dan menggunakannya untuk menyelesaikan permasalahan sehari-hari.',
    indikatorSoal:
      'Disajikan harga dua paket beras berbeda berat di dua toko, peserta didik dapat menentukan rasio satuan per kg dan membandingkan selisih harganya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      '8. Penerapan rasio: Peserta didik mampu menganalisis dan menyelesaikan masalah kontekstual menggunakan konsep rasio.',
    indikatorSoal:
      'Disajikan gambar denah kebun sekolah berukuran 8 cm × 5 cm dengan skala 1 : 200, peserta didik dapat menganalisis panjang dan lebar sebenarnya untuk menghitung luas kebun sebenarnya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '2. Pembagian pecahan: Peserta didik mampu menyelesaikan pembagian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan gambar pita sepanjang 3 meter yang dipotong berukuran 3/4 meter serta tiga pernyataan operasi perkalian dan pembagian pecahan, peserta didik dapat memilih lebih dari satu pernyataan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '3. Bilangan desimal: Peserta didik mampu membaca, menulis, menentukan nilai tempat, membandingkan, dan mengurutkan bilangan desimal.',
    indikatorSoal:
      'Disajikan berat tiga jenis buah dalam bentuk desimal dan pecahan, peserta didik dapat mengevaluasi dan memilih pernyataan yang benar mengenai konversi pecahan ke desimal, pengurutan, dan penjumlahan desimal.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      '6. Kesamaan rasio: Peserta didik mampu menentukan rasio senilai, rasio ekuivalen, dan menyederhanakan rasio.',
    indikatorSoal:
      'Disajikan gambar kotak berisi 12 kelereng biru dan 8 kelereng merah, peserta didik dapat memilih semua pernyataan benar terkait rasio bagian terhadap bagian, bagian terhadap keseluruhan, dan rasio ekuivalen.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '1. Perkalian pecahan: Peserta didik mampu menyelesaikan perkalian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan narasi pembuatan 8 loyang kue masing-masing 3/4 kg tepung dan 5 botol sirup masing-masing 2/5 liter, peserta didik dapat menentukan kebenaran (Benar/Salah) pada tiga pernyataan perkalian pecahan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '2. Pembagian pecahan: Peserta didik mampu menyelesaikan pembagian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan gambar pengemasan 4 liter madu ke botol 2/5 liter dan pembagian 3/4 kg cokelat ke 3 stoples, peserta didik dapat menilai kebenaran (Benar/Salah) tiga pernyataan pembagian pecahan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '3. Bilangan desimal: Peserta didik mampu membaca, menulis, menentukan nilai tempat, membandingkan, dan mengurutkan bilangan desimal.',
    indikatorSoal:
      'Disajikan bilangan desimal 34,625 serta bilangan 0,65; 0,605; dan 0,6, peserta didik dapat menentukan kebenaran (Benar/Salah) terkait nilai tempat, perbandingan desimal, dan konversi ke pecahan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      '4. Operasi desimal: Peserta didik mampu menyelesaikan operasi penjumlahan, pengurangan, perkalian, dan pembagian bilangan desimal.',
    indikatorSoal:
      'Disajikan narasi panjang pita 4,5 meter yang dipotong 1,75 meter dan sisanya dibagi rata menjadi 5 bagian, peserta didik dapat menilai kebenaran (Benar/Salah) operasi pengurangan, pembagian, dan perkalian desimal.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      '5. Konsep rasio: Peserta didik mampu memahami dan menyatakan perbandingan dua besaran dalam bentuk rasio.',
    indikatorSoal:
      'Disajikan gambar rak buku berisi 8 buku cerita dan 12 buku pelajaran, peserta didik dapat menentukan kebenaran (Benar/Salah) rasio bagian terhadap bagian, bagian terhadap keseluruhan, dan keseluruhan terhadap bagian.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      '6. Kesamaan rasio: Peserta didik mampu menentukan rasio senilai, rasio ekuivalen, dan menyederhanakan rasio.',
    indikatorSoal:
      'Disajikan perbandingan campuran minuman sari jeruk dan air putih (3 : 5), peserta didik dapat mengevaluasi kebenaran (Benar/Salah) dari tiga pernyataan kesamaan dan perbandingan dua rasio.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      '7. Rasio satuan: Peserta didik mampu menentukan rasio satuan dan menggunakannya untuk menyelesaikan permasalahan sehari-hari.',
    indikatorSoal:
      'Disajikan gambar perbandingan dua paket penjualan susu kotak (Paket Hemat 6 kotak Rp27.000,00 dan Paket Besar 10 kotak Rp42.000,00), peserta didik dapat menilai kebenaran (Benar/Salah) pernyataan rasio satuan dan total harga.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      '8. Penerapan rasio: Peserta didik mampu menganalisis dan menyelesaikan masalah kontekstual menggunakan konsep rasio.',
    indikatorSoal:
      'Disajikan rasio tabungan Rani dan Sinta (4 : 7) beserta jumlah total tabungan mereka Rp220.000,00, peserta didik dapat menentukan kebenaran (Benar/Salah) jumlah bagian, besar uang masing-masing, dan selisihnya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      '8. Penerapan rasio: Peserta didik mampu menganalisis dan menyelesaikan masalah kontekstual menggunakan konsep rasio.',
    indikatorSoal:
      'Disajikan gambar denah taman bermain berukuran 10 cm × 6 cm pada skala 1 : 300, peserta didik dapat menganalisis dan menentukan kebenaran (Benar/Salah) panjang sebenarnya, lebar sebenarnya, dan keliling sebenarnya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  // Gunakan data dari definisi atau field internal question, atau inferensi logis
  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu menerapkan konsep materi ${q.topic} dalam menyelesaikan permasalahan matematika.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus masalah tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('skala') || t.includes('denah')) {
    return 'Pengukuran';
  }
  if (t.includes('rasio') || t.includes('perbandingan')) {
    return 'Aljabar';
  }
  if (t.includes('bilangan') || t.includes('pecahan') || t.includes('desimal')) {
    return 'Bilangan';
  }
  return 'Bilangan';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  // Distribusi Elemen
  const elemenCountMap: Record<string, number> = {};
  // Distribusi Level Kognitif
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  // Distribusi Tingkat Kesukaran
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  // Distribusi Bentuk Soal
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    // Elemen
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    // Level
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    // Diff
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
