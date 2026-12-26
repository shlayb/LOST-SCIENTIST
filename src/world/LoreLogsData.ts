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
    title: 'Selebaran Darurat Rektorat',
    authorDate: 'Rektorat UGM, 13 November 2026, 22.15 WIB',
    content:
      'Kepada seluruh mahasiswa yang masih berada di sekitar GSP dan Perpustakaan: tinggalkan kampus sebelum pukul 23.00. Getaran malam ini bukan gempa tektonik. Listrik gedung pusat dialihkan ke fasilitas bawah tanah FMIPA atas permintaan Prof. Wijaya.'
  },
  {
    id: 2,
    stage: 1,
    title: 'Catatan Saku Satpam Balairung',
    authorDate: 'Pos Bulaksumur, jam berhenti pukul 23.44',
    content:
      'Jam tangan saya mati tepat 23.44, tapi senja ini rasanya sudah berhari-hari. Tadi ada bayangan mahasiswa berlari di sela pilar. Waktu saya sorot terlalu lama, tubuhnya pecah seperti layar rusak lalu menjerit. Jangan dekati bayangan itu.'
  },
  {
    id: 3,
    stage: 2,
    title: 'Rekaman Mahasiswi Biologi',
    authorDate: 'Lembah UGM, tanpa tanggal',
    content:
      'Kalau ada yang menemukan ini, jangan lari di jembatan. Sesuatu di bawah pohon tumbuh menyatu dengan sporanya. Dia tidak punya mata, tapi telinganya tajam sekali. Tadi dia memanggil namaku lewat radio, dengan suara teman sekamarku yang hilang dua hari lalu.'
  },
  {
    id: 4,
    stage: 2,
    title: 'Memo Sintesis Dr. Ratna',
    authorDate: 'Lab Biologi, 14 November 2026',
    content:
      'Pendingin isotopnya berhasil. Urutannya sian-lumut, sulfur Merapi, lalu isotop ungu. Campuran ini bisa menyerap panas mesin Wijaya. Saya tulis di papan rumah kaca, supaya ada yang bisa membacanya kalau saya sudah tidak bisa bicara.'
  },
  {
    id: 5,
    stage: 3,
    title: 'Proyek Sumbu Nol',
    authorDate: 'Arsip FMIPA, Oktober 2025',
    content:
      'Garis Merapi, Tugu, dan Bulaksumur ternyata bukan sekadar simbol. Pengukuran kami membuktikan ada resonansi gravitasi di sepanjang poros itu. Cetak biru yang saya terima dari sumber "NEO-2345" dirancang persis untuk titik ini. Siapa pun pengirimnya, dia tahu tempat ini dengan baik.'
  },
  {
    id: 6,
    stage: 3,
    title: 'Protokol Pengamat',
    authorDate: 'Keamanan Bawah Tanah FMIPA',
    content:
      'Entitas di Sektor Fisika terikat pada pengamat. Dia menjadi batu selama ada cahaya dan mata yang menatapnya. Jangan berpaling bersama-sama. Jangan berkedip bersama-sama.'
  },
  {
    id: 7,
    stage: 3,
    title: 'Surat yang Tidak Terkirim',
    authorDate: 'Prof. Wijaya, 13 November 2026',
    content:
      'Untuk lima orang di dalam cahaya. Saya melihat wajah kalian sebelum tanahnya robek. Kalian ketakutan, sama seperti saya. Saya tidak tahu siapa yang memulai semua ini, kalian atau saya. Mungkin memang tidak ada yang memulai.'
  },
  {
    id: 8,
    stage: 4,
    title: 'Kotak Hitam Helm Berkarat',
    authorDate: 'Bunderan UGM, stempel waktu 2345',
    content:
      'Siklus ketiga. Ini suara kita sendiri. Kita pulang, tapi perangnya masih ada. Setiap kali kita hanya pulang, mesinnya mengirim cetak biru itu lagi ke masa lalu. Cari lima angka di dasar Tugu. Jangan mengulang kesalahan kami.'
  },
  {
    id: 9,
    stage: 4,
    title: 'Jurnal Badai Poros',
    authorDate: 'Pos Pengamatan Jalan Sudirman',
    content:
      'Gelombangnya keluar dari puncak Tugu, teratur seperti napas. Berlindung di balik bangkai bus atau di dalam bangunan saat sirene berbunyi. Jembatannya masih ada, hanya tidak di tahun ini. Dua katup di bibir jurang bisa menariknya kembali.'
  },
  {
    id: 10,
    stage: 4,
    title: 'Prasasti Sumbu Filosofis',
    authorDate: 'Pelataran Tugu Pal Putih',
    content:
      'Dua sisi, gunung dan samudra. Tiga poros kehidupan. Empat penjuru mata angin. Lima penjaga ilmu. Lalu kembali ke nol. Siapa yang menyelaraskan kelimanya tidak perlu memilih zaman mana yang harus diselamatkan.'
  }
];

export const ENDING_SCRIPTS: Record<'A' | 'B' | 'C', { title: string; subtitle: string; body: string }> = {
  A: {
    title: 'Pulang ke 2345',
    subtitle: 'Kalian selamat. Lingkarannya juga.',
    body: `Portal menutup di belakang kalian. Bunkernya masih berasap, dan suara tembakan di koridor terdengar persis seperti saat kalian pergi.

Sebelum padam, mesinnya mengirim satu paket data ke masa lalu. Cetak biru, untuk seorang profesor yang belum pernah kalian temui. Tidak ada yang menekan tombolnya.

Di helm Raka, kotak hitamnya mulai merekam lagi. Siklus kelima.`
  },
  B: {
    title: 'Penjaga Bulaksumur',
    subtitle: 'Perang itu tidak pernah terjadi',
    body: `Kalian membalik polaritas cincin dan menyegel retakannya dari sisi ini. Abu berhenti turun. Bayangan-bayangan di antara pilar Balairung memudar, satu per satu, seperti orang yang akhirnya boleh tidur.

Tanpa kawah, tidak ada kristal. Tanpa kristal, tidak ada perang. Tanpa perang, tidak ada yang pernah membuat portal di tahun 2345.

Lima orang asing tinggal di kampus yang rusak dan mulai memperbaikinya, satu gedung demi satu gedung. Tidak ada buku sejarah yang mencatat nama mereka.`
  },
  C: {
    title: 'Kembali ke Nol',
    subtitle: 'Dua zaman, satu fajar',
    body: `Dua, tiga, empat, lima, nol. Nada gamelan merambat dari Tugu sampai ke puncak Merapi, dan tanah yang robek itu menutup.

Pukul 23.44, 13 November 2026, mesin di bawah FMIPA mati dengan tenang. Tidak ada ledakan. Seorang profesor melihat lima orang di dalam cahaya, melambaikan tangan, lalu mencabut kabelnya untuk selamanya.

Kalian membuka mata di tahun 2345. Tidak ada sirene. Dari jendela, Yogyakarta berdiri utuh dan hijau, dengan Balairung dan Tugu di tempatnya. Seseorang di koridor bertanya kenapa kalian menangis.`
  }
};
