# LLM IMPLEMENTATION ROADMAP & PROMPT PLAYBOOK

> **Catatan cerita:** alur, tahun, dan misi di dokumen ini sudah diganti. Versi yang berlaku ada di `src/story/`.

> **Catatan arah visual:** gaya retro PS1 dan UI terminal neon di dokumen ini sudah diganti dengan gaya sinematik "Senja Merapi". Lihat `README.md` dan `src/render/`. Aturan gameplay, cerita, dan jaringan tetap berlaku.
# **LOST SCIENTIST: BULAKSUMUR 2345**

Dokumen ini adalah panduan eksekusi langkah-demi-langkah untuk **Coding LLM / AI Coding Agent** (seperti Antigravity, Claude Code, Cursor, atau Codex) agar dapat membangun seluruh proyek game dari nol hingga siap di-deploy ke **Vercel** tanpa *placeholder*, tanpa *missing assets*, dan tanpa *bug* sinkronisasi PeerJS.

---

## 1. Aturan Emas untuk Coding LLM (Strict Engineering Guardrails)

1. **ZERO EXTERNAL BINARY ASSETS:**
   Dilarang keras menulis `GLTFLoader.load('model.glb')`, `TextureLoader.load('wall.png')`, atau `new Audio('sound.mp3')` jika file fisiknya tidak ada! Semua tekstur **wajib** di-generate menggunakan `HTMLCanvasElement` (`64x64` pixel-art procedural textures), semua objek 3D dibangun secara modular di `ProceduralPrefabs.ts`, dan semua efek suara disintesis secara *real-time* menggunakan `Web Audio API`.
2. **NO TODO STUBS:**
   Jangan meninggalkan `// TODO: implement stage 3` atau puzzle yang tidak bisa diselesaikan. Kelima Stage (`Stage 1 GSP` s/d `Stage 5 Finale GSP`) wajib memiliki geometri 3D lengkap, collider AABB, pemicu puzzle yang berfungsi penuh, dokumen log koleksi, serta transisi Stage otomatis.
3. **SOLO + 2–5 PLAYER PARITY:**
   Selalu sediakan tombol **"SIMULASI SOLO (1 PEMAIN)"** di samping **"BUAT ROOM (HOST 2-5 PEMAIN)"** dan **"GABUNG ROOM"**. Mode Solo menjalankan *Host Simulation Loop* yang sama persis secara lokal tanpa koneksi PeerJS sehingga developer maupun LLM dapat menguji seluruh 5 Stage dalam satu tab browser dengan cepat, sekaligus bisa menguji multiplayer dengan membuka 2–5 tab browser ke `localhost:5173`!
4. **STRICT TYPESCRIPT & CLEAN BUILD:**
   Setiap fase harus lulus `npm run build` (`tsc && vite build`) dengan **0 error** agar deployment ke Vercel tidak pernah gagal.

---

## 2. Struktur Direktori Proyek yang Direkomendasikan

