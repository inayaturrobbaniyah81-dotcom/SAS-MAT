/**
 * Ilustrasi SVG Matematis Presisi untuk Soal Tes Sumatif Matematika Kelas VI
 * Bab 1 (Pecahan & Desimal) & Bab 2 (Rasio)
 * Semua SVG menggunakan atribut inline standar (xmlns, width, height, viewBox)
 * agar tampil tajam di browser maupun saat dirender ke PDF.
 */

// 1. Soal #1: 4 Gelas Ukur masing-masing berisi 3/5 liter air
export const SVG_Q1_GELAS_UKUR = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="170" viewBox="0 0 480 170">
  <rect width="480" height="170" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="240" y="24" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">4 Gelas Ukur (Masing-masing terisi 3/5 liter air)</text>
  ${[0, 1, 2, 3].map((i) => {
    const x = 44 + i * 106;
    return `
    <g transform="translate(${x}, 40)">
      <rect x="0" y="0" width="68" height="96" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
      <rect x="2" y="38" width="64" height="56" rx="4" fill="#38bdf8" fill-opacity="0.75"/>
      <line x1="0" y1="19" x2="68" y2="19" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="0" y1="38" x2="68" y2="38" stroke="#0284c7" stroke-width="1.5"/>
      <line x1="0" y1="57" x2="68" y2="57" stroke="#0284c7" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="0" y1="76" x2="68" y2="76" stroke="#0284c7" stroke-width="1" stroke-dasharray="3,3"/>
      <text x="34" y="72" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">3/5 L</text>
      <text x="34" y="114" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#475569" text-anchor="middle">Gelas ${i + 1}</text>
    </g>`;
  }).join('')}
</svg>`;

// 2. Soal #4: Pita 6 meter dipotong masing-masing 3/4 meter
export const SVG_Q4_PITA_BAGI = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="145" viewBox="0 0 480 145">
  <rect width="480" height="145" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="240" y="24" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">Pita Sepanjang 6 Meter Dipotong Menjadi Bagian 3/4 Meter</text>
  <line x1="30" y1="44" x2="450" y2="44" stroke="#1e40af" stroke-width="1.5"/>
  <line x1="30" y1="38" x2="30" y2="50" stroke="#1e40af" stroke-width="2"/>
  <line x1="450" y1="38" x2="450" y2="50" stroke="#1e40af" stroke-width="2"/>
  <rect x="186" y="34" width="108" height="18" rx="4" fill="#dbeafe"/>
  <text x="240" y="47" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#1e3a8a" text-anchor="middle">Total = 6 meter</text>
  <rect x="30" y="62" width="420" height="36" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  ${[1, 2, 3, 4, 5, 6, 7].map((i) => {
    const x = 30 + i * 52.5;
    return `<line x1="${x}" y1="62" x2="${x}" y2="98" stroke="#b45309" stroke-width="1.5" stroke-dasharray="4,2"/>`;
  }).join('')}
  <text x="56" y="84" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#92400e" text-anchor="middle">3/4 m</text>
  <text x="108" y="84" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#92400e" text-anchor="middle">3/4 m</text>
  <text x="240" y="84" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#92400e" text-anchor="middle">. . . dipotong sama panjang . . .</text>
  <text x="424" y="84" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#92400e" text-anchor="middle">3/4 m</text>
  <text x="240" y="124" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">Berapa banyak potongan pita yang dihasilkan?</text>
</svg>`;

// 3. Soal #7: Petak Seratus (10 x 10 = 100 petak, 35 petak diarsir)
export const SVG_Q7_PETAK_DESIMAL = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240">
  <rect width="320" height="240" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="160" y="22" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle">Petak Seratus (10 × 10 = 100 bagian)</text>
  <g transform="translate(70, 34)">
    ${Array.from({ length: 10 }, (_, r) =>
      Array.from({ length: 10 }, (_, c) => {
        const idx = c * 10 + r;
        const shaded = idx < 35;
        return `<rect x="${c * 18}" y="${r * 18}" width="18" height="18" fill="${shaded ? '#2563eb' : '#ffffff'}" fill-opacity="${shaded ? '0.82' : '1'}" stroke="#64748b" stroke-width="1"/>`;
      }).join('')
    ).join('')}
    <rect x="0" y="0" width="180" height="180" fill="none" stroke="#1e293b" stroke-width="2"/>
  </g>
  <text x="160" y="229" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#1e40af" text-anchor="middle">35 petak berwarna biru dari 100 petak</text>
