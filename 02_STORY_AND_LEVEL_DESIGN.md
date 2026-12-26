# STORY BIBLE, LORE & 5-STAGE LEVEL DESIGN

> **Catatan cerita:** alur, tahun, dan misi di dokumen ini sudah diganti. Versi yang berlaku ada di `src/story/`.
# **LOST SCIENTIST: BULAKSUMUR 2345**

Dokumen ini berisi alur cerita lengkap, kronologi *plot twist*, naskah prolog/epilog, seluruh teks dokumen koleksi (*lore logs*), serta spesifikasi tata ruang 3D (*level blockout blueprints*) untuk ke-5 Stage agar LLM dapat membangun geometri dunia Three.js secara akurat dan atmosferik.

---

## 1. Kronologi Lore & Plot Twist Utama

* **Tahun 2038 — Proyek "Sumbu Nol" di Bawah UGM:**
  Tim peneliti gabungan Fisika Kuantum & Geofisika Vulkanik di UGM menemukan anomali geomagnetik langka di sepanjang garis lurus **Gunung Merapi – Tugu Jogja – Bunderan/GSP UGM**. Di bawah gedung FMIPA dan Teknik, dibangun laboratorium bawah tanah untuk mengekstrak energi vakum (*Zero-Point Energy*).
* **Malam Insiden (13 November 2041, Pukul 23:45 WIB):**
  Uji coba reaktor bawah tanah bertepatan dengan aktivitas seismik Merapi. Terjadi **Resonansi Kuantum Tak Terkendali**. Alih-alih meledak seperti bom biasa, gelombang tersebut "merobek" waktu dalam radius beberapa kilometer di sekitar Bulaksumur hingga Tugu Jogja. Area tersebut terlempar keluar dari aliran waktu normal—menjadi *pocket dimension* abadi yang membeku di malam badai abu, dihuni residu manusia (*Time-Echoes*) dan mutasi ruang-waktu.
* **Tahun 2345 — Stasiun Riset Neo-Nusantara:**
  Tiga abad kemudian, catatan tentang "Zona Mati Yogyakarta" telah diklasifikasikan dan terlupakan. Sekelompok ilmuwan muda (Pemain 1–5) membangun **Portal Trans-Spasial** menggunakan cetak biru tua tanpa nama yang ditemukan di arsip kuno.
* **Plot Twist yang Terungkap Bertahap di Stage 1–4:**
  1. Cetak biru yang dipakai pemain di tahun 2345 ternyata adalah **salinan proyek rahasia UGM tahun 2041**.
  2. Portal pemain *tidak* rusak secara kebetulan—ia "tertarik" seperti magnet ke jangkar portal kembarannya yang masih menyala liar di bawah reruntuhan UGM.
  3. Di Stage 4, pemain menemukan bangkai helm ilmuwan berlogo **Neo-Nusantara 2345** yang sudah berkarat puluhan tahun: mereka sudah pernah terlempar ke sini dalam *time-loop* sebelumnya, dan sinyal SOS yang mereka ikuti adalah rekaman peringatan yang ditinggalkan oleh **versi diri mereka yang gagal**.

---

## 2. Naskah Prolog & Dialog Radio In-Game

### 2.1 Intro Cutscene (Terminal Text + Audio Synth Sequence)
*(Ditampilkan di layar hitam bergaya monitor CRT hijau/biru sebelum masuk ke Stage 1)*

```text
[SISTEM LABORATORIUM ORBITAL NEO-NUSANTARA]
TANGGAL: 26 DESEMBER 2345 // 23:44:50 UTC+7
PROYEK: GERBANG EINSTEIN-ROSEN MK-IV

> Menginisialisasi cincin superkonduktor... [OK]
> Menyuntikkan daya titik-nol... [98%... 99%... 100%]
> PERINGATAN: Frekuensi jangkar asing terdeteksi!
> Sinyal pembawa terkunci otomatis ke koordinat darat kuno:
  7°46'14" LS , 110°22'40" BT [ARSIP: YOGYAKARTA - ZONA TERLARANG]

[SUARA ALARM & LEDAKAN STATIS]
> STRUKTUR PORTAL RUNTUH! EVAKUASI GAGAL—
> MEMINDAHKAN KRU...
```