```text
lost-scientist/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vercel.json
├── README.md
├── 01_GDD_MASTER.md
├── 02_STORY_AND_LEVEL_DESIGN.md
├── 03_TECHNICAL_ARCHITECTURE_THREEJS_PEERJS.md
├── 04_UI_UX_AND_AUDIO_SPEC.md
├── 05_LLM_IMPLEMENTATION_ROADMAP.md
└── src/
    ├── main.ts                      # Entry point, game state router (Menu -> Lobby -> Prologue -> InGame -> Ending)
    ├── styles/
    │   └── visor.css                # CRT scanlines, retro HUD layout, lobby & puzzle modals
    ├── core/
    │   ├── Engine.ts                # Loop 60fps render + 20Hz Host simulation tick
    │   ├── InputManager.ts          # PointerLock, WASD, Sprint, Crouch, F, Q, E, V, T, Tab
    │   ├── PhysicsAABB.ts           # Sliding cylinder-vs-Box3 collision, floor height zones, Raycaster
    │   └── SaveManager.ts           # localStorage checkpoint stage & 10 lore logs persistence
    ├── render/
    │   ├── PS1Renderer.ts           # 480x270 WebGLRenderTarget + Bayer 4x4 dithering & Time-Slip GLSL shader
    │   ├── PS1Material.ts           # Vertex snapping onBeforeCompile wrapper
    │   ├── ProceduralTextures.ts    # 64x64 pixel-noise CanvasTexture generators + dynamic UGM signboards
    │   └── ProceduralPrefabs.ts     # Low-poly builders: GSP Joglo, Balairung pillars, Jembatan, Lab, Tugu Jogja, Hazmat Avatar, Monsters
    ├── net/
    │   ├── protocol.ts              # Semua tipe paket NetMessage, PlayerNetState, MonsterNetState
    │   └── PeerManager.ts           # Host & Client PeerJS wrapper, UGM-XXXX code mapping, 20Hz snapshot sync & interpolation
    ├── entities/
    │   ├── LocalPlayer.ts           # FPS camera, head-bob, flashlight SpotLight, stamina/battery/stability local feel
    │   ├── RemotePlayerAvatar.ts    # Low-poly scientist mesh, backpack battery LED, volumetric light cone, walk lerp
    │   ├── ScientistGadgets.ts      # Logika 5 gadget kelas + Universal Backup Tool untuk tim 2-3 pemain
    │   └── MonsterAI.ts             # Host-authoritative state machines: TimeEcho, SirenLembah, ChronoStalker, VoidHound
    ├── world/
    │   ├── StageBase.ts             # Interface stage: spawn points, colliders, interactables, monsters, fog config, update()
    │   ├── Stage1GSP.ts             # Kawah GSP & Balairung
    │   ├── Stage2Lembah.ts          # Hutan Spora Lembah UGM & Rumah Kaca Biologi
    │   ├── Stage3MIPA.ts            # Basement Teknik & FMIPA + CCTV Bulkhead Doors + Gravity Lab
    │   ├── Stage4Tugu.ts            # Bunderan UGM -> Time-Shift Bridge -> Tugu Jogja Chrono-Storm
    │   ├── Stage5Finale.ts          # Siege GSP, 3 Pylons defense, Moral Choice Ending A/B/C
    │   └── LoreLogsData.ts          # Teks lengkap 10 Dokumen Arsip UGM & dialog radio
    ├── audio/
    │   └── ProceduralAudio.ts       # Web Audio API synth: Pelog gamelan horror drone, footsteps, sonar, stalker thud, siren mimic
    └── ui/
        ├── MenuAndLobbyUI.ts        # Main menu, UGM-XXXX room lobby, role picker, stage checkpoint selector
        ├── VisorHUD.ts              # HP/Battery/Stability bars, compass, radio log, 3D teammate/ping markers
        ├── PuzzleModals.ts          # CCTV schematic control, Bio-Reagent mixer, Harmonic Code keypad, Log reader
        └── CutsceneTerminal.ts      # Prolog 2345 CRT boot sequence & 3 Ending cinematics
```

---

## 3. Rencana Eksekusi 6 Fase (Milestone Build Plan)

### Fase 1: Fondasi Proyek, PS1 Renderer & First-Person Physics
* Inisialisasi Vite + TypeScript + `three` + `peerjs` + `vercel.json`.
* Bangun `PS1Renderer.ts` (`480x270` render target, Bayer 4x4 dithering, 15-bit posterization, chromatic aberration `uInstability`) dan `PS1Material.ts` (vertex snapping).
* Bangun `ProceduralTextures.ts`, `PhysicsAABB.ts`, `InputManager.ts`, dan `LocalPlayer.ts` dengan senter `SpotLight` dinamis di arena tes sederhana.
* **Verifikasi:** Buka di browser, PointerLock berfungsi, jalan/lari/jongkok/senter mulus di `60 FPS` dengan tampilan pixel-dithered PS1 autentik.

