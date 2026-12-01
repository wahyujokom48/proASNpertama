// Generator Dinamis 150 Soal Speed Drill "Pilih Angka Terbesar" (Berdasarkan Testimoni Lapangan ProASN 2026)
// Fokus jebakan: Minus vs Minus (bulat, desimal, pecahan), Desimal mirip, Pecahan vs Persen, dan Operasi cepat!
window.generateSpeedNumberQuestions = function (count = 150) {
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const fmt = (n) => String(n).replace(".", ",");
  const list = [];

  for (let i = 0; i < count; i++) {
    const type = i % 6;
    let labelA, valA, labelB, valB, tip;

    if (type === 0) {
      // Jebakan 1: Minus vs Minus (Bilangan Bulat) — misal -14 vs -29
      const x = randInt(3, 95);
      let y = x + randInt(1, 25);
      if (Math.random() < 0.5) [valA, valB] = [-x, -y];
      else [valA, valB] = [-y, -x];
      labelA = `${valA}`;
      labelB = `${valB}`;
      tip = `Pada bilangan negatif, angka yang lebih dekat ke nol bernilai LEBIH BESAR (${Math.max(valA, valB)} > ${Math.min(valA, valB)}).`;
    } else if (type === 1) {
      // Jebakan 2: Minus Desimal vs Minus Desimal — misal -0,45 vs -0,5 atau -1,08 vs -1,8
      const base = randInt(0, 5);
      const d1 = randInt(1, 9);
      const d2 = randInt(1, 9);
      const v1 = -(base + d1 / 10);
      const v2 = -(base + (d1 * 10 - d2) / 100);
      if (v1 === v2) {
        valA = -(base + 0.45);
        valB = -(base + 0.5);
      } else if (Math.random() < 0.5) {
        [valA, valB] = [v1, v2];
      } else {
        [valA, valB] = [v2, v1];
      }
      labelA = fmt(Number(valA.toFixed(2)));
      labelB = fmt(Number(valB.toFixed(2)));
      tip = `Jebakan desimal minus! ${fmt(Number(Math.max(valA, valB).toFixed(2)))} lebih dekat ke nol dibanding ${fmt(Number(Math.min(valA, valB).toFixed(2)))}, sehingga lebih besar.`;
    } else if (type === 2) {
      // Jebakan 3: Pecahan Minus vs Pecahan Minus — misal -2/3 vs -3/4
      const pairs = [
        ["-1/2", -0.5, "-1/3", -0.3333],
        ["-2/3", -0.6667, "-3/4", -0.75],
        ["-1/4", -0.25, "-1/5", -0.2],
        ["-3/5", -0.6, "-5/8", -0.625],
        ["-4/5", -0.8, "-7/8", -0.875],
        ["-2/5", -0.4, "-3/8", -0.375],
        ["-5/6", -0.8333, "-4/5", -0.8],
        ["-1/6", -0.1667, "-1/8", -0.125],
        ["-3/7", -0.4286, "-1/2", -0.5],
        ["-7/10", -0.7, "-2/3", -0.6667]
      ];
      const p = pairs[randInt(0, pairs.length - 1)];
      if (Math.random() < 0.5) {
        [labelA, valA, labelB, valB] = p;
      } else {
        [labelB, valB, labelA, valA] = p;
      }
      tip = `Ubah ke desimal: ${labelA} ≈ ${fmt(Number(valA.toFixed(2)))} vs ${labelB} ≈ ${fmt(Number(valB.toFixed(2)))}. Ingat pada minus, nilai yang lebih kecil secara absolut justru lebih besar!`;
    } else if (type === 3) {
      // Jebakan 4: Desimal Positif Mirip — misal 0,085 vs 0,09 atau 0,409 vs 0,41
      const base = randInt(0, 3);
      const a = randInt(1, 8);
      const b = randInt(1, 9);
      const v1 = base + (a + 1) / 100; // e.g. 0.09
      const v2 = base + a / 100 + b / 1000; // e.g. 0.085
      if (Math.random() < 0.5) [valA, valB] = [v1, v2];
      else [valA, valB] = [v2, v1];
      labelA = fmt(Number(valA.toFixed(3)));
      labelB = fmt(Number(valB.toFixed(3)));
      tip = `Samakan digit di belakang koma: ${fmt(valA.toFixed(3))} vs ${fmt(valB.toFixed(3))}. Angka yang lebih besar adalah ${valA > valB ? labelA : labelB}.`;
    } else if (type === 4) {
      // Jebakan 5: Pecahan vs Desimal / Persen
      const pairs = [
        ["3/4", 0.75, "72%", 0.72],
        ["5/8", 0.625, "0,65", 0.65],
        ["2/5", 0.4, "0,38", 0.38],
        ["7/8", 0.875, "85%", 0.85],
        ["1/8", 0.125, "0,15", 0.15],
        ["3/5", 0.6, "58%", 0.58],
        ["2/3", 0.6667, "0,68", 0.68],
        ["4/5", 0.8, "78%", 0.78],
        ["1/3", 0.3333, "30%", 0.3],
        ["5/6", 0.8333, "0,82", 0.82]
      ];
      const p = pairs[randInt(0, pairs.length - 1)];
      if (Math.random() < 0.5) [labelA, valA, labelB, valB] = p;
      else [labelB, valB, labelA, valA] = p;
      tip = `Konversi cepat: ${labelA} = ${fmt(Number(valA.toFixed(3)))} vs ${labelB} = ${fmt(Number(valB.toFixed(3)))}.`;
    } else {
      // Jebakan 6: Operasi Hitung Cepat (termasuk minus & desimal)
      const pairs = [
        ["-15 + 8", -7, "-9", -9],
        ["-20 + 6", -14, "-12", -12],
        ["0,2 × 0,3", 0.06, "0,5", 0.5],
        ["0,4 × 0,5", 0.2, "0,18", 0.18],
        ["-4 × 3", -12, "-2 × 5", -10],
        ["-3 × (-2)", 6, "5", 5],
        ["15% × 200", 30, "28", 28],
        ["20% × 150", 30, "32", 32],
        ["-1,5 + 0,8", -0.7, "-0,6", -0.6],
        ["0,12 ÷ 0,3", 0.4, "0,35", 0.35]
      ];
      const p = pairs[randInt(0, pairs.length - 1)];
      if (Math.random() < 0.5) [labelA, valA, labelB, valB] = p;
      else [labelB, valB, labelA, valA] = p;
      tip = `Hasil hitungan: ${labelA} = ${fmt(valA)} sedangkan ${labelB} = ${fmt(valB)}. Yang lebih besar adalah ${valA > valB ? labelA : labelB}.`;
    }

    const answer = valA > valB ? 0 : 1;
    list.push({
      id: `spd-${i + 1}`,
      category: "01. Potensi",
      subtopic: "Speed Drill: Pilih Angka Terbesar",
      isSpeedDrill: true,
      question: `Manakah angka yang LEBIH BESAR nilainya?`,
      options: [`A. ${labelA}`, `B. ${labelB}`],
      answer,
      explanation: tip
    });
  }
  return list;
};
