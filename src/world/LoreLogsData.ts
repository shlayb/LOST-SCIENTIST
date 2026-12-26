export interface LoreLogEntry {
  id: number;
  stage: number;
  title: string;
  authorDate: string;
  content: string;
}

export const LORE_LOGS: LoreLogEntry[] = [
  {
    id: 1,
    stage: 1,
    title: 'LOG #01: Selebaran Darurat Rektorat',
    authorDate: 'Rektorat UGM // 13 Nov 2041, 22:15 WIB',
    content:
      'Diberitahukan kepada seluruh mahasiswa yang masih berada di area GSP dan Perpustakaan: segera tinggalkan area kampus sebelum pukul 23:00 WIB. Getaran tremor dari arah utara bukan gempa tektonik biasa. Seluruh daya listrik gedung pusat dialihkan sementara ke fasilitas bawah tanah FMIPA.'
  },
  {
    id: 2,
    stage: 1,
    title: 'LOG #02: Catatan Saku Satpam Balairung',
    authorDate: 'Pos Keamanan Bulaksumur // Jam Berhenti 23:45',
    content:
      'Jam tangan saya mati tepat pukul 23:45, tapi rasanya malam penuh abu ini sudah berlangsung berhari-hari. Tadi saya melihat siluet mahasiswa berlari di sela pilar Balairung. Waktu saya sorot senter terlalu lama, tubuhnya pecah seperti layar televisi rusak lalu menjerit memekakkan telinga. Jangan dekati bayangan itu!'
  },
  {
    id: 3,
    stage: 2,
    title: 'LOG #03: Rekaman Suara Mahasiswi Biologi',
    authorDate: 'Taman Kebijaksanaan Lembah UGM // Siklus Tak Dikenal',
    content:
      'Kalau ada yang menemukan alat perekam ini... jangan berlari di jembatan kayu Lembah! Sesuatu di bawah pohon-pohon itu tumbuh menyatu dengan spora radiasi. Dia tidak punya mata, cahaya senter tidak mempengaruhinya, tapi telinganya luar biasa tajam. Tadi dia memanggil namaku melalui radio dengan suara persis rekan satu timku...'
  },
  {
    id: 4,
    stage: 2,
    title: 'LOG #04: Memo Sintesis Cryo-Flora',
    authorDate: 'Lab Rumah Kaca Biologi // Dr. Ratna',
    content:
      'Eksperimen pendinginan isotop berhasil. Campuran berurutan ekstraksi [1: SIAN-LUMUT], [2: SULFUR-MERAPI], dan [3: ISOTOP-UNGU] mampu menyerap panas reaktor kuantum hingga mendekati nol mutlak. Saya simpan unit ekstraktornya di meja Kubah Utama Rumah Kaca. Nyalakan dulu kipas ventilasi luar agar sporanya menipis!'
  },
  {
    id: 5,
    stage: 3,
    title: 'LOG #05: Transkrip Proyek Sumbu Nol',
    authorDate: 'Arsip Rahasia Teknik-MIPA // Oktober 2040',
    content:
      'Garis imajiner Gunung Merapi – Tugu Pal Putih – Bulaksumur ternyata bukan sekadar simbol filosofis leluhur. Pengukuran interferometer kami membuktikan adanya jalur resonansi gravitasi mikro di sepanjang poros tersebut. Jika kita membuka jembatan Einstein-Rosen di titik ini, energi vakum yang dipanen tak terbatas—atau justru merobek waktu lokal.'
  },
  {
    id: 6,
    stage: 3,
    title: 'LOG #06: Protokol Pengamat Kuantum',
    authorDate: 'Divisi Keamanan Bawah Tanah FMIPA // DARURAT',
    content:
      'PERINGATAN KERAS: Entitas padat di Sektor Fisika bersifat Observer-Locked (Terikat-Pengamat). Fungsi gelombangnya runtuh menjadi patung batu tak bergerak SELAMA foton cahaya senter dan mata manusia menatapnya secara langsung. Jangan berpaling bersama-sama, gunakan operator Ruang CCTV untuk menutup pintu sekat!'
  },
  {
    id: 7,
    stage: 3,
    title: 'LOG #07: Cetak Biru Reaktor Cincin MK-I',
    authorDate: 'Lab Fisika Kuantum // Prof. Wijaya (13 Nov 2041)',
    content:
      'Skema Kumparan Superkonduktor Ganda. Catatan Akhir: Reaktor bawah tanah kami gagal distabilkan malam ini. Desain ini saya enkripsi dengan penanda digital "NEO-2345" dan saya pancarkan lewat gelombang takion ke masa depan, berharap ilmuwan tiga abad mendatang datang kemari untuk memutus paradoks ini.'
  },
  {
    id: 8,
    stage: 4,
    title: 'LOG #08: Kotak Hitam Helm Neo-Nusantara',
    authorDate: 'Bunderan UGM // Stempel Waktu: 2345 (Korosi Berat)',
    content:
      'LOG AUDIO KRU 2345 — SIKLUS KE-4: Ini rekaman suara kalian sendiri! Dengarkan! Helm berkarat di Bunderan ini milik kita dari percobaan sebelumnya! Setiap kali kita hanya kabur pulang ke 2345 tanpa menyelaraskan kunci poros di Tugu Jogja, lingkaran waktu ini melempar kita kembali ke kawah GSP. Cari 5 digit Kode Harmonik di dasar Tugu!'
  },
  {
    id: 9,
    stage: 4,
    title: 'LOG #09: Jurnal Badai Poros Tugu',
    authorDate: 'Pos Pengamatan Jalan Jend. Sudirman',
    content:
      'Gelombang kejut Chrono-Wave memancar dari puncak Tugu tepat setiap 30 detik. Berlindunglah di balik bangkai bus atau tembok beton tebal saat sirene rendah berbunyi! Untuk menyeberangi jembatan sungai yang runtuh, putar kedua Katup Jangkar Tachyon agar jembatan memantul kembali ke wujud utuhnya di tahun 2041.'
  },
  {
    id: 10,
    stage: 4,
    title: 'LOG #10: Prasasti Harmonik Sumbu Filosofis',
    authorDate: 'Pelataran Tugu Pal Putih Yogyakarta',
    content:
      'Lima angka penyatu ruang dan waktu yang terbelah: Dua sisi gunung dan samudra (2), Tiga poros kehidupan (3), Empat penjuru mata angin Tugu (4), Lima jiwa penjaga ilmu (5), kembali ke Titik Nol (0). Masukkan kode harmonik [ 2 3 4 5 0 ] pada terminal akhir portal di GSP untuk menyelamatkan kedua zaman!'
  }
];

