# GAME DESIGN DOCUMENT (GDD)

> **Catatan cerita:** alur, tahun, dan misi di dokumen ini sudah diganti. Versi yang berlaku ada di `src/story/`.

> **Catatan arah visual:** gaya retro PS1 dan UI terminal neon di dokumen ini sudah diganti dengan gaya sinematik "Senja Merapi". Lihat `README.md` dan `src/render/`. Aturan gameplay, cerita, dan jaringan tetap berlaku.
# **LOST SCIENTIST: BULAKSUMUR 2345**
*Co-op 3D First-Person Retro PS1 Sci-Fi Horror-Adventure (2–5 Players)*

---

## 1. Ringkasan Eksekutif (Game Overview)

| Atribut | Spesifikasi |
| :--- | :--- |
| **Judul Game** | **LOST SCIENTIST: BULAKSUMUR 2345** *(Subjudul: Insiden Portal UGM)* |
| **Genre** | Co-op Sci-Fi Thriller / Psychological & Survival Horror / Puzzle Adventure |
| **Jumlah Pemain** | **2–5 Pemain Online Co-op** *(dengan dukungan 1 Pemain / Solo Debug Mode)* |
| **Perspektif & Visual** | **3D First-Person**, Estetika **Retro PS1 / Low-Poly** (320x240 / 480x270 upscaled, vertex snapping, Bayer dithering, volumetric cone flashlight, kabut abu tebal) |
| **Platform & Hosting** | Web Browser (Desktop PC/Laptop via PointerLock API), Static Hosting di **Vercel** |
| **Engine & Networking** | **Three.js** (WebGL) + **PeerJS** (WebRTC P2P DataChannel, Host-Authoritative Star Topology) |
| **Strategi Aset** | **100% Procedural Low-Poly Meshes + Procedural Canvas Pixel Textures + Web Audio API Synth** *(Zero external binary dependencies agar LLM dapat men-generate seluruh game langsung jalan)* |
| **Durasi Main** | 45–75 Menit (5 Stage Berkelanjutan dengan `localStorage` Stage Checkpoint) |

### 1.1 Elevator Pitch
Tahun **2345**. Sekelompok ilmuwan dari fasilitas orbital *Neo-Nusantara* melakukan uji coba perdana **Chrono-Spatial Portal**. Tepat saat inti portal mencapai titik kritis, sebuah sinyal anomali kuno membajak koordinat mereka—melempar tim ilmuwan tersebut melintasi ruang-waktu dan menjatuhkan mereka di **reruntuhan kampus Universitas Gadjah Mada (UGM), Yogyakarta** yang gelap gulita, tertutup abu vulkanik, dan terjebak dalam distorsi waktu mengerikan. Untuk kembali ke tahun 2345, 2–5 pemain harus bekerja sama menjelajahi 5 zona ikonik UGM dan Tugu Jogja, memecahkan teka-teki mekanik, menghemat daya baterai kostum, dan bertahan hidup dari entitas anomali yang menghantui kegelapan.

---

## 2. Pilar Desain Utama (Core Design Pillars)

1. **Co-op Ketergantungan Tinggi (Asymmetric Interdependence):**
   Tidak ada satu pemain yang bisa melakukan segalanya dengan nyaman sendirian. Satu pemain harus menyorot monster kuantum agar membeku sementara temannya meretas panel pintu; satu pemain memantau layar CCTV di ruang kontrol untuk memandu timnya di lorong gelap.
2. **Horor Atmosferik Retro PS1 (Lo-Fi Dread):**
   Keterbatasan jarak pandang (kabut tebal Merapi + resolusi rendah PS1 + *dithering* kasar) membuat siluet pepohonan Lembah UGM, pilar Balairung yang runtuh, dan bayangan di ujung lorong MIPA memicu rasa paranoid konstan tanpa butuh aset 3D realistis berat.
3. **Sains & Lokalitas Ikonik:**
   Menggabungkan *hard sci-fi* (fisika kuantum, distorsi ruang-waktu, radiasi Cherenkov) dengan atmosfer lokal Yogyakarta (arsitektur Balairung & GSP, jembatan Lembah UGM, Tugu Pal Putih, sirene kampus rusak, dan frekuensi radio gamelan yang terdistorsi).
4. **LLM-Buildable by Design:**
   Seluruh mekanik, geometri level, teka-teki, UI, dan audio dirancang secara modular dan prosedural sehingga dapat dikodekan sepenuhnya dalam TypeScript + Three.js tanpa bergantung pada file `.glb` atau `.mp3` eksternal yang rawan hilang.

---

## 3. Core Gameplay Loop

