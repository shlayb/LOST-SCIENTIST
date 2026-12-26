# LOST SCIENTIST: BULAKSUMUR 2345
### *Co-op Sci-Fi Horror-Adventure Orang Pertama di Kaki Merapi (2–5 Pemain)*
**Stack:** `Three.js` + `PeerJS (WebRTC P2P)` + `Vite / TypeScript` + `Procedural Web Audio API` | **Deploy Target:** `Vercel`

---

## Status Proyek: **100% SELESAI DIBANGUN & SIAP DEPLOY KE VERCEL**

Seluruh fitur dari GDD telah diimplementasikan secara penuh tanpa *placeholder* dan tanpa ketergantungan aset eksternal (`.glb`/`.mp3` di-generate 100% secara prosedural):
- **Visual "Senja Merapi":** satu malam yang bergerak dari senja emas (GSP), jam biru (Lembah), lampu darurat (basement), malam magenta (Tugu), sampai erupsi (finale). Renderer HDR dengan bayangan, bloom, kabut berarah matahari, tekstur PBR prosedural, dan langit dengan Gunung Merapi berasap. Preset suasana per stage ada di `src/render/Atmosphere.ts`.
- **Pengaturan grafik** di menu utama: *Otomatis* (resolusi turun sendiri jika FPS rendah), *Tinggi*, atau *Ringan*.
- **Multiplayer Co-op PeerJS (`UGM-XXXX`) + Mode Solo:** Topologi *Host-Authoritative* `20 Hz` untuk **2–5 Pemain** dengan kode room singkat 4 karakter (`UGM-XXXX`), pemilihan **5 Kelas Ilmuwan**, serta **Mode Simulasi Solo (1 Pemain)**.
- **5 karakter, masing-masing 2 skill (`Q` dan `R`) dan 1 skill pelacak (`Z`):** *Dr. Aris* (Chrono-Scanner, Langkah Fase), *Ir. Maya* (Plasma Overcharge, Menara Tesla), *Dr. Sari* (Kabut Medis, Kamuflase Spora), *Raka* (Hologram Umpan, Putar Balik), *Bima* (Ledakan EMP, Tameng Kinetik). Data ada di `src/net/protocol.ts`.
- **10 item** yang bisa diambil, dipegang di tangan, dipakai, dilempar, atau dijatuhkan, dengan hotbar 5 slot. Data dan titik muncul per stage ada di `src/items/ItemDefs.ts`.
- **Kontrol:** `WASD` jalan, `Spasi` loncat, `Shift` lari, `Ctrl`/`C` mengendap, `1`–`5`/scroll pilih item, klik kiri pakai, `G` jatuhkan, `E` ambil, `Z` lacak target, `M` peta besar, `F` senter, `V`/klik tengah ping, `T` radio, `Tab` arsip, `Esc` jeda dan pengaturan.
- **4 Entitas Anomali AI:** *Time-Echoes*, *Siren Lembah* (buta cahaya, berburu suara & meniru pesan radio nama temanmu!), *Chrono-Stalker* (*Quantum Observer-Locked*: membeku total saat disorot senter & ditatap, mengejar cepat di kegelapan!), serta *Void Hound* + *Gelombang Badai Waktu Tugu*.
- **Cerita:** tahun 2345, perang sudah berjalan tujuh tahun. Lima ilmuwan membuat portal untuk mencegahnya, tetapi portalnya rusak dan mereka jatuh ke UGM tahun 2026 yang sudah hancur. Mereka harus memperbaikinya untuk pulang.
- **5 bab, 56 misi, 30 cutscene di dalam game, 3 akhir cerita.** Dirancang untuk sekitar 3 jam. Progres tersimpan di awal setiap misi dan bisa dilanjutkan dari lobby.
- **Suara cutscene:** 109 kalimat direkam dengan VoxCPM2 (Apache-2.0), salah satu mesin di [VoiceStudio](https://github.com/debpalash/voicestudio). Semua suara dibuat dari deskripsi, bukan tiruan orang sungguhan. Kalau teks di `Cutscenes.ts` diubah, kalimat itu kembali ke bunyi ketik sampai direkam ulang dengan alat di `tools/voice/`.
- **Mengubah cerita:** misi dan dialog ada di `src/story/Chapters.ts`, cutscene di `src/story/Cutscenes.ts`, dokumen dan teks akhir di `src/world/LoreLogsData.ts`. Tata letak dunia ada di `src/world/Worlds.ts`.
- **10 Dokumen Arsip Koleksi UGM**, penyimpanan checkpoint `localStorage`, dan **Synthesizer Gamelan Pelog Jawa Terdistorsi** via Web Audio API.

---

## Cara Menjalankan di Komputer Lokal

```bash
npm install
npm run dev
```
Lalu buka `http://localhost:5173` di browser (kamu bisa membuka **2 sampai 5 tab browser sekaligus** untuk langsung mengetes multiplayer PeerJS antara Host & Client!).

---

## Cara Deploy Gratis ke Vercel

1. Upload folder ini ke repository GitHub kamu, lalu import ke **Vercel** (otomatis terdeteksi sebagai `Vite` melalui `vercel.json`), **ATAU**
2. Jalankan langsung lewat terminal di dalam folder ini:
   ```bash
   npx vercel
   ```

---

## Dokumentasi Desain & Arsitektur Lengkap
- **[01_GDD_MASTER.md](./01_GDD_MASTER.md)** — Master Game Design Document
- **[02_STORY_AND_LEVEL_DESIGN.md](./02_STORY_AND_LEVEL_DESIGN.md)** — Story Bible, 10 Lore Logs & Blueprint 5 Stage
- **[03_TECHNICAL_ARCHITECTURE_THREEJS_PEERJS.md](./03_TECHNICAL_ARCHITECTURE_THREEJS_PEERJS.md)** — Spesifikasi Teknis & Protokol PeerJS (bagian shader PS1 sudah tidak dipakai)
- **[04_UI_UX_AND_AUDIO_SPEC.md](./04_UI_UX_AND_AUDIO_SPEC.md)** — Desain Visor HUD & Resep Procedural Web Audio
- **[05_LLM_IMPLEMENTATION_ROADMAP.md](./05_LLM_IMPLEMENTATION_ROADMAP.md)** — Struktur Modul & Checklist QA
# LOST-SCIENTIST
