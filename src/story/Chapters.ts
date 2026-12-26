import type { Mission } from '../world/Missions';

export interface Chapter {
  title: string;
  subtitle: string;
  missions: Mission[];
}

/** The whole campaign. Places like "perpus:3" mean room 3 of that ruin; see the chapter worlds for ids. */
export const CHAPTERS: Record<number, Chapter> = {
  1: {
    title: 'Jatuh di Bulaksumur',
    subtitle: 'Lapangan GSP, tahun tidak diketahui',
    missions: [
      {
        title: 'Periksa portal',
        hint: 'Portal kalian menancap di tengah lapangan. Lihat separah apa rusaknya.',
        cut: 'jatuh',
        tasks: [{ id: 'cek_portal', kind: 'hold', at: [0, 26.2], label: 'Periksa kerusakan portal', prop: 'console', sec: 5 }],
        done: [['aris', 'Rangka intinya hilang. Pasti terlempar waktu kita mendarat.'], ['maya', 'Kapasitornya juga kering semua. Tanpa listrik, benda ini cuma pajangan.']]
      },
      {
        title: 'Cari rangka inti',
        hint: 'Ada kilau biru di tangga gedung besar di utara. Ambil dan bawa kembali ke portal.',
        tasks: [
          { id: 'ambil_inti', kind: 'take', at: [0, -11.5], label: 'Ambil rangka inti portal', item: 'core' },
          { id: 'pasang_inti', kind: 'deliver', at: [0, 26.2], label: 'Pasang rangka inti', item: 'core', prop: 'none', sec: 5, role: 'engineer' }
        ],
        say: [['raka', 'Tulisan di gedung itu... Grha Sabha Pramana. Aku pernah baca nama ini di arsip abad ke-21.'], ['bima', 'Mata tetap buka. Ada yang bergerak di sebelah sana.']],
        done: [['maya', 'Rangka terpasang. Tapi ini baru tulangnya.']],
        spawn: [['echo', [-18, -4]], ['echo', [16, 4]]]
      },
      {
        title: 'Tahun berapa ini?',
        hint: 'Cari koran atau kalender di reruntuhan Perpustakaan Pusat, sebelah barat lapangan.',
        need: 1,
        tasks: [2, 5, 7, 9, 11].map((k) => ({ id: `koran_${k}`, kind: 'search' as const, at: `perpus:${k}`, label: 'Geledah rak', prop: 'cabinet' as const, sec: 4 })),
        say: [['sari', 'Langitnya salah. Udaranya penuh abu vulkanik. Ini bukan tahun 2338.'], ['raka', 'Kalau ini kampus, pasti ada perpustakaan. Di sana pasti ada tanggal.']],
        cutAfter: 'tahun2026',
        spawn: [['echo', 'perpus:4']]
      },
      {
        title: 'Hidupkan genset kampus',
        hint: 'Kumpulkan 3 jeriken solar dari Kantin Bonbin, Gelanggang, dan Bengkel, lalu isi genset di timur portal.',
        tasks: [
          { id: 'solar_1', kind: 'take', at: 'kantin:4', label: 'Ambil jeriken solar', item: 'jerigen' },
          { id: 'solar_2', kind: 'take', at: 'gelanggang:7', label: 'Ambil jeriken solar', item: 'jerigen' },
          { id: 'solar_3', kind: 'take', at: 'bengkel:3', label: 'Ambil jeriken solar', item: 'jerigen' },
          { id: 'isi_1', kind: 'deliver', at: [30, 26], label: 'Tuang solar ke genset', item: 'jerigen', prop: 'genset', sec: 4 },
          { id: 'isi_2', kind: 'deliver', at: [30, 26], label: 'Tuang solar ke genset', item: 'jerigen', prop: 'none', sec: 4 },
          { id: 'isi_3', kind: 'deliver', at: [30, 26], label: 'Tuang solar ke genset', item: 'jerigen', prop: 'none', sec: 4 }
        ],
        say: [['maya', 'Genset diesel. Purba sekali, tapi aku bisa bikin dia hidup. Carikan bahan bakarnya.'], ['bima', 'Berpencar boleh, tapi jangan sampai kehilangan radio.']],
        done: [['maya', 'Penuh. Ayo, Mbah... jangan bikin malu.']],
        spawn: [['echo', [60, 40]], ['hound', [-50, 80]]]
      },
      {
        title: 'Lindungi genset',
        hint: 'Suara mesin memancing anomali. Tetap di dekat genset sampai tekanannya stabil.',
        tasks: [{ id: 'starter', kind: 'hold', at: [30, 26], label: 'Tarik starter genset', prop: 'none', sec: 6, role: 'engineer' }],
        defend: { at: [30, 26], radius: 16, sec: 100, label: 'Tekanan mesin', waves: [{ at: 6, kind: 'hound', n: 1 }, { at: 34, kind: 'hound', n: 2 }, { at: 66, kind: 'hound', n: 2 }] },
        done: [['bima', 'Bersih. Mereka lari dari cahaya senter. Ingat itu.'], ['sari', 'Itu tadi... hewan? Tubuhnya seperti sobekan malam.']]
      },
      {
        title: 'Malam pertama',
        hint: 'Kumpulkan perbekalan dari Klinik, Kantin, dan Gelanggang, lalu dirikan kemah di samping portal.',
        tasks: [
          { id: 'bekal_1', kind: 'take', at: 'klinik:4', label: 'Ambil obat-obatan', item: 'bekal' },
          { id: 'bekal_2', kind: 'take', at: 'kantin:1', label: 'Ambil makanan kaleng', item: 'bekal' },
          { id: 'bekal_3', kind: 'take', at: 'gelanggang:2', label: 'Ambil tenda dan selimut', item: 'bekal' },
          { id: 'kemah_1', kind: 'deliver', at: [-9, 34], label: 'Tata obat-obatan', item: 'bekal', prop: 'crate', sec: 4 },
          { id: 'kemah_2', kind: 'deliver', at: [-11, 36], label: 'Siapkan makanan', item: 'bekal', prop: 'pile', sec: 4 },
          { id: 'kemah_3', kind: 'deliver', at: [-9, 38], label: 'Dirikan tenda', item: 'bekal', prop: 'pile', sec: 6 }
        ],
        say: [['sari', 'Kita belum makan sejak 2345. Secara teknis itu tiga ratus tahun.'], ['bima', 'Istirahat bergantian. Besok kita kerja lagi.']],
        cutAfter: 'kemah',
        spawn: [['echo', 'klinik:1'], ['hound', [20, 96]]]
      },
      {
        title: 'Sambungkan listrik kampus',
        hint: 'Rangkai panel di Fakultas Hukum, lalu nyalakan 3 kapasitor: serambi GSP, Balairung, dan pos timur.',
        tasks: [
          { id: 'panel_hukum', kind: 'puzzle', at: 'hukum:5', label: 'Rangkai jalur listrik', prop: 'panel', puzzle: 'sirkuit', level: 1 },
          { id: 'kap_1', kind: 'hold', at: [-11, -16], label: 'Nyalakan kapasitor serambi GSP', prop: 'machine', sec: 5, role: 'engineer' },
          { id: 'kap_2', kind: 'hold', at: [-9.5, -56], label: 'Nyalakan kapasitor Balairung', prop: 'machine', sec: 5, role: 'engineer' },
          { id: 'kap_3', kind: 'hold', at: [96, 26], label: 'Nyalakan kapasitor pos timur', prop: 'machine', sec: 5, role: 'engineer' }
        ],
        done: [['maya', 'Ada arus! Lampu Balairung menyala lagi.']],
        spawn: [['echo', [-6, -50]], ['echo', 'hukum:8']]
      },
      {
        title: 'Suara di frekuensi mati',
        hint: 'Ada siaran yang berulang. Cari antena di Fakultas Filsafat, lalu samakan gelombangnya dari konsol Balairung.',
        tasks: [
          { id: 'antena', kind: 'hold', at: 'filsafat:4', label: 'Tegakkan antena', prop: 'radio', sec: 6 },
          { id: 'setel_1', kind: 'puzzle', at: [0, -64], label: 'Samakan frekuensi siaran', prop: 'console', puzzle: 'frekuensi', level: 1 }
        ],
        say: [['raka', 'Kalian dengar itu? Di balik desis. Ada orang bicara.']],
        cutAfter: 'pesan_wijaya',
        spawn: [['echo', [6, -92]]]
      },
      {
        title: 'Berkas Sumbu Nol',
        hint: 'Profesor menyebut berkas di ruang dekan Fakultas Ekonomika. Geledah kantor di sana.',
        need: 1,
        tasks: [1, 3, 6, 8, 10, 11].map((k) => ({ id: `berkas_${k}`, kind: 'search' as const, at: `feb:${k}`, label: 'Geledah lemari arsip', prop: 'cabinet' as const, sec: 4 })),
        done: [
          ['raka', 'Dapat. Portal butuh tiga penstabil: pendingin dari Fakultas Biologi, kumparan dari lab bawah tanah MIPA, dan kristal dari Tugu.'],
          ['aris', 'Tiga komponen, tiga tempat. Semuanya di garis lurus Merapi. Itu bukan kebetulan.']
        ],
        spawn: [['echo', 'feb:5'], ['hound', [60, -70]]]
      },
      {
        title: 'Sandi gerbang timur',
        hint: 'Gerbang ke Lembah terkunci sandi 4 angka. Satpam menyimpan potongannya di 4 tempat.',
        tasks: [
          { id: 'sandi_1', kind: 'hold', at: 'klinik:2', label: 'Baca catatan satpam (angka 1)', prop: 'note', sec: 2 },
          { id: 'sandi_2', kind: 'hold', at: 'gelanggang:3', label: 'Baca catatan satpam (angka 2)', prop: 'note', sec: 2 },
          { id: 'sandi_3', kind: 'hold', at: 'perpus:6', label: 'Baca catatan satpam (angka 3)', prop: 'note', sec: 2 },
          { id: 'sandi_4', kind: 'hold', at: 'satpam:1', label: 'Baca catatan satpam (angka 4)', prop: 'note', sec: 2 },
          { id: 'gembok', kind: 'puzzle', at: [118, 17.4], label: 'Masukkan sandi gerbang', prop: 'panel', puzzle: 'kode' }
        ],
        opens: ['gerbang'],
        done: [['bima', 'Terbuka. Lembah ada di bawah sana. Tetap rapat.']],
        spawn: [['hound', [40, 90]], ['echo', [90, 50]]]
      },
      {
        title: 'Turun ke Lembah',
        hint: 'Lewati gerbang timur bersama-sama.',
        tasks: [{ id: 'keluar_1', kind: 'reach', at: [120, 12], label: 'Masuk ke Lembah UGM', radius: 4 }],
        cutAfter: 'ke_lembah'
      }
    ]
  },

  2: {
    title: 'Lembah yang Mendengar',
    subtitle: 'Lembah UGM dan Fakultas Biologi, 2026',
    missions: [
      {
        title: 'Pondok penjaga',
        hint: 'Ada asap di pondok kayu sebelah barat. Mungkin masih ada peralatan di sana.',
        tasks: [{ id: 'pondok', kind: 'hold', at: 'pondok:1', label: 'Periksa radio penjaga', prop: 'radio', sec: 5 }],
        say: [['sari', 'Pohon-pohon ini menyerap sesuatu dari tanah. Lihat jamurnya, menyala sendiri.']],
        done: [['sistem', 'Rekaman penjaga: "...jembatannya kami putus. Supaya DIA tidak menyeberang. Kalau kalian dengar namamu dipanggil, jangan dijawab."'], ['bima', '...Aku tidak suka bagian terakhirnya.']]
      },
      {
        title: 'Jejak Dr. Ratna',
        hint: 'Seseorang meninggalkan catatan di Sanggar, Kandang Rusa, dan tepi jurang. Baca ketiganya.',
        tasks: [
          { id: 'jejak_1', kind: 'hold', at: 'sanggar:2', label: 'Baca catatan pertama', prop: 'note', sec: 3, text: '"Hari pertama. Dua belas mahasiswa saya selamat. Kami berkemah di sanggar. Semuanya batuk."' },
          { id: 'jejak_2', kind: 'hold', at: 'kandang:1', label: 'Baca catatan kedua', prop: 'note', sec: 3, text: '"Hari kedua. Mereka mendengar suara dari pepohonan. Saya tidak mendengar apa-apa."' },
          { id: 'jejak_3', kind: 'hold', at: [-20, -22], label: 'Baca catatan ketiga', prop: 'note', sec: 3, text: '"Hari ketiga. Tinggal saya sendiri. Tapi malam ini ada dua belas suara yang memanggil saya."' }
        ],
        done: [['sari', 'Dua belas orang. Dia menghitungnya setiap hari.'], ['aris', 'Terus jalan. Dia menunggu di seberang sana, atau catatannya.']],
        spawn: [['echo', 'sanggar:3']]
      },
      {
        title: 'Bahan jembatan',
        hint: 'Jembatan gantungnya putus. Cari papan di Sanggar Pramuka dan Kandang Rusa.',
        tasks: [
          { id: 'papan_1', kind: 'take', at: 'sanggar:1', label: 'Ambil ikatan papan', item: 'papan' },
          { id: 'papan_2', kind: 'take', at: 'sanggar:4', label: 'Ambil ikatan papan', item: 'papan' },
          { id: 'papan_3', kind: 'take', at: 'kandang:0', label: 'Ambil ikatan papan', item: 'papan' },
          { id: 'papan_4', kind: 'take', at: 'kandang:2', label: 'Ambil ikatan papan', item: 'papan' },
          { id: 'jembatan_1', kind: 'deliver', at: [-11, -3.2], label: 'Pasang papan jembatan', item: 'papan', prop: 'pile', sec: 5, role: 'engineer' },
          { id: 'jembatan_2', kind: 'deliver', at: [-11, 3.2], label: 'Pasang papan jembatan', item: 'papan', prop: 'pile', sec: 5, role: 'engineer' },
          { id: 'jembatan_3', kind: 'deliver', at: [-11, -3.2], label: 'Kencangkan tali jembatan', item: 'papan', prop: 'none', sec: 5, role: 'engineer' },
          { id: 'jembatan_4', kind: 'deliver', at: [-11, 3.2], label: 'Kencangkan tali jembatan', item: 'papan', prop: 'none', sec: 5, role: 'engineer' }
        ],
        opens: ['jembatan'],
        done: [['maya', 'Kuat. Tapi berderit. Jangan ada yang lari di atasnya.']],
        spawn: [['hound', [-60, -40]], ['echo', [-40, 50]]]
      },
      {
        title: 'Menyeberang pelan-pelan',
        hint: 'Mengendap (Ctrl) di jembatan. Lari di atas papan terdengar sampai ke seberang.',
        tasks: [{ id: 'seberang', kind: 'reach', at: [14, 0], label: 'Seberangi jembatan', radius: 5 }],
        cutAfter: 'siren'
      },
      {
        title: 'Sampel yang menyala',
        hint: 'Sari butuh 5 jamur bercahaya untuk menetralkan spora. Jamurnya tumbuh di tepi timur.',
        tasks: ([[22, 26], [58, 26], [44, -34], [92, -20], [20, -56]] as [number, number][]).map((at, i) => ({ id: `jamur_${i}`, kind: 'take' as const, at, label: 'Petik jamur bercahaya', item: 'jamur' as const })),
        say: [['sari', 'Dia buta. Dia berburu dengan telinga. Selama kita pelan, kita tidak ada.'], ['raka', 'Tadi dia memanggil namaku. Dengan suaraku sendiri.']],
        done: [['sari', 'Cukup. Aku bisa meracik penawar sporanya dari ini.']],
        spawn: [['siren', [40, 40]]]
      },
      {
        title: 'Dengarkan hutannya',
        hint: 'Setel penerima di Herbarium supaya kalian bisa mendengar Siren sebelum dia mendengar kalian.',
        tasks: [
          { id: 'penerima', kind: 'hold', at: 'herbarium:1', label: 'Pasang penerima suara', prop: 'radio', sec: 6 },
          { id: 'setel_lembah', kind: 'puzzle', at: 'herbarium:4', label: 'Setel penerima', prop: 'console', puzzle: 'frekuensi', level: 2 }
        ],
        done: [['raka', 'Aku dengar mereka. Dua belas nada yang berbeda. Mereka tidak marah. Mereka ketakutan.'], ['bima', 'Takut atau tidak, cakarnya sama.']],
        spawn: [['siren', [60, 60]]]
      },
      {
        title: 'Listrik rumah kaca',
        hint: 'Kipas rumah kaca mati. Rangkai panel di Fakultas Biologi, lalu putar 3 katup udara.',
        tasks: [
          { id: 'panel_bio', kind: 'puzzle', at: 'biologi:6', label: 'Rangkai jalur listrik', prop: 'panel', puzzle: 'sirkuit', level: 2 },
          { id: 'katup_1', kind: 'hold', at: [28, -20], label: 'Putar katup udara utara', prop: 'valve', sec: 6 },
          { id: 'katup_2', kind: 'hold', at: [43, -2], label: 'Putar katup udara timur', prop: 'valve', sec: 6 },
          { id: 'katup_3', kind: 'hold', at: [24, 8], label: 'Putar katup udara selatan', prop: 'valve', sec: 6 }
        ],
        spawn: [['echo', 'biologi:4']]
      },
      {
        title: 'Kipas menyala',
        hint: 'Kipasnya berisik. Bertahan di sekitar rumah kaca sampai sporanya habis.',
        tasks: [{ id: 'kipas', kind: 'hold', at: [28, -20], label: 'Nyalakan kipas ekstraktor', prop: 'none', sec: 5, role: 'engineer' }],
        defend: { at: [30, -6], radius: 19, sec: 110, label: 'Spora keluar', waves: [{ at: 5, kind: 'siren', n: 1 }, { at: 45, kind: 'hound', n: 2 }, { at: 80, kind: 'hound', n: 2 }] },
        sets: ['ventOn'],
        done: [['sari', 'Udaranya bersih. Kita bisa masuk.']]
      },
      {
        title: 'Catatan Dr. Ratna',
        hint: 'Resep pendingin ditulis Dr. Ratna. Cari buku catatannya di Herbarium dan Fakultas Biologi.',
        need: 1,
        tasks: [...[0, 3, 5].map((k) => `herbarium:${k}`), ...[1, 8, 10].map((k) => `biologi:${k}`)].map((at, i) => ({ id: `ratna_${i}`, kind: 'search' as const, at, label: 'Geledah laci', prop: 'cabinet' as const, sec: 4 })),
        cutAfter: 'ratna',
        spawn: [['siren', [80, 20]]]
      },
      {
        title: 'Racik pendingin',
        hint: 'Campur tiga reagen di meja rumah kaca sesuai urutan di papan tulis.',
        tasks: [{ id: 'racik', kind: 'puzzle', at: [30, -6], label: 'Racik cryo bio-coolant', prop: 'console', puzzle: 'reagen', item: 'coolant' }],
        done: [['sari', 'Satu dari tiga. Dingin sekali, seperti memegang malam.']]
      },
      {
        title: 'Alihkan pendengarannya',
        hint: 'Bunyikan gong di Gudang Pupuk dengan nada yang benar supaya Siren menjauh dari jalan keluar.',
        tasks: [{ id: 'gong', kind: 'puzzle', at: 'pupuk:2', label: 'Mainkan nada gong', prop: 'machine', puzzle: 'gamelan', level: 1 }],
        say: [['raka', 'Kalau dia berburu suara, kita beri dia suara. Yang jauh lebih keras dari kita.']],
        done: [['bima', 'Dia bergerak ke sana. Sekarang, ke terowongan!']],
        spawn: [['hound', [60, 70]]]
      },
      {
        title: 'Terowongan Sekip',
        hint: 'Tarik dua tuas di kanan dan kiri palka untuk membuka terowongan.',
        tasks: [
          { id: 'tuas_1', kind: 'hold', at: [103, -9], label: 'Tarik tuas kiri', prop: 'valve', sec: 6 },
          { id: 'tuas_2', kind: 'hold', at: [103, 9], label: 'Tarik tuas kanan', prop: 'valve', sec: 6 }
        ],
        opens: ['palka'],
        spawn: [['siren', [70, -20]]]
      },
      {
        title: 'Masuk ke bawah tanah',
        hint: 'Turun lewat palka di ujung timur.',
        tasks: [{ id: 'keluar_2', kind: 'reach', at: [110, 0], label: 'Turun ke terowongan', radius: 4 }],
        cutAfter: 'ke_basement'
      }
    ]
  },

  3: {
    title: 'Yang Bergerak Saat Berpaling',
    subtitle: 'Basement Teknik dan FMIPA, 2026',
    missions: [
      {
        title: 'Daya darurat',
        hint: 'Gelap total. Naikkan 3 sakelar di ruang genset dan lobi.',
        tasks: [
          { id: 'saklar_1', kind: 'hold', at: 'genset:1', label: 'Naikkan sakelar daya', prop: 'panel', sec: 5, role: 'engineer' },
          { id: 'saklar_2', kind: 'hold', at: 'genset:2', label: 'Naikkan sakelar daya', prop: 'panel', sec: 5, role: 'engineer' },
          { id: 'saklar_3', kind: 'hold', at: [-20, 62], label: 'Naikkan sakelar daya', prop: 'panel', sec: 5, role: 'engineer' }
        ],
        say: [['maya', 'Bangunan ini memutus listriknya sendiri. Seperti ada yang mau mengunci sesuatu di dalam.']],
        done: [['maya', 'Lampu darurat hidup. Ruang CCTV ada di depan.']]
      },
      {
        title: 'Buka Sekat A',
        hint: 'Rangkai panel di Ruang CCTV untuk membuka Sekat A ke Sayap Teknik.',
        tasks: [{ id: 'panel_cctv', kind: 'puzzle', at: 'cctv:0', label: 'Rangkai panel sekat', prop: 'panel', puzzle: 'sirkuit', level: 2 }],
        opens: ['sekatA'],
        cutAfter: 'stalker',
        spawn: [['stalker', 'teknik:9']]
      },
      {
        title: 'Kartu akses kepala lab',
        hint: 'Cari kartu akses di kantor-kantor Sayap Teknik. Jangan lepas pandangan dari patungnya.',
        need: 1,
        tasks: [2, 5, 8, 11, 14, 17, 19].map((k) => ({ id: `kartu_${k}`, kind: 'search' as const, at: `teknik:${k}`, label: 'Geledah meja', prop: 'cabinet' as const, sec: 4 })),
        say: [['bima', 'Senter dan mata. Satu orang selalu melihat dia. Tidak ada tawar-menawar.']],
        done: [['raka', 'Kartu atas nama Prof. Wijaya. Fotonya... dia tampak lelah sekali.']]
      },
      {
        title: 'Loker yang masih terkunci',
        hint: 'Ada barang mahasiswa di loker Sayap Teknik. Raka ingin membawanya keluar dari sini.',
        tasks: [3, 9, 15, 20].map((k, i) => ({ id: `loker_${i}`, kind: 'take' as const, at: `teknik:${k}`, label: ['Ambil foto wisuda', 'Ambil buku harian', 'Ambil foto keluarga', 'Ambil surat cinta'][i], item: 'kenangan' as const })),
        say: [['raka', 'Mereka punya nama. Kalau kita tidak bisa menyelamatkan orangnya, setidaknya kita bawa ini.']],
        done: [['raka', 'Foto wisuda. Tertawa semua. Tanggalnya seminggu sebelum ledakan.'], ['maya', 'Bawa, Ka. Taruh di tempat yang ada cahayanya.']],
        spawn: [['stalker', 'teknik:16']]
      },
      {
        title: 'Aliri lab kuantum',
        hint: 'Tiga trafo di Sayap Teknik harus menyala supaya Sekat B punya daya.',
        tasks: [
          { id: 'trafo_1', kind: 'hold', at: 'teknik:0', label: 'Nyalakan trafo', prop: 'machine', sec: 6, role: 'engineer' },
          { id: 'trafo_2', kind: 'hold', at: 'teknik:12', label: 'Nyalakan trafo', prop: 'machine', sec: 6, role: 'engineer' },
          { id: 'trafo_3', kind: 'puzzle', at: 'teknik:18', label: 'Rangkai trafo utama', prop: 'panel', puzzle: 'sirkuit', level: 3 }
        ],
        opens: ['sekatB'],
        spawn: [['echo', 'teknik:6']]
      },
      {
        title: 'Rekaman sang profesor',
        hint: 'Kumpulkan 4 pita rekaman Prof. Wijaya di Lab Kuantum.',
        tasks: [1, 6, 11, 16].map((k, i) => ({ id: `pita_${i}`, kind: 'take' as const, at: `kuantum:${k}`, label: `Ambil pita rekaman ${i + 1}`, item: 'pita' as const })),
        cutAfter: 'rekaman',
        spawn: [['stalker', 'kuantum:13']]
      },
      {
        title: 'Redam resonansi',
        hint: 'Setel 3 peredam di Lab Kuantum supaya kumparannya bisa dicabut dengan aman.',
        tasks: [
          { id: 'redam_1', kind: 'puzzle', at: 'kuantum:4', label: 'Setel peredam pertama', prop: 'console', puzzle: 'frekuensi', level: 1 },
          { id: 'redam_2', kind: 'puzzle', at: 'kuantum:9', label: 'Setel peredam kedua', prop: 'console', puzzle: 'frekuensi', level: 2 },
          { id: 'redam_3', kind: 'puzzle', at: 'kuantum:15', label: 'Setel peredam ketiga', prop: 'console', puzzle: 'frekuensi', level: 3 }
        ],
        say: [['aris', 'Jadi kitalah sinyalnya. Kita yang membakar tempat ini.'], ['maya', 'Kita sesali nanti, Ris. Sekarang kita perbaiki.']],
        spawn: [['echo', 'kuantum:7']]
      },
      {
        title: 'Sandi brankas kumparan',
        hint: 'Brankasnya butuh 4 angka. Profesor menuliskannya di papan-papan lab.',
        tasks: [
          { id: 'papan_a', kind: 'hold', at: 'kuantum:2', label: 'Baca papan tulis (angka 1)', prop: 'note', sec: 2 },
          { id: 'papan_b', kind: 'hold', at: 'kuantum:8', label: 'Baca papan tulis (angka 2)', prop: 'note', sec: 2 },
          { id: 'papan_c', kind: 'hold', at: 'teknik:7', label: 'Baca papan tulis (angka 3)', prop: 'note', sec: 2 },
          { id: 'papan_d', kind: 'hold', at: 'cctv:3', label: 'Baca papan tulis (angka 4)', prop: 'note', sec: 2 },
          { id: 'brankas', kind: 'puzzle', at: 'kuantum:19', label: 'Buka brankas kumparan', prop: 'panel', puzzle: 'kode' }
        ]
      },
      {
        title: 'Cabut kumparan',
        hint: 'Cabut kumparan superkonduktor. Seluruh gedung akan tahu.',
        tasks: [{ id: 'kumparan', kind: 'take', at: 'kuantum:18', label: 'Cabut kumparan superkonduktor', item: 'coil' }],
        opens: ['sekatC'],
        cutAfter: 'alarm',
        spawn: [['stalker', 'cctv:2']]
      },
      {
        title: 'Lift darurat',
        hint: 'Sambungkan daya lift di ujung utara, lalu bertahan sampai liftnya turun.',
        tasks: [
          { id: 'lift_1', kind: 'hold', at: [-14, -58], label: 'Sambungkan daya lift', prop: 'machine', sec: 6, role: 'engineer' },
          { id: 'lift_2', kind: 'hold', at: [14, -58], label: 'Panggil lift', prop: 'panel', sec: 5 }
        ],
        defend: { at: [0, -60], radius: 18, sec: 120, label: 'Lift turun', waves: [{ at: 4, kind: 'stalker', n: 1 }, { at: 40, kind: 'hound', n: 2 }, { at: 80, kind: 'hound', n: 2 }] },
        opens: ['lift']
      },
      {
        title: 'Naik ke permukaan',
        hint: 'Semua masuk ke lift.',
        tasks: [{ id: 'keluar_3', kind: 'reach', at: [0, -73], label: 'Masuk ke lift', radius: 4 }],
        cutAfter: 'ke_tugu'
      }
    ]
  },

  4: {
    title: 'Poros yang Terbelah',
    subtitle: 'Bunderan UGM ke Tugu Yogyakarta, 2026',
    missions: [
      {
        title: 'Jalan yang diblokir',
        hint: 'Barikade menutup jalan ke selatan. Cari dongkrak di Bengkel Bus.',
        cut: 'badai',
        tasks: [
          { id: 'dongkrak', kind: 'take', at: 'bus:4', label: 'Ambil dongkrak', item: 'dongkrak' },
          { id: 'barikade', kind: 'deliver', at: [0, 121.5], label: 'Angkat barikade', item: 'dongkrak', prop: 'none', sec: 7, role: 'engineer' }
        ],
        opens: ['barikade'],
        say: [['bima', 'Dengar sirenenya? Itu badai waktu. Kalau berbunyi, masuk ke lingkaran hijau atau ke dalam gedung.']],
        spawn: [['echo', [-4, 140]]]
      },
      {
        title: 'Peringatan dini',
        hint: 'Nyalakan 3 menara sirene di sepanjang jalan supaya badai bisa diperkirakan.',
        tasks: [
          { id: 'sirene_1', kind: 'hold', at: [-12, 108], label: 'Perbaiki menara sirene', prop: 'pylon', sec: 6, role: 'engineer' },
          { id: 'sirene_2', kind: 'hold', at: [12, 74], label: 'Perbaiki menara sirene', prop: 'pylon', sec: 6, role: 'engineer' },
          { id: 'sirene_3', kind: 'hold', at: [-12, 36], label: 'Perbaiki menara sirene', prop: 'pylon', sec: 6, role: 'engineer' }
        ],
        sets: ['stormWarn'],
        done: [['maya', 'Sekarang kita dapat peringatan lebih lama sebelum badainya datang.']],
        spawn: [['hound', [8, 80]]]
      },
      {
        title: 'Yang masih dicari',
        hint: 'Poster orang hilang menempel di Bengkel Bus, Hotel, Apotek, dan Pasar. Raka ingin mencatat namanya.',
        tasks: [
          { id: 'poster_1', kind: 'hold', at: 'bus:1', label: 'Baca poster', prop: 'note', sec: 3, text: '"DICARI: Dimas, 19 tahun. Terakhir terlihat pakai jaket kuning. Ibu menunggu di rumah."' },
          { id: 'poster_2', kind: 'hold', at: 'hotel:8', label: 'Baca poster', prop: 'note', sec: 3, text: '"DICARI: rombongan KKN, 14 orang. Kalau membaca ini, pulanglah lewat selatan."' },
          { id: 'poster_3', kind: 'hold', at: 'apotek:2', label: 'Baca poster', prop: 'note', sec: 3, text: '"Obat gratis untuk siapa saja. Ambil secukupnya. Kami sudah pergi duluan. Semoga kita bertemu lagi."' },
          { id: 'poster_4', kind: 'hold', at: 'pasar:9', label: 'Baca poster', prop: 'note', sec: 3, text: '"Untuk istriku: aku ke Tugu. Orang bilang di sana masih ada cahaya."' }
        ],
        cutAfter: 'poster',
        spawn: [['echo', 'apotek:3'], ['hound', [-6, 60]]]
      },
      {
        title: 'Roda katup',
        hint: 'Dua katup jembatan kehilangan rodanya. Geledah Hotel Tugu, Apotek, dan Pasar Kranggan.',
        need: 2,
        tasks: ['hotel:2', 'hotel:6', 'apotek:1', 'apotek:4', 'pasar:2', 'pasar:7', 'pasar:10'].map((at, i) => ({ id: `roda_${i}`, kind: 'search' as const, at, label: 'Geledah tumpukan', prop: 'crate' as const, sec: 4 })),
        say: [['raka', 'Jembatannya hilang, tapi pondasinya masih bergetar. Dia ada, cuma tidak di tahun ini.']],
        spawn: [['echo', 'hotel:4'], ['hound', 'pasar:5']]
      },
      {
        title: 'Jembatan dari tahun lain',
        hint: 'Pasang dan putar kedua katup di bibir jurang.',
        tasks: [
          { id: 'valve_w', kind: 'hold', at: [-6.5, 16.5], label: 'Putar katup barat', prop: 'valve', sec: 7, role: 'engineer' },
          { id: 'valve_e', kind: 'hold', at: [6.5, 16.5], label: 'Putar katup timur', prop: 'valve', sec: 7, role: 'engineer' }
        ],
        opens: ['chasm'],
        cutAfter: 'jembatan'
      },
      {
        title: 'Empat batu penjuru',
        hint: 'Segel Tugu kehilangan batunya. Cari di Radio, Rumah Batik, Losmen, dan Gudang Stasiun.',
        tasks: [
          { id: 'batu_1', kind: 'take', at: 'radio:3', label: 'Ambil batu penjuru', item: 'batu' },
          { id: 'batu_2', kind: 'take', at: 'batik:2', label: 'Ambil batu penjuru', item: 'batu' },
          { id: 'batu_3', kind: 'take', at: 'losmen:5', label: 'Ambil batu penjuru', item: 'batu' },
          { id: 'batu_4', kind: 'take', at: 'gudang:8', label: 'Ambil batu penjuru', item: 'batu' },
          { id: 'tugu_n', kind: 'deliver', at: [0, -66.5], label: 'Pasang batu utara, Merapi', item: 'batu', prop: 'seal', sec: 5 },
          { id: 'tugu_s', kind: 'deliver', at: [0, -53.5], label: 'Pasang batu selatan, Keraton', item: 'batu', prop: 'seal', sec: 5 },
          { id: 'tugu_e', kind: 'deliver', at: [6.5, -60], label: 'Pasang batu timur', item: 'batu', prop: 'seal', sec: 5 },
          { id: 'tugu_w', kind: 'deliver', at: [-6.5, -60], label: 'Pasang batu barat', item: 'batu', prop: 'seal', sec: 5 }
        ],
        say: [['raka', 'Tugu Pal Putih. Garis dari Merapi ke laut selatan lewat sini. Mereka tahu, ratusan tahun lalu.']],
        spawn: [['hound', [8, -90]], ['stalker', 'gudang:4'], ['echo', 'losmen:3']]
      },
      {
        title: 'Lagu untuk Tugu',
        hint: 'Mainkan tiga gending yang terukir di sekeliling Tugu.',
        tasks: [
          { id: 'gending_1', kind: 'puzzle', at: [-10, -52], label: 'Mainkan gending pertama', prop: 'machine', puzzle: 'gamelan', level: 1 },
          { id: 'gending_2', kind: 'puzzle', at: [10, -52], label: 'Mainkan gending kedua', prop: 'machine', puzzle: 'gamelan', level: 2 },
          { id: 'gending_3', kind: 'puzzle', at: [0, -74], label: 'Mainkan gending ketiga', prop: 'machine', puzzle: 'gamelan', level: 3 }
        ],
        cutAfter: 'sumbu'
      },
      {
        title: 'Pertahankan Tugu',
        hint: 'Kristalnya turun perlahan. Jangan biarkan anomali mendekat.',
        tasks: [{ id: 'lepas_kristal', kind: 'hold', at: [0, -73], label: 'Lepaskan kristal', prop: 'none', sec: 5 }],
        defend: { at: [0, -60], radius: 20, sec: 130, label: 'Kristal turun', waves: [{ at: 4, kind: 'hound', n: 2 }, { at: 40, kind: 'hound', n: 3 }, { at: 70, kind: 'stalker', n: 1 }, { at: 95, kind: 'hound', n: 3 }] }
      },
      {
        title: 'Ambil kristal',
        hint: 'Ambil kristal vulkanik di kaki Tugu.',
        tasks: [{ id: 'kristal', kind: 'take', at: [0, -56.5], label: 'Ambil kristal vulkanik', item: 'kristal' }],
        done: [['aris', 'Tiga dari tiga. Kita bisa pulang.'], ['maya', 'Kalau kita sampai ke kampus sebelum gunung itu meledak.']]
      },
      {
        title: 'Bus terakhir ke Bulaksumur',
        hint: 'Bus di utara Tugu masih utuh. Cari aki, ban, dan solar di Losmen dan Gudang Stasiun.',
        tasks: [
          { id: 'aki', kind: 'take', at: 'losmen:7', label: 'Ambil aki', item: 'aki' },
          { id: 'ban', kind: 'take', at: 'gudang:2', label: 'Ambil ban', item: 'ban' },
          { id: 'solar_bus', kind: 'take', at: 'gudang:11', label: 'Ambil jeriken solar', item: 'jerigen' },
          { id: 'pasang_aki', kind: 'deliver', at: [5.6, -150], label: 'Pasang aki', item: 'aki', prop: 'none', sec: 5, role: 'engineer' },
          { id: 'pasang_ban', kind: 'deliver', at: [5.6, -153], label: 'Pasang ban', item: 'ban', prop: 'none', sec: 6, role: 'engineer' },
          { id: 'isi_bus', kind: 'deliver', at: [5.6, -147], label: 'Isi solar', item: 'jerigen', prop: 'none', sec: 4 }
        ],
        spawn: [['hound', [-8, -120]], ['hound', [8, -130]]]
      },
      {
        title: 'Naik!',
        hint: 'Semua masuk ke bus.',
        tasks: [{ id: 'keluar_4', kind: 'reach', at: [5.6, -150], label: 'Naik bus', radius: 4 }],
        cutAfter: 'kembali'
      }
    ]
  },

  5: {
    title: 'Sebelum Merapi Meletus',
    subtitle: 'Lapangan GSP, malam terakhir',
    missions: [
      {
        title: 'Pasang tiga penstabil',
        hint: 'Pasang pendingin, kumparan, dan kristal ke portal.',
        tasks: [
          { id: 'pasang_1', kind: 'hold', at: [-3.6, 25.6], label: 'Pasang bio-coolant', prop: 'none', sec: 6, role: 'engineer' },
          { id: 'pasang_2', kind: 'hold', at: [0, 26.2], label: 'Pasang kumparan', prop: 'console', sec: 6, role: 'engineer' },
          { id: 'pasang_3', kind: 'hold', at: [3.6, 25.6], label: 'Pasang kristal', prop: 'none', sec: 6, role: 'engineer' }
        ],
        done: [['maya', 'Semua masuk. Tapi portalnya haus. Kita butuh lebih dari satu genset.']]
      },
      {
        title: 'Bangun tiga pilon',
        hint: 'Bagian pilon ada di Bengkel, Gelanggang, dan Fakultas Hukum. Rakit di sekitar portal.',
        tasks: [
          { id: 'bagian_1', kind: 'take', at: 'bengkel:1', label: 'Ambil bagian pilon', item: 'pilon' },
          { id: 'bagian_2', kind: 'take', at: 'gelanggang:5', label: 'Ambil bagian pilon', item: 'pilon' },
          { id: 'bagian_3', kind: 'take', at: 'hukum:2', label: 'Ambil bagian pilon', item: 'pilon' },
          { id: 'rakit_1', kind: 'deliver', at: [-17, 22], label: 'Rakit pilon barat', item: 'pilon', prop: 'none', sec: 7, role: 'engineer' },
          { id: 'rakit_2', kind: 'deliver', at: [17, 22], label: 'Rakit pilon timur', item: 'pilon', prop: 'none', sec: 7, role: 'engineer' },
          { id: 'rakit_3', kind: 'deliver', at: [0, 42], label: 'Rakit pilon selatan', item: 'pilon', prop: 'none', sec: 7, role: 'engineer' }
        ],
        spawn: [['hound', [-50, 0]], ['hound', [50, -40]], ['siren', [-60, 60]]]
      },
      {
        title: 'Kotak hitam',
        hint: 'Ada sinyal dari helm kalian sendiri. Cari 4 kotak hitam di Perpustakaan, Klinik, Kantin, dan Filsafat.',
        tasks: ['perpus:8', 'klinik:4', 'kantin:1', 'filsafat:2'].map((at, i) => ({ id: `hitam_${i}`, kind: 'take' as const, at, label: `Ambil kotak hitam ${i + 1}`, item: 'hitam' as const })),
        say: [['raka', 'Ini nomor seri helm kita. Tapi helmnya masih kita pakai.'], ['sari', 'Lalu ini milik siapa?']],
        cutAfter: 'kebenaran',
        spawn: [['stalker', 'perpus:4'], ['echo', 'filsafat:4']]
      },
      {
        title: 'Aliri pilon',
        hint: 'Rangkai panel di Hukum, Ekonomika, dan Bengkel supaya pilon mendapat daya.',
        tasks: [
          { id: 'alir_1', kind: 'puzzle', at: 'hukum:9', label: 'Rangkai jalur pilon barat', prop: 'panel', puzzle: 'sirkuit', level: 2 },
          { id: 'alir_2', kind: 'puzzle', at: 'feb:2', label: 'Rangkai jalur pilon timur', prop: 'panel', puzzle: 'sirkuit', level: 3 },
          { id: 'alir_3', kind: 'puzzle', at: 'bengkel:4', label: 'Rangkai jalur pilon selatan', prop: 'panel', puzzle: 'sirkuit', level: 3 }
        ],
        spawn: [['hound', [70, -80]], ['siren', [60, 40]]]
      },
      {
        title: 'Titipan',
        hint: 'Taruh barang-barang kenangan dari basement di altar Balairung. Ambil dari kemah lebih dulu.',
        tasks: [
          { id: 'titip_1', kind: 'take', at: [-9, 36], label: 'Ambil foto wisuda', item: 'kenangan' },
          { id: 'titip_2', kind: 'take', at: [-11, 38], label: 'Ambil buku harian', item: 'kenangan' },
          { id: 'altar_1', kind: 'deliver', at: [-3.4, -62], label: 'Letakkan foto', item: 'kenangan', prop: 'seal', sec: 4 },
          { id: 'altar_2', kind: 'deliver', at: [3.4, -62], label: 'Letakkan buku harian', item: 'kenangan', prop: 'seal', sec: 4 }
        ],
        cutAfter: 'titipan',
        spawn: [['echo', [-6, -50]], ['echo', [6, -50]]]
      },
      {
        title: 'Kalibrasi',
        hint: 'Samakan resonansi portal dari konsol Balairung dan konsol kawah.',
        tasks: [
          { id: 'kalib_1', kind: 'puzzle', at: [0, -64], label: 'Kalibrasi dari Balairung', prop: 'console', puzzle: 'frekuensi', level: 2 },
          { id: 'kalib_2', kind: 'puzzle', at: [4.2, 28], label: 'Kalibrasi dari kawah', prop: 'console', puzzle: 'frekuensi', level: 3 }
        ],
        done: [['aris', 'Portalnya merespons. Isi dayanya. Semuanya akan datang ke sini.']]
      },
      {
        title: 'Pengepungan pertama',
        hint: 'Jaga ketiga pilon. Perbaiki yang menyala merah.',
        tasks: [{ id: 'mulai_isi', kind: 'hold', at: [0, 26.2], label: 'Mulai mengisi daya portal', prop: 'none', sec: 5 }],
        siege: { from: 0, to: 45, sec: 170, faultEvery: 24, waves: [{ at: 5, kind: 'hound', n: 2 }, { at: 45, kind: 'siren', n: 1 }, { at: 80, kind: 'hound', n: 3 }, { at: 125, kind: 'stalker', n: 1 }] },
        cutAfter: 'erupsi'
      },
      {
        title: 'Pendingin darurat',
        hint: 'Portal terlalu panas! Putar katup air di Klinik, Gelanggang, dan Filsafat.',
        tasks: [
          { id: 'air_1', kind: 'hold', at: 'klinik:0', label: 'Buka katup air', prop: 'valve', sec: 6 },
          { id: 'air_2', kind: 'hold', at: 'gelanggang:1', label: 'Buka katup air', prop: 'valve', sec: 6 },
          { id: 'air_3', kind: 'hold', at: 'filsafat:0', label: 'Buka katup air', prop: 'valve', sec: 6 }
        ],
        spawn: [['hound', [40, 70]], ['hound', [-30, -80]], ['stalker', [30, 60]]]
      },
      {
        title: 'Pengepungan terakhir',
        hint: 'Isi sampai penuh. Setelah ini, tidak ada lagi yang bisa menahan kalian di sini.',
        tasks: [{ id: 'lanjut_isi', kind: 'hold', at: [0, 26.2], label: 'Lanjutkan pengisian', prop: 'none', sec: 5 }],
        siege: { from: 45, to: 100, sec: 210, faultEvery: 20, waves: [{ at: 4, kind: 'hound', n: 3 }, { at: 40, kind: 'stalker', n: 1 }, { at: 75, kind: 'siren', n: 1 }, { at: 100, kind: 'hound', n: 3 }, { at: 150, kind: 'hound', n: 4 }] },
        done: [['aris', 'Seratus persen. Semuanya, ke konsol. Kita harus memutuskan bersama.']]
      },
      {
        title: 'Keputusan',
        hint: 'Tentukan nasib kedua zaman di konsol portal.',
        tasks: [{ id: 'putusan', kind: 'puzzle', at: [0, 26.2], label: 'Buka konsol keputusan', prop: 'none' }]
      }
    ]
  }
};