```
[Mendarat / Masuk Zona Stage Baru]
        │
        ▼
[Eksplorasi Gelap dengan Senter & Scanner (Kelola Baterai & Stamina)]
        │
        ▼
[Temukan Petunjuk Lore / Terminal Kampus & Identifikasi Ancaman Anomali]
        │
        ▼
[Pecahkan Co-op Puzzle Multi-Peran Sambil Menghindari / Menahan Makhluk Anomali]
        │
        ▼
[Ambil Komponen Inti Portal & Evakuasi ke Zona Transisi Sebelum Badai Anomali Memuncak]
        │
        ▼
[Simpan Checkpoint Stage di Host (localStorage) -> Lanjut ke Stage Berikutnya]
```

---

## 4. Kontrol & Mekanik Pemain (First-Person Controls)

| Input | Aksi | Detail Mekanik |
| :--- | :--- | :--- |
| `W, A, S, D` | Bergerak | Kecepatan jalan normal: `3.2 m/s`. Menghasilkan radius suara langkah sedang (`6m`). |
| `Shift (Hold)` | Sprint | Kecepatan lari: `5.6 m/s`. Menguras Stamina (`25/detik`), radius suara besar (`15m`). |
| `Ctrl / C` | Crouch (Jongkok) | Kecepatan mengendap: `1.6 m/s`, tinggi kamera turun dari `1.7m` ke `1.0m`. Radius suara sangat kecil (`1.8m`), wajib untuk menghindari *Siren Lembah*. |
| `F` | Toggle Flashlight | Menyalakan/mematikan senter helm (`SpotLight`). Menguras **Suit Battery** (`0.8% / detik`). |
| `Q` | Activate Class Gadget | Mengaktifkan alat spesial ilmuwan sesuai kelas (menguras **Suit Battery** saat aktif/dipakai). |
| `E` | Interact / Revive | Membuka pintu, membaca terminal/dokumen, mengambil komponen, merakit portal, atau membangunkan teman yang *Downed* (tahan `3.0 detik`). |
| `V` / `Middle Click` | Contextual Ping | Menandai lokasi/ancaman di 3D HUD semua rekan tim selama `5 detik` (disertai bunyi *beep* pendek walkie-talkie). |
| `T` / `Enter` | Radio Text Chat | Mengirim pesan singkat via HUD radio tim (terdistorsi statis jika pemain sedang terkena *Time-Slip*). |
| `Tab` | Objectives & Logs | Membuka overlay visor daftar objektif stage saat ini, status tim, dan arsip dokumen UGM yang ditemukan. |

---

## 5. Sistem Kelas Ilmuwan (5 Scientist Roles & Scaling 2–5 Pemain)

Setiap pemain memilih **1 dari 5 Spesialisasi Ilmuwan** di Lobby sebelum ekspedisi dimulai (tidak boleh duplikat).

### Daftar 5 Kelas & Gadget Spesifik (`Tombol Q`)

1. **Dr. Aris — Quantum Physicist**
   * **Gadget:** *Chrono-Scanner*
   * **Fungsi:** Memancarkan pulsa sonar biru sejauh `22m` yang menembus kabut untuk menandai lokasi *Komponen Portal*, *Retakan Waktu*, dan siluet merah makhluk anomali di balik dinding selama `4 detik`. Biaya baterai: `8%` per *pulse*.
   * **Pasif:** Durasi efek *Time-Slip* (halusinasi saat sendirian) berkurang `35%`.

2. **Ir. Maya — Field Engineer**
   * **Gadget:** *Plasma Welder & Overcharger*
   * **Fungsi:** Memotong rantai/pintu besi berkarat lebih cepat, mempercepat reparasi generator/pilon sebesar `2x lipat`, dan bisa melakukan *Battery Share* (mentransfer `20%` daya ke rekan tim dalam jarak `2.5m`). Biaya baterai: `5%` per aksi las.
   * **Pasif:** Kapasitas maksimum Suit Battery `125%` (kelas lain `100%`).

3. **Dr. Sari — Bio-Chemist**
   * **Gadget:** *Bio-Neutralizer Spray & Med-Injector*
   * **Fungsi:** Menyemprotkan aerosol anti-spora yang melenyapkan kabut spora beracun di Stage 2 selama `12 detik` serta memulihkan HP rekan tim sebesar `+40 HP` (atau melakukan *Instant Revive* dalam `1 detik`). Biaya baterai: `12%` per semprotan.
   * **Pasif:** Kebal terhadap perlambatan gerak di area lumut/spora anomali.