### 2.2 Dialog Radio Pembuka Saat Bangun di Stage 1
* **[SISTEM VISOR]:** *"Reboot selesai. Integritas kostum: 74%. Peringatan: Atmosfer mengandung abu silika vulkanik dan partikel tachyon aktif. Tahun kronologis: TIDAK TERBACA."*
* **[RADIO TIM]:** *"Semuanya masih hidup?! Cek sinyal visor kalian! Portal portabel kita terlempar ke tengah lapangan ini... tapi tiga modul intinya hancur terlempar."*
* **[RADIO TIM]:** *"Tunggu... lihat tulisan di gerbang gedung runtuh di utara itu... 'Universitas Gadjah Mada'? Bukannya kota ini sudah hilang dari peta tiga ratus tahun lalu?!"*

---

## 3. Blueprint Level 3D untuk Kelima Stage (Spesifikasi Geometri Three.js)

> **Catatan Arsitektur untuk Coding LLM:**
> Setiap Stage direpresentasikan sebagai modul TypeScript (`Stage1GSP.ts` .. `Stage5Finale.ts`) yang membangun grup `THREE.Group` berisi geometri Low-Poly modular + daftar `AABB Collider Box` sederhana (`minX, maxX, minZ, maxZ, maxY`) untuk tabrakan fisik pemain & *raycasting* monster. Satuan ukuran di bawah adalah **meter (`1 unit Three.js = 1 meter`)**.

---

### STAGE 1: Kawah Lapangan Pancasila, GSP & Balairung
* **Ukuran Arena:** `120m (Lebar X) x 160m (Panjang Z)`
* **Palet Warna & Cuaca:** Kabut abu gelap (`#12131a`, kepadatan `FogExp2 = 0.045`), hujan abu tipis (partikel titik putih redup jatuh perlahan), kilat ungu sesekali di langit utara (arah Merapi).
* **Landmark Ikonik Low-Poly yang Wajib Dibangun:**
  1. **Kawah Portal (Tengah Lapangan, `0, 0, 20`):** Cekungan tanah hitam berdiameter `14m` dengan mesin **Broken Portal Frame** (cincin segi-delapan miring mengeluarkan percikan listrik biru) dan *Emergency Tool Crate*.
  2. **Grha Sabha Pramana / GSP (`0, 0, -25`):** Bangunan megah bergaya atap Joglo bertingkat raksasa (`lebar 48m, tinggi 22m`) dengan tangga batu lebar di bagian depan. Sebagian atap kanannya runtuh; di serambi atas terdapat **Ruang Generator Darurat GSP**.
  3. **Balairung UGM (`0, 0, -85`, di utara GSP):** Koridor pilar-pilar klasik tinggi (`12 pilar silinder low-poly`) yang sebagian patah dan miring, mengelilingi halaman tengah yang dipenuhi lumut bercahaya biru redup dan *Time-Echoes* pertama.
  4. **Pos Keamanan & Pagar Timur menuju Lembah (`+50, 0, 10`):** Gerbang besi terkunci elektronik yang baru terbuka setelah daya Beacon darurat dinyalakan.
* **Objektif & Co-op Puzzle Stage 1 (Tutorial & Orientasi):**
  1. Ambil **Portal Core Housing** yang terpental di tangga GSP dan pasang kembali ke kawah portal.
  2. Nyalakan **3 Saklar Kapasitor Darurat** (1 di serambi GSP, 1 di sayap kiri Balairung, 1 di pos jaga timur) untuk mengaktifkan *homing radar* portal.
  3. **Puzzle Sinkronisasi Frekuensi:** Dua panel konsol di Balairung dan GSP harus ditekan dalam selisih waktu `< 4 detik` (untuk 2+ pemain; `12 detik` jika solo debug) sambil menghindari 4 *Time-Echoes* yang berpatroli melingkar di sela pilar Balairung.
  4. Radar menyala dan menandai 3 komponen inti: **Bio-Coolant (Lembah/Biologi)**, **Superconductor Coil (Basement Teknik/MIPA)**, dan **Volcanic Crystal (Tugu Jogja)**. Gerbang Timur menuju Lembah terbuka.