</svg>`;

// 4. Soal #12: Keranjang berisi 6 Apel Merah & 9 Jeruk
export const SVG_Q12_KERANJANG_BUAH = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="175" viewBox="0 0 480 175">
  <rect width="480" height="175" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="240" y="24" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">Isi Keranjang Buah: 6 Apel Merah dan 9 Jeruk</text>
  <rect x="28" y="38" width="198" height="118" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
  <text x="127" y="57" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#991b1b" text-anchor="middle">Apel Merah (6 buah)</text>
  ${[0, 1, 2, 3, 4, 5].map((i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const cx = 72 + col * 55;
    const cy = 85 + row * 44;
    return `
      <circle cx="${cx}" cy="${cy}" r="15" fill="#dc2626" stroke="#991b1b" stroke-width="1.5"/>
      <path d="M ${cx} ${cy - 14} Q ${cx + 5} ${cy - 22} ${cx + 10} ${cy - 17}" fill="none" stroke="#15803d" stroke-width="2.5"/>
    `;
  }).join('')}
  <rect x="246" y="38" width="206" height="118" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.5"/>
  <text x="349" y="57" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#9a3412" text-anchor="middle">Jeruk (9 buah)</text>
  ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const cx = 274 + col * 37 + (row === 1 ? 18 : 0);
    const cy = 85 + row * 44;
    return `
      <circle cx="${cx}" cy="${cy}" r="14" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>
      <circle cx="${cx}" cy="${cy - 13}" r="2.5" fill="#15803d"/>
    `;
  }).join('')}
</svg>`;

// 5. Soal #15: Tabel Resep Adonan Kue (Kesamaan Rasio)
export const SVG_Q15_TABEL_RESEP = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="150" viewBox="0 0 460 150">
  <rect width="460" height="150" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="230" y="24" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">Tabel Takaran Resep Adonan Kue (Rasio Senilai)</text>
  <g transform="translate(35, 38)">
    <rect x="0" y="0" width="390" height="30" fill="#1d4ed8" rx="4"/>
    <text x="95" y="20" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">Bahan Adonan</text>
    <text x="242" y="20" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">Adonan Kecil</text>
    <text x="342" y="20" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">Adonan Besar</text>
    <rect x="0" y="30" width="390" height="32" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <text x="95" y="51" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">Tepung Terigu (gelas)</text>
    <text x="242" y="51" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">2 gelas</text>
    <text x="342" y="51" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">8 gelas</text>
    <rect x="0" y="62" width="390" height="32" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
    <text x="95" y="83" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">Telur Ayam (butir)</text>
    <text x="242" y="83" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">3 butir</text>
    <text x="342" y="83" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#dc2626" text-anchor="middle">? butir</text>
    <line x1="190" y1="0" x2="190" y2="94" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="295" y1="0" x2="295" y2="94" stroke="#cbd5e1" stroke-width="1"/>
  </g>
</svg>`;

// 6. Soal #16: Paket 4 Buku Tulis seharga Rp24.000,00
export const SVG_Q16_BUKU_SATUAN = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="160" viewBox="0 0 460 160">
  <rect width="460" height="160" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="230" y="24" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">Paket 4 Buku Tulis — Harga Total Rp24.000,00</text>
  ${[0, 1, 2, 3].map((i) => {
    const x = 44 + i * 72;
    return `
      <g transform="translate(${x}, 42)">
        <rect x="0" y="0" width="54" height="72" rx="5" fill="#2563eb" stroke="#1e40af" stroke-width="1.5"/>
        <rect x="6" y="8" width="42" height="18" rx="3" fill="#eff6ff"/>
        <text x="27" y="20" font-family="Arial, Helvetica, sans-serif" font-size="9" font-weight="bold" fill="#1e3a8a" text-anchor="middle">BUKU</text>
        <text x="27" y="50" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">#${i + 1}</text>
      </g>
    `;
  }).join('')}
  <rect x="336" y="48" width="104" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="388" y="70" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#166534" text-anchor="middle">Harga 4 Buku:</text>
  <text x="388" y="92" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#14532d" text-anchor="middle">Rp24.000,00</text>
  <text x="230" y="140" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">Berapa harga untuk 7 buku tulis yang sama?</text>
</svg>`;