4. **Raka — Archivist & Cyber-Decoder**
   * **Gadget:** *Holo-Decoder Pad*
   * **Fungsi:** Menampilkan *hint* visual langsung pada puzzle kode/frekuensi terminal tua UGM, membajak kunci pintu magnetik dari jarak `5m`, dan menyalakan umpan suara (*Audio Decoy*) di terminal komputer untuk mengecoh monster. Biaya baterai: `10%` per *hack*.
   * **Pasif:** Dapat membaca teks log yang rusak/terenkripsi secara penuh.

5. **Bima — Security & Recon Specialist**
   * **Gadget:** *Flash-EMP Emitter*
   * **Fungsi:** Melepaskan kilatan elektromagnetik jarak `8m` yang membutakan/melumpuhkan makhluk anomali (*Siren Lembah* & *Void Hound*) selama `4.5 detik` dan memaksa *Chrono-Stalker* mundur/teleport menjauh. Biaya baterai: `20%` per tembakan EMP (`cooldown 15 detik`).
   * **Pasif:** Stamina sprint `+30%` lebih banyak.

### Aturan Scaling Dinamis untuk 2, 3, 4, atau 5 Pemain (KRUSIAL UNTUK IMPLEMENTASI)
Agar game **100% tamat dan seimbang** baik dimainkan ber-2 maupun ber-5:
* **Tidak Ada Hard-Lock Kelas pada Main Path:** Semua rintangan utama (*critical path*) bisa diselesaikan oleh kelas apa pun secara manual (misalnya: pintu berkarat bisa dibuka paksa oleh siapa pun dalam `8 detik` dengan suara berisik, tetapi *Field Engineer* membukanya dalam `2 detik` tanpa suara).
* **Secondary Tool Slot (Khusus Tim 2–3 Pemain):** Jika jumlah pemain di *room* $\le 3$, di titik awal setiap Stage tersedia *Emergency Equipment Crate* yang memungkinkan pemain membawa **1 Universal Backup Tool** tambahan (tombol `R` untuk ganti antara Class Gadget dan Backup Tool seperti *Mini-EMP* atau *Portable Scanner*).
* **Scaling Kesulitan Dinamis Berdasarkan Jumlah Pemain (`N` = 2..5):**
  * Jumlah objektif sub-saklar / sekring di puzzle: `min(N, 3)` untuk Stage 1–2, dan `N` titik interaksi paralel ringan di Stage 5.
  * Kecepatan reparasi kabel portal akhir disesuaikan otomatis dengan faktor `1.0 / sqrt(N)` agar tim 2 orang tidak kewalahan dan tim 5 orang tetap tegang.
  * Spawn jumlah *Chrono-Stalker* di Stage 3: `1` ekor untuk 2 pemain, `2` ekor untuk 3–4 pemain, `3` ekor untuk 5 pemain.

---

## 6. Sistem Survival, Baterai & Kewarasan (Suit HUD Metrics)

Setiap pemain memiliki 4 parameter utama yang disinkronkan oleh Host:

1. **Health (`0 – 100 HP`):**
   * Berkurang saat diserang monster atau terkena gelombang badai waktu di luar lindungan.
   * Saat `HP == 0`, pemain masuk status **DOWNED** (jatuh berlutut, kamera miring, senter berkedip merah, tidak bisa jalan cepat—hanya merangkak `0.5 m/s`).
   * Rekan tim punya waktu `45 detik` untuk melakukan **Revive** (tahan `E`). Jika seluruh pemain dalam tim berstatus *Downed* secara bersamaan $\rightarrow$ **Stage Failed** (ulangi dari awal Stage saat ini).

2. **Suit Battery (`0 – 100%`):**
   * Sumber nyawa kedua! Menggerakkan **Senter** dan **Class Gadget**.
   * Jika baterai `0%`, senter utama mati total; hanya tersisa cahaya ambient visor super redup jarak `1.5m` (membuat pemain hampir buta di lorong dalam gedung dan tidak bisa membekukan *Chrono-Stalker*!).
   * **Cara Isi Ulang:** Menemukan *Battery Cell* sekali pakai (`+35%`) di laci/ruangan kampus, atau menggunakan *Emergency Wall Charger* tua di dinding gedung (harus berdiri diam menahan tombol `E` selama `6 detik` sambil mengeluarkan bunyi dengung listrik yang bisa didengar monster!).