---

### STAGE 2: Hutan Spora Lembah UGM & Rumah Kaca Biologi
* **Ukuran Arena:** `110m x 150m` (Kontur bertingkat: tebing barat, jurang sungai tengah, kompleks Rumah Kaca di seberang jembatan).
* **Palet Warna & Cuaca:** Kabut hijau-kebiruan pekat (`#0d1917`, `FogExp2 = 0.055`), spora bioluminesensi melayang hijau-sian, suara serangga terdistorsi & derit kayu jembatan.
* **Landmark Ikonik Low-Poly:**
  1. **Jalur Taman Kebijaksanaan / Lembah UGM (`-30..0, 0, -40..40`):** Pepohonan raksasa bermutasi dengan akar melengkung membentuk terowongan alami, bangku taman beton yang terbelah, dan papan penunjuk arah berkarat bertuliskan `"LEMBAH UGM / FAK. BIOLOGI"`.
  2. **Jembatan Gantung Lembah (`0, -2, 0`):** Jembatan kayu & kabel baja sepanjang `28m` melintasi jurang gelap. Papan kayunya berderit keras jika pemain berlari (*Sprint* di jembatan langsung memanggil *Siren Lembah*!).
  3. **Kompleks Rumah Kaca (Greenhouse) Fakultas Biologi (`+35, 0, -30`):** Tiga kubah rangka besi kaca heksagonal; sebagian kacanya pecah, bagian dalamnya dipenuhi tanaman raksasa berdenyut dan kabut spora beracun (mengurangi `3 HP/detik` kecuali ventilasi dinyalakan atau disemprot *Bio-Chemist*).
* **Ancaman Utama:** **1x Siren Lembah** yang berkeliaran aktif di area hutan dan luar Rumah Kaca, sering mengirimkan *Mimic Radio Ping* palsu.
* **Objektif & Co-op Puzzle Stage 2 (Mencari *Cryo Bio-Coolant*):**
  1. Menyeberangi Jembatan Gantung secara mengendap-endap (`Crouch`).
  2. Nyalakan **Kipas Ekstraktor Ventilasi** di gardu luar Rumah Kaca agar kabut spora di Kubah Utama menipis (suara kipas akan menarik *Siren Lembah*, sehingga satu bagian tim harus bersembunyi atau mengalihkan perhatiannya!).
  3. **Puzzle Sintesis Bio-Coolant:** Di meja lab Biologi, pemain harus mencocokkan **3 Tabung Reagen** (Kode warna tertera pada papan tulis dosen di Kubah A, B, dan C: misal *Biru-Sian + Kuning-Sulfur + Ungu-Isotop*).
  4. Ambil tabung **Cryo Bio-Coolant** dan masuk ke pintu terowongan utilitas bawah tanah menuju Sekip/MIPA.

---

### STAGE 3: Labirin Bawah Tanah Fakultas Teknik & FMIPA
* **Ukuran Arena:** `100m x 100m` (Interior koridor beton bertingkat bawah tanah, langit-langit `3.6m`, sangat klaustrofobik).
* **Palet Warna & Cuaca:** Gelap pekat (`ambient light` hampir nol: `#050508`), lampu neon lorong yang sesekali menyala kedap-kedip setiap `12 detik` lalu mati lagi, dinding beton retak dengan pipa uap dan poster akademik tua.
* **Landmark Ikonik Low-Poly:**
  1. **Plaza Tugu Teknik yang Ambles (Ruang Awal Bawah Tanah):** Reruntuhan monumen kecil & tangga beton fakultas yang runtuh masuk ke lorong utilitas penghubung Teknik–MIPA.
  2. **Ruang Kontrol CCTV & Server (`0, 0, -10` — Safe Room Tengah):** Ruangan kaca tebal berpengunci dengan **4 Layar Monitor Monokrom Hijau** yang menampilkan peta titik gerak dan kamera sektor A, B, C, serta tombol pengatur **Pintu Sekat Magnetik (Bulkhead Doors)**.
  3. **Sayap Barat — Lab Tegangan Tinggi Teknik:** Dipenuhi rak server mati, genangan air beraliran listrik (harus dimatikan saklarnya dulu), dan *Wall Battery Charger*.
  4. **Sayap Timur — Lab Fisika Kuantum FMIPA (Ruang Anomali Gravitasi):** Meja-meja laboratorium, kursi, dan papan tulis melayang miring `35°` di udara membeku dalam waktu! Di tengahnya tersimpan **Kumparan Superkonduktor (Superconductor Coil)** di dalam kubah pengaman magnetik.