export const PROLOGUE_TEXT = `[STASIUN RISET ORBITAL NEO-NUSANTARA]
TANGGAL: 26 DESEMBER 2345 // PUKUL 23:44:52 UTC+7
PROYEK: UJI COBA PORTAL EINSTEIN-ROSEN MK-IV

> Memuat cetak biru kuno "ARSIP-NEO-2345"... [OK]
> Menyuntikkan daya superkonduktor... [98%... 99%... 100%]
> PERINGATAN KRITIS: Jangkar resonansi asing membajak koordinat!
> Mengunci paksa ke sinyal permukaan Bumi kuno:
  07°46'14" LS , 110°22'40" BT [ZONA MATI: BULAKSUMUR, YOGYAKARTA]

[ALARM DARURAT — DISTORSI TAKION MAKSIMUM]
> CINCIN PORTAL MELEDAK! MEMINDAHKAN KRU MELINTASI LIPATAN WAKTU...`;

export const STAGE_TITLES: Record<number, { name: string; subtitle: string; introRadio: string }> = {
  1: {
    name: 'STAGE 1: KAWAH GSP & BALAIRUNG',
    subtitle: 'Grha Sabha Pramana — Kampus UGM yang Membeku di Malam Abu',
    introRadio: 'Visor aktif! Portal kita hancur di tengah lapangan GSP. Cari rangka inti di tangga gedung, nyalakan 3 kapasitor, dan sinkronkan radar!'
  },
  2: {
    name: 'STAGE 2: HUTAN SPORA LEMBAH & BIOLOGI',
    subtitle: 'Jembatan Lembah UGM & Kompleks Rumah Kaca Bermutasi',
    introRadio: 'Jangan lari di jembatan kayu! Ada Siren Lembah buta yang memburu suara—dan hati-hati kalau ada pesan radio aneh yang meniru nama kita.'
  },
  3: {
    name: 'STAGE 3: BASEMENT TEKNIK & FMIPA',
    subtitle: 'Lorong Utilitas Bawah Tanah, Ruang CCTV & Lab Gravitasi Kuantum',
    introRadio: 'Gelap gulita... Ingat protokol: patung Chrono-Stalker membeku HANYA saat disorot senter dan ditatap. Gunakan Ruang Kontrol CCTV untuk buka sekat!'
  },
  4: {
    name: 'STAGE 4: BUNDERAN UGM — TUGU JOGJA',
    subtitle: 'Poros Sumbu Filosofis di Pusat Badai Gelombang Waktu',
    introRadio: 'Puncak Tugu Jogja memancarkan gelombang kejut tiap 30 detik! Berlindung di balik bangkai bus saat sirene berbunyi, dan aktifkan katup waktu jembatan!'
  },
  5: {
    name: 'STAGE 5: FINALE — BADAI MERAPI DI GSP',
    subtitle: 'Pertahanan Pilon Portal & Keputusan Akhir Paradoks 2345',
    introRadio: 'Semua komponen siap! Pasang ke inti Portal GSP dan jaga ke-3 Pilon Penstabil dari serbuan anomali sampai daya mencapai 100%!'
  }
};