// 7. Soal #18: Denah Kebun Sekolah 8 cm x 5 cm, Skala 1 : 200
export const SVG_Q18_DENAH_KEBUN = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="185" viewBox="0 0 440 185">
  <rect width="440" height="185" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="220" y="22" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">Denah Kebun Sekolah (Skala 1 : 200)</text>
  <rect x="90" y="42" width="240" height="100" fill="#bbf7d0" stroke="#15803d" stroke-width="2.5"/>
  <text x="210" y="96" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#14532d" text-anchor="middle">KEBUN SEKOLAH</text>
  <text x="210" y="162" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">Panjang = 8 cm</text>
  <text x="372" y="96" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">Lebar = 5 cm</text>
  <rect x="16" y="42" width="60" height="28" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1"/>
  <text x="46" y="54" font-family="Arial, Helvetica, sans-serif" font-size="9" font-weight="bold" fill="#1e40af" text-anchor="middle">Skala</text>
  <text x="46" y="65" font-family="Arial, Helvetica, sans-serif" font-size="10" font-weight="bold" fill="#1e3a8a" text-anchor="middle">1 : 200</text>
</svg>`;

// 8. Soal #19: Model Pita 3 Meter dibagi 3/4 Meter (PGK)
export const SVG_Q19_PITA_PGK = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="135" viewBox="0 0 480 135">
  <rect width="480" height="135" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="240" y="23" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle">Ilustrasi Pita 3 Meter Dipotong Ukuran 3/4 Meter</text>
  <rect x="40" y="42" width="400" height="38" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <line x1="140" y1="42" x2="140" y2="80" stroke="#1e40af" stroke-width="2" stroke-dasharray="4,3"/>
  <line x1="240" y1="42" x2="240" y2="80" stroke="#1e40af" stroke-width="2" stroke-dasharray="4,3"/>
  <line x1="340" y1="42" x2="340" y2="80" stroke="#1e40af" stroke-width="2" stroke-dasharray="4,3"/>
  <text x="90" y="65" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a" text-anchor="middle">3/4 m</text>
  <text x="190" y="65" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a" text-anchor="middle">3/4 m</text>
  <text x="290" y="65" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a" text-anchor="middle">3/4 m</text>
  <text x="390" y="65" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a" text-anchor="middle">3/4 m</text>
  <text x="240" y="108" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">Panjang seluruh pita = 3 meter</text>
</svg>`;

// 9. Soal #21: 12 Kelereng Biru & 8 Kelereng Merah (PGK)
export const SVG_Q21_KELERENG = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="165" viewBox="0 0 480 165">
  <rect width="480" height="165" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="240" y="23" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">Kotak Kelereng (12 Biru dan 8 Merah)</text>
  <rect x="24" y="36" width="236" height="112" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
  <text x="142" y="54" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#1e40af" text-anchor="middle">12 Kelereng Biru</text>
  ${Array.from({ length: 12 }, (_, i) => {
    const col = i % 6;
    const row = Math.floor(i / 6);
    const cx = 52 + col * 36;
    const cy = 80 + row * 38;
    return `<circle cx="${cx}" cy="${cy}" r="12" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.5"/>`;
  }).join('')}
  <rect x="272" y="36" width="184" height="112" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
  <text x="364" y="54" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#991b1b" text-anchor="middle">8 Kelereng Merah</text>
  ${Array.from({ length: 8 }, (_, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const cx = 308 + col * 37;
    const cy = 80 + row * 38;
    return `<circle cx="${cx}" cy="${cy}" r="12" fill="#dc2626" stroke="#991b1b" stroke-width="1.5"/>`;
  }).join('')}