* **Ancaman Utama:** **1–3x Chrono-Stalker** (patung kuantum yang hanya bergerak cepat saat tidak disorot senter/tidak dilihat) + beberapa *Time-Echoes* di persimpangan sempit.
* **Objektif & Co-op Puzzle Stage 3 (Mencari *Superconductor Coil*):**
  1. **Asymmetric CCTV Co-op:** Pintu menuju Sayap Barat & Timur menggunakan kunci bergantian (*interlock*). Satu pemain di **Ruang Kontrol CCTV** mengoperasikan saklar pintu A/B/C dan memperingatkan posisi *Chrono-Stalker* lewat radio/ping, sementara tim lapangan masuk ke lorong gelap. *(Jika solo debug: terminal menggunakan timer tunda otomatis 25 detik)*.
  2. Ambil **2 Kartu Akses Dekan/Kepala Lab** di Sayap Barat, lalu buka kubah pengaman di Lab Fisika Kuantum Sayap Timur.
  3. Saat **Superconductor Coil** dicabut, listrik darurat padam dan semua pintu sekat terbuka—tim harus **mundur bersama sambil bergantian menyorot senter ke arah Chrono-Stalker** menuju tangga darurat keluar ke permukaan Bunderan UGM!

---

### STAGE 4: Bunderan UGM Menuju Tugu Jogja (Zona Badai Waktu)
* **Ukuran Arena:** `80m (Lebar Koridor Jalan) x 220m (Panjang Selatan ke Barat/Poros Tugu)`
* **Palet Warna & Cuaca:** Langit merah-ungu membara (`#1f0c1d`, `FogExp2 = 0.035`), petir menyambar puncak Tugu Jogja, jam dinding dan rambu jalan melayang terbalik, efek distorsi gelombang udara.
* **Landmark Ikonik Low-Poly:**
  1. **Bunderan UGM (`0, 0, 90`):** Kolam bundar kering yang retak terbelah dua dengan struktur lengkung ikonik yang setengah hancur. Di dekatnya terdapat bangkai helm ilmuwan tahun 2345 (*Plot Twist Reveal!*).
  2. **Koridor Jalan Raya & Jembatan Kali Code/Selokan yang Putus (`0, 0, 20`):** Jalan aspal penuh bangkai bus dan ruko tua bergaya kolonial/Jogja yang runtuh (berfungsi sebagai **Cover Zones** pelindung badai). Jembatan di tengah jalan **putus menganga selebar `16m`**.
  3. **Monumen Tugu Pal Putih / Tugu Jogja (`0, 0, -85`):** Monumen putih-emas ikonik Yogyakarta berdiri tepat di pusat pusaran badai kuantum; puncak kerucutnya retak dan melayang `1 meter` dari badannya, memancarkan **Volcanic Crystal Stabilizer** yang menyala keemasan-ungu.