3. **Chrono-Stability / Sanity (`0 – 100%`):**
   * Turun (`-1.5% / detik`) ketika pemain berada **sendirian** (jarak $> 18\text{m}$ dari rekan terdekat) di kegelapan, atau turun drastis (`-15%`) saat menatap anomali jarak dekat.
   * Naik kembali (`+4% / detik`) ketika berkumpul dekat rekan tim dalam cahaya atau di dekat *Safe Beacon*.
   * **Efek Time-Slip (`Stability < 40%`):**
     * Shader layar mengalami *chromatic aberration* & *VHS scanline jitter*.
     * Terdengar bisikan pengumuman kuliah masa lalu / gamelan terbalik di speaker lokal pemain tersebut.
     * Muncul *Fake Echoes* (siluet bayangan halusinasi hanya di layar pemain itu).
   * Jika `Stability == 0%`, kostum mengalami *Quantum Feedback* yang membocorkan posisi pemain ke monster terdekat!

4. **Stamina (`0 – 100`):**
   * Terkuras saat *Sprint*, pulih otomatis (`+18/detik`) saat berjalan normal atau diam. Saat habis, napas karakter terengah-engah keras (meningkatkan radius deteksi suara ke `8m` selama `3 detik`).

---

## 7. Desain Musuh & Entitas Anomali (AI State Machines)

Seluruh AI monster dijalankan secara **deterministik di browser Host** dan posisi/statusnya di-broadcast ke semua Client.

### 7.1 Time-Echoes (Residu Manusia Masa Lalu)
* **Kemunculan:** Stage 1, 3, 4.
* **Visual Low-Poly:** Siluet manusia transparan berwarna biru-putih pucat (*wireframe + dithering glitch*) yang berdiri atau berjalan berulang-ulang di tempat (misal: siluet mahasiswa berlari ke tangga GSP lalu menghilang dan mengulang).
* **Mekanik & AI:**
  * Status default: `LOOPING` (tidak berbahaya).
  * Jika pemain menyentuhnya (`jarak < 1.3m`) ATAU menyorotnya dengan senter lurus selama `> 2.0 detik` dalam jarak `< 6m`, status berubah menjadi `AGITATED` $\rightarrow$ `SHRIEK`.
  * Saat `SHRIEK`, *Time-Echo* meledakkan gelombang statis (`-15 HP`, `-25% Stability`, menguras `-15% Battery`) dan memanggil monster pemburu utama di area tersebut ke koordinat pemain!

### 7.2 Siren Lembah (Biomutan Akustik — *The Blind Stalker*)
* **Kemunculan:** Stage 2 (Hutan Lembah & Biologi) & Stage 5 (Finale).
* **Visual Low-Poly:** Sosok bipedal kurus setinggi `2.6m` dengan tekstur kulit menyerupai akar kayu hitam dan kelopak bunga spora bercahaya merah redup di kepalanya yang tanpa mata.
* **AI State Machine (`PATROL` $\rightarrow$ `INVESTIGATE` $\rightarrow$ `MIMIC_LURE` $\rightarrow$ `HUNT`):**
  * **Buta Total terhadap Cahaya:** Senter TIDAK memicunya.
  * **Deteksi Berbasis Suara (Noise Radius):** Setiap pemain menghasilkan nilai `noiseRadius` setiap tick (`Idle: 0m`, `Crouch: 1.8m`, `Walk: 6m`, `Sprint: 15m`, `Welder/Generator: 22m`). Jika `distance(Siren, Player) < Player.noiseRadius`, Siren masuk ke `INVESTIGATE` / `HUNT`.
  * **Kemampuan Horor Unik — `MIMIC_LURE`:** Saat berada dalam status `PATROL` di balik kabut (`jarak 15m–28m`), Siren sesekali membunyikan ping radio palsu + teks radio terdistorsi menggunakan nama salah satu pemain di tim (contoh: *"[Raka]: S-sini... aku nemu baterainya..."*) untuk memancing pemain yang lengah!
  * **Damage & Counterplay:** Serangan cakar `45 HP`. Bisa dihindari dengan jongkok diam di balik objek, dikecoh dengan *Audio Decoy* milik Archivist, atau dilumpuhkan sementara dengan *Flash-EMP*.

