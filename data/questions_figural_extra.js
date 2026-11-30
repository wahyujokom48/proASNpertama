// 46 Soal Gambar Figural SVG Tambahan (#925 - #970) — Total Bank Figural: 70 Soal!
// Variasi: Jarum Jam/Rotasi, Grid 3x3 Pergeseran, Sektor Lingkaran (Pie), Jari-jari/Spokes, Bentuk Asimetris, Analogi, Odd One Out & Matriks 3x3
(function () {
  const S = (inner, w = 84, h = 84) =>
    `<svg class="fig-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="10" class="fig-bg"/>${inner}</svg>`;

  const seqStrip = (boxes) =>
    `<div class="fig-strip">${boxes.map(b => `<div class="fig-cell">${b}</div>`).join('<span class="fig-arrow">→</span>')}<span class="fig-arrow">→</span><div class="fig-cell fig-qmark">?</div></div>`;

  const analogyStrip = (a, b, c) =>
    `<div class="fig-strip"><div class="fig-cell">${a}</div><span class="fig-arrow">→</span><div class="fig-cell">${b}</div><span class="fig-sep">::</span><div class="fig-cell">${c}</div><span class="fig-arrow">→</span><div class="fig-cell fig-qmark">?</div></div>`;

  const matrix3x3 = (cells) =>
    `<div class="fig-matrix">${cells.map(c => `<div class="fig-cell">${c}</div>`).join('')}<div class="fig-cell fig-qmark">?</div></div>`;

  // New rich SVG primitives
  const grid3 = (filledCells, accentCells = []) => {
    let out = "";
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const idx = r * 3 + c;
        const x = 15 + c * 18;
        const y = 15 + r * 18;
        const cls = accentCells.includes(idx) ? "fig-accent" : (filledCells.includes(idx) ? "fig-fill" : "fig-open");
        out += `<rect x="${x}" y="${y}" width="18" height="18" class="${cls}"/>`;
      }
    }
    return out;
  };

  const pie4 = (filledSectors) => {
    // 4 quadrants of a circle centered at (42,42) radius 26
    const paths = [
      "M42,42 L42,16 A26,26 0 0,1 68,42 Z", // 0: top-right
      "M42,42 L68,42 A26,26 0 0,1 42,68 Z", // 1: bottom-right
      "M42,42 L42,68 A26,26 0 0,1 16,42 Z", // 2: bottom-left
      "M42,42 L16,42 A26,26 0 0,1 42,16 Z"  // 3: top-left
    ];
    return paths.map((d, i) => `<path d="${d}" class="${filledSectors.includes(i) ? 'fig-fill' : 'fig-open'}"/>`).join("");
  };

  const clock = (degLong, degShort = null) => {
    let out = `<circle cx="42" cy="42" r="27" class="fig-open"/><circle cx="42" cy="42" r="3" class="fig-accent"/>`;
    out += `<g transform="rotate(${degLong} 42 42)"><line x1="42" y1="42" x2="42" y2="19" class="fig-stroke" stroke-width="3.5" stroke-linecap="round"/></g>`;
    if (degShort !== null) {
      out += `<g transform="rotate(${degShort} 42 42)"><line x1="42" y1="42" x2="42" y2="27" stroke="#f97316" stroke-width="4" stroke-linecap="round"/></g>`;
    }
    return out;
  };

  const spokes = (n, hasDot = false) => {
    let out = `<circle cx="42" cy="42" r="4" class="fig-fill"/>`;
    for (let i = 0; i < n; i++) {
      const a = ((-90 + (360 / n) * i) * Math.PI) / 180;
      const x2 = (42 + 24 * Math.cos(a)).toFixed(1);
      const y2 = (42 + 24 * Math.sin(a)).toFixed(1);
      out += `<line x1="42" y1="42" x2="${x2}" y2="${y2}" class="fig-stroke" stroke-width="3" stroke-linecap="round"/>`;
      if (hasDot) out += `<circle cx="${x2}" cy="${y2}" r="3.5" class="fig-accent"/>`;
    }
    return out;
  };

  const hookP = (deg, mirror = false) =>
    `<g transform="translate(42 42) scale(${mirror ? -1 : 1} 1) rotate(${deg}) translate(-42 -42)">
      <line x1="30" y1="64" x2="30" y2="20" class="fig-stroke" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M30 20 L50 20 A10 10 0 0 1 50 40 L30 40" fill="none" class="fig-stroke" stroke-width="4.5"/>
      <rect x="44" y="52" width="10" height="10" class="fig-accent"/>
    </g>`;

  const tMark = (deg, mirror = false) =>
    `<g transform="translate(42 42) scale(${mirror ? -1 : 1} 1) rotate(${deg}) translate(-42 -42)">
      <line x1="22" y1="26" x2="62" y2="26" class="fig-stroke" stroke-width="5" stroke-linecap="round"/>
      <line x1="42" y1="26" x2="42" y2="62" class="fig-stroke" stroke-width="5" stroke-linecap="round"/>
      <circle cx="56" cy="48" r="6" class="fig-fill"/>
      <polygon points="24,54 32,42 36,54" class="fig-accent"/>
    </g>`;

  const shape = (type, r = 24, filled = false) => {
    const cls = filled ? "fig-fill" : "fig-open";
    if (type === "circle") return `<circle cx="42" cy="42" r="${r}" class="${cls}"/>`;
    if (type === "square") return `<rect x="${42 - r}" y="${42 - r}" width="${r * 2}" height="${r * 2}" class="${cls}"/>`;
    if (type === "diamond") return `<polygon points="42,${42 - r} ${42 + r},42 42,${42 + r} ${42 - r},42" class="${cls}"/>`;
    if (type === "triangle") {
      const pts = [0, 1, 2].map(i => {
        const a = ((-90 + 120 * i) * Math.PI) / 180;
        return `${(42 + (r + 3) * Math.cos(a)).toFixed(1)},${(42 + (r + 3) * Math.sin(a)).toFixed(1)}`;
      }).join(" ");
      return `<polygon points="${pts}" class="${cls}"/>`;
    }
    return "";
  };

  const extra = [];
  let id = 925;

  // ==================== A. 16 SOAL SERIAL / DERET GAMBAR BARU (#925 - #940) ====================
  // 1-4: Pergeseran kotak hitam pada Grid 3x3
  const gridSeqs = [
    { seq: [[0], [1], [2]], opts: [[5], [3], [4], [8]], ans: 0, exp: "Kotak hitam bergerak menyusuri tepi luar searah jarum jam: (0 → 1 → 2 → 5 kanan-tengah). Jawaban: A." },
    { seq: [[0], [4], [8]], opts: [[6], [4], [2], [0]], ans: 3, exp: "Kotak hitam bergerak diagonal (0 → 4 → 8) lalu kembali ke awal (0) secara siklis. Jawaban: D." },
    { seq: [[0, 8], [1, 7], [2, 6]], opts: [[5, 3], [0, 2], [4, 5], [1, 5]], ans: 0, exp: "Dua kotak berseberangan berputar searah jarum jam menyusuri tepi: (0,8) → (1,7) → (2,6) → (5,3). Jawaban: A." },
    { seq: [[0], [0, 4], [0, 4, 8]], opts: [[0, 4, 6], [0, 2, 4, 8], [0, 4, 8, 2], [2, 4, 6]], ans: 2, exp: "Diagonal utama terisi penuh (0,4,8), langkah berikutnya menambah sudut kanan-atas (2). Jawaban: C." }
  ];
  gridSeqs.forEach((g, idx) => {
    extra.push({
      id: id++, pack: idx < 2 ? 11 : 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural Grid 3×3",
      category: "01. Potensi", subtopic: "Figural: Serial Grid 3×3", isFigural: true,
      question: "Amati pola pergeseran kotak hitam pada grid 3×3 berikut. Gambar manakah yang melanjutkan pola tersebut?",
      questionSvg: seqStrip(g.seq.map(c => S(grid3(c)))),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: g.opts.map(c => S(grid3(c))),
      answer: g.ans,
      explanation: g.exp
    });
  });

  // 5-8: Sektor Lingkaran (Pie 4 Kuadran)
  const pieSeqs = [
    { seq: [[0], [1], [2]], opts: [[0], [3], [1, 3], [0, 2]], ans: 1, exp: "Sektor terarsir berputar 90° searah jarum jam: kanan-atas (0) → kanan-bawah (1) → kiri-bawah (2) → kiri-atas (3). Jawaban: B." },
    { seq: [[3], [2], [1]], opts: [[0], [2], [3], [0, 1]], ans: 0, exp: "Sektor terarsir berputar 90° berlawanan arah jarum jam: 3 → 2 → 1 → 0 (kanan-atas). Jawaban: A." },
    { seq: [[0], [0, 1], [0, 1, 2]], opts: [[1, 2, 3], [0, 2], [0, 1, 2, 3], [2, 3]], ans: 2, exp: "Sektor terarsir bertambah +1 searah jarum jam (1 → 2 → 3 → 4 penuh). Jawaban: C." },
    { seq: [[0, 2], [1, 3], [0, 2]], opts: [[0, 1], [2, 3], [0, 2], [1, 3]], ans: 3, exp: "Dua sektor berseberangan bergantian posisi (0,2) ↔ (1,3). Setelah (0,2) kembali ke (1,3). Jawaban: D." }
  ];
  pieSeqs.forEach((p, idx) => {
    extra.push({
      id: id++, pack: idx < 2 ? 11 : 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural Sektor",
      category: "01. Potensi", subtopic: "Figural: Serial Sektor Lingkaran", isFigural: true,
      question: "Perhatikan pergerakan arsiran sektor lingkaran berikut. Manakah gambar selanjutnya yang tepat?",
      questionSvg: seqStrip(p.seq.map(c => S(pie4(c)))),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: p.opts.map(c => S(pie4(c))),
      answer: p.ans,
      explanation: p.exp
    });
  });

  // 9-12: Rotasi Jarum Jam (Clock Hands)
  const clockSeqs = [
    { seq: [[0, null], [60, null], [120, null]], opts: [[150, null], [180, null], [210, null], [240, null]], ans: 1, exp: "Jarum berputar konstan +60° searah jarum jam: 0° → 60° → 120° → 180°. Jawaban: B." },
    { seq: [[0, 180], [90, 90], [180, 0]], opts: [[270, 270], [270, 90], [90, 270], [0, 180]], ans: 0, exp: "Jarum panjang berputar +90° searah jarum jam (0→90→180→270°), jarum pendek oranye berputar -90° berlawanan (180→90→0→270°). Keduanya bertemu di 270°. Jawaban: A." },
    { seq: [[45, null], [135, null], [225, null]], opts: [[270, null], [315, null], [0, null], [45, null]], ans: 1, exp: "Jarum berputar +90° tiap langkah: 45° → 135° → 225° → 315°. Jawaban: B." },
    { seq: [[0, 0], [45, 90], [90, 180]], opts: [[135, 225], [135, 270], [180, 270], [90, 270]], ans: 1, exp: "Jarum panjang bertambah +45° (0→45→90→135°), jarum pendek oranye bertambah +90° (0→90→180→270°). Jawaban: B." }
  ];
  clockSeqs.forEach((cl, idx) => {
    extra.push({
      id: id++, pack: idx < 2 ? 11 : 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural Rotasi",
      category: "01. Potensi", subtopic: "Figural: Serial Rotasi Jarum", isFigural: true,
      question: "Amati sudut putaran jarum pada lingkaran berikut. Posisi jarum selanjutnya adalah...",
      questionSvg: seqStrip(cl.seq.map(([a, b]) => S(clock(a, b)))),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: cl.opts.map(([a, b]) => S(clock(a, b))),
      answer: cl.ans,
      explanation: cl.exp
    });
  });

  // 13-16: Pertambahan Jari-Jari / Spokes & Rotasi Bentuk Asimetris
  const spokeSeqs = [
    { seq: [S(spokes(2, false)), S(spokes(3, true)), S(spokes(4, false))], opts: [S(spokes(5, false)), S(spokes(5, true)), S(spokes(6, true)), S(spokes(4, true))], ans: 1, exp: "Jumlah jari-jari bertambah +1 (2→3→4→5) dan titik oranye di ujung muncul selang-seling (tidak→ya→tidak→ya). Jawaban: B." },
    { seq: [S(spokes(3, true)), S(spokes(5, true)), S(spokes(7, true))], opts: [S(spokes(8, true)), S(spokes(9, true)), S(spokes(6, true)), S(spokes(9, false))], ans: 1, exp: "Jumlah jari-jari bertitik oranye bertambah +2 bilangan ganjil: 3 → 5 → 7 → 9. Jawaban: B." },
    { seq: [S(hookP(0)), S(hookP(90)), S(hookP(180))], opts: [S(hookP(270, true)), S(hookP(90)), S(hookP(270, false)), S(hookP(0))], ans: 2, exp: "Bentuk P+kotak berputar 90° searah jarum jam (0°→90°→180°→270°) tanpa dicerminkan. Jawaban: C." },
    { seq: [S(tMark(0)), S(tMark(270)), S(tMark(180))], opts: [S(tMark(90, false)), S(tMark(90, true)), S(tMark(0)), S(tMark(180, true))], ans: 0, exp: "Bentuk T+lingkaran+segitiga berputar 90° berlawanan arah jarum jam (0°→270°→180°→90°) tanpa dicerminkan. Jawaban: A." }
  ];
  spokeSeqs.forEach((sp, idx) => {
    extra.push({
      id: id++, pack: idx < 2 ? 11 : 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural Serial",
      category: "01. Potensi", subtopic: "Figural: Serial Elemen & Rotasi", isFigural: true,
      question: "Tentukan gambar ke-4 yang paling sesuai melanjutkan deret gambar berikut:",
      questionSvg: seqStrip(sp.seq),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: sp.opts,
      answer: sp.ans,
      explanation: sp.exp
    });
  });

  // ==================== B. 10 SOAL ANALOGI GAMBAR BARU (#941 - #950) ====================
  const analogies = [
    { a: S(pie4([0])), b: S(pie4([1, 2, 3])), c: S(pie4([0, 3])), opts: [S(pie4([1, 2])), S(pie4([0, 2])), S(pie4([2, 3])), S(pie4([0, 1]))], ans: 0, exp: "Inversi sektor: bagian terarsir menjadi kosong dan sebaliknya. Inversi (0,3) adalah (1,2). Jawaban: A." },
    { a: S(grid3([0, 4, 8])), b: S(grid3([2, 4, 6])), c: S(grid3([0, 1, 2])), opts: [S(grid3([6, 7, 8])), S(grid3([2, 5, 8])), S(grid3([0, 3, 6])), S(grid3([3, 4, 5]))], ans: 1, exp: "Pola rotasi +90° searah jarum jam: diagonal utama (0,4,8) menjadi diagonal sekunder (2,4,6). Baris atas (0,1,2) diputar +90° menjadi kolom kanan (2,5,8). Jawaban: B." },
    { a: S(spokes(3, false)), b: S(spokes(6, true)), c: S(spokes(4, false)), opts: [S(spokes(6, true)), S(spokes(8, false)), S(spokes(8, true)), S(spokes(5, true))], ans: 2, exp: "Jumlah jari-jari dikali 2 dan ditambah titik oranye di ujungnya (3→6 bertitik). Maka 4→8 bertitik. Jawaban: C." },
    { a: S(hookP(0, false)), b: S(hookP(0, true)), c: S(tMark(0, false)), opts: [S(tMark(180, false)), S(tMark(90, false)), S(tMark(0, true)), S(tMark(270, true))], ans: 2, exp: "Pencerminan horizontal (kiri↔kanan). Cerminan horizontal tMark(0) adalah tMark(0, mirror=true). Jawaban: C." },
    { a: S(shape("square", 25, false) + shape("circle", 10, true)), b: S(shape("circle", 25, true) + shape("square", 10, false)), c: S(shape("triangle", 25, false) + shape("diamond", 10, true)), opts: [S(shape("diamond", 25, true) + shape("triangle", 10, false)), S(shape("diamond", 25, false) + shape("triangle", 10, true)), S(shape("triangle", 25, true) + shape("diamond", 10, false)), S(shape("circle", 25, true) + shape("diamond", 10, false))], ans: 0, exp: "Bentuk luar & dalam bertukar tempat SEKALIGUS bertukar warna (luar jadi penuh, dalam jadi kosong). Jawaban: A." },
    { a: S(clock(0, null)), b: S(clock(90, null)), c: S(clock(180, null)), opts: [S(clock(90, null)), S(clock(270, null)), S(clock(0, null)), S(clock(225, null))], ans: 1, exp: "Jarum berputar +90° searah jarum jam (0°→90°). Maka 180° + 90° = 270°. Jawaban: B." },
    { a: S(grid3([4])), b: S(grid3([0, 2, 6, 8])), c: S(grid3([1, 7])), opts: [S(grid3([3, 5])), S(grid3([0, 8])), S(grid3([4])), S(grid3([0, 1, 2]))], ans: 0, exp: "Dari pusat (4) ke empat sudut; analogi rotasi/perpindahan pasangan tengah vertikal (1,7) ke pasangan tengah horizontal (3,5). Jawaban: A." },
    { a: S(pie4([0, 1])), b: S(pie4([1, 2])), c: S(pie4([2, 3])), opts: [S(pie4([0, 1])), S(pie4([3, 0])), S(pie4([1, 3])), S(pie4([0, 2]))], ans: 1, exp: "Kedua sektor berputar +90° searah jarum jam: (0,1)→(1,2). Maka (2,3)→(3,0). Jawaban: B." },
    { a: S(shape("circle", 24, true)), b: S(shape("circle", 24, false) + shape("circle", 11, true)), c: S(shape("square", 24, true)), opts: [S(shape("square", 24, false)), S(shape("square", 24, false) + shape("square", 11, true)), S(shape("square", 24, true) + shape("circle", 10, false)), S(shape("diamond", 24, false) + shape("square", 11, true))], ans: 1, exp: "Bentuk penuh berubah menjadi bentuk sejenis kosong di luar dengan versi kecil penuh di dalamnya. Jawaban: B." },
    { a: S(clock(45, null)), b: S(clock(225, null)), c: S(clock(135, null)), opts: [S(clock(270, null)), S(clock(45, null)), S(clock(315, null)), S(clock(0, null))], ans: 2, exp: "Jarum berputar tepat 180° (berlawanan arah): 45°→225°. Maka 135° + 180° = 315°. Jawaban: C." }
  ];
  analogies.forEach((an, idx) => {
    extra.push({
      id: id++, pack: idx < 5 ? 11 : 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural Analogi",
      category: "01. Potensi", subtopic: "Figural: Analogi Gambar", isFigural: true,
      question: "Tentukan gambar yang memiliki hubungan analogi yang sama persis dengan pasangan gambar pertama:",
      questionSvg: analogyStrip(an.a, an.b, an.c),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: an.opts,
      answer: an.ans,
      explanation: an.exp
    });
  });

  // ==================== C. 12 SOAL KETIDAKSAMAAN / ODD ONE OUT BARU (#951 - #962) ====================
  const odds = [
    { q: "Tiga gambar merupakan hasil ROTASI dari objek yang sama, sedangkan satu gambar telah DICERMINKAN. Manakah yang BERBEDA?", opts: [S(hookP(0, false)), S(hookP(90, false)), S(hookP(180, false)), S(hookP(270, true))], ans: 3, exp: "A, B, C adalah hasil rotasi murni (0°, 90°, 180°). Hanya D yang dicerminkan sehingga posisi lengkungan P dan kotak oranye terbalik. Jawaban: D." },
    { q: "Cari SATU gambar yang tidak dapat dihasilkan hanya dengan merotasi ketiga gambar lainnya:", opts: [S(tMark(0, true)), S(tMark(90, false)), S(tMark(180, false)), S(tMark(270, false))], ans: 0, exp: "B, C, dan D adalah hasil rotasi murni dari bentuk yang sama. Hanya A yang merupakan hasil pencerminan. Jawaban: A." },
    { q: "Perhatikan pola kotak hitam pada Grid 3×3 berikut. Manakah SATU gambar yang polanya berbeda?", opts: [S(grid3([0, 1, 2])), S(grid3([3, 4, 5])), S(grid3([6, 7, 8])), S(grid3([0, 4, 8]))], ans: 3, exp: "A, B, dan C membentuk garis lurus HORIZONTAL penuh. Hanya D yang membentuk garis DIAGONAL. Jawaban: D." },
    { q: "Tiga gambar memiliki jumlah kotak hitam yang SAMA, sedangkan satu gambar berbeda. Manakah yang berbeda?", opts: [S(grid3([0, 2, 6, 8])), S(grid3([1, 3, 5, 7])), S(grid3([0, 1, 3, 4])), S(grid3([0, 4, 8]))], ans: 3, exp: "A, B, dan C masing-masing memiliki 4 kotak terarsir. Hanya D yang memiliki 3 kotak terarsir. Jawaban: D." },
    { q: "Manakah SATU gambar sektor lingkaran yang berbeda jumlah arsirannya dibanding tiga lainnya?", opts: [S(pie4([0, 1])), S(pie4([1, 2])), S(pie4([0, 1, 2])), S(pie4([2, 3]))], ans: 2, exp: "A, B, dan D mengarsir 2 sektor (setengah lingkaran). Hanya C yang mengarsir 3 sektor (3/4 lingkaran). Jawaban: C." },
    { q: "Amati jumlah jari-jari pada keempat gambar berikut. Manakah satu gambar dengan jumlah jari-jari GANJIL?", opts: [S(spokes(4, true)), S(spokes(6, true)), S(spokes(5, true)), S(spokes(8, true))], ans: 2, exp: "A (4), B (6), dan D (8) semuanya genap. Hanya C yang memiliki 5 jari-jari (ganjil). Jawaban: C." },
    { q: "Tiga gambar menunjukkan sudut siku-siku (90°) antara kedua jarum jam, sedangkan satu gambar BUKAN 90°. Manakah itu?", opts: [S(clock(0, 90)), S(clock(90, 180)), S(clock(180, 270)), S(clock(0, 180))], ans: 3, exp: "A (0°&90°), B (90°&180°), C (180°&270°) semuanya membentuk sudut 90°. Hanya D (0°&180°) membentuk garis lurus 180°. Jawaban: D." },
    { q: "Perhatikan posisi kotak oranye pada Grid 3×3 berikut. Manakah satu gambar di mana kotak oranye TIDAK berada di sudut?", opts: [S(grid3([], [0])), S(grid3([], [2])), S(grid3([], [4])), S(grid3([], [8]))], ans: 2, exp: "Pada A (kiri-atas), B (kanan-atas), dan D (kanan-bawah), kotak oranye berada di sudut. Hanya C berada di tengah (pusat). Jawaban: C." },
    { q: "Manakah SATU gambar yang berbeda komposisi warnanya (luar penuh vs dalam kosong)?", opts: [S(shape("circle", 25, false) + shape("square", 10, true)), S(shape("square", 25, false) + shape("triangle", 10, true)), S(shape("diamond", 25, true) + shape("circle", 10, false)), S(shape("triangle", 25, false) + shape("circle", 10, true))], ans: 2, exp: "Pada A, B, dan D, bentuk luar kosong dan bentuk dalam penuh. Hanya C yang terbalik (luar penuh, dalam kosong). Jawaban: C." },
    { q: "Tiga gambar memiliki simetri lipat vertikal, sedangkan satu gambar TIDAK simetris. Manakah yang berbeda?", opts: [S(shape("circle", 24, false)), S(shape("square", 22, false)), S(shape("diamond", 25, false)), S(hookP(0, false))], ans: 3, exp: "Lingkaran, persegi, dan belah ketupat semuanya simetris. Hanya bentuk P + kotak (D) yang asimetris. Jawaban: D." },
    { q: "Amati pasangan kotak di Grid 3×3 berikut. Manakah satu gambar di mana kedua kotak TIDAK saling bersentuhan sisi?", opts: [S(grid3([0, 1])), S(grid3([3, 4])), S(grid3([4, 7])), S(grid3([0, 8]))], ans: 3, exp: "Pada A, B, dan C kedua kotak bersebelahan langsung (bersentuhan sisi). Hanya D berada di sudut berseberangan jauh. Jawaban: D." },
    { q: "Manakah satu gambar jari-jari (spokes) yang TIDAK memiliki titik oranye di ujungnya?", opts: [S(spokes(3, true)), S(spokes(4, false)), S(spokes(5, true)), S(spokes(6, true))], ans: 1, exp: "A, C, dan D semuanya memiliki titik oranye di ujung jari-jari. Hanya B yang polos tanpa titik. Jawaban: B." }
  ];
  odds.forEach((od, idx) => {
    extra.push({
      id: id++, pack: idx < 6 ? 11 : 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural Ketidaksamaan",
      category: "01. Potensi", subtopic: "Figural: Ketidaksamaan (Odd One Out)", isFigural: true,
      question: od.q,
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: od.opts,
      answer: od.ans,
      explanation: od.exp
    });
  });

  // ==================== D. 8 SOAL MATRIKS 3x3 / RAVEN BARU (#963 - #970) ====================
  const matrices = [
    {
      q: "Pada Matriks 3×3 ini, kotak kolom ke-3 adalah GABUNGAN arsiran sektor dari kolom 1 dan kolom 2. Tentukan kotak (?):",
      cells: [
        S(pie4([0])), S(pie4([1])), S(pie4([0, 1])),
        S(pie4([2])), S(pie4([3])), S(pie4([2, 3])),
        S(pie4([0])), S(pie4([2]))
      ],
      opts: [S(pie4([1, 3])), S(pie4([0, 2])), S(pie4([0, 1, 2])), S(pie4([2, 3]))],
      ans: 1,
      exp: "Gabungan sektor 0 (kanan-atas) + sektor 2 (kiri-bawah) menghasilkan arsiran (0, 2). Jawaban: B."
    },
    {
      q: "Perhatikan pertambahan jumlah jari-jari dari kiri ke kanan (+1 tiap kolom) pada Matriks 3×3 berikut. Kotak (?) adalah...",
      cells: [
        S(spokes(2, false)), S(spokes(3, false)), S(spokes(4, false)),
        S(spokes(3, true)), S(spokes(4, true)), S(spokes(5, true)),
        S(spokes(4, false)), S(spokes(5, false))
      ],
      opts: [S(spokes(6, true)), S(spokes(5, false)), S(spokes(6, false)), S(spokes(7, false))],
      ans: 2,
      exp: "Baris 3 (tanpa titik oranye): 4 → 5 → 6 jari-jari polos. Jawaban: C."
    },
    {
      q: "Pada Matriks 3×3 ini, setiap langkah ke kanan jarum jam berputar +90° searah jarum jam. Tentukan posisi kotak (?):",
      cells: [
        S(clock(0, null)), S(clock(90, null)), S(clock(180, null)),
        S(clock(45, null)), S(clock(135, null)), S(clock(225, null)),
        S(clock(90, null)), S(clock(180, null))
      ],
      opts: [S(clock(270, null)), S(clock(0, null)), S(clock(315, null)), S(clock(225, null))],
      ans: 0,
      exp: "Baris 3: 90° → 180° → +90° menjadi 270° (menunjuk ke kiri). Jawaban: A."
    },
    {
      q: "Pada Matriks 3×3 ini, kotak kolom ke-3 adalah GABUNGAN kotak hitam kolom 1 + kolom 2. Manakah isi kotak (?)?",
      cells: [
        S(grid3([0])), S(grid3([8])), S(grid3([0, 8])),
        S(grid3([2])), S(grid3([6])), S(grid3([2, 6])),
        S(grid3([1])), S(grid3([7]))
      ],
      opts: [S(grid3([3, 5])), S(grid3([1, 4, 7])), S(grid3([1, 7])), S(grid3([0, 1, 7]))],
      ans: 2,
      exp: "Gabungan kotak atas-tengah (1) dan bawah-tengah (7) menghasilkan grid3([1, 7]). Jawaban: C."
    },
    {
      q: "Setiap baris pada Matriks 3×3 memuat 3 bentuk berbeda (Lingkaran, Persegi, Belah Ketupat) dengan pola isi penuh di baris 3. Kotak (?) adalah...",
      cells: [
        S(shape("circle", 20, false)), S(shape("square", 18, false)), S(shape("diamond", 20, false)),
        S(shape("diamond", 20, false)), S(shape("circle", 20, false)), S(shape("square", 18, false)),
        S(shape("square", 18, true)), S(shape("diamond", 20, true))
      ],
      opts: [S(shape("circle", 20, false)), S(shape("circle", 20, true)), S(shape("triangle", 20, true)), S(shape("square", 18, true))],
      ans: 1,
      exp: "Baris 3 (semuanya penuh) sudah memuat Persegi dan Belah Ketupat, maka kotak (?) wajib Lingkaran penuh = B."
    },
    {
      q: "Pada Matriks 3×3 ini, objek P berputar +90° searah jarum jam ke kanan. Tentukan kotak (?):",
      cells: [
        S(hookP(0)), S(hookP(90)), S(hookP(180)),
        S(hookP(90)), S(hookP(180)), S(hookP(270)),
        S(hookP(180)), S(hookP(270))
      ],
      opts: [S(hookP(0, true)), S(hookP(90)), S(hookP(0, false)), S(hookP(180))],
      ans: 2,
      exp: "Baris 3: 180° → 270° → +90° kembali ke 0° (tanpa cermin). Jawaban: C."
    },
    {
      q: "Perhatikan pola pergeseran kotak hitam ke kanan (+1 kolom) pada setiap baris Matriks 3×3 berikut. Kotak (?) adalah...",
      cells: [
        S(grid3([0])), S(grid3([1])), S(grid3([2])),
        S(grid3([3])), S(grid3([4])), S(grid3([5])),
        S(grid3([6])), S(grid3([7]))
      ],
      opts: [S(grid3([5])), S(grid3([8])), S(grid3([6])), S(grid3([4]))],
      ans: 1,
      exp: "Baris 3 mengisi baris bawah grid: 6 (kiri-bawah) → 7 (tengah-bawah) → 8 (kanan-bawah). Jawaban: B."
    },
    {
      q: "Pada Matriks 3×3 ini, sektor lingkaran berkurang 1 arsiran setiap bergeser ke kanan. Kotak (?) seharusnya berisi...",
      cells: [
        S(pie4([0, 1, 2, 3])), S(pie4([0, 1, 2])), S(pie4([0, 1])),
        S(pie4([1, 2, 3])), S(pie4([1, 2])), S(pie4([1])),
        S(pie4([0, 2, 3])), S(pie4([0, 2]))
      ],
      opts: [S(pie4([2])), S(pie4([0])), S(pie4([0, 1])), S(pie4([3]))],
      ans: 1,
      exp: "Baris 3: arsiran (0,2,3) → hilangkan 3 jadi (0,2) → hilangkan 2 jadi tinggal (0) kanan-atas. Jawaban: B."
    }
  ];
  matrices.forEach((m, idx) => {
    extra.push({
      id: id++, pack: idx < 4 ? 11 : 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural Matriks 3×3",
      category: "01. Potensi", subtopic: "Figural: Matriks 3×3 (Raven)", isFigural: true,
      question: m.q,
      questionSvg: matrix3x3(m.cells),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: m.opts,
      answer: m.ans,
      explanation: m.exp
    });
  });

  window.PROASN_QUESTIONS_FIGURAL_EXTRA = extra;
})();