* **Ancaman Utama:** **Siklus Gelombang Badai Waktu (Chrono-Wave setiap 30 detik)** + **Void Hounds** yang berburu di sela gelombang + *Time-Echoes* di jalan raya.
* **Objektif & Co-op Puzzle Stage 4 (Mencari *Volcanic Crystal Stabilizer*):**
  1. Berlindung dari *Chrono-Wave* dari satu *Cover Zone* ke *Cover Zone* berikutnya menuju jembatan putus.
  2. **Puzzle Jembatan Pergeseran Waktu (Time-Shift Bridge):** Jembatan tidak bisa dilompati dalam kondisi tahun "hancur". Dua pemain harus memutar **2 Katup Jangkar Tachyon** di sisi kiri dan kanan bibir jembatan untuk "memutar balik waktu lokal jembatan ke tahun 2041" selama `15 detik`—memunculkan wujud jembatan utuh bercahaya hologram padat yang bisa diseberangi tim!
  3. Di pelataran Tugu Jogja, tim harus mematikan **4 Penahan Energi** di keempat penjuru mata angin Tugu (Utara-Merapi, Selatan-Keraton, Timur, Barat) secara berurutan mengikuti petunjuk prasasti Sumbu Filosofis, lalu mencabut **Volcanic Crystal Stabilizer**.
  4. Masuk ke celah *Rift Shortcut* di dasar Tugu yang langsung melontarkan tim kembali ke Lapangan GSP untuk klimaks!

---

### STAGE 5: Finale — Pengepungan Badai Merapi di Lapangan GSP
* **Ukuran Arena:** Kembali ke peta **Stage 1 (Lapangan GSP & Balairung)** tetapi dengan transformasi cuaca ekstrem: langit merah darah, abu berterbangan kencang, pilar cahaya portal menjulang `60m` ke langit dari kawah tengah!
* **Ancaman Utama:** Gabungan **Siren Lembah + Chrono-Stalker + Void Hounds** yang tertarik oleh suara gemuruh mesin portal.
* **Objektif & Mekanik Klimaks Stage 5:**
  1. Pasang ke-3 komponen (**Bio-Coolant**, **Superconductor Coil**, **Volcanic Crystal**) ke cincin Portal di tengah kawah GSP.
  2. **Fase Bertahan & Reparasi (`150 Detik`):**
     * Tiga **Menara Penstabil (Pylon Alpha, Beta, Gamma)** di sekeliling kawah bekerja mengisi daya portal dari `0%` ke `100%`.
     * Setiap `35 detik`, lonjakan energi memutuskan sekring/kabel pada salah satu Pylon (pengisian melambat/berhenti sampai pemain berlari ke Pylon tersebut dan memperbaikinya sambil dilindungi rekan tim dengan senter & EMP!).
  3. **Keputusan Akhir (`Portal Charge 100%`):**
     Terminal Utama di bibir portal terbuka. Muncul pilihan **Ending A (Pulang ke 2345)**, **Ending B (Segel Retakan / Pengorbanan)**, atau **Ending C (Kode Rahasia `23450` — True Ending)** jika tim telah mengumpulkan $\ge 8$ dokumen log!

---

## 4. Daftar Lengkap 10 Dokumen Lore Koleksi (Siap Pakai di Dalam Game)

> Coding LLM wajib menyebarkan ke-10 objek `ResearchLogPickup` (mesh tablet/map kertas menyala kuning lembut) di koordinat Stage 1–4. Membaca $\ge 8$ log membuka **True Ending C**.

1. **LOG #01 (Stage 1 - Tangga GSP): *Selebaran Darurat Rektorat (13 Nov 2041)***
   > *"Diberitahukan kepada seluruh mahasiswa yang masih berada di area GSP dan Perpustakaan: segera tinggalkan area kampus sebelum pukul 23:00 WIB. Getaran tremor dari arah utara bukan gempa tektonik biasa. Listrik gedung pusat dialihkan sementara ke fasilitas bawah tanah FMIPA."*

2. **LOG #02 (Stage 1 - Pilar Balairung): *Catatan Saku Satpam Malam***
   > *"Jam tangan saya berhenti di 23:45, tapi rasanya malam ini sudah berlangsung berhari-hari. Tadi saya melihat mahasiswa berlari di lorong Balairung. Waktu saya tegur, tubuhnya tembus cahaya seperti gambar televisi rusak lalu mengulang lari dari tempat yang sama. Jangan dekati bayangan itu!"*