### 7.3 Chrono-Stalker (Anomali Kuantum — *Weeping Quantum Entity*)
* **Kemunculan:** Stage 3 (Basement Teknik/MIPA) & Stage 5 (Finale).
* **Visual Low-Poly:** Figur geometris menyerupai patung beton/logam laboratorium yang retak dengan inti cahaya ungu berdenyut di dadanya; posenya berubah patah-patah (*stop-motion horror*) setiap kali tidak terlihat.
* **AI State Machine (`QUANTUM_LOCKED` vs `UNOBSERVED_SPRINT`):**
  * **Hukum Pengamat Kuantum:** Setiap tick (`50ms`), Host mengecek untuk **setiap pemain yang masih hidup**:
    1. Apakah pemain memiliki **Senter Menyala** (atau ruangan tersebut sedang terang oleh lampu darurat)?
    2. Apakah jarak ke Stalker `< 24m`?
    3. Apakah sudut pandang kamera pemain (`dot(playerForward, dirToStalker) > cos(42°)`) mengarah ke Stalker?
    4. Apakah `Raycaster` dari mata pemain ke badan Stalker tidak terhalang tembok (`hasLineOfSight == true`)?
  * Jika **minimal 1 pemain** memenuhi ke-4 syarat di atas $\rightarrow$ Stalker berstatus **`QUANTUM_LOCKED`** (kecepatan `0 m/s`, membeku total disertai suara gesekan batu bergetar).
  * Jika **TIDAK ADA pemain** yang menatapnya (atau senter berkedip mati saat daya habis!) $\rightarrow$ Stalker berstatus **`UNOBSERVED_SPRINT`** dan bergerak sangat cepat (`7.5 m/s`) menuju pemain terdekat!
  * **Damage & Counterplay:** Serangan sentuhan kuantum memberikan `60 HP` damage + efek *glitch* layar berat, lalu Stalker berpindah (*blink*) mundur `10m`. Memaksa kerja sama komunikasi intens: *"Aku jagain senter ke patung itu, kalian cepat putar katup pintunya! Jangan lewat di depanku!"*

### 7.4 Void Hound / Badai Anomali Merapi (Environmental & Siege Threat)
* **Kemunculan:** Stage 4 (Bunderan–Tugu Jogja) & Stage 5 (Finale GSP).
* **Mekanik Stage 4 (Chrono-Wave):** Setiap `30 detik`, puncak Tugu Jogja memancarkan deru sirene rendah selama `5 detik` sebelum melepaskan gelombang kejut waktu. Pemain yang tidak berada di balik struktur pelindung (*Cover Zone* seperti reruntuhan bus TransJogja, tembok beton, atau halte) akan terkena `30 HP` damage dan gerakannya melambat `60%` selama `6 detik` sementara bayangan *Void Hound* (anomali berkaki empat cepat dengan `HP` rendah yang terbakar habis jika disorot fokus senter 2 pemain sekaligus selama `2.5 detik`) menyerang dari kabut.

---

## 8. Kondisi Menang, Kalah & Multiple Endings

* **Kondisi Kalah (Wipe):** Seluruh pemain (2–5 orang) berada dalam status `DOWNED` pada waktu yang sama. Host dapat menekan **"Retry Current Stage"** di mana tim langsung *respawn* di titik awal Stage tersebut tanpa mengulang dari Stage 1.
* **Kondisi Tamat & 3 Cabang Ending di Stage 5 (Terminal Inti Portal GSP):**
  Setelah ke-3 Komponen Inti terpasang dan urutan stabilisasi selesai `100%`, terminal portal membuka jendela waktu kritis selama `20 detik`. Tim harus melakukan **Voting / Interaksi Keputusan Akhir**:
  1. **Ending A — "PULANG KE 2345" (Standard Survival Ending):**
     Tim melompat masuk ke portal biru menuju laboratorium orbital 2345. Mereka selamat, tetapi saat mendarat kembali di tahun 2345, mereka melihat sejarah Bumi tetap mencatat Jogja hancur—dan di rekaman kotak hitam kostum mereka, masih terdengar sinyal SOS dari garis waktu lain.
  2. **Ending B — "TUTUP RETAKAN SUMBU" (Heroic Sacrifice Ending):**
     Tim membalikkan polaritas portal untuk menyegel retakan kuantum Merapi–Tugu–UGM dari dalam. Ledakan cahaya putih memulihkan langit Jogja; fajar menyingsing di atas Balairung yang hening tanpa monster, namun para ilmuwan terdampar selamanya di masa lalu sebagai penjaga rahasia sejarah.
  3. **Ending C — "PARADOKS TERPECAHKAN" (True Secret Ending):**
     *Syarat:* Tim berhasil mengumpulkan minimal **8 dari 10 Dokumen Arsip Rahasia UGM** di sepanjang Stage 1–4. Archivist/Tim memasukkan **Kode Frekuensi Gamelan Sumbu Filosofis (`2-3-4-5-0`)** sebelum melompat. Retakan di UGM berhasil dinetralkan *sekaligus* membuka jalur pulang stabil—ketika mereka tiba kembali di tahun 2345, jendela stasiun menampakkan Yogyakarta tahun 2345 yang masih utuh, hijau, dan hidup.