export const ENDING_SCRIPTS: Record<'A' | 'B' | 'C', { title: string; subtitle: string; body: string }> = {
  A: {
    title: 'ENDING A // PULANG KE TAHUN 2345',
    subtitle: 'Selamat dari Reruntuhan, Namun Lingkaran Waktu Tetap Terbuka',
    body: `Tim ilmuwan melompat menembus gerbang biru tepat sebelum gelombang kegelapan Merapi menelan Lapangan GSP.

Kalian terbangun di lantai metalik Laboratorium Orbital Neo-Nusantara tahun 2345. Kalian selamat.
Namun di luar jendela observasi Bumi, kawah gelap di pulau Jawa bagian selatan masih tercatat sebagai Zona Mati sejak abad ke-21.

Lebih mengerikan lagi... di indikator kotak hitam helm kalian, sebuah sinyal SOS baru saja masuk dari koordinat 7°46'14" LS — dengan tanda suara milik kalian sendiri. Lingkaran waktu belum sepenuhnya terputus.`
  },
  B: {
    title: 'ENDING B // PENJAGA SUMBU ABADI',
    subtitle: 'Pengorbanan Heroik Menyegel Retakan Kuantum Yogyakarta',
    body: `Alih-alih melarikan diri ke tahun 2345, kalian membalikkan polaritas cincin portal di tengah kepungan makhluk anomali.

Cahaya putih menyilaukan menyapu dari Lapangan GSP, melewati Bunderan, hingga menyatukan kembali puncak Tugu Pal Putih. Badai abu berhenti. Monster dan distorsi waktu lenyap selamanya.

Saat fajar menyingsing pertama kalinya di atas atap Joglo GSP dan pilar Balairung, jalan pulang ke tahun 2345 telah tertutup. Kalian tertinggal di abad ke-21 sebagai pahlawan tanpa nama yang menyelamatkan Yogyakarta dari kehancuran abadi.`
  },
  C: {
    title: 'TRUE ENDING C // PARADOKS TERPECAHKAN (23450)',
    subtitle: 'Harmoni Sumbu Filosofis — Dua Zaman Terselamatkan',
    body: `Kode Harmonik [ 2 - 3 - 4 - 5 - 0 ] dari prasasti Tugu Jogja dikunci ke konsol utama Portal GSP!

Nada resonansi gamelan murni menggema dari kawah Bulaksumur hingga puncak Gunung Merapi. Gelombang takion menyegel retakan reaktor bawah tanah tahun 2041 tanpa merusak jembatan ruang-waktu menuju masa depan.

Ketika tim kalian melangkah keluar dari cahaya portal di tahun 2345, alarm darurat stasiun telah tiada. Kalian menatap layar hologram Bumi tahun 2345: Yogyakarta masih berdiri utuh, hijau, dan hidup—dengan Gedung Balairung dan Tugu Pal Putih yang tetap abadi melintasi tiga abad sejarah.`
  }
};