3. **LOG #03 (Stage 2 - Pos Lembah UGM): *Rekaman Suara Mahasiswi Biologi***
   > *"Kalau ada yang menemukan rekaman ini... jangan lari di jembatan kayu Lembah! Sesuatu di bawah pohon-pohon itu tumbuh menyatu dengan spora radiasi. Matanya tidak ada, tapi telinganya tajam sekali. Tadi dia memanggil namaku pakai suara persis suara dosen pembimbingku..."*

4. **LOG #04 (Stage 2 - Rumah Kaca Biologi): *Memo Sintesis Cryo-Flora***
   > *"Eksperimen pendinginan isotop berhasil. Campuran ekstraksi Sian-Lumut, Sulfur-Merapi, dan Isotop-Ungu mampu menyerap panas reaktor kuantum hingga mendekati nol mutlak. Saya simpan tabung cadangannya di Kubah Utama."*

5. **LOG #05 (Stage 3 - Koridor Teknik): *Transkrip Proyek Sumbu Nol (Rahasia)***
   > *"Garis imajiner Gunung Merapi – Tugu Pal Putih – Bulaksumur ternyata bukan sekadar simbol filosofis leluhur. Pengukuran interferometer kami membuktikan adanya jalur resonansi gravitasi mikro di sepanjang poros tersebut. Jika kita membuka jembatan Einstein-Rosen di titik ini, energi yang dihasilkan tak terbatas—atau justru merobek waktu lokal."*

6. **LOG #06 (Stage 3 - Ruang CCTV MIPA): *Peringatan Protokol Pengamat Kuantum***
   > *"PERHATIAN STAF KEAMANAN LAB: Entitas padat di Sektor Fisika bersifat terikat-pengamat (Observer-Locked). Fungsi gelombangnya runtuh menjadi batu padat SELAMA foton cahaya dan mata manusia mengawasinya. JANGAN BERKEDIP dan jangan biarkan baterai senter kalian habis di lorong Sektor C!"*

7. **LOG #07 (Stage 3 - Lab Fisika Kuantum): *Cetak Biru Reaktor MK-I (2041)***
   > *"Skema Kumparan Cincin Ganda — Arsitek Utama: Prof. Wijaya. Catatan tepi: Desain ini saya enkripsi dengan penanda digital `NEO-2345` dan saya pancarkan lewat takion ke masa depan, berharap generasi ratusan tahun mendatang mampu menyempurnakannya untuk menyelamatkan kami..."* *(Pemain sadar: inilah cetak biru yang mereka temukan di tahun 2345!)*

8. **LOG #08 (Stage 4 - Bunderan UGM): *Kotak Hitam Helm Neo-Nusantara Berkarat***
   > *"Log Audio Kru Ekspedisi 2345 — Siklus Ke-4: Ini suara kalian sendiri! Dengarkan baik-baik! Setiap kali kita hanya memikirkan kabur kembali ke tahun 2345 tanpa menyelaraskan frekuensi poros Tugu, lingkaran waktu ini menarik kita kembali ke kawah GSP saat peluncuran! Cari angka harmonik sumbu di Tugu!"*

9. **LOG #09 (Stage 4 - Dekat Jembatan Putus): *Jurnal Geofisika Merapi***
   > *"Gelombang kejut dari Tugu memancar tepat setiap 30 detik. Berlindunglah di balik dinding beton tebal saat udara mulai mendengung rendah. Di antara celah gelombang itu, waktu di sekitar jembatan sempat memantul kembali ke wujud tahun 2041 jika katup jangkarnya diputar bersamaan."*

10. **LOG #10 (Stage 4 - Prasasti Dasar Tugu Jogja): *Kunci Harmonik Sumbu Filosofis***
    > *"Lima titik penyatu ruang dan waktu yang terbelah: Dua sisi gunung dan samudra (2), Tiga poros kehidupan (3), Empat penjuru mata angin Tugu (4), Lima jiwa penjaga ilmu (5), kembali ke Titik Nol (0). Masukkan kode harmonik **`23450`** pada konsol pembuka gerbang untuk memulihkan sejarah tanpa mengorbankan nyawa."*
