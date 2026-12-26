# UI/UX VISOR SPECIFICATION & PROCEDURAL AUDIO DESIGN

> **Catatan cerita:** alur, tahun, dan misi di dokumen ini sudah diganti. Versi yang berlaku ada di `src/story/`.
# **LOST SCIENTIST: BULAKSUMUR 2345**

Dokumen ini mendefinisikan antarmuka pengguna (*Helmet Visor HUD*, Lobby Multipemain, Modal Puzzle, CCTV) serta resep sintetis **Web Audio API** agar game memiliki atmosfer suara horor kelas atas tanpa satu pun file audio eksternal.

---

## 1. Desain Visual UI: "Neo-Nusantara 2345 Tactical Science Visor"

### 1.1 Tipografi & Estetika Warna
* **Font:** Monospace bergaya terminal retro-futuristik (`'Courier New', 'Consolas', monospace`, huruf kapital dengan `letter-spacing: 1.5px` dan `text-shadow` pendaran CRT).
* **Palet Warna UI:**
  * **Primary HUD Cyan:** `#38f8e8` (Status normal, radar, kompas)
  * **Amber Warning:** `#ffb020` (Baterai `< 30%`, Peringatan Badai Waktu)
  * **Crimson Anomaly:** `#ff2a4b` (HP kritis, *Downed*, Peringatan Monster / *Quantum Breach*)
  * **CRT Dark Backing:** `rgba(6, 12, 18, 0.82)` dengan garis *scanlines* CSS tipis (`repeating-linear-gradient`).

---

## 2. Wireframe Layar Utama & Lobby PeerJS

### 2.1 Main Menu
* **Latar Belakang 3D Live:** Kamera berputar sangat lambat menyorot siluet low-poly **Gedung GSP & Tugu Jogja** di tengah hujan abu gelap dan petir ungu samar.
* **Elemen Menu:**
  * Judul Glitch: **`LOST SCIENTIST // BULAKSUMUR 2345`**
  * Input Nama Ilmuwan (default acak misal `DR. ARIS`, disimpan di `localStorage`).
  * Tombol Utama:
    1. `[ BUAT EKSPEDISI (HOST 2-5 PEMAIN) ]`
    2. `[ GABUNG EKSPEDISI (MASUKKAN KODE ROOM) ]` $\rightarrow$ Input kode `UGM-____`
    3. `[ MODE SIMULASI SOLO (1 PEMAIN / DEBUG) ]`
    4. `[ ARSIP DOKUMEN UGM (0/10 TERBUKA) ]`

### 2.2 Multiplayer Briefing Lobby (2–5 Pemain)
```text
+-------------------------------------------------------------------------+
| EKSPEDISI PORTAL MK-IV // KODE ROOM: [ UGM-K7M9 ] [SALIN KODE]          |
| TARGET STAGE: [ < STAGE 1: KAWAH GSP & BALAIRUNG > ] (Host Selector)    |
+-----------------------------------+-------------------------------------+
| ROSTER KRU (3 / 5 TERHUBUNG)      | PILIH SPESIALISASI ILMUWAN          |
|                                   |                                     |
| 1. [HOST] Arya  - Quantum Phys. ✓ | (•) QUANTUM PHYSICIST [Chrono-Scan] |
| 2. [P2]   Damar - Field Eng.    ✓ | ( ) FIELD ENGINEER    [Plasma Weld] |
| 3. [P3]   Nadia - Bio-Chemist   … | ( ) BIO-CHEMIST       [Anti-Spore]  |
| 4. [ MENUNGGU SINYAL KRU... ]     | ( ) ARCHIVIST         [Holo-Decode] |
| 5. [ MENUNGGU SINYAL KRU... ]     | ( ) SECURITY RECON    [Flash-EMP]   |
|                                   |                                     |
| *Catatan: 2-3 pemain otomatis     | Deskripsi Alat & Pasif Kelas...     |
|  mendapat Backup Tool di kawah!   |                                     |
+-----------------------------------+-------------------------------------+
| [ SIAP / READY ]                  | [ LUNCURKAN PORTAL (HOST) ]         |
+-------------------------------------------------------------------------+
```

---

## 3. In-Game First-Person Helmet Visor HUD

```text
+-------------------------------------------------------------------------+
| REC • 2345.12.26 [ERR:-304Y]        [ N | NE | E (LEMBAH) | SE ]        |
| OBJEKTIF: Nyalakan 3 Kapasitor GSP (2/3)                 PING: [V]      |
|                                                                         |
|                                                                         |
|                          ( + )  <- Reticle Dinamis                      |
|                     [E] Buka Pintu Lab MIPA                             |
|                                                                         |
|  [RADIO TIM]                                     [STATUS REKAN]         |
|  > Maya: Aku jaga senter ke Stalker!             • Maya  [HP:85% BAT:40]|
|  > [??]: S-sini... aku nemu komponen...          • Raka  [HP:100 BAT:72]|
|                                                                         |
| HP  [██████████░░] 82%                           [F] SENTER: ON         |
| BAT [██████░░░░░░] 54%   STAB [█████████░] 88%   [Q] CHRONO-SCAN (SIAP) |
+-------------------------------------------------------------------------+
```

* **Efek Visor Dinamis:**
  * Retakan kaca tipis muncul di sudut layar jika `HP < 35%`.
  * Embun napas halus & detak jantung visual di tepi layar saat `Stamina` habis atau `Siren Lembah` berada dalam radius `< 10m`.
  * Indikator **3D Floating Marker** di layar untuk posisi rekan tim dalam jarak `< 15m` (atau di seluruh peta selama `5 detik` saat rekan menekan tombol **Ping `V`**). Ketika rekan berstatus **DOWNED**, ikon berubah menjadi tanda seru merah berkedip **`[ ! TOLONG - 38s ]`**.

