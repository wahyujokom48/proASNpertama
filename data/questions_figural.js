// 24 Soal Figural / Gambar (Penalaran Spasial ProASN BKN) — Inline Vector SVG
// Mencakup: Serial/Deret Gambar (8), Analogi Gambar (6), Ketidaksamaan/Odd One Out (6), Matriks 3x3 (4)
(function () {
  const S = (inner, w = 84, h = 84) =>
    `<svg class="fig-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="10" class="fig-bg"/>${inner}</svg>`;

  const seqStrip = (boxes) =>
    `<div class="fig-strip">${boxes.map(b => `<div class="fig-cell">${b}</div>`).join('<span class="fig-arrow">→</span>')}<span class="fig-arrow">→</span><div class="fig-cell fig-qmark">?</div></div>`;

  const analogyStrip = (a, b, c) =>
    `<div class="fig-strip"><div class="fig-cell">${a}</div><span class="fig-arrow">→</span><div class="fig-cell">${b}</div><span class="fig-sep">::</span><div class="fig-cell">${c}</div><span class="fig-arrow">→</span><div class="fig-cell fig-qmark">?</div></div>`;

  const matrix3x3 = (cells) =>
    `<div class="fig-matrix">${cells.map(c => `<div class="fig-cell">${c}</div>`).join('')}<div class="fig-cell fig-qmark">?</div></div>`;

  // Primitive SVG shapes
  const arrow = (deg, fill = false) =>
    `<g transform="rotate(${deg} 42 42)"><line x1="42" y1="64" x2="42" y2="22" class="fig-stroke" stroke-width="4" stroke-linecap="round"/><polygon points="42,14 31,28 53,28" class="${fill ? 'fig-fill' : 'fig-stroke-fill'}"/></g>`;

  const dots = (n, r = 4.5, y = 70) => {
    const startX = 42 - ((n - 1) * 13) / 2;
    let out = "";
    for (let i = 0; i < n; i++) out += `<circle cx="${startX + i * 13}" cy="${y}" r="${r}" class="fig-accent"/>`;
    return out;
  };

  const cornerDot = (pos, filled = true) => {
    const coords = [[20, 20], [64, 20], [64, 64], [20, 64]];
    const [cx, cy] = coords[pos % 4];
    return `<circle cx="${cx}" cy="${cy}" r="8" class="${filled ? 'fig-fill' : 'fig-open'}"/>`;
  };

  const poly = (sides, r = 24, filled = false, rot = -90) => {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const a = ((rot + (360 / sides) * i) * Math.PI) / 180;
      pts.push(`${(42 + r * Math.cos(a)).toFixed(1)},${(42 + r * Math.sin(a)).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(' ')}" class="${filled ? 'fig-fill' : 'fig-open'}"/>`;
  };

  const shape = (type, r = 24, filled = false) => {
    const cls = filled ? "fig-fill" : "fig-open";
    if (type === "circle") return `<circle cx="42" cy="42" r="${r}" class="${cls}"/>`;
    if (type === "square") return `<rect x="${42 - r}" y="${42 - r}" width="${r * 2}" height="${r * 2}" class="${cls}"/>`;
    if (type === "diamond") return `<polygon points="42,${42 - r} ${42 + r},42 42,${42 + r} ${42 - r},42" class="${cls}"/>`;
    if (type === "triangle") return poly(3, r + 3, filled, -90);
    if (type === "pentagon") return poly(5, r + 1, filled, -90);
    if (type === "hexagon") return poly(6, r + 1, filled, 0);
    return "";
  };

  const asymFlag = (deg, flipX = false) =>
    `<g transform="translate(42 42) scale(${flipX ? -1 : 1} 1) rotate(${deg}) translate(-42 -42)">
      <line x1="32" y1="64" x2="32" y2="20" class="fig-stroke" stroke-width="4" stroke-linecap="round"/>
      <polygon points="32,20 60,30 32,40" class="fig-fill"/>
      <circle cx="52" cy="56" r="5" class="fig-accent"/>
    </g>`;

  const quadSplit = (filledIdx) => {
    const rects = [
      [14, 14], [42, 14], [42, 42], [14, 42]
    ];
    return rects.map(([x, y], i) =>
      `<rect x="${x}" y="${y}" width="28" height="28" class="${filledIdx.includes(i) ? 'fig-fill' : 'fig-open'}"/>`
    ).join("");
  };

  const bars = (count, horizontal = false) => {
    let out = "";
    const step = 12;
    const start = 42 - ((count - 1) * step) / 2;
    for (let i = 0; i < count; i++) {
      if (horizontal) out += `<line x1="18" y1="${start + i * step}" x2="66" y2="${start + i * step}" class="fig-stroke" stroke-width="4" stroke-linecap="round"/>`;
      else out += `<line x1="${start + i * step}" y1="18" x2="${start + i * step}" y2="66" class="fig-stroke" stroke-width="4" stroke-linecap="round"/>`;
    }
    return out;
  };

  const lShape = (deg, mirror = false) =>
    `<g transform="translate(42 42) scale(${mirror ? -1 : 1} 1) rotate(${deg}) translate(-42 -42)">
      <path d="M26 20 L26 62 L58 62" fill="none" class="fig-stroke" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="56" cy="26" r="6" class="fig-accent"/>
    </g>`;

  window.PROASN_QUESTIONS_FIGURAL = [
    // ==================== 1. SERIAL / DERET GAMBAR (8 SOAL: #901-#908) ====================
    {
      id: 901, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Serial / Deret Gambar", isFigural: true,
      question: "Perhatikan pola perubahan arah panah dan jumlah titik pada deret gambar berikut. Gambar manakah yang tepat untuk mengisi tanda tanya (?)?",
      questionSvg: seqStrip([
        S(arrow(0, true) + dots(1, 4, 72)),
        S(arrow(90, true) + dots(2, 4, 72)),
        S(arrow(180, true) + dots(3, 4, 72))
      ]),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(arrow(270, true) + dots(3, 4, 72)),
        S(arrow(270, true) + dots(4, 4, 72)),
        S(arrow(90, true) + dots(4, 4, 72)),
        S(arrow(0, true) + dots(4, 4, 72))
      ],
      answer: 1,
      explanation: "Panah berputar 90° searah jarum jam (Atas → Kanan → Bawah → Kiri / 270°), sedangkan titik oranye bertambah +1 tiap langkah (1 → 2 → 3 → 4). Jadi jawaban tepat adalah B."
    },
    {
      id: 902, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Serial / Deret Gambar", isFigural: true,
      question: "Amati pergerakan titik di sudut kotak dan perubahan warnanya (penuh/kosong). Manakah kelanjutan yang paling tepat?",
      questionSvg: seqStrip([
        S(cornerDot(0, true) + `<line x1="42" y1="14" x2="42" y2="70" class="fig-grid"/><line x1="14" y1="42" x2="70" y2="42" class="fig-grid"/>`),
        S(cornerDot(1, false) + `<line x1="42" y1="14" x2="42" y2="70" class="fig-grid"/><line x1="14" y1="42" x2="70" y2="42" class="fig-grid"/>`),
        S(cornerDot(2, true) + `<line x1="42" y1="14" x2="42" y2="70" class="fig-grid"/><line x1="14" y1="42" x2="70" y2="42" class="fig-grid"/>`)
      ]),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(cornerDot(3, false) + `<line x1="42" y1="14" x2="42" y2="70" class="fig-grid"/><line x1="14" y1="42" x2="70" y2="42" class="fig-grid"/>`),
        S(cornerDot(3, true) + `<line x1="42" y1="14" x2="42" y2="70" class="fig-grid"/><line x1="14" y1="42" x2="70" y2="42" class="fig-grid"/>`),
        S(cornerDot(0, false) + `<line x1="42" y1="14" x2="42" y2="70" class="fig-grid"/><line x1="14" y1="42" x2="70" y2="42" class="fig-grid"/>`),
        S(cornerDot(1, true) + `<line x1="42" y1="14" x2="42" y2="70" class="fig-grid"/><line x1="14" y1="42" x2="70" y2="42" class="fig-grid"/>`)
      ],
      answer: 0,
      explanation: "Titik bergerak searah jarum jam (kiri-atas → kanan-atas → kanan-bawah → kiri-bawah) sambil berganti warna selang-seling (penuh → kosong → penuh → kosong). Maka jawaban yang tepat adalah A."
    },
    {
      id: 903, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Serial / Deret Gambar", isFigural: true,
      question: "Perhatikan pertambahan jumlah sisi bangun datar berikut. Bangun manakah yang seharusnya menempati posisi (?)?",
      questionSvg: seqStrip([
        S(poly(3, 25, false)),
        S(poly(4, 25, true, 45)),
        S(poly(5, 25, false))
      ]),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(poly(6, 25, false, 0)),
        S(poly(7, 25, true)),
        S(poly(6, 25, true, 0)),
        S(poly(5, 25, true))
      ],
      answer: 2,
      explanation: "Jumlah sisi bertambah +1 (segitiga 3 → segiempat 4 → segilima 5 → segienam 6) dan arsiran bergantian (kosong → penuh → kosong → penuh). Jawaban tepat: C."
    },
    {
      id: 904, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Serial / Deret Gambar", isFigural: true,
      question: "Perhatikan rotasi 45° searah jarum jam pada panah berikut. Gambar selanjutnya adalah...",
      questionSvg: seqStrip([
        S(arrow(0, true)),
        S(arrow(45, true)),
        S(arrow(90, true)),
        S(arrow(135, true))
      ]),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(arrow(180, true)),
        S(arrow(225, true)),
        S(arrow(270, true)),
        S(arrow(180, false))
      ],
      answer: 0,
      explanation: "Panah penuh berputar konstan +45° searah jarum jam: 0° → 45° → 90° → 135° → 180° (menunjuk tepat ke bawah). Jawaban: A."
    },
    {
      id: 905, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Serial / Deret Gambar", isFigural: true,
      question: "Amati pola pengisian kuadran pada kotak 2×2 berikut. Manakah gambar ke-4 yang benar?",
      questionSvg: seqStrip([
        S(quadSplit([0])),
        S(quadSplit([0, 1])),
        S(quadSplit([0, 1, 2]))
      ]),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(quadSplit([1, 2, 3])),
        S(quadSplit([0, 2])),
        S(quadSplit([0, 1, 3])),
        S(quadSplit([0, 1, 2, 3]))
      ],
      answer: 3,
      explanation: "Setiap langkah menambah 1 kuadran terarsir searah jarum jam (1 → 2 → 3 → seluruh 4 kuadran terarsir). Jawaban: D."
    },
    {
      id: 906, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Serial / Deret Gambar", isFigural: true,
      question: "Perhatikan orientasi dan jumlah garis pada deret berikut. Gambar berikutnya adalah...",
      questionSvg: seqStrip([
        S(bars(1, false)),
        S(bars(2, true)),
        S(bars(3, false))
      ]),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(bars(4, false)),
        S(bars(4, true)),
        S(bars(3, true)),
        S(bars(5, true))
      ],
      answer: 1,
      explanation: "Jumlah garis bertambah +1 (1 → 2 → 3 → 4) dan orientasinya bergantian vertikal → horizontal → vertikal → horizontal. Jadi 4 garis horizontal (B)."
    },
    {
      id: 907, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Serial / Deret Gambar", isFigural: true,
      question: "Amati putaran bentuk 'L' dan titik oranye berlawanan arah jarum jam (90° CCW). Gambar ke-4 adalah...",
      questionSvg: seqStrip([
        S(lShape(0)),
        S(lShape(270)),
        S(lShape(180))
      ]),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(lShape(90)),
        S(lShape(90, true)),
        S(lShape(0)),
        S(lShape(270))
      ],
      answer: 0,
      explanation: "Bentuk berputar 90° berlawanan arah jarum jam (0° → 270° → 180° → 90°) tanpa dicerminkan. Opsi B keliru karena dicerminkan. Jawaban tepat: A."
    },
    {
      id: 908, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Serial / Deret Gambar", isFigural: true,
      question: "Perhatikan pola pergeseran kuadran yang diarsir (melompat 1 kuadran searah jarum jam). Gambar selanjutnya adalah...",
      questionSvg: seqStrip([
        S(quadSplit([0])),
        S(quadSplit([1])),
        S(quadSplit([2]))
      ]),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(quadSplit([0])),
        S(quadSplit([1])),
        S(quadSplit([3])),
        S(quadSplit([0, 3]))
      ],
      answer: 2,
      explanation: "Arsiran tunggal berpindah searah jarum jam: kiri-atas → kanan-atas → kanan-bawah → kiri-bawah (indeks 3). Jawaban: C."
    },

    // ==================== 2. ANALOGI GAMBAR (6 SOAL: #909-#914) ====================
    {
      id: 909, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Analogi Gambar", isFigural: true,
      question: "Tentukan gambar yang memiliki hubungan analogi yang sama dengan pasangan gambar pertama (pertukaran bentuk dalam-luar):",
      questionSvg: analogyStrip(
        S(shape("triangle", 26, false) + shape("circle", 10, true)),
        S(shape("circle", 26, false) + shape("triangle", 10, true)),
        S(shape("diamond", 26, false) + shape("square", 10, true))
      ),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(shape("square", 26, false) + shape("diamond", 10, true)),
        S(shape("diamond", 26, true) + shape("square", 10, false)),
        S(shape("square", 26, true) + shape("diamond", 10, false)),
        S(shape("circle", 26, false) + shape("square", 10, true))
      ],
      answer: 0,
      explanation: "Pola analogi: bentuk luar (kosong) dan bentuk dalam (penuh) bertukar posisi/ukuran, sementara pola warna tetap (luar kosong, dalam penuh). Maka Belah Ketupat luar + Persegi dalam → Persegi luar (kosong) + Belah Ketupat dalam (penuh) = A."
    },
    {
      id: 910, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Analogi Gambar", isFigural: true,
      question: "Amati perubahan pada pasangan gambar pertama (rotasi 180° + inversi isi). Terapkan aturan yang sama pada gambar ketiga:",
      questionSvg: analogyStrip(
        S(arrow(0, true)),
        S(arrow(180, false)),
        S(arrow(90, false))
      ),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(arrow(270, false)),
        S(arrow(270, true)),
        S(arrow(90, true)),
        S(arrow(180, true))
      ],
      answer: 1,
      explanation: "Aturan: berputar 180° (berbalik arah) DAN isi kepala panah dibalik (penuh ↔ kosong). Panah kanan (kosong) dibalik 180° menjadi panah kiri (penuh) = B."
    },
    {
      id: 911, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Analogi Gambar", isFigural: true,
      question: "Perhatikan perubahan jumlah sisi dan arsiran pada pasangan pertama. Manakah padanan yang tepat untuk gambar ketiga?",
      questionSvg: analogyStrip(
        S(poly(3, 24, false)),
        S(poly(4, 24, true, 45)),
        S(poly(5, 24, false))
      ),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(poly(4, 24, true, 45)),
        S(poly(6, 24, false, 0)),
        S(poly(6, 24, true, 0)),
        S(poly(5, 24, true))
      ],
      answer: 2,
      explanation: "Segitiga (3 sisi, kosong) berubah menjadi Segiempat (4 sisi, penuh) → tambah +1 sisi & berubah jadi penuh. Maka Segilima (5 sisi, kosong) berubah menjadi Segienam (6 sisi, penuh) = C."
    },
    {
      id: 912, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Analogi Gambar", isFigural: true,
      question: "Amati pencerminan horizontal (kiri ↔ kanan) pada pasangan pertama. Hasil pencerminan yang tepat untuk gambar ketiga adalah...",
      questionSvg: analogyStrip(
        S(asymFlag(0, false)),
        S(asymFlag(0, true)),
        S(lShape(0, false))
      ),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(lShape(180, false)),
        S(lShape(90, false)),
        S(lShape(0, true)),
        S(lShape(270, true))
      ],
      answer: 2,
      explanation: "Pasangan pertama mengalami refleksi/pencerminan terhadap sumbu vertikal (kiri-kanan terbalik). Jika bentuk 'L' + titik kanan-atas dicerminkan vertikal, maka kaki L menghadap kiri dan titik berada di kiri-atas = C."
    },
    {
      id: 913, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Analogi Gambar", isFigural: true,
      question: "Perhatikan perubahan pola arsiran kuadran (inversi hitam ↔ putih). Manakah hasil inversi dari gambar ketiga?",
      questionSvg: analogyStrip(
        S(quadSplit([0, 2])),
        S(quadSplit([1, 3])),
        S(quadSplit([0, 1]))
      ),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(quadSplit([2, 3])),
        S(quadSplit([0, 3])),
        S(quadSplit([1, 2])),
        S(quadSplit([0, 1, 2, 3]))
      ],
      answer: 0,
      explanation: "Kuadran yang terarsir menjadi kosong dan yang kosong menjadi terarsir. Pada gambar ketiga kuadran atas (0, 1) terarsir, maka hasil inversinya adalah kuadran bawah (2, 3) terarsir = A."
    },
    {
      id: 914, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Analogi Gambar", isFigural: true,
      question: "Amati hubungan orientasi dan jumlah garis pada pasangan pertama. Gambar yang tepat untuk melengkapi analogi adalah...",
      questionSvg: analogyStrip(
        S(bars(2, false)),
        S(bars(4, true)),
        S(bars(1, true))
      ),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(bars(2, true)),
        S(bars(2, false)),
        S(bars(3, false)),
        S(bars(4, false))
      ],
      answer: 1,
      explanation: "2 garis vertikal berubah menjadi 4 garis horizontal (jumlah dikali 2 & orientasi berputar 90°). Maka 1 garis horizontal berubah menjadi 2 garis vertikal = B."
    },

    // ==================== 3. KETIDAKSAMAAN / ODD ONE OUT (6 SOAL: #915-#920) ====================
    {
      id: 915, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Ketidaksamaan (Odd One Out)", isFigural: true,
      question: "Tiga dari empat gambar berikut merupakan hasil ROTASI dari objek yang sama, sedangkan satu gambar telah DICERMINKAN. Manakah gambar yang BERBEDA?",
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(asymFlag(0, false)),
        S(asymFlag(90, false)),
        S(asymFlag(180, true)),
        S(asymFlag(270, false))
      ],
      answer: 2,
      explanation: "Gambar A, B, dan D adalah hasil rotasi murni (0°, 90°, 270°). Gambar C mengalami pencerminan (posisi segitiga bendera & titik oranye terbalik terhadap tiangnya). Jadi yang berbeda adalah C."
    },
    {
      id: 916, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Ketidaksamaan (Odd One Out)", isFigural: true,
      question: "Carilah SATU gambar yang berbeda pola dari tiga gambar lainnya berdasarkan bentuk huruf 'L' dan posisi titik:",
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(lShape(0, false)),
        S(lShape(90, true)),
        S(lShape(180, false)),
        S(lShape(270, false))
      ],
      answer: 1,
      explanation: "Opsi A, C, dan D adalah hasil rotasi bentuk yang sama (titik oranye selalu berada di sisi dalam lekukan 'L'). Pada opsi B, objek dicerminkan sehingga orientasinya tidak bisa didapat dari rotasi biasa. Jawaban: B."
    },
    {
      id: 917, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Ketidaksamaan (Odd One Out)", isFigural: true,
      question: "Tiga gambar memiliki jumlah sisi GENAP, sementara satu gambar memiliki jumlah sisi GANJIL. Manakah yang berbeda?",
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(poly(4, 24, false, 45)),
        S(poly(6, 24, false, 0)),
        S(poly(8, 24, false, 22.5)),
        S(poly(5, 24, false, -90))
      ],
      answer: 3,
      explanation: "A = segiempat (4 sisi), B = segienam (6 sisi), C = segidelapan (8 sisi) semuanya genap. Hanya D = segilima (5 sisi, ganjil). Jawaban: D."
    },
    {
      id: 918, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Ketidaksamaan (Odd One Out)", isFigural: true,
      question: "Amati pola pasangan kuadran yang diarsir pada keempat gambar berikut. Manakah yang memiliki pola berbeda?",
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(quadSplit([0, 1])),
        S(quadSplit([1, 2])),
        S(quadSplit([0, 2])),
        S(quadSplit([2, 3]))
      ],
      answer: 2,
      explanation: "Pada A, B, dan D, dua kuadran yang terarsir selalu BERSEBELAHAN (membentuk persegi panjang). Hanya pada C, dua kuadran terarsir saling BERSEBERANGAN diagonal. Jawaban: C."
    },
    {
      id: 919, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Ketidaksamaan (Odd One Out)", isFigural: true,
      question: "Manakah satu gambar yang berbeda aturan hubungan bentuk luar dan bentuk dalam?",
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(shape("circle", 26, false) + shape("circle", 10, true)),
        S(shape("square", 24, false) + shape("square", 10, true)),
        S(shape("triangle", 26, false) + shape("triangle", 10, true)),
        S(shape("diamond", 26, false) + shape("circle", 10, true))
      ],
      answer: 3,
      explanation: "Pada A, B, dan C, bentuk luar dan bentuk dalam adalah bangun yang SEJENIS (lingkaran-lingkaran, persegi-persegi, segitiga-segitiga). Pada D, luarnya belah ketupat tetapi dalamnya lingkaran. Jawaban: D."
    },
    {
      id: 920, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural BKN",
      category: "01. Potensi", subtopic: "Figural: Ketidaksamaan (Odd One Out)", isFigural: true,
      question: "Perhatikan kesesuaian jumlah sisi bangun dengan jumlah titik oranye di bawahnya. Manakah yang TIDAK konsisten?",
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(poly(3, 18, false, -90) + dots(3, 3.5, 72)),
        S(poly(4, 18, false, 45) + dots(4, 3.5, 72)),
        S(poly(5, 18, false, -90) + dots(4, 3.5, 72)),
        S(poly(6, 18, false, 0) + dots(6, 3.5, 72))
      ],
      answer: 2,
      explanation: "Pada A (3 sisi = 3 titik), B (4 sisi = 4 titik), dan D (6 sisi = 6 titik), jumlah titik sama dengan jumlah sisi. Pada C, segilima (5 sisi) tetapi hanya memiliki 4 titik. Jawaban: C."
    },

    // ==================== 4. MATRIKS GAMBAR 3x3 / RAVEN (4 SOAL: #921-#924) ====================
    {
      id: 921, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural Matriks 3×3",
      category: "01. Potensi", subtopic: "Figural: Matriks 3×3 (Raven)", isFigural: true,
      question: "Amati pola baris dan kolom pada Matriks 3×3 berikut (tiap baris memuat 3 bentuk berbeda: Lingkaran, Persegi, Segitiga). Gambar yang tepat untuk kotak (?) adalah...",
      questionSvg: matrix3x3([
        S(shape("circle", 20, false)), S(shape("square", 18, false)), S(shape("triangle", 20, false)),
        S(shape("square", 18, true)), S(shape("triangle", 20, true)), S(shape("circle", 20, true)),
        S(shape("triangle", 20, false)), S(shape("circle", 20, false))
      ]),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(shape("square", 18, false)),
        S(shape("square", 18, true)),
        S(shape("circle", 20, false)),
        S(shape("diamond", 20, false))
      ],
      answer: 0,
      explanation: "Setiap baris memuat tepat 1 Lingkaran, 1 Persegi, dan 1 Segitiga. Baris ke-3 (semuanya bentuk kosong) sudah punya Segitiga dan Lingkaran, sehingga kotak (?) harus berisi Persegi kosong = A."
    },
    {
      id: 922, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural Matriks 3×3",
      category: "01. Potensi", subtopic: "Figural: Matriks 3×3 (Raven)", isFigural: true,
      question: "Perhatikan penjumlahan jumlah garis dari kolom 1 + kolom 2 = kolom 3 pada setiap baris Matriks 3×3 berikut. Kotak (?) seharusnya berisi...",
      questionSvg: matrix3x3([
        S(bars(1, false)), S(bars(1, false)), S(bars(2, false)),
        S(bars(1, true)), S(bars(2, true)), S(bars(3, true)),
        S(bars(2, false)), S(bars(2, false))
      ]),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(bars(3, false)),
        S(bars(4, false)),
        S(bars(4, true)),
        S(bars(2, true))
      ],
      answer: 1,
      explanation: "Pola tiap baris: Kolom 1 + Kolom 2 = Kolom 3 dengan orientasi yang sama. Baris 3 (vertikal): 2 + 2 = 4 garis vertikal = B."
    },
    {
      id: 923, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural Matriks 3×3",
      category: "01. Potensi", subtopic: "Figural: Matriks 3×3 (Raven)", isFigural: true,
      question: "Pada Matriks 3×3 ini, setiap langkah ke kanan panah berputar +90° searah jarum jam. Manakah gambar untuk kotak (?)?",
      questionSvg: matrix3x3([
        S(arrow(0, true)), S(arrow(90, true)), S(arrow(180, true)),
        S(arrow(90, false)), S(arrow(180, false)), S(arrow(270, false)),
        S(arrow(180, true)), S(arrow(270, true))
      ]),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(arrow(0, false)),
        S(arrow(90, true)),
        S(arrow(0, true)),
        S(arrow(180, true))
      ],
      answer: 2,
      explanation: "Baris 3 (panah penuh): 180° (bawah) → 270° (kiri) → +90° menjadi 0° (atas, penuh). Jadi jawaban tepat adalah C."
    },
    {
      id: 924, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Figural Matriks 3×3",
      category: "01. Potensi", subtopic: "Figural: Matriks 3×3 (Raven)", isFigural: true,
      question: "Pada Matriks 3×3 ini, kotak kolom ke-3 adalah GABUNGAN arsiran dari kolom 1 dan kolom 2. Tentukan kotak (?):",
      questionSvg: matrix3x3([
        S(quadSplit([0])), S(quadSplit([1])), S(quadSplit([0, 1])),
        S(quadSplit([2])), S(quadSplit([3])), S(quadSplit([2, 3])),
        S(quadSplit([0])), S(quadSplit([2]))
      ]),
      options: ["A.", "B.", "C.", "D."],
      optionSvgs: [
        S(quadSplit([1, 3])),
        S(quadSplit([0, 3])),
        S(quadSplit([0, 1, 2])),
        S(quadSplit([0, 2]))
      ],
      answer: 3,
      explanation: "Kolom 1 (kuadran kiri-atas / 0) digabung dengan Kolom 2 (kuadran kanan-bawah / 2) menghasilkan arsiran diagonal 0 & 2 = D."
    }
  ];
})();
