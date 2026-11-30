// 40 Soal Tambahan BKN General Murni (#1001 - #1040) untuk memperkaya variasi Mini Tryout & Simulasi CAT
// 15 Potensi (Verbal, Logis, Numerik, Analitis) + 13 Mansoskul Level 2 + 12 Literasi Digital (4 Pilar Komdigi)
window.PROASN_QUESTIONS_BKN_EXTRA = [
  // ==================== 01. POTENSI (15 SOAL: #1001-#1015) ====================
  {
    id: 1001, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Verbal: Sinonim & Antonim",
    question: "Sinonim yang paling tepat untuk kata AKUNTABEL dalam tata kelola pemerintahan adalah...",
    options: ["A. Rahasia dan tertutup", "B. Dapat dipertanggungjawabkan", "C. Bersifat sementara", "D. Memerlukan persetujuan lisan"],
    answer: 1,
    explanation: "Akuntabel berarti dapat dipertanggungjawabkan secara transparan sesuai peraturan dan standar kinerja (B)."
  },
  {
    id: 1002, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Verbal: Analogi",
    question: "REGULASI : KEPATUHAN = KOMPAS : ...",
    options: ["A. Lautan", "B. Arah", "C. Kapal", "D. Badai"],
    answer: 1,
    explanation: "Regulasi menjadi pedoman untuk kepatuhan, sebagaimana kompas menjadi pedoman untuk arah (B)."
  },
  {
    id: 1003, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Verbal: Antonim",
    question: "Lawan kata (antonim) yang paling tepat untuk kata PROAKTIF adalah...",
    options: ["A. Responsif", "B. Inisiatif", "C. Pasif", "D. Adaptif"],
    answer: 2,
    explanation: "Proaktif berarti aktif bertindak sebelum masalah muncul; lawannya adalah pasif (menunggu/tidak bertindak) (C)."
  },
  {
    id: 1004, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Logis: Silogisme",
    question: "Semua peserta asesmen yang tiba terlambat lebih dari 15 menit tidak diperkenankan masuk ruang tes.\nRudi diperkenankan masuk ruang tes.\nKesimpulan yang pasti benar adalah...",
    options: [
      "A. Rudi tiba tepat 15 menit setelah tes dimulai.",
      "B. Rudi tidak terlambat lebih dari 15 menit.",
      "C. Rudi adalah pengawas ruangan.",
      "D. Semua peserta tiba tepat waktu."
    ],
    answer: 1,
    explanation: "Modus Tollens: Jika terlambat > 15 mnt → tidak boleh masuk. Karena Rudi boleh masuk, maka Rudi tidak terlambat lebih dari 15 menit (B)."
  },
  {
    id: 1005, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Logis: Silogisme",
    question: "Sebagian pejabat fungsional mengikuti pelatihan kepemimpinan.\nSemua peserta pelatihan kepemimpinan memperoleh sertifikat elektronik.\nKesimpulan yang sah adalah...",
    options: [
      "A. Semua pejabat fungsional memperoleh sertifikat elektronik.",
      "B. Sebagian pejabat fungsional memperoleh sertifikat elektronik.",
      "C. Tidak ada pejabat fungsional yang memperoleh sertifikat elektronik.",
      "D. Hanya pejabat fungsional yang boleh ikut pelatihan."
    ],
    answer: 1,
    explanation: "Premis 'Sebagian A adalah B' + 'Semua B adalah C' menghasilkan kesimpulan pasti 'Sebagian A adalah C' (B)."
  },
  {
    id: 1006, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Logis: Ekuivalensi",
    question: "Pernyataan yang setara (ekuivalen) secara logika dengan 'Jika sistem jaringan stabil, maka layanan publik berjalan lancar' adalah...",
    options: [
      "A. Jika sistem jaringan tidak stabil, maka layanan publik tidak berjalan lancar.",
      "B. Jika layanan publik tidak berjalan lancar, maka sistem jaringan tidak stabil.",
      "C. Jika layanan publik berjalan lancar, maka sistem jaringan pasti stabil.",
      "D. Sistem jaringan stabil dan layanan publik tidak lancar."
    ],
    answer: 1,
    explanation: "Implikasi P → Q selalu ekuivalen dengan kontraposisinya (~Q → ~P): Jika layanan tidak lancar, maka sistem jaringan tidak stabil (B)."
  },
  {
    id: 1007, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Numerik: Deret",
    question: "Perhatikan deret berikut: 2, 5, 11, 23, 47, ...\nBilangan selanjutnya adalah...",
    options: ["A. 84", "B. 91", "C. 95", "D. 99"],
    answer: 2,
    explanation: "Pola setiap suku adalah (2 × suku sebelumnya) + 1: 47 × 2 + 1 = 95 (C)."
  },
  {
    id: 1008, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Numerik: Rasio",
    question: "Perbandingan jumlah pegawai pria dan wanita di suatu unit kerja adalah 3 : 5. Jika total pegawai di unit tersebut 64 orang, berapa selisih jumlah pegawai wanita dan pria?",
    options: ["A. 12 orang", "B. 16 orang", "C. 20 orang", "D. 24 orang"],
    answer: 1,
    explanation: "Total bagian = 3 + 5 = 8. Selisih bagian = 5 - 3 = 2. Maka selisih = (2/8) × 64 = 16 orang (B)."
  },
  {
    id: 1009, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Numerik: Persentase",
    question: "Anggaran pelatihan sebuah instansi tahun ini sebesar Rp150 juta. Setelah efisiensi 12%, berapa sisa anggaran yang tersedia?",
    options: ["A. Rp128 juta", "B. Rp132 juta", "C. Rp135 juta", "D. Rp138 juta"],
    answer: 1,
    explanation: "12% × 150 juta = 18 juta. Sisa anggaran = 150 - 18 = Rp132 juta (B)."
  },
  {
    id: 1010, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Numerik: Kecepatan Kerja",
    question: "Mesin pemindai A dapat memindai 120 dokumen dalam 15 menit, sedangkan mesin B dapat memindai 120 dokumen dalam 30 menit. Jika keduanya bekerja bersamaan, berapa menit waktu yang dibutuhkan untuk memindai 120 dokumen?",
    options: ["A. 8 menit", "B. 10 menit", "C. 12 menit", "D. 20 menit"],
    answer: 1,
    explanation: "Kecepatan A = 8 dok/mnt, B = 4 dok/mnt. Gabungan = 12 dok/mnt. Waktu untuk 120 dok = 120 / 12 = 10 menit (B)."
  },
  {
    id: 1011, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Numerik: Rata-rata",
    question: "Nilai rata-rata ujian 4 pegawai adalah 82. Setelah nilai pegawai kelima ditambahkan, rata-ratanya menjadi 84. Berapakah nilai pegawai kelima tersebut?",
    options: ["A. 88", "B. 90", "C. 92", "D. 94"],
    answer: 2,
    explanation: "Total 4 orang = 4 × 82 = 328. Total 5 orang = 5 × 84 = 420. Nilai orang kelima = 420 - 328 = 92 (C)."
  },
  {
    id: 1012, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Analitis: Urutan",
    question: "Lima peserta (P, Q, R, S, T) antre registrasi:\n- Q berada tepat di depan S.\n- R berada di paling belakang.\n- P berada di depan T, tetapi di belakang S.\nSiapakah yang berada di urutan pertama (paling depan)?",
    options: ["A. P", "B. Q", "C. S", "D. T"],
    answer: 1,
    explanation: "Urutan wajib: Q - S - P - T - R (karena R paling belakang, P di belakang S dan di depan T, serta Q tepat di depan S). Jadi urutan pertama pasti Q (B)."
  },
  {
    id: 1013, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Analitis: Jadwal",
    question: "Tiga ruang rapat (Anggrek, Melati, Mawar) digunakan oleh Bidang Keuangan, SDM, dan TI:\n- Bidang TI tidak menggunakan ruang Mawar.\n- Bidang Keuangan menggunakan ruang Anggrek.\nRuang rapat apakah yang digunakan Bidang SDM?",
    options: ["A. Anggrek", "B. Melati", "C. Mawar", "D. Tidak dapat ditentukan"],
    answer: 2,
    explanation: "Keuangan = Anggrek. Sisa Melati & Mawar untuk TI & SDM. Karena TI ≠ Mawar, maka TI = Melati dan SDM = Mawar (C)."
  },
  {
    id: 1014, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Analitis: Perbandingan",
    question: "Skor simulasi Beni lebih tinggi dari Candra, tetapi lebih rendah dari Dodi. Skor Eka lebih tinggi dari Dodi, sedangkan skor Fajar lebih rendah dari Candra. Siapakah yang memiliki skor tertinggi kedua?",
    options: ["A. Beni", "B. Candra", "C. Dodi", "D. Eka"],
    answer: 2,
    explanation: "Urutan tertinggi ke terendah: Eka > Dodi > Beni > Candra > Fajar. Maka tertinggi kedua adalah Dodi (C)."
  },
  {
    id: 1015, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "01. Potensi", subtopic: "Problem Solving Kognitif",
    question: "Sebuah layanan daring menerima 240 pengaduan dalam seminggu. 60% pengaduan dapat diselesaikan otomatis oleh FAQ, dan 25% dari sisanya diselesaikan petugas level 1. Berapa pengaduan yang perlu dieskalasi ke tim teknis?",
    options: ["A. 48 pengaduan", "B. 60 pengaduan", "C. 72 pengaduan", "D. 84 pengaduan"],
    answer: 2,
    explanation: "Sisa setelah FAQ = 40% × 240 = 96. Diselesaikan level 1 = 25% × 96 = 24. Sisanya dieskalasi = 96 - 24 = 72 pengaduan (C)."
  },

  // ==================== 02. MANSOSKUL LEVEL 2 (13 SOAL: #1016-#1028) ====================
  {
    id: 1016, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "02. Mansoskul", subtopic: "Integritas (Level 2)",
    question: "Seorang teman lama yang mengurus perizinan di kantor Anda meminta berkasnya didahulukan dari antrean resmi karena ia terburu-buru. Sikap Anda adalah...",
    options: [
      "A. Membantunya mendahului antrean secara diam-diam demi menjaga pertemanan.",
      "B. Menolak secara sopan sambil menjelaskan bahwa seluruh pemohon dilayani adil sesuai urutan antrean dan membantu mengecek kelengkapan berkasnya agar prosesnya lancar.",
      "C. Memintanya menunggu di ruang kerja Anda lalu memprosesnya setelah jam tutup.",
      "D. Menyuruhnya menemui atasan Anda agar bukan Anda yang menolak."
    ],
    answer: 1,
    explanation: "Integritas Level 2 menuntut konsistensi menegakkan keadilan dan norma pelayanan tanpa pandang bulu sekaligus tetap bersikap santun (B)."
  },
  {
    id: 1017, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "02. Mansoskul", subtopic: "Kerja Sama (Level 2)",
    question: "Dalam sebuah proyek lintas bidang, salah satu rekan dari bidang lain sering terlambat mengirim bahan rapat sehingga menghambat jadwal tim. Langkah paling konstruktif Anda adalah...",
    options: [
      "A. Langsung melaporkannya kepada pimpinan agar ia mendapat teguran tertulis.",
      "B. Menghubunginya secara persuasif untuk menanyakan kendala yang dihadapi, lalu menyepakati jadwal pengingat bersama agar alur kerja tim tetap terjaga.",
      "C. Membiarkannya saja dan mempresentasikan laporan seadanya tanpa bagian bidangnya.",
      "D. Mengerjakan bagian bidang lain tersebut sendirian tanpa berkoordinasi."
    ],
    answer: 1,
    explanation: "Kerja Sama Level 2 menekankan komunikasi kolaboratif untuk mencari akar kendala dan menyepakati solusi tim (B)."
  },
  {
    id: 1018, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "02. Mansoskul", subtopic: "Komunikasi (Level 2)",
    question: "Saat rapat koordinasi, terjadi perdebatan karena dua peserta menafsirkan satu pasal aturan secara berbeda. Sebagai Pejabat Fungsional Ahli Pertama, cara Anda membantu meluruskan diskusi adalah...",
    options: [
      "A. Membuka naskah resmi peraturan terkait, membacakan bunyi pasalnya secara objektif, dan merangkum titik temu yang dapat disepakati bersama.",
      "B. Mendukung pendapat peserta yang jabatannya lebih tinggi agar rapat cepat selesai.",
      "C. Diam saja karena khawatir salah bicara.",
      "D. Meminta rapat dibubarkan saja sampai ada surat edaran baru."
    ],
    answer: 0,
    explanation: "Komunikasi efektif Level 2 berlandaskan objektivitas fakta/regulasi untuk membangun pemahaman bersama (A)."
  },
  {
    id: 1019, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "02. Mansoskul", subtopic: "Orientasi pada Hasil (Level 2)",
    question: "Anda mendapati bahwa formulir layanan yang digunakan unit kerja selama ini sering membuat pemohon keliru mengisi dua kolom penting sehingga berkas berulang kali dikembalikan. Tindakan Anda adalah...",
    options: [
      "A. Tetap menggunakan formulir tersebut karena sudah dipakai bertahun-tahun.",
      "B. Menganalisis titik kebingungan pemohon, merancang perbaikan redaksi/contoh pengisian pada formulir, dan mengusulkannya kepada pimpinan unit.",
      "C. Menyalahkan pemohon karena kurang teliti membaca petunjuk.",
      "D. Memperbaiki sendiri isian pemohon setiap kali ada kesalahan tanpa mengubah formulir."
    ],
    answer: 1,
    explanation: "Orientasi pada Hasil Level 2 mendorong perbaikan proses kerja agar kesalahan berulang dapat dicegah dari akarnya (B)."
  },
  {
    id: 1020, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "02. Mansoskul", subtopic: "Pelayanan Publik (Level 2)",
    question: "Seorang warga lansia datang ke kantor pada pukul 15.55 WIB (5 menit sebelum loket tutup) untuk berkonsultasi mengenai layanan yang dibutuhkannya. Sikap Anda adalah...",
    options: [
      "A. Langsung menolak karena loket hampir tutup dan menyuruhnya kembali besok pagi.",
      "B. Menyambutnya dengan ramah, melayani konsultasinya dengan tuntas, dan membantu menjelaskan langkah selanjutnya agar ia tidak perlu bolak-balik.",
      "C. Memintanya membaca brosur di meja depan lalu segera merapikan meja Anda.",
      "D. Melayaninya dengan terburu-buru sambil menunjukkan wajah kesal."
    ],
    answer: 1,
    explanation: "Pelayanan Publik Level 2 mengutamakan empati, keramahan, dan ketuntasan solusi bagi masyarakat selama masih dalam jam layanan (B)."
  },
  {
    id: 1021, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "02. Mansoskul", subtopic: "Pengembangan Diri & Orang Lain (Level 2)",
    question: "Seorang rekan kerja yang baru dimutasi ke unit Anda tampak kesulitan memahami alur penyusunan laporan bulanan. Apa yang Anda lakukan?",
    options: [
      "A. Membiarkannya belajar sendiri dari arsip lama agar cepat mandiri.",
      "B. Menawarkan diri mendampinginya memahami alur kerja secara bertahap dan membagikan contoh format laporan yang baik.",
      "C. Mengambil alih laporannya selama 3 bulan penuh agar tidak ada kesalahan.",
      "D. Menyampaikan kepada atasan bahwa rekan tersebut belum siap bekerja di unit ini."
    ],
    answer: 1,
    explanation: "Pengembangan Orang Lain Level 2 diwujudkan melalui mentoring/coaching rekan kerja agar mampu berkembang mandiri (B)."
  },
  {
    id: 1022, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "02. Mansoskul", subtopic: "Mengelola Perubahan (Level 2)",
    question: "Instansi meluncurkan aplikasi layanan terpadu baru untuk menggantikan pencatatan manual. Pada hari pertama, beberapa staf merasa canggung dan ingin kembali ke buku catatan lama. Sikap Anda adalah...",
    options: [
      "A. Mendukung penggunaan buku manual sementara sampai semua orang benar-benar siap.",
      "B. Menjadi contoh pengguna awal yang aktif, mencatat kendala teknis untuk tim pengembang, serta membantu mendampingi rekan yang kesulitan.",
      "C. Hanya fokus memakai aplikasi untuk pekerjaan sendiri tanpa peduli rekan lain.",
      "D. Menunggu perintah tegas pimpinan baru beralih penuh ke aplikasi."
    ],
    answer: 1,
    explanation: "Mengelola Perubahan Level 2 menuntut ASN menjadi agen perubahan yang adaptif dan membantu rekan kerja melewati masa transisi (B)."
  },
  {
    id: 1023, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "02. Mansoskul", subtopic: "Pengambilan Keputusan (Level 2)",
    question: "Menjelang acara sosialisasi publik, narasumber utama berhalangan hadir mendadak 2 jam sebelum acara dimulai. Anda sebagai koordinator pelaksana teknis mengambil keputusan...",
    options: [
      "A. Langsung membatalkan acara secara sepihak tanpa berkoordinasi.",
      "B. Segera berkoordinasi dengan pimpinan, menyiapkan opsi narasumber pengganti internal yang menguasai materi, dan menyesuaikan susunan acara agar kegiatan tetap berjalan berkualitas.",
      "C. Tetap membuka acara tanpa narasumber dan membiarkan peserta menunggu.",
      "D. Menyerahkan seluruh keputusan kepada panitia lain karena terlalu berisiko."
    ],
    answer: 1,
    explanation: "Pengambilan Keputusan Level 2 bersifat cepat, terukur, tetap berkoordinasi dengan pimpinan, dan berfokus pada kelangsungan layanan (B)."
  },
  {
    id: 1024, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "02. Mansoskul", subtopic: "Perekat Bangsa (Sosial Kultural)",
    question: "Saat bekerja dalam tim nasional lintas provinsi, muncul perbedaan gaya komunikasi antara rekan yang berbicara lugas/keras dan rekan yang cenderung halus sehingga hampir terjadi salah paham. Tindakan Anda adalah...",
    options: [
      "A. Memihak rekan yang gaya komunikasinya sama dengan budaya Anda.",
      "B. Menjembatani komunikasi dengan mencairkan suasana, menjelaskan bahwa perbedaan gaya bicara adalah bagian dari keragaman budaya, dan mengarahkan fokus pada tujuan tim.",
      "C. Meminta pimpinan mengganti anggota tim yang bicaranya terlalu keras.",
      "D. Menghindari berbicara dengan keduanya agar tidak ikut terlibat."
    ],
    answer: 1,
    explanation: "Perekat Bangsa Level 2 menuntut kepekaan budaya dan kemampuan menjadi mediator yang membangun saling pengertian (B)."
  },
  {
    id: 1025, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "02. Mansoskul", subtopic: "Perekat Bangsa (Netralitas)",
    question: "Sebuah organisasi kemasyarakatan yang berafiliasi dengan partai politik mengundang Anda hadir sebagai pembicara dengan memakai seragam dinas ASN. Sikap Anda adalah...",
    options: [
      "A. Hadir memakai seragam dinas agar terlihat berwibawa.",
      "B. Menolak secara sopan keterlibatan dalam acara bernuansa politik praktis dan menjelaskan kewajiban netralitas ASN sesuai peraturan.",
      "C. Hadir diam-diam tanpa melapor kepada pimpinan.",
      "D. Mengirim staf lain untuk mewakili Anda."
    ],
    answer: 1,
    explanation: "Netralitas ASN adalah prinsip wajib untuk menjaga kepercayaan publik dan persatuan bangsa (B)."
  },
  {
    id: 1026, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "02. Mansoskul", subtopic: "Integritas (Level 2)",
    question: "Anda secara tidak sengaja menemukan kesalahan kecil pada laporan yang sudah Anda kirim ke atasan satu jam lalu, namun atasan belum menyadarinya. Tindakan berintegritas Anda adalah...",
    options: [
      "A. Diam saja dan berharap atasan tidak menyadari kesalahan kecil tersebut.",
      "B. Segera melapor secara jujur kepada atasan, mengirimkan versi perbaikan yang akurat, dan menjadikan hal tersebut bahan evaluasi ketelitian diri.",
      "C. Mengubah file di folder bersama tanpa memberi tahu atasan.",
      "D. Menyalahkan format template kantor yang membingungkan."
    ],
    answer: 1,
    explanation: "Kejujuran mengakui kekeliruan dan proaktif memperbaikinya mencerminkan integritas dan akuntabilitas tinggi (B)."
  },
  {
    id: 1027, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "02. Mansoskul", subtopic: "Pelayanan Publik (Level 2)",
    question: "Instansi Anda menerima banyak ulasan negatif di media sosial terkait lamanya waktu tunggu layanan loket. Sebagai pegawai di unit layanan, sikap konstruktif Anda adalah...",
    options: [
      "A. Menghapus komentar negatif tersebut agar citra kantor terlihat baik.",
      "B. Mengumpulkan poin keluhan masyarakat, memetakan tahapan layanan yang paling lambat, lalu mengusulkan perbaikan alur antrean bersama tim.",
      "C. Membalas komentar warga bahwa jumlah pegawai memang terbatas.",
      "D. Mengabaikan ulasan media sosial karena bukan saluran pengaduan resmi."
    ],
    answer: 1,
    explanation: "Menjadikan umpan balik publik sebagai dasar perbaikan kualitas layanan (B) adalah ciri Pelayanan Publik Level 2."
  },
  {
    id: 1028, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • BKN General",
    category: "02. Mansoskul", subtopic: "Pengambilan Keputusan (Level 2)",
    question: "Saat memilih metode pelaksanaan kegiatan di unit Anda, tersedia dua opsi: metode A lebih murah namun berisiko rendah mutunya, metode B sedikit lebih mahal namun masih dalam pagu anggaran dan menjamin standar mutu. Pilihan Anda adalah...",
    options: [
      "A. Memilih metode A semata-mata agar serapan anggaran paling kecil.",
      "B. Memilih metode B dengan menyajikan analisis biaya-manfaat (cost-benefit) dan kesesuaian pagu anggaran kepada pimpinan.",
      "C. Menunda keputusan sampai akhir tahun anggaran.",
      "D. Memilih secara acak tanpa membandingkan risiko."
    ],
    answer: 1,
    explanation: "Pengambilan Keputusan Level 2 berbasis analisis risiko, mutu, dan efisiensi yang dapat dipertanggungjawabkan (B)."
  },

  // ==================== 03. LITERASI DIGITAL - 4 PILAR KOMDIGI (12 SOAL: #1029-#1040) ====================
  {
    id: 1029, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Komdigi Digital Skills",
    category: "03. Literasi Digital", subtopic: "Pilar 1: Digital Skills",
    question: "Dalam pengelolaan dokumen kolaboratif di cloud (Google Drive / OneDrive), mengapa penting menggunakan fitur 'Version History' (Riwayat Versi)?",
    options: [
      "A. Untuk memperbesar ukuran file dokumen.",
      "B. Memungkinkan tim melacak perubahan tiap kontributor dan memulihkan versi sebelumnya jika terjadi kesalahan hapus atau sunting.",
      "C. Agar dokumen dapat dibaca tanpa koneksi internet selamanya.",
      "D. Untuk menghapus jejak siapa saja yang pernah membuka file."
    ],
    answer: 1,
    explanation: "Version History menjaga akuntabilitas kolaborasi digital dan melindungi dokumen dari kesalahan penyuntingan (B)."
  },
  {
    id: 1030, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Komdigi Digital Skills",
    category: "03. Literasi Digital", subtopic: "Pilar 1: Digital Skills",
    question: "Saat mencari informasi regulasi resmi pemerintah melalui mesin pencari (Google), teknik pencarian paling akurat agar hanya menampilkan situs pemerintah Indonesia adalah menambahkan operator...",
    options: ["A. filetype:jpg", "B. site:go.id", "C. link:social", "D. cache:all"],
    answer: 1,
    explanation: "Operator pencarian 'site:go.id' membatasi hasil penelusuran hanya pada domain resmi instansi pemerintah Indonesia (B)."
  },
  {
    id: 1031, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Komdigi Digital Skills",
    category: "03. Literasi Digital", subtopic: "Pilar 1: Digital Skills (SPBE)",
    question: "Apa manfaat utama penerapan Sistem Pemerintahan Berbasis Elektronik (SPBE) yang terintegrasi antarinstansi?",
    options: [
      "A. Setiap instansi membuat aplikasi terpisah yang tidak saling terhubung.",
      "B. Meningkatkan efisiensi, transparansi, interoperabilitas data, serta kualitas layanan publik yang cepat dan terpadu.",
      "C. Menghapus seluruh peran ASN dalam pelayanan masyarakat.",
      "D. Memperbanyak formulir fisik yang harus diisi warga."
    ],
    answer: 1,
    explanation: "SPBE bertujuan mewujudkan tata kelola pemerintahan yang bersih, efektif, transparan, dan layanan publik terpadu (B)."
  },
  {
    id: 1032, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Komdigi Digital Culture",
    category: "03. Literasi Digital", subtopic: "Pilar 2: Digital Culture",
    question: "Salah satu bentuk nyata pengamalan nilai Bhinneka Tunggal Ika dalam pilar Digital Culture di ruang digital adalah...",
    options: [
      "A. Hanya berteman dengan akun yang berasal dari daerah yang sama.",
      "B. Menghargai keberagaman pendapat dan budaya di ruang digital serta tidak memproduksi atau menyebarkan konten bermuatan ujaran kebencian/SARA.",
      "C. Memaksakan pandangan pribadi di setiap kolom komentar berita.",
      "D. Mengabaikan etika berbahasa selama menggunakan akun anonim."
    ],
    answer: 1,
    explanation: "Digital Culture menekankan internalisasi nilai Pancasila & Bhinneka Tunggal Ika untuk menjaga ruang digital yang inklusif dan damai (B)."
  },
  {
    id: 1033, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Komdigi Digital Culture",
    category: "03. Literasi Digital", subtopic: "Pilar 2: Digital Culture",
    question: "Ketika menerima pesan berantai di grup keluarga yang mengklaim adanya kebijakan baru pemerintah yang meresahkan tanpa mencantumkan sumber resmi, langkah 'Saring Sebelum Sharing' yang tepat adalah...",
    options: [
      "A. Langsung meneruskan ke grup kantor dengan tulisan 'Mohon info benarkah ini?'.",
      "B. Melakukan verifikasi silang (lateral reading) ke situs resmi kementerian/lembaga terkait atau kanal cek fakta sebelum membagikannya.",
      "C. Mempercayainya karena dikirim oleh kerabat dekat.",
      "D. Menambahkan komentar emosional lalu mempostingnya di media sosial."
    ],
    answer: 1,
    explanation: "Memverifikasi ke sumber otoritatif sebelum menyebarkan informasi memutus rantai disinformasi/hoaks (B)."
  },
  {
    id: 1034, pack: 11, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Komdigi Digital Culture",
    category: "03. Literasi Digital", subtopic: "Pilar 2: Digital Culture",
    question: "Bagaimana peran ASN dalam mendukung aksesibilitas digital yang inklusif saat mempublikasikan informasi layanan publik daring?",
    options: [
      "A. Menggunakan warna teks berlawanan rendah dan huruf sangat kecil agar estetik.",
      "B. Menyediakan teks alternatif (alt-text) pada gambar, kontras warna terbaca, dan bahasa jelas agar dapat diakses pula oleh penyandang disabilitas.",
      "C. Mengunggah seluruh informasi hanya dalam bentuk foto buram tanpa teks.",
      "D. Mewajibkan semua warga datang ke kantor tanpa informasi daring."
    ],
    answer: 1,
    explanation: "Aksesibilitas digital (alt-text, kontras terbaca, bahasa jelas) memastikan seluruh lapisan masyarakat termasuk disabilitas mendapat hak informasi setara (B)."
  },
  {
    id: 1035, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Komdigi Digital Ethics",
    category: "03. Literasi Digital", subtopic: "Pilar 3: Digital Ethics",
    question: "Saat mengirim email dinas ke banyak penerima dari instansi eksternal yang tidak saling mengenal alamat email pribadinya, kolom penerima yang paling etis untuk melindungi privasi alamat email mereka adalah...",
    options: ["A. Kolom To untuk semua orang", "B. Kolom CC untuk semua orang", "C. Kolom BCC (Blind Carbon Copy)", "D. Menulis seluruh email di badan pesan"],
    answer: 2,
    explanation: "Menggunakan BCC menyembunyikan daftar alamat email penerima satu sama lain sehingga melindungi privasi dan mencegah spam (C)."
  },
  {
    id: 1036, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Komdigi Digital Ethics",
    category: "03. Literasi Digital", subtopic: "Pilar 3: Digital Ethics",
    question: "Seorang rekan kerja mengunggah foto dokumen rapat internal yang masih bersifat rahasia ke status Instagram pribadinya sekadar untuk menunjukkan ia sedang lembur. Dari sudut pandang Digital Ethics ASN, tindakan tersebut...",
    options: [
      "A. Wajar sebagai bentuk laporan kinerja kepada publik.",
      "B. Melanggar etika dan kerahasiaan informasi jabatan karena dokumen internal tidak boleh dipublikasikan di ruang pribadi tanpa izin.",
      "C. Diperbolehkan asalkan akunnya diatur privat.",
      "D. Tidak masalah jika fotonya hanya bertahan 24 jam."
    ],
    answer: 1,
    explanation: "Membocorkan dokumen internal ke media sosial pribadi melanggar etika ASN dan prinsip keamanan informasi meski akun bersifat privat (B)."
  },
  {
    id: 1037, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Komdigi Digital Ethics",
    category: "03. Literasi Digital", subtopic: "Pilar 3: Digital Ethics (AI)",
    question: "Dalam penggunaan AI generatif untuk membantu menyusun bahan paparan instansi, prinsip etika yang WAJIB diterapkan ASN adalah...",
    options: [
      "A. Mengklaim seluruh angka dan kutipan dari AI sebagai fakta pasti tanpa pengecekan.",
      "B. Tetap memegang tanggung jawab penuh atas isi paparan, memverifikasi fakta/regulasi ke sumber resmi, dan menjaga agar tidak ada data rahasia yang dimasukkan ke AI publik.",
      "C. Memasukkan seluruh data pribadi pegawai agar AI dapat membuat grafik lebih cepat.",
      "D. Melarang seluruh anggota tim mempelajari perkembangan AI."
    ],
    answer: 1,
    explanation: "Prinsip human-in-the-loop dan etika AI mewajibkan verifikasi akurasi, akuntabilitas manusia, serta perlindungan data rahasia (B)."
  },
  {
    id: 1038, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Komdigi Digital Safety",
    category: "03. Literasi Digital", subtopic: "Pilar 4: Digital Safety",
    question: "Anda menerima telepon suara yang terdengar mirip suara atasan Anda meminta pengiriman segera kode OTP login aplikasi keuangan kantor dengan alasan darurat. Tindakan Digital Safety paling tepat adalah...",
    options: [
      "A. Langsung menyebutkan kode OTP karena suaranya sangat mirip atasan.",
      "B. Menolak memberikan kode OTP (yang bersifat rahasia mutlak) dan melakukan verifikasi ulang melalui saluran komunikasi resmi lain karena berpotensi penipuan/voice cloning AI.",
      "C. Mengirimkan kode OTP lewat SMS agar lebih aman.",
      "D. Memberikan separuh kode OTP terlebih dahulu."
    ],
    answer: 1,
    explanation: "Kode OTP tidak boleh diberikan kepada siapa pun termasuk atasan; teknologi voice cloning/deepfake kini marak digunakan dalam rekayasa sosial (B)."
  },
  {
    id: 1039, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Komdigi Digital Safety",
    category: "03. Literasi Digital", subtopic: "Pilar 4: Digital Safety",
    question: "Mengapa sangat tidak disarankan menggunakan perangkat lunak bajakan (cracked software) pada laptop kerja ASN?",
    options: [
      "A. Karena tampilannya kurang menarik.",
      "B. Selain melanggar hukum hak cipta, software bajakan sering disisipi malware/ransomware yang membahayakan keamanan data instansi.",
      "C. Karena ukurannya terlalu kecil.",
      "D. Karena tidak bisa digunakan saat offline."
    ],
    answer: 1,
    explanation: "Software bajakan merupakan salah satu pintu masuk utama malware/ransomware ke jaringan kantor sekaligus pelanggaran HKI (B)."
  },
  {
    id: 1040, pack: 12, scope: "bkn", tier: 1, tierLabel: "Tier 1 • Komdigi Digital Safety",
    category: "03. Literasi Digital", subtopic: "Pilar 4: Digital Safety (UU PDP)",
    question: "Apabila Anda menemukan sebuah flashdisk tak dikenal tergeletak di area parkir kantor, tindakan keamanan siber yang paling aman adalah...",
    options: [
      "A. Langsung mencolokkannya ke laptop dinas untuk melihat identitas pemiliknya.",
      "B. Tidak mencolokkannya ke perangkat kantor karena berisiko serangan USB Drop (malware otomatis), lalu menyerahkannya kepada petugas keamanan atau tim TI.",
      "C. Membawanya pulang dan mencobanya di komputer pribadi.",
      "D. Memformatnya di komputer ruang pelayanan."
    ],
    answer: 1,
    explanation: "Teknik 'USB Drop' adalah metode penyebaran malware yang umum; jangan pernah mencolokkan media penyimpanan asing ke perangkat kerja (B)."
  }
];