---

## 4. Antarmuka Interaktif Puzzle & CCTV (Diegetic Modals)

Saat pemain menekan `E` pada terminal puzzle, PointerLock dilepas sementara (pemain tetap bisa menutup modal kapan saja dengan `Esc` atau `E` jika monster datang!):

1. **Modal CCTV & Sekat Pintu (Stage 3 - Ruang Kontrol MIPA):**
   * Menampilkan **Peta Skematik Grid Hijau** bawah tanah Teknik–MIPA secara *real-time*!
   * Posisi rekan tim terlihat sebagai **Titik Sian**, posisi *Chrono-Stalker* terlihat sebagai **Titik Merah Berkedip** setiap `1.5 detik`, dan operator dapat mengeklik tombol `[ SEKAT A: TERBUKA ]`, `[ SEKAT B: TERKUNCI ]`, `[ SEKAT C: TERKUNCI ]` untuk membuka jalan tim lapangan atau mengurung monster!
2. **Modal Sintesis Reagen Biologi (Stage 2 - Rumah Kaca):**
   * Tiga slot tabung kimia di mana pemain memilih kombinasi 3 warna isotop berdasarkan petunjuk papan tulis di Kubah A, B, dan C.
3. **Modal Terminal Keputusan Akhir (Stage 5 - Inti Portal GSP):**
   * Menampilkan tiga tombol besar:
     * `[ A ] KUNCI KOORDINAT 2345 — EVAKUASI KRU SEKARANG`
     * `[ B ] BALIKKAN POLARITAS — SEGEL RETAKAN MERAPI-UGM (RISIKO TERJEBAK)`
     * `[ C ] INPUT KODE HARMONIK SUMBU: [ _ _ _ _ _ ]` *(Aktif/bercahaya emas jika kode `23450` dimasukkan)*.

---

## 5. Spesifikasi Procedural Web Audio API (`ProceduralAudio.ts`)

> **PENTING UNTUK CODING LLM:** Jangan pernah memuat file `.mp3` atau `.wav` eksternal! Inisialisasi `AudioContext` pada klik pertama user di Menu/Lobby, dan bangun seluruh efek suara berikut menggunakan `OscillatorNode`, `BiquadFilterNode`, `GainNode`, dan `AudioBuffer` white/pink noise.

### 5.1 Ambience Horor Lokal: Distorted Gamelan Pelog Drone
Ciri khas audio paling ikonik dari game ini! Setiap `8–16 detik` di tengah deru angin kabut (`low-pass filtered pink noise` pada `180 Hz`), mainkan 2–4 nada acak lembut dari tangga nada **Pelog Jawa** yang sedikit di-*detune* menyerupai radio tua yang rusak oleh gravitasi kuantum:
* **Tabel Frekuensi Pelog (Hz):** `[277.18, 293.66, 329.63, 415.30, 440.00, 554.37]`
* **Resep Synth:**
  * Carrier ` triangle` / `sine` oscillator + FM Modulator (`ratio 2.41`, indeks modulasi menurun cepat dalam `0.4s` untuk suara ketukan logam perunggu *bonang/saron* jauh).
  * Tambahkan `pitch wobble` lambat dengan LFO `4 Hz` (`±6 cents`) + `DelayNode` feedback (`0.45s`, gain `0.38`) sehingga terdengar seperti gema gamelan hantu dari arah Balairung/Kraton di balik kabut!

### 5.2 Resep Efek Suara Gameplay (SFX Recipes)
1. **Langkah Kaki (`playFootstep(surface, volume)`):**
   * Burst pendek (`0.07s`) *white noise* melewati `BiquadFilterNode` (`bandpass`): `700 Hz` untuk beton GSP/MIPA, `350 Hz` untuk tanah/rumput Lembah, `1400 Hz` + resonansi metalik untuk jembatan besi.
2. **Klik Senter (`playFlashlightToggle()`):**
   * Dua klik frekuensi tinggi singkat (`square` wave `1800 Hz` $\rightarrow$ `900 Hz`, durasi `0.025s`).
3. **Chrono-Scanner Pulse (`playScannerSonar()`):**
   * `sine` sweep turun dari `1600 Hz` ke `420 Hz` selama `0.6s` dengan gema `DelayNode` futuristik.
4. **Geiger / Distorsi Takion (Saat dekat *Time-Echo* atau *Portal*):**
   * Klik impuls acak singkat (`0.004s` noise spikes) yang kerapatannya meningkat berbanding terbalik dengan jarak ke anomali.
5. **Chrono-Stalker Bergerak & Membeku (`playStalkerScrape()`):**
   * Saat bergerak di kegelapan: *low-pass noise* gesekan batu cepat (`220 Hz`) + detak bass pendek. Begitu tersorot senter (`QUANTUM_LOCKED`): dentuman *sub-bass thud* (`55 Hz`, `0.25s`) yang langsung memotong suara langkahnya secara tiba-tiba (sangat bikin merinding!).
6. **Siren Lembah Shriek & Mimic Static (`playSirenCall()`):**
   * Dua `sawtooth` oscillator berdekatan (`620 Hz` dan `638 Hz` menghasilkan *dissonant beating*) yang di-*glide* naik ke `1250 Hz` lalu turun, melewati `bandpass` filter beresonansi tinggi (`Q = 8`).
7. **Sirene Badai Waktu Tugu (Stage 4 Chrono-Wave Warning):**
   * *Air-raid horn* lambat: `sawtooth` `110 Hz` $\rightarrow$ `220 Hz` selama `4.5 detik` diikuti ledakan *sub-bass* `40 Hz` saat gelombang waktu menghantam jalan raya.