</svg>`;

// 10. Soal #23: Jeriken 4 Liter Madu & Botol Kecil 2/5 Liter
export const SVG_Q23_MADU_BAGI = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="160" viewBox="0 0 460 160">
  <rect width="460" height="160" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="230" y="23" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">Pengemasan 4 Liter Madu ke Botol 2/5 Liter</text>
  <g transform="translate(54, 40)">
    <rect x="18" y="0" width="32" height="12" rx="3" fill="#b45309"/>
    <rect x="0" y="10" width="76" height="86" rx="10" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
    <text x="38" y="48" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#78350f" text-anchor="middle">MADU</text>
    <text x="38" y="68" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" fill="#451a03" text-anchor="middle">4 Liter</text>
  </g>
  <path d="M 155 88 L 210 88" stroke="#334155" stroke-width="3" fill="none"/>
  <polygon points="210,82 224,88 210,94" fill="#334155"/>
  <text x="186" y="76" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#334155" text-anchor="middle">dibagi</text>
  ${[0, 1, 2].map((i) => {
    const x = 248 + i * 62;
    return `
      <g transform="translate(${x}, 58)">
        <rect x="12" y="0" width="16" height="10" rx="2" fill="#b45309"/>
        <rect x="0" y="10" width="40" height="62" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
        <text x="20" y="44" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#78350f" text-anchor="middle">2/5 L</text>
      </g>
    `;
  }).join('')}
  <text x="330" y="148" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#475569" text-anchor="middle">Botol Kecil @ 2/5 Liter</text>
</svg>`;

// 11. Soal #26: Rak Buku (8 Buku Cerita & 12 Buku Pelajaran)
export const SVG_Q26_RAK_BUKU = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="160" viewBox="0 0 480 160">
  <rect width="480" height="160" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="240" y="23" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">Rak Buku Kelas VI (8 Buku Cerita &amp; 12 Buku Pelajaran)</text>
  <rect x="28" y="40" width="424" height="86" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
  <rect x="28" y="122" width="424" height="8" fill="#475569"/>
  ${Array.from({ length: 8 }, (_, i) => {
    const x = 42 + i * 18;
    return `<rect x="${x}" y="52" width="14" height="70" rx="2" fill="#f59e0b" stroke="#b45309" stroke-width="1.2"/>`;
  }).join('')}
  ${Array.from({ length: 12 }, (_, i) => {
    const x = 204 + i * 19;
    return `<rect x="${x}" y="48" width="15" height="74" rx="2" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.2"/>`;
  }).join('')}
  <text x="114" y="148" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#b45309" text-anchor="middle">8 Buku Cerita (Kuning)</text>
  <text x="318" y="148" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#1d4ed8" text-anchor="middle">12 Buku Pelajaran (Biru)</text>
</svg>`;

// 12. Soal #28: Paket Susu Hemat vs Paket Besar (Rasio Satuan)
export const SVG_Q28_PAKET_SUSU = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="165" viewBox="0 0 480 165">
  <rect width="480" height="165" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="240" y="23" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">Perbandingan Harga Paket Susu Kotak</text>
  <rect x="24" y="38" width="206" height="110" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="127" y="58" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a" text-anchor="middle">PAKET HEMAT</text>
  <text x="127" y="84" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">Isi: 6 Kotak Susu</text>
  <rect x="52" y="98" width="150" height="32" rx="6" fill="#1d4ed8"/>
  <text x="127" y="119" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">Rp27.000,00</text>
  <rect x="250" y="38" width="206" height="110" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="353" y="58" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#065f46" text-anchor="middle">PAKET BESAR</text>
  <text x="353" y="84" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">Isi: 10 Kotak Susu</text>
  <rect x="278" y="98" width="150" height="32" rx="6" fill="#059669"/>
  <text x="353" y="119" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">Rp42.000,00</text>
</svg>`;

// 13. Soal #30: Denah Taman Bermain 10 cm x 6 cm, Skala 1 : 300
export const SVG_Q30_DENAH_TAMAN = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="185" viewBox="0 0 440 185">
  <rect width="440" height="185" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="220" y="22" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">Denah Taman Bermain (Skala 1 : 300)</text>
  <rect x="85" y="42" width="250" height="102" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
  <text x="210" y="96" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#0c4a6e" text-anchor="middle">TAMAN BERMAIN</text>
  <text x="210" y="164" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">Panjang = 10 cm</text>
  <text x="378" y="96" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">Lebar = 6 cm</text>
  <rect x="14" y="42" width="58" height="28" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
  <text x="43" y="54" font-family="Arial, Helvetica, sans-serif" font-size="9" font-weight="bold" fill="#92400e" text-anchor="middle">Skala</text>
  <text x="43" y="65" font-family="Arial, Helvetica, sans-serif" font-size="10" font-weight="bold" fill="#78350f" text-anchor="middle">1 : 300</text>
</svg>`;
