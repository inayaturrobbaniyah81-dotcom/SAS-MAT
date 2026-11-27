import { Question } from '../types';
import {
  SVG_Q1_GELAS_UKUR,
  SVG_Q4_PITA_BAGI,
  SVG_Q7_PETAK_DESIMAL,
  SVG_Q12_KERANJANG_BUAH,
  SVG_Q15_TABEL_RESEP,
  SVG_Q16_BUKU_SATUAN,
  SVG_Q18_DENAH_KEBUN,
  SVG_Q19_PITA_PGK,
  SVG_Q21_KELERENG,
  SVG_Q23_MADU_BAGI,
  SVG_Q26_RAK_BUKU,
  SVG_Q28_PAKET_SUSU,
  SVG_Q30_DENAH_TAMAN,
} from './questionIllustrations';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // PILIHAN GANDA (18 SOAL: ID 1 - 18)
  // =========================================================================

  // --- KKTP 1: Perkalian Pecahan (3 PG) ---
  {
    id: 1,
    type: 'pg',
    topic: 'Perkalian Pecahan (Bilangan Asli × Pecahan)',
    difficulty: 'Mudah',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    tujuanPembelajaran:
      '1. Perkalian pecahan: Peserta didik mampu menyelesaikan perkalian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan gambar 4 gelas ukur yang masing-masing berisi 3/5 liter air, peserta didik dapat menentukan volume air seluruhnya menggunakan perkalian bilangan asli dengan pecahan.',
    imageSvg: SVG_Q1_GELAS_UKUR,
    imageCaption: 'Gambar 4 gelas ukur masing-masing berisi 3/5 liter air',
    text: 'Perhatikan gambar empat gelas ukur di atas. Jika setiap gelas ukur berisi 3/5 liter air, maka jumlah seluruh air dari keempat gelas ukur tersebut adalah...',
    options: [
      { id: 'A', text: '1 4/5 liter' },
      { id: 'B', text: '2 2/5 liter' },
      { id: 'C', text: '2 3/5 liter' },
      { id: 'D', text: '3 1/5 liter' },
    ],
    correctAnswer: 'B',
    explanation:
      'Banyak air seluruhnya = 4 × 3/5 liter = 12/5 liter.\nJika diubah ke pecahan campuran: 12 ÷ 5 = 2 sisa 2, sehingga hasilnya 2 2/5 liter.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Perkalian Pecahan (Pecahan × Bilangan Asli)',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '1. Perkalian pecahan: Peserta didik mampu menyelesaikan perkalian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan konteks berat gula dalam 36 kantong masing-masing 3/4 kg, peserta didik dapat menghitung berat seluruh gula menggunakan perkalian pecahan dengan bilangan asli.',
    text: 'Seorang pedagang sembako memiliki 36 kantong plastik berisi gula pasir. Setiap kantong berisi 3/4 kg gula pasir. Berat seluruh gula pasir yang dimiliki pedagang tersebut adalah...',
    options: [
      { id: 'A', text: '24 kg' },
      { id: 'B', text: '27 kg' },
      { id: 'C', text: '30 kg' },
      { id: 'D', text: '48 kg' },
    ],
    correctAnswer: 'B',
    explanation:
      'Berat seluruh gula pasir = 3/4 × 36 kg.\n36 ÷ 4 = 9, kemudian 3 × 9 = 27 kg.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Perkalian Pecahan (Masalah Kontekstual)',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '1. Perkalian pecahan: Peserta didik mampu menyelesaikan perkalian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan masalah kontekstual luas lahan kebun yang sebagian (2/7 bagian) ditanami pohon mangga, peserta didik dapat menghitung luas bagian kebun tersebut.',
    text: 'Pak Made memiliki lahan kebun seluas 420 m². Sebanyak 2/7 bagian dari seluruh luas kebun tersebut ditanami pohon mangga, sedangkan sisanya ditanami sayuran. Luas lahan kebun yang ditanami pohon mangga adalah...',
    options: [
      { id: 'A', text: '60 m²' },
      { id: 'B', text: '120 m²' },
      { id: 'C', text: '140 m²' },
      { id: 'D', text: '300 m²' },
    ],
    correctAnswer: 'B',
    explanation:
      'Luas kebun mangga = 2/7 × 420 m².\n420 ÷ 7 = 60, kemudian 2 × 60 = 120 m².',
  },

  // --- KKTP 2: Pembagian Pecahan (2 PG) ---
  {
    id: 4,
    type: 'pg',
    topic: 'Pembagian Pecahan (Bilangan Asli ÷ Pecahan)',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '2. Pembagian pecahan: Peserta didik mampu menyelesaikan pembagian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan gambar pita sepanjang 6 meter yang dipotong menjadi bagian-bagian sama panjang berukuran 3/4 meter, peserta didik dapat menentukan banyak potongan pita yang dihasilkan.',
    imageSvg: SVG_Q4_PITA_BAGI,
    imageCaption: 'Ilustrasi pita sepanjang 6 meter dipotong masing-masing 3/4 meter',
    text: 'Perhatikan gambar ilustrasi pita di atas. Kakak memiliki pita sepanjang 6 meter dan ingin memotongnya sama panjang menjadi masing-masing berukuran 3/4 meter. Banyak potongan pita yang dihasilkan adalah...',
    options: [
      { id: 'A', text: '4 potong' },
      { id: 'B', text: '6 potong' },
      { id: 'C', text: '8 potong' },
      { id: 'D', text: '9 potong' },
    ],
    correctAnswer: 'C',
    explanation:
      'Banyak potongan pita = 6 ÷ 3/4 = 6 × 4/3 = 24/3 = 8 potong.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Pembagian Pecahan (Pecahan ÷ Bilangan Asli)',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '2. Pembagian pecahan: Peserta didik mampu menyelesaikan pembagian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan permasalahan kontekstual 4/5 liter jus jeruk yang dituangkan sama banyak ke dalam 4 gelas, peserta didik dapat menentukan isi setiap gelas.',
    text: 'Ibu membuat 4/5 liter jus jeruk segar. Seluruh jus jeruk tersebut akan dituangkan sama banyak ke dalam 4 gelas. Banyak jus jeruk di dalam setiap gelas adalah...',
    options: [
      { id: 'A', text: '1/5 liter' },
      { id: 'B', text: '1/4 liter' },
      { id: 'C', text: '2/5 liter' },
      { id: 'D', text: '16/5 liter' },
    ],
    correctAnswer: 'A',
    explanation:
      'Isi tiap gelas = 4/5 ÷ 4 = 4/5 × 1/4 = 4/20 = 1/5 liter.',
  },

  // --- KKTP 3: Bilangan Desimal (3 PG) ---
  {
    id: 6,
    type: 'pg',
    topic: 'Bilangan Desimal (Membaca, Menulis & Nilai Tempat)',
    difficulty: 'Mudah',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    tujuanPembelajaran:
      '3. Bilangan desimal: Peserta didik mampu membaca, menulis, menentukan nilai tempat, membandingkan, dan mengurutkan bilangan desimal.',
    indikatorSoal:
      'Disajikan nama bilangan desimal dalam bentuk kata-kata, peserta didik dapat menuliskan lambang bilangan desimal dengan memperhatikan nilai tempat persepuluhan, perseratusan, dan perseribuan.',
    text: 'Penulisan lambang bilangan desimal yang tepat dari "dua puluh lima koma nol tujuh empat" adalah...',
    options: [
      { id: 'A', text: '25,74' },
      { id: 'B', text: '25,074' },
      { id: 'C', text: '25,704' },
      { id: 'D', text: '250,74' },
    ],
    correctAnswer: 'B',
    explanation:
      '"Dua puluh lima" = 25 (puluhan 2, satuan 5).\n"koma nol tujuh empat" = ,074 (persepuluhan 0, perseratusan 7, perseribuan 4).\nJadi penulisan yang tepat adalah 25,074.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Bilangan Desimal (Konversi Pecahan & Desimal)',
    difficulty: 'Mudah',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    tujuanPembelajaran:
      '3. Bilangan desimal: Peserta didik mampu membaca, menulis, menentukan nilai tempat, membandingkan, dan mengurutkan bilangan desimal.',
    indikatorSoal:
      'Disajikan gambar petak seratus (10 × 10) dengan 35 petak diarsir, peserta didik dapat mengubah nilai bagian yang diarsir menjadi bentuk bilangan desimal dan pecahan paling sederhana.',
    imageSvg: SVG_Q7_PETAK_DESIMAL,
    imageCaption: 'Petak seratus dengan 35 petak berwarna biru dari 100 petak',
    text: 'Perhatikan gambar petak seratus di atas. Nilai bagian yang berwarna biru jika dinyatakan dalam bentuk bilangan desimal dan pecahan paling sederhana berturut-turut adalah...',
    options: [
      { id: 'A', text: '0,35 dan 7/20' },
      { id: 'B', text: '0,35 dan 7/25' },
      { id: 'C', text: '0,035 dan 7/20' },
      { id: 'D', text: '3,5 dan 7/2' },
    ],
    correctAnswer: 'A',
    explanation:
      'Banyak petak biru = 35 dari 100 petak = 35/100.\nDalam bentuk desimal = 0,35.\nPecahan paling sederhana (pembilang dan penyebut dibagi 5): 35/100 = 7/20.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Bilangan Desimal (Membandingkan & Mengurutkan)',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '3. Bilangan desimal: Peserta didik mampu membaca, menulis, menentukan nilai tempat, membandingkan, dan mengurutkan bilangan desimal.',
    indikatorSoal:
      'Disajikan data catatan waktu tempuh lomba lari 100 meter dalam bilangan desimal, peserta didik dapat membandingkan dan mengurutkan bilangan desimal dari terkecil ke terbesar.',
    text: 'Berikut adalah catatan waktu tempuh (dalam detik) empat siswa kelas VI pada lomba lari 100 meter:\n• Ani = 14,65 detik\n• Budi = 14,09 detik\n• Citra = 14,5 detik\n• Doni = 14,48 detik\n\nUrutan nama siswa mulai dari catatan waktu yang paling kecil (tercepat) ke paling besar adalah...',
    options: [
      { id: 'A', text: 'Budi, Doni, Citra, Ani' },
      { id: 'B', text: 'Budi, Citra, Doni, Ani' },
      { id: 'C', text: 'Ani, Citra, Doni, Budi' },
      { id: 'D', text: 'Doni, Budi, Citra, Ani' },
    ],
    correctAnswer: 'A',
    explanation:
      'Samakan dua angka di belakang koma untuk membandingkan:\nBudi = 14,09\nDoni = 14,48\nCitra = 14,50\nAni = 14,65\nUrutan dari terkecil ke terbesar: 14,09 < 14,48 < 14,50 < 14,65 (Budi, Doni, Citra, Ani).',
  },

  // --- KKTP 4: Operasi Desimal (3 PG) ---
  {
    id: 9,
    type: 'pg',
    topic: 'Operasi Desimal (Penjumlahan & Pengurangan)',
    difficulty: 'Mudah',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    tujuanPembelajaran:
      '4. Operasi desimal: Peserta didik mampu menyelesaikan operasi penjumlahan, pengurangan, perkalian, dan pembagian bilangan desimal.',
    indikatorSoal:
      'Disajikan permasalahan sehari-hari tentang berat belanjaan dalam bilangan desimal, peserta didik dapat menyelesaikan operasi penjumlahan dan pengurangan desimal.',
    text: 'Pak Rudi membeli 3,75 kg tepung terigu dan 2,5 kg gula pasir di toko. Saat di perjalanan pulang, kantong tepung terigu sedikit bocor sehingga berkurang 0,45 kg. Berat total tepung terigu dan gula pasir yang tersisa adalah...',
    options: [
      { id: 'A', text: '5,2 kg' },
      { id: 'B', text: '5,8 kg' },
      { id: 'C', text: '6,15 kg' },
      { id: 'D', text: '6,7 kg' },
    ],
    correctAnswer: 'B',
    explanation:
      'Jumlah awal = 3,75 + 2,50 = 6,25 kg.\nSisa setelah bocor = 6,25 - 0,45 = 5,80 kg atau 5,8 kg.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Operasi Desimal (Perkalian Desimal)',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '4. Operasi desimal: Peserta didik mampu menyelesaikan operasi penjumlahan, pengurangan, perkalian, dan pembagian bilangan desimal.',
    indikatorSoal:
      'Disajikan ukuran panjang dan lebar papan kayu dalam bilangan desimal, peserta didik dapat menghitung luas papan menggunakan operasi perkalian bilangan desimal.',
    text: 'Sebuah papan kayu berbentuk persegi panjang memiliki panjang 3,4 meter dan lebar 1,25 meter. Luas permukaan papan kayu tersebut adalah...',
    options: [
      { id: 'A', text: '4,15 m²' },
      { id: 'B', text: '4,25 m²' },
      { id: 'C', text: '4,65 m²' },
      { id: 'D', text: '42,5 m²' },
    ],
    correctAnswer: 'B',
    explanation:
      'Luas = panjang × lebar = 3,4 × 1,25.\n34 × 125 = 4.250.\nKarena terdapat 1 + 2 = 3 angka di belakang koma, hasilnya adalah 4,250 = 4,25 m².',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Operasi Desimal (Pembagian Desimal & Kontekstual)',
    difficulty: 'Sukar',
    elemen: 'Bilangan',
    levelKognitif: 'L3',
    tujuanPembelajaran:
      '4. Operasi desimal: Peserta didik mampu menyelesaikan operasi penjumlahan, pengurangan, perkalian, dan pembagian bilangan desimal.',
    indikatorSoal:
      'Disajikan masalah sehari-hari pengemasan 7,5 liter minyak goreng ke dalam botol berkapasitas 0,25 liter beserta harga per botol, peserta didik dapat menentukan hasil penjualan seluruh minyak.',
    text: 'Ibu memiliki 7,5 liter minyak goreng yang akan dikemas ke dalam botol-botol kecil berkapasitas 0,25 liter per botol. Jika setiap botol penuh dijual seharga Rp5.500,00, maka total uang hasil penjualan seluruh minyak goreng tersebut adalah...',
    options: [
      { id: 'A', text: 'Rp137.500,00' },
      { id: 'B', text: 'Rp150.000,00' },
      { id: 'C', text: 'Rp165.000,00' },
      { id: 'D', text: 'Rp180.000,00' },
    ],
    correctAnswer: 'C',
    explanation:
      'Banyak botol = 7,5 ÷ 0,25 = 750 ÷ 25 = 30 botol.\nTotal penjualan = 30 × Rp5.500,00 = Rp165.000,00.',
  },

  // --- KKTP 5: Konsep Rasio (2 PG) ---
  {
    id: 12,
    type: 'pg',
    topic: 'Konsep Rasio (Bagian terhadap Keseluruhan)',
    difficulty: 'Mudah',
    elemen: 'Aljabar',
    levelKognitif: 'L1',
    tujuanPembelajaran:
      '5. Konsep rasio: Peserta didik mampu memahami dan menyatakan perbandingan dua besaran dalam bentuk rasio.',
    indikatorSoal:
      'Disajikan gambar keranjang berisi 6 apel merah dan 9 jeruk, peserta didik dapat menentukan rasio bagian terhadap keseluruhan dalam bentuk paling sederhana.',
    imageSvg: SVG_Q12_KERANJANG_BUAH,
    imageCaption: 'Keranjang buah berisi 6 apel merah dan 9 jeruk',
    text: 'Perhatikan gambar isi keranjang buah di atas yang terdiri dari 6 buah apel merah dan 9 buah jeruk. Rasio banyak apel merah terhadap jumlah seluruh buah di dalam keranjang adalah...',
    options: [
      { id: 'A', text: '2 : 3' },
      { id: 'B', text: '2 : 5' },
      { id: 'C', text: '3 : 5' },
      { id: 'D', text: '5 : 2' },
    ],
    correctAnswer: 'B',
    explanation:
      'Banyak apel merah = 6 buah.\nJumlah seluruh buah = 6 + 9 = 15 buah.\nRasio apel terhadap seluruh buah = 6 : 15.\nSederhanakan dengan membagi kedua bilangan dengan 3 → 2 : 5.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Konsep Rasio (Keseluruhan terhadap Bagian)',
    difficulty: 'Sedang',
    elemen: 'Aljabar',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '5. Konsep rasio: Peserta didik mampu memahami dan menyatakan perbandingan dua besaran dalam bentuk rasio.',
    indikatorSoal:
      'Disajikan data jumlah seluruh siswa di kelas dan banyak siswa laki-laki, peserta didik dapat menentukan rasio keseluruhan siswa terhadap banyak siswa perempuan.',
    text: 'Jumlah seluruh siswa kelas VI SD N 3 Dangintukadaya adalah 28 orang. Jika banyak siswa laki-laki adalah 12 orang, maka rasio jumlah seluruh siswa terhadap banyak siswa perempuan adalah...',
    options: [
      { id: 'A', text: '3 : 4' },
      { id: 'B', text: '4 : 7' },
      { id: 'C', text: '7 : 3' },
      { id: 'D', text: '7 : 4' },
    ],
    correctAnswer: 'D',
    explanation:
      'Banyak siswa perempuan = 28 - 12 = 16 orang.\nRasio seluruh siswa terhadap siswa perempuan = 28 : 16.\nSederhanakan dengan membagi 4 → 7 : 4.',
  },

  // --- KKTP 6: Kesamaan Rasio (2 PG) ---
  {
    id: 14,
    type: 'pg',
    topic: 'Kesamaan Rasio (Menyederhanakan & Rasio Ekuivalen)',
    difficulty: 'Mudah',
    elemen: 'Aljabar',
    levelKognitif: 'L1',
    tujuanPembelajaran:
      '6. Kesamaan rasio: Peserta didik mampu menentukan rasio senilai, rasio ekuivalen, dan menyederhanakan rasio.',
    indikatorSoal:
      'Disajikan jumlah dua kelompok kelereng (24 putih dan 36 biru), peserta didik dapat menentukan bentuk rasio paling sederhana beserta rasio ekuivalennya.',
    text: 'Di dalam sebuah kotak terdapat 24 kelereng putih dan 36 kelereng biru. Bentuk rasio paling sederhana dan salah satu rasio yang senilai (ekuivalen) dengan perbandingan banyak kelereng putih terhadap kelereng biru berturut-turut adalah...',
    options: [
      { id: 'A', text: '2 : 3 dan 8 : 12' },
      { id: 'B', text: '2 : 3 dan 6 : 12' },
      { id: 'C', text: '3 : 4 dan 9 : 12' },
      { id: 'D', text: '4 : 6 dan 10 : 18' },
    ],
    correctAnswer: 'A',
    explanation:
      '24 : 36 disederhanakan dengan membagi 12 → 2 : 3.\nRasio yang senilai dengan 2 : 3 dapat diperoleh dengan mengalikan kedua angka dengan bilangan yang sama, misalnya dikali 4 → (2 × 4) : (3 × 4) = 8 : 12.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Kesamaan Rasio (Nilai yang Belum Diketahui)',
    difficulty: 'Sedang',
    elemen: 'Aljabar',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '6. Kesamaan rasio: Peserta didik mampu menentukan rasio senilai, rasio ekuivalen, dan menyederhanakan rasio.',
    indikatorSoal:
      'Disajikan gambar tabel takaran resep adonan kue, peserta didik dapat menentukan nilai yang belum diketahui pada kesamaan rasio.',
    imageSvg: SVG_Q15_TABEL_RESEP,
    imageCaption: 'Tabel perbandingan takaran tepung terigu dan telur pada resep adonan kue',
    text: 'Perhatikan gambar tabel resep adonan kue di atas. Agar cita rasa adonan besar tetap sama dengan adonan kecil, maka rasio tepung terigu dan telur harus dibuat senilai. Banyak telur ayam yang dibutuhkan untuk 8 gelas tepung terigu adalah...',
    options: [
      { id: 'A', text: '9 butir' },
      { id: 'B', text: '10 butir' },
      { id: 'C', text: '12 butir' },
      { id: 'D', text: '16 butir' },
    ],
    correctAnswer: 'C',
    explanation:
      'Rasio adonan kecil = 2 gelas tepung : 3 butir telur.\nUntuk 8 gelas tepung (2 × 4 = 8), banyak telur juga dikalikan 4:\n3 × 4 = 12 butir telur.',
  },

  // --- KKTP 7: Rasio Satuan (2 PG) ---
  {
    id: 16,
    type: 'pg',
    topic: 'Rasio Satuan (Harga Satuan)',
    difficulty: 'Mudah',
    elemen: 'Aljabar',
    levelKognitif: 'L1',
    tujuanPembelajaran:
      '7. Rasio satuan: Peserta didik mampu menentukan rasio satuan dan menggunakannya untuk menyelesaikan permasalahan sehari-hari.',
    indikatorSoal:
      'Disajikan gambar paket 4 buku tulis dengan harga total Rp24.000,00, peserta didik dapat menentukan harga satuan dan menghitung harga 7 buku tulis.',
    imageSvg: SVG_Q16_BUKU_SATUAN,
    imageCaption: 'Paket 4 buku tulis dengan harga total Rp24.000,00',
    text: 'Perhatikan gambar paket 4 buku tulis di atas yang dijual dengan harga Rp24.000,00. Berdasarkan rasio satuan harga buku, uang yang harus dibayar Dayu jika membeli 7 buku tulis yang sama adalah...',
    options: [
      { id: 'A', text: 'Rp36.000,00' },
      { id: 'B', text: 'Rp40.000,00' },
      { id: 'C', text: 'Rp42.000,00' },
      { id: 'D', text: 'Rp48.000,00' },
    ],
    correctAnswer: 'C',
    explanation:
      'Harga satuan 1 buku tulis = Rp24.000,00 ÷ 4 = Rp6.000,00.\nHarga 7 buku tulis = 7 × Rp6.000,00 = Rp42.000,00.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Rasio Satuan (Membandingkan Nilai Satuan)',
    difficulty: 'Sedang',
    elemen: 'Aljabar',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '7. Rasio satuan: Peserta didik mampu menentukan rasio satuan dan menggunakannya untuk menyelesaikan permasalahan sehari-hari.',
    indikatorSoal:
      'Disajikan harga dua paket beras berbeda berat di dua toko, peserta didik dapat menentukan rasio satuan per kg dan membandingkan selisih harganya.',
    text: 'Toko Maju menjual 5 kg beras seharga Rp65.000,00, sedangkan Toko Jaya menjual 8 kg beras dengan kualitas yang sama seharga Rp100.000,00. Pernyataan perbandingan rasio satuan harga beras yang paling tepat adalah...',
    options: [
      { id: 'A', text: 'Harga satuan beras di Toko Maju lebih murah Rp500,00/kg' },
      { id: 'B', text: 'Harga satuan beras di Toko Jaya lebih murah Rp500,00/kg' },
      { id: 'C', text: 'Harga satuan beras di kedua toko sama, yaitu Rp13.000,00/kg' },
      { id: 'D', text: 'Harga satuan beras di Toko Jaya adalah Rp12.000,00/kg' },
    ],
    correctAnswer: 'B',
    explanation:
      'Harga satuan di Toko Maju = Rp65.000 ÷ 5 kg = Rp13.000,00/kg.\nHarga satuan di Toko Jaya = Rp100.000 ÷ 8 kg = Rp12.500,00/kg.\nSelisih = Rp13.000 - Rp12.500 = Rp500,00. Jadi Toko Jaya lebih murah Rp500,00/kg.',
  },

  // --- KKTP 8: Penerapan Rasio (1 PG) ---
  {
    id: 18,
    type: 'pg',
    topic: 'Penerapan Rasio (Skala & Denah Sederhana)',
    difficulty: 'Sukar',
    elemen: 'Pengukuran',
    levelKognitif: 'L3',
    tujuanPembelajaran:
      '8. Penerapan rasio: Peserta didik mampu menganalisis dan menyelesaikan masalah kontekstual menggunakan konsep rasio.',
    indikatorSoal:
      'Disajikan gambar denah kebun sekolah berukuran 8 cm × 5 cm dengan skala 1 : 200, peserta didik dapat menganalisis panjang dan lebar sebenarnya untuk menghitung luas kebun sebenarnya.',
    imageSvg: SVG_Q18_DENAH_KEBUN,
    imageCaption: 'Denah kebun sekolah ukuran 8 cm × 5 cm dengan skala 1 : 200',
    text: 'Perhatikan gambar denah kebun sekolah di atas yang digambar dengan skala 1 : 200. Luas sebenarnya dari kebun sekolah tersebut adalah...',
    options: [
      { id: 'A', text: '80 m²' },
      { id: 'B', text: '120 m²' },
      { id: 'C', text: '160 m²' },
      { id: 'D', text: '320 m²' },
    ],
    correctAnswer: 'C',
    explanation:
      'Panjang sebenarnya = 8 cm × 200 = 1.600 cm = 16 meter.\nLebar sebenarnya = 5 cm × 200 = 1.000 cm = 10 meter.\nLuas sebenarnya = 16 m × 10 m = 160 m².',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS / PGK (3 SOAL: ID 19 - 21, MASING-MASING 3 OPSI)
  // =========================================================================

  {
    id: 19,
    type: 'pgk',
    topic: 'Perkalian & Pembagian Pecahan',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '2. Pembagian pecahan: Peserta didik mampu menyelesaikan pembagian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan gambar pita sepanjang 3 meter yang dipotong berukuran 3/4 meter serta tiga pernyataan operasi perkalian dan pembagian pecahan, peserta didik dapat memilih lebih dari satu pernyataan yang benar.',
    imageSvg: SVG_Q19_PITA_PGK,
    imageCaption: 'Ilustrasi pita 3 meter dipotong menjadi bagian berukuran 3/4 meter',
    text: 'Perhatikan gambar pita sepanjang 3 meter di atas dan cermati tiga pernyataan operasi hitung pecahan berikut. Pilihlah SEMUA pernyataan yang bernilai BENAR!',
    options: [
      {
        id: 'A',
        text: 'Banyak potongan pita berukuran 3/4 meter yang diperoleh dari pita 3 meter adalah 4 potong.',
      },
      {
        id: 'B',
        text: 'Hasil perkalian bilangan asli dengan pecahan 5 × 2/3 adalah 3 1/3.',
      },
      {
        id: 'C',
        text: 'Hasil pembagian pecahan dengan bilangan asli 3/4 ÷ 3 adalah 9/4.',
      },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '• Opsi A BENAR: 3 ÷ 3/4 = 3 × 4/3 = 4 potong (sesuai gambar).\n• Opsi B BENAR: 5 × 2/3 = 10/3 = 3 1/3.\n• Opsi C SALAH: 3/4 ÷ 3 = 3/4 × 1/3 = 1/4 (bukan 9/4).',
  },
  {
    id: 20,
    type: 'pgk',
    topic: 'Bilangan Desimal & Operasinya',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '3. Bilangan desimal: Peserta didik mampu membaca, menulis, menentukan nilai tempat, membandingkan, dan mengurutkan bilangan desimal.',
    indikatorSoal:
      'Disajikan berat tiga jenis buah dalam bentuk desimal dan pecahan, peserta didik dapat mengevaluasi dan memilih pernyataan yang benar mengenai konversi pecahan ke desimal, pengurutan, dan penjumlahan desimal.',
    text: 'Di warung Bu Made tersedia tiga jenis buah dengan berat sebagai berikut:\n• Apel = 1,25 kg\n• Jeruk = 0,8 kg\n• Anggur = 3/4 kg\n\nPilihlah SEMUA pernyataan yang bernilai BENAR berdasarkan data di atas!',
    options: [
      {
        id: 'A',
        text: 'Berat buah Anggur jika diubah ke dalam bentuk bilangan desimal adalah 0,75 kg.',
      },
      {
        id: 'B',
        text: 'Urutan buah dari yang paling berat adalah Apel, Anggur, kemudian Jeruk.',
      },
      {
        id: 'C',
        text: 'Jumlah berat buah Apel dan Anggur seluruhnya adalah 2,0 kg.',
      },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      '• Opsi A BENAR: 3/4 = (3 × 25) / (4 × 25) = 75/100 = 0,75 kg.\n• Opsi B SALAH: Karena Jeruk = 0,80 kg lebih berat daripada Anggur = 0,75 kg, maka urutan dari terberat adalah Apel (1,25), Jeruk (0,8), Anggur (0,75).\n• Opsi C BENAR: 1,25 + 0,75 = 2,00 = 2,0 kg.',
  },
  {
    id: 21,
    type: 'pgk',
    topic: 'Konsep & Kesamaan Rasio',
    difficulty: 'Sukar',
    elemen: 'Aljabar',
    levelKognitif: 'L3',
    tujuanPembelajaran:
      '6. Kesamaan rasio: Peserta didik mampu menentukan rasio senilai, rasio ekuivalen, dan menyederhanakan rasio.',
    indikatorSoal:
      'Disajikan gambar kotak berisi 12 kelereng biru dan 8 kelereng merah, peserta didik dapat memilih semua pernyataan benar terkait rasio bagian terhadap bagian, bagian terhadap keseluruhan, dan rasio ekuivalen.',
    imageSvg: SVG_Q21_KELERENG,
    imageCaption: 'Kotak berisi 12 kelereng biru dan 8 kelereng merah',
    text: 'Perhatikan gambar kumpulan kelereng di dalam kotak di atas (12 kelereng biru dan 8 kelereng merah). Pilihlah SEMUA pernyataan rasio yang bernilai BENAR!',
    options: [
      {
        id: 'A',
        text: 'Rasio paling sederhana banyak kelereng biru terhadap kelereng merah adalah 3 : 2.',
      },
      {
        id: 'B',
        text: 'Rasio banyak kelereng merah terhadap jumlah seluruh kelereng adalah 2 : 5.',
      },
      {
        id: 'C',
        text: 'Rasio yang senilai (ekuivalen) dengan perbandingan 12 : 8 adalah 18 : 10.',
      },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '• Opsi A BENAR: 12 : 8 dibagi 4 menjadi 3 : 2.\n• Opsi B BENAR: Total kelereng = 12 + 8 = 20. Rasio merah : seluruh = 8 : 20 dibagi 4 menjadi 2 : 5.\n• Opsi C SALAH: Jika 3 dikali 6 = 18, maka 2 juga harus dikali 6 = 12, sehingga rasio yang senilai adalah 18 : 12 (bukan 18 : 10).',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS KATEGORI (9 SOAL: ID 22 - 30, 3 PERNYATAAN B/S)
  // =========================================================================

  {
    id: 22,
    type: 'pgk_kategori',
    topic: 'Perkalian Pecahan',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '1. Perkalian pecahan: Peserta didik mampu menyelesaikan perkalian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan narasi pembuatan 8 loyang kue masing-masing 3/4 kg tepung dan 5 botol sirup masing-masing 2/5 liter, peserta didik dapat menentukan kebenaran (Benar/Salah) pada tiga pernyataan perkalian pecahan.',
    text: 'Bu Sari membuat kue untuk acara sekolah. Setiap loyang kue memerlukan 3/4 kg tepung terigu. Bu Sari membuat 8 loyang kue, dan juga menyiapkan 5 botol sirup yang masing-masing berisi 2/5 liter. Tentukan kebenaran dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Total tepung terigu yang dibutuhkan Bu Sari untuk membuat 8 loyang kue adalah 6 kg.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Total seluruh sirup di dalam 5 botol tersebut adalah 2 liter.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Hasil dari operasi perkalian pecahan 3/8 × 16 adalah 8.',
        correctAnswer: false,
      },
    ],
    explanation:
      '• Pernyataan 1 BENAR: 8 × 3/4 = 24/4 = 6 kg.\n• Pernyataan 2 BENAR: 5 × 2/5 = 10/5 = 2 liter.\n• Pernyataan 3 SALAH: 3/8 × 16 = 3 × 2 = 6 (bukan 8).',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    topic: 'Pembagian Pecahan',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '2. Pembagian pecahan: Peserta didik mampu menyelesaikan pembagian bilangan asli dengan pecahan dan pecahan dengan bilangan asli.',
    indikatorSoal:
      'Disajikan gambar pengemasan 4 liter madu ke botol 2/5 liter dan pembagian 3/4 kg cokelat ke 3 stoples, peserta didik dapat menilai kebenaran (Benar/Salah) tiga pernyataan pembagian pecahan.',
    imageSvg: SVG_Q23_MADU_BAGI,
    imageCaption: 'Pengemasan 4 liter madu ke dalam botol-botol kecil berukuran 2/5 liter',
    text: 'Perhatikan gambar pengemasan 4 liter madu ke dalam botol-botol kecil berukuran 2/5 liter di atas. Selain itu, terdapat 3/4 kg cokelat bubuk yang akan dibagi rata ke dalam 3 stoples. Tentukan kebenaran dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Banyak botol kecil yang diperlukan untuk menampung 4 liter madu adalah 10 botol.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Berat cokelat bubuk di dalam setiap stoples adalah 1/4 kg.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Hasil pembagian bilangan asli dengan pecahan 5 ÷ 1/2 adalah 2,5.',
        correctAnswer: false,
      },
    ],
    explanation:
      '• Pernyataan 1 BENAR: 4 ÷ 2/5 = 4 × 5/2 = 20/2 = 10 botol.\n• Pernyataan 2 BENAR: 3/4 ÷ 3 = 3/4 × 1/3 = 1/4 kg.\n• Pernyataan 3 SALAH: 5 ÷ 1/2 = 5 × 2/1 = 10 (bukan 2,5).',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Bilangan Desimal',
    difficulty: 'Mudah',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    tujuanPembelajaran:
      '3. Bilangan desimal: Peserta didik mampu membaca, menulis, menentukan nilai tempat, membandingkan, dan mengurutkan bilangan desimal.',
    indikatorSoal:
      'Disajikan bilangan desimal 34,625 serta bilangan 0,65; 0,605; dan 0,6, peserta didik dapat menentukan kebenaran (Benar/Salah) terkait nilai tempat, perbandingan desimal, dan konversi ke pecahan.',
    text: 'Diketahui bilangan desimal 34,625 serta tiga bilangan desimal lain yaitu 0,65; 0,605; dan 0,6. Tentukan kebenaran dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Pada bilangan 34,625, angka 2 menempati nilai tempat perseratusan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Bilangan 0,605 lebih besar nilainya dibandingkan bilangan 0,65.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Bentuk pecahan paling sederhana dari bilangan desimal 0,6 adalah 3/5.',
        correctAnswer: true,
      },
    ],
    explanation:
      '• Pernyataan 1 BENAR: Pada 34,625: 3 puluhan, 4 satuan, 6 persepuluhan, 2 perseratusan, 5 perseribuan.\n• Pernyataan 2 SALAH: 0,65 = 0,650 lebih besar daripada 0,605.\n• Pernyataan 3 BENAR: 0,6 = 6/10 = 3/5.',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Operasi Desimal',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '4. Operasi desimal: Peserta didik mampu menyelesaikan operasi penjumlahan, pengurangan, perkalian, dan pembagian bilangan desimal.',
    indikatorSoal:
      'Disajikan narasi panjang pita 4,5 meter yang dipotong 1,75 meter dan sisanya dibagi rata menjadi 5 bagian, peserta didik dapat menilai kebenaran (Benar/Salah) operasi pengurangan, pembagian, dan perkalian desimal.',
    text: 'Panjang pita milik Dina mula-mula adalah 4,5 meter. Dina memotong pita tersebut sepanjang 1,75 meter untuk menghias kotak kado, lalu sisa pitanya dibagi rata menjadi 5 potongan sama panjang. Tentukan kebenaran dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Sisa panjang pita Dina setelah dipotong untuk menghias kado adalah 2,75 meter.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Panjang setiap potongan dari 5 bagian pita yang sama panjang adalah 0,55 meter.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Hasil perkalian bilangan desimal 1,2 × 0,4 adalah 4,8.',
        correctAnswer: false,
      },
    ],
    explanation:
      '• Pernyataan 1 BENAR: 4,50 - 1,75 = 2,75 meter.\n• Pernyataan 2 BENAR: 2,75 ÷ 5 = 0,55 meter.\n• Pernyataan 3 SALAH: 1,2 × 0,4 = 0,48 (karena ada 2 angka di belakang koma, bukan 4,8).',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Konsep Rasio',
    difficulty: 'Mudah',
    elemen: 'Aljabar',
    levelKognitif: 'L1',
    tujuanPembelajaran:
      '5. Konsep rasio: Peserta didik mampu memahami dan menyatakan perbandingan dua besaran dalam bentuk rasio.',
    indikatorSoal:
      'Disajikan gambar rak buku berisi 8 buku cerita dan 12 buku pelajaran, peserta didik dapat menentukan kebenaran (Benar/Salah) rasio bagian terhadap bagian, bagian terhadap keseluruhan, dan keseluruhan terhadap bagian.',
    imageSvg: SVG_Q26_RAK_BUKU,
    imageCaption: 'Rak buku kelas VI berisi 8 buku cerita dan 12 buku pelajaran',
    text: 'Perhatikan gambar rak buku kelas VI di atas yang berisi 8 buku cerita (kuning) dan 12 buku pelajaran (biru). Tentukan kebenaran dari masing-masing pernyataan rasio berikut:',
    statements: [
      {
        id: 's1',
        text: 'Rasio paling sederhana banyak buku cerita terhadap buku pelajaran adalah 2 : 3.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Rasio banyak buku pelajaran terhadap seluruh buku di rak adalah 3 : 5.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Rasio jumlah seluruh buku terhadap banyak buku cerita adalah 2 : 5.',
        correctAnswer: false,
      },
    ],
    explanation:
      '• Pernyataan 1 BENAR: 8 : 12 dibagi 4 = 2 : 3.\n• Pernyataan 2 BENAR: Total buku = 8 + 12 = 20. Pelajaran : Total = 12 : 20 dibagi 4 = 3 : 5.\n• Pernyataan 3 SALAH: Seluruh buku : Buku cerita = 20 : 8 = 5 : 2 (terbalik).',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Kesamaan Rasio',
    difficulty: 'Sedang',
    elemen: 'Aljabar',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '6. Kesamaan rasio: Peserta didik mampu menentukan rasio senilai, rasio ekuivalen, dan menyederhanakan rasio.',
    indikatorSoal:
      'Disajikan perbandingan campuran minuman sari jeruk dan air putih (3 : 5), peserta didik dapat mengevaluasi kebenaran (Benar/Salah) dari tiga pernyataan kesamaan dan perbandingan dua rasio.',
    text: 'Untuk membuat minuman jeruk segar dengan rasa yang pas, dibutuhkan campuran 3 gelas sari jeruk dan 5 gelas air putih (rasio 3 : 5). Tentukan kebenaran dari masing-masing pernyataan kesamaan rasio berikut:',
    statements: [
      {
        id: 's1',
        text: 'Jika digunakan 12 gelas sari jeruk, maka dibutuhkan 20 gelas air putih agar rasanya tetap sama.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Rasio 15 : 25 memiliki nilai yang setara (ekuivalen) dengan rasio 3 : 5.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Campuran 9 gelas sari jeruk dan 12 gelas air putih memiliki rasio yang setara dengan 3 : 5.',
        correctAnswer: false,
      },
    ],
    explanation:
      '• Pernyataan 1 BENAR: 3 × 4 = 12 dan 5 × 4 = 20, jadi 12 : 20 senilai dengan 3 : 5.\n• Pernyataan 2 BENAR: 15 : 25 disederhanakan bagi 5 = 3 : 5.\n• Pernyataan 3 SALAH: 9 : 12 disederhanakan bagi 3 = 3 : 4 (tidak setara dengan 3 : 5).',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Rasio Satuan',
    difficulty: 'Sedang',
    elemen: 'Aljabar',
    levelKognitif: 'L2',
    tujuanPembelajaran:
      '7. Rasio satuan: Peserta didik mampu menentukan rasio satuan dan menggunakannya untuk menyelesaikan permasalahan sehari-hari.',
    indikatorSoal:
      'Disajikan gambar perbandingan dua paket penjualan susu kotak (Paket Hemat 6 kotak Rp27.000,00 dan Paket Besar 10 kotak Rp42.000,00), peserta didik dapat menilai kebenaran (Benar/Salah) pernyataan rasio satuan dan total harga.',
    imageSvg: SVG_Q28_PAKET_SUSU,
    imageCaption: 'Perbandingan Paket Hemat (6 kotak) dan Paket Besar (10 kotak) susu',
    text: 'Perhatikan gambar penawaran dua paket susu kotak di koperasi sekolah di atas: Paket Hemat berisi 6 kotak seharga Rp27.000,00, sedangkan Paket Besar berisi 10 kotak seharga Rp42.000,00. Tentukan kebenaran dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Harga satuan 1 kotak susu pada Paket Hemat adalah Rp4.500,00.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Harga satuan 1 kotak susu pada Paket Besar lebih murah daripada Paket Hemat karena harganya Rp4.200,00 per kotak.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Jika membeli 4 kotak susu sesuai tarif satuan Paket Hemat, biaya yang harus dibayar adalah Rp16.000,00.',
        correctAnswer: false,
      },
    ],
    explanation:
      '• Pernyataan 1 BENAR: Rp27.000 ÷ 6 = Rp4.500,00/kotak.\n• Pernyataan 2 BENAR: Rp42.000 ÷ 10 = Rp4.200,00/kotak, lebih murah dibandingkan Rp4.500,00.\n• Pernyataan 3 SALAH: 4 × Rp4.500,00 = Rp18.000,00 (bukan Rp16.000,00).',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Penerapan Rasio (Pembagian Jumlah)',
    difficulty: 'Sukar',
    elemen: 'Aljabar',
    levelKognitif: 'L3',
    tujuanPembelajaran:
      '8. Penerapan rasio: Peserta didik mampu menganalisis dan menyelesaikan masalah kontekstual menggunakan konsep rasio.',
    indikatorSoal:
      'Disajikan rasio tabungan Rani dan Sinta (4 : 7) beserta jumlah total tabungan mereka Rp220.000,00, peserta didik dapat menentukan kebenaran (Benar/Salah) jumlah bagian, besar uang masing-masing, dan selisihnya.',
    text: 'Rasio jumlah uang tabungan Rani dan Sinta adalah 4 : 7. Jika uang tabungan mereka berdua digabungkan, jumlah seluruhnya adalah Rp220.000,00. Tentukan kebenaran dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Jumlah nilai bagian perbandingan tabungan Rani dan Sinta adalah 11 bagian.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Besar uang tabungan milik Rani adalah Rp80.000,00.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Selisih uang tabungan Rani dan Sinta adalah Rp40.000,00.',
        correctAnswer: false,
      },
    ],
    explanation:
      '• Pernyataan 1 BENAR: Jumlah perbandingan = 4 + 7 = 11 bagian.\n• Pernyataan 2 BENAR: Nilai 1 bagian = Rp220.000 ÷ 11 = Rp20.000. Tabungan Rani = 4 × Rp20.000 = Rp80.000,00.\n• Pernyataan 3 SALAH: Tabungan Sinta = 7 × Rp20.000 = Rp140.000. Selisih = Rp140.000 - Rp80.000 = Rp60.000,00 (bukan Rp40.000,00).',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Penerapan Rasio (Skala Denah)',
    difficulty: 'Sukar',
    elemen: 'Pengukuran',
    levelKognitif: 'L3',
    tujuanPembelajaran:
      '8. Penerapan rasio: Peserta didik mampu menganalisis dan menyelesaikan masalah kontekstual menggunakan konsep rasio.',
    indikatorSoal:
      'Disajikan gambar denah taman bermain berukuran 10 cm × 6 cm pada skala 1 : 300, peserta didik dapat menganalisis dan menentukan kebenaran (Benar/Salah) panjang sebenarnya, lebar sebenarnya, dan keliling sebenarnya.',
    imageSvg: SVG_Q30_DENAH_TAMAN,
    imageCaption: 'Denah taman bermain ukuran 10 cm × 6 cm dengan skala 1 : 300',
    text: 'Perhatikan gambar denah taman bermain di atas yang berbentuk persegi panjang dengan panjang 10 cm dan lebar 6 cm pada skala 1 : 300. Tentukan kebenaran dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Panjang sebenarnya taman bermain tersebut adalah 30 meter.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Lebar sebenarnya taman bermain tersebut adalah 18 meter.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Keliling sebenarnya taman bermain tersebut adalah 48 meter.',
        correctAnswer: false,
      },
    ],
    explanation:
      '• Pernyataan 1 BENAR: Panjang sebenarnya = 10 cm × 300 = 3.000 cm = 30 meter.\n• Pernyataan 2 BENAR: Lebar sebenarnya = 6 cm × 300 = 1.800 cm = 18 meter.\n• Pernyataan 3 SALAH: Keliling sebenarnya = 2 × (30 m + 18 m) = 2 × 48 m = 96 meter (bukan 48 meter).',
  },
];