### Fase 2: Jaringan PeerJS (`UGM-XXXX`), Lobby 2–5 Pemain & Avatar Co-op
* Bangun `protocol.ts`, `PeerManager.ts`, `MenuAndLobbyUI.ts`, dan `RemotePlayerAvatar.ts`.
* Implementasikan alur **Host Room (`UGM-XXXX`)**, **Join Room**, pemilihan **5 Kelas Ilmuwan**, serta sinkronisasi `20 Hz` posisi, rotasi kepala, dan kerucut cahaya senter antar pemain.
* **Verifikasi:** Buka 2–3 tab browser lokal, Host buat room, Client join pakai kode 4 huruf, kedua ilmuwan saling melihat avatar & sorotan senter teman bergerak halus!

### Fase 3: Procedural Web Audio Synth, HUD Visor & 5 Gadget Ilmuwan
* Bangun `ProceduralAudio.ts` (termasuk *Distorted Pelog Gamelan Drone* dan SFX langkah/senter/sonar/monster).
* Bangun `VisorHUD.ts` (HP, Battery, Stability, Radio Chat, 3D World Ping `Tombol V`, sistem *Downed & Revive `Tombol E`*).
* Implementasikan ke-5 *Class Gadgets* (`Tombol Q`) + *Backup Tool Crate* untuk skala 2–3 pemain.

### Fase 4: AI Makhluk Anomali (Host-Authoritative Horror Entities)
* Implementasikan `MonsterAI.ts` di sisi Host:
  * **Time-Echoes** (loop gerak & ledakan statis saat disorot/disentuh).
  * **Siren Lembah** (deteksi `noiseRadius` & fitur horor *Fake Mimic Radio Chat* memakai nama salah satu pemain).
  * **Chrono-Stalker** (pengecekan matematis `dot-product` frustum + status senter + `Raycaster` Line-of-Sight dari seluruh pemain aktif: beku total saat ditatap, sprint `7.5 m/s` saat gelap/tidak ada yang melihat!).
  * **Void Hound & Chrono-Wave** (sistem *Cover Zone* pelindung gelombang waktu).

### Fase 5: Pembangunan Penuh 5 Stage Ikonik UGM/Jogja, Co-op Puzzles & 10 Lore Logs
* Bangun `ProceduralPrefabs.ts` dan kelima kelas Stage (`Stage1GSP.ts` s/d `Stage5Finale.ts`) lengkap dengan puzzle multipemainnya (Sinkronisasi Kapasitor GSP, Ventilasi & Reagen Rumah Kaca Biologi, Ruang Kontrol CCTV & Pintu Sekat MIPA, Katup Jembatan Waktu & 4 Kunci Poros Tugu Jogja, Pertahanan 3 Pylon GSP).
* Pasang ke-10 `ResearchLogPickup` dari `LoreLogsData.ts` dan `SaveManager.ts` (`localStorage` checkpoint).

### Fase 6: Cutscene Prolog, 3 Cabang Ending & Polish Deployment Vercel
* Bangun `CutsceneTerminal.ts` untuk sekuens pembuka tahun `2345` dan ke-3 *Ending* (`A: Pulang ke 2345`, `B: Segel Retakan`, `C: Kode 23450 True Ending`).
* Jalankan `npm run build`, uji coba performa, pastikan semua listener dibersihkan saat ganti Stage, dan siap `vercel deploy`!

---

## 4. Prompt Siap Copy-Paste untuk Coding LLM Kamu

Kamu bisa langsung menyalin prompt di bawah ini ke LLM coding kamu setelah membuka folder proyek ini sebagai *workspace*:

### Prompt Master (Autonomous End-to-End Build)
```text
Baca seluruh 5 dokumen spesifikasi di workspace ini secara menyeluruh:
1. 01_GDD_MASTER.md
2. 02_STORY_AND_LEVEL_DESIGN.md
3. 03_TECHNICAL_ARCHITECTURE_THREEJS_PEERJS.md
4. 04_UI_UX_AND_AUDIO_SPEC.md
5. 05_LLM_IMPLEMENTATION_ROADMAP.md

Tugasmu adalah mengimplementasikan game web 3D First-Person Retro PS1 Co-op (2-5 Pemain) "LOST SCIENTIST: BULAKSUMUR 2345" menggunakan Vite + TypeScript + Three.js + PeerJS yang siap di-deploy statis ke Vercel.

Ikuti seluruh arsitektur dan aturan di 05_LLM_IMPLEMENTATION_ROADMAP.md secara ketat:
- Gunakan 100% Procedural Low-Poly Meshes, Procedural 64x64 Canvas Textures, dan Web Audio API Procedural Synth (termasuk ambience Pelog Gamelan terdistorsi) — JANGAN gunakan aset eksternal .glb/.png/.mp3 yang tidak ada.
- Implementasikan shader PS1 lengkap (480x270 nearest-neighbor render target, vertex snapping, Bayer 4x4 dithering, dan efek glitch Time-Slip).
- Implementasikan multiplayer PeerJS Host-Authoritative dengan kode room singkat "UGM-XXXX" untuk 2-5 pemain + Mode Simulasi Solo (1 pemain) untuk testing.
- Implementasikan kelima kelas ilmuwan beserta gadget-nya, AI ke-4 makhluk anomali (termasuk Chrono-Stalker observer-locked & Siren Lembah mimic radio), ke-10 dokumen lore UGM, sistem checkpoint localStorage, prolog, ke-5 Stage lengkap (GSP/Balairung, Lembah/Biologi, Basement Teknik/MIPA dengan CCTV, Bunderan-Tugu Jogja, dan Finale GSP), hingga 3 cabang Ending.
- Jangan tinggalkan placeholder atau TODO. Kerjakan fase demi fase, jalankan `npm install` dan pastikan `npm run build` sukses tanpa error TypeScript!
```

### Alternatif: Jika LLM Kamu Lebih Suka Bertahap per Fase
Jika konteks LLM kamu terbatas, jalankan 3 prompt berurutan ini:
1. **Prompt Sesi 1:** *"Baca semua `.md` di folder ini, lalu kerjakan **Fase 1, Fase 2, dan Fase 3** di `05_LLM_IMPLEMENTATION_ROADMAP.md` sampai `npm run build` sukses dan multiplayer PeerJS 2-5 pemain + PS1 shader + audio synth + visor HUD berjalan sempurna."*
2. **Prompt Sesi 2:** *"Lanjutkan ke **Fase 4 dan Fase 5 (Stage 1, 2, dan 3)** sesuai spesifikasi `01_GDD_MASTER.md` dan `02_STORY_AND_LEVEL_DESIGN.md`. Pastikan semua AI monster, prefab GSP/Balairung/Lembah/MIPA, dan puzzle CCTV berfungsi penuh."*
3. **Prompt Sesi 3:** *"Selesaikan **Stage 4 (Bunderan-Tugu Jogja), Stage 5 (Finale GSP), dan Fase 6 (Prolog, 10 Lore Logs, 3 Cabang Ending, localStorage Checkpoint, dan vercel.json)**. Pastikan `npm run build` bersih 0 error."*

---

## 5. Checklist QA Sebelum Deploy ke Vercel

- [ ] `npm run build` menghasilkan folder `dist/` tanpa satu pun error TypeScript atau broken import.
- [ ] `vercel.json` tersedia di root folder.
- [ ] Membuka 2 tab browser: Tab 1 klik **Buat Ekspedisi** $\rightarrow$ muncul kode `UGM-XXXX`; Tab 2 klik **Gabung Ekspedisi** $\rightarrow$ masuk lobby yang sama, pilih kelas berbeda, klik **Luncurkan Portal**, dan keduanya masuk ke Kawah GSP bersama.
- [ ] Menyorot *Chrono-Stalker* di Stage 3 dengan senter membuatnya membeku (`QUANTUM_LOCKED`), dan mematikan senter membuatnya mengejar cepat.
- [ ] Semua 5 Stage dapat ditamatkan baik oleh **2 pemain**, **5 pemain**, maupun **1 pemain (Solo Mode)**, dan kode `23450` di akhir Stage 5 membuka **True Ending C**.
