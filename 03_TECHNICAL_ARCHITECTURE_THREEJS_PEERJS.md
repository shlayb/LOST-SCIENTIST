# TECHNICAL ARCHITECTURE & ENGINEERING SPECIFICATION (TDD)

> **Catatan cerita:** alur, tahun, dan misi di dokumen ini sudah diganti. Versi yang berlaku ada di `src/story/`.

> **Catatan arah visual:** gaya retro PS1 dan UI terminal neon di dokumen ini sudah diganti dengan gaya sinematik "Senja Merapi". Lihat `README.md` dan `src/render/`. Aturan gameplay, cerita, dan jaringan tetap berlaku.
# **LOST SCIENTIST: BULAKSUMUR 2345**
*Three.js Retro PS1 Pipeline + PeerJS P2P Multiplayer + Vercel Static Deployment*

Dokumen ini dirancang khusus sebagai acuan teknis presisi tinggi untuk **Coding LLM**. Seluruh formula shader, protokol paket PeerJS, sistem tabrakan fisik, dan generator geometri prosedural dijabarkan secara eksplisit agar game dapat langsung dikompilasi dan dimainkan di browser tanpa *missing assets* atau *broken netcode*.

---

## 1. Tech Stack & Konfigurasi Proyek (`package.json` & `vercel.json`)

### 1.1 Stack Utama
* **Build Tool:** `Vite` (`^5.4.0` atau `^6.0.0`) + **TypeScript** (`strict: true`)
* **3D Engine:** `three` (`^0.169.0`) + `@types/three`
* **P2P Networking:** `peerjs` (`^1.5.4`) — WebRTC DataChannel (tanpa custom backend server!)
* **UI Layer:** HTML/CSS Overlay tajam bergaya *CRT Helmet Visor* di atas `<canvas>` WebGL (tanpa overhead framework berat, atau Preact/React ringan jika diinginkan).
* **Audio Engine:** Native Browser `Web Audio API` (100% Procedural Synth — tanpa file `.mp3`/`.ogg` eksternal).

### 1.2 Konfigurasi Deployment Vercel (`vercel.json`)
Karena seluruh logika multipemain berjalan *peer-to-peer* di sisi klien dan menggunakan signaling publik PeerJS (dengan fallback STUN/TURN), Vercel hanya perlu menyajikan *static bundle* Vite:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

---

## 2. Pipeline Rendering Retro PS1 / Low-Poly di Three.js

Untuk mendapatkan atmosfer horor **PlayStation 1 (PSX) autentik** yang ringan (`60 FPS` stabil di laptop terintegrasi) sekaligus mencekam:

### 2.1 Resolusi Internal Rendah (Low-Res Framebuffer Upscaling)
1. Buat `THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' })`.
2. Render *scene* ke `THREE.WebGLRenderTarget` beresolusi tetap **`480 x 270`** (rasio 16:9 widescreen PS1) dengan `minFilter: THREE.NearestFilter` dan `magFilter: THREE.NearestFilter`.
3. Tampilkan hasil *render target* ke layar penuh melalui *Post-Processing Quad* dengan CSS canvas:
   ```css
   canvas {
     width: 100vw;
     height: 100vh;
     image-rendering: pixelated;
     image-rendering: crisp-edges;
   }
   ```

### 2.2 PS1 Vertex Snapping Material (`onBeforeCompile`)
Ciri khas grafis PS1 adalah tidak adanya presisi *floating-point sub-pixel* pada transformasi verteks (*jittery vertices*). Suntikkan modifikasi berikut ke `MeshLambertMaterial` atau `MeshPhongMaterial` via `material.onBeforeCompile`:

```glsl
// Di dalam vertex shader menggantikan #include <project_vertex>
vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
vec4 clipPos = projectionMatrix * mvPosition;

// PS1 Vertex Snapping Grid (misal resolusi grid 160.0 x 120.0)
vec2 snapRes = vec2(160.0, 120.0);
clipPos.xyz /= clipPos.w; // Konversi ke NDC
clipPos.xy = floor(clipPos.xy * snapRes) / snapRes;
clipPos.xyz *= clipPos.w; // Kembalikan dari NDC

gl_Position = clipPos;
```

### 2.3 Post-Processing Shader: Bayer 4x4 Dithering + 15-bit Color + Time-Slip Glitch
Gunakan satu *Full-Screen Fragment Shader Pass* yang menggabungkan:
1. **Ordered Bayer 4x4 Dithering + Kuantisasi Warna 5-bit per Channel (32 level RGB seperti PS1):**
   ```glsl
   uniform sampler2D tDiffuse;
   uniform float uTime;
   uniform float uInstability; // 0.0 (stabil) s/d 1.0 (Time-Slip parah saat Sanity rendah)
   uniform vec2 uResolution;   // vec2(480.0, 270.0)
   varying vec2 vUv;

   float bayer4x4(vec2 pos) {
     int x = int(mod(pos.x, 4.0));
     int y = int(mod(pos.y, 4.0));
     int idx = x + y * 4;
     float m[16];
     m[0]=0.0;  m[1]=8.0;  m[2]=2.0;  m[3]=10.0;
     m[4]=12.0; m[5]=4.0;  m[6]=14.0; m[7]=6.0;
     m[8]=3.0;  m[9]=11.0; m[10]=1.0; m[11]=9.0;
     m[12]=15.0;m[13]=7.0; m[14]=13.0;m[15]=5.0;
     for (int i = 0; i < 16; i++) {
       if (i == idx) return (m[i] / 16.0) - 0.5;
     }
     return 0.0;
   }

   void main() {
     vec2 uv = vUv;

     // Efek Time-Slip Horizontal Scanline Jitter & Chromatic Aberration
     if (uInstability > 0.05) {
       float wave = sin(uv.y * 40.0 + uTime * 12.0) * 0.006 * uInstability;
       uv.x += wave;
     }
     float chromaOffset = 0.004 * uInstability;
     float r = texture2D(tDiffuse, uv + vec2(chromaOffset, 0.0)).r;
     float g = texture2D(tDiffuse, uv).g;
     float b = texture2D(tDiffuse, uv - vec2(chromaOffset, 0.0)).b;
     vec3 col = vec3(r, g, b);

     // Bayer Dithering & Color Posterization (32 levels per channel)
     float dither = bayer4x4(gl_FragCoord.xy) / 28.0;
     col = floor((col + dither) * 32.0) / 32.0;

     // Vignette Visor Helm Ilmuwan
     float dist = distance(vUv, vec2(0.5));
     col *= smoothstep(0.85, 0.38, dist);

     gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
   }
   ```

### 2.4 Sistem Pencahayaan & Senter Co-op (Dynamic Flashlights)
* **Kabut Wajib:** `scene.fog = new THREE.FogExp2(stageFogHex, stageFogDensity)`. Warna `renderer.setClearColor` **wajib sama persis** dengan warna `FogExp2` agar batas dunia melebur mulus ke dalam kegelapan.
* **Ambient Light:** Sangat redup (`THREE.HemisphereLight(0x222838, 0x08080c, 0.18)`), memaksa ketergantungan penuh pada senter.
* **Senter Setiap Pemain (1 Lokal + hingga 4 Remote Pemain):**
  * Masing-masing karakter memiliki `THREE.SpotLight(0xfff4d8, 3.2, 28, Math.PI / 5.5, 0.45, 1.4)`.
  * Untuk performa tinggi di WebGL tanpa `ShadowMap` berat untuk 5 `SpotLight`: aktifkan `castShadow = true` (`512x512 BasicShadowMap`) **hanya pada senter pemain lokal**, sementara senter rekan tim menggunakan `SpotLight` tanpa shadow map + mesh **Volumetric Light Cone** transparan (`CylinderGeometry` tipis dengan `AdditiveBlending` & `opacity: 0.07`) sehingga sorotan senter teman terlihat jelas menembus kabut dari kejauhan!

---

## 3. Generator Tekstur & Prefab 3D Prosedural (Zero External Files)

Agar LLM tidak gagal memuat file `.png`/`.glb` eksternal, buat modul `ProceduralTextures.ts` dan `ProceduralPrefabs.ts`.

### 3.1 Generator Tekstur Pixel-Art `64x64` (`HTMLCanvasElement` $\rightarrow$ `THREE.CanvasTexture`)
Semua tekstur wajib disetel `texture.magFilter = THREE.NearestFilter; texture.minFilter = THREE.NearestFilter; texture.wrapS = texture.wrapT = THREE.RepeatWrapping;`.
Buat fungsi generator untuk 8 material inti:
1. `texCrackedConcrete()`: Abu-abu kecokelatan dengan noise piksel & garis retakan gelap (untuk dinding GSP, MIPA, trotoar).
2. `texBalairungMarble()`: Putih kusam bergaris lumut vertikal & ornamen sabuk geometris Jawa di tepi bawah.
3. `texJogloRoofTiles()`: Pola genteng tanah liat tua gelap berlapis abu Merapi (untuk atap GSP).
4. `texRustyMetalGrate()`: Besi berkarat hitam-oranye dengan kisi-kisi gelap (jembatan, pintu sekat lab).
5. `texBioMossSpore()`: Hijau gelap dengan bintik-bintik sian menyala (`emissiveMap` di Lembah & Rumah Kaca).
6. `texAsphaltRoad()`: Hitam keabu-abuan dengan garis marka jalan kuning pudar terkelupas (Stage 4 Bunderan–Tugu).
7. `texTuguWhiteGold()`: Dinding putih krem tua dengan aksen sabuk emas kusam khas Tugu Pal Putih Jogja.
8. `texSignboard(text: string)`: Kanvas dinamis untuk membuat plang nama lokasi autentik di dunia 3D (`"GRHA SABHA PRAMANA"`, `"BALAIRUNG UGM"`, `"LEMBAH UGM"`, `"FAK. BIOLOGI"`, `"FMIPA - LAB KUANTUM"`, `"JL. JEND. SUDIRMAN -> TUGU"`).

### 3.2 Panduan Geometri Low-Poly Ikonik (`ProceduralPrefabs.ts`)
* **Gedung GSP:** Podium balok berundak + tangga lebar (`12 anak tangga`), barisan pilar persegi di fasad depan, dan atap **Joglo Tajug/Limasan** bertumpuk 3 tingkat menggunakan `ConeGeometry(radius, height, 4)` yang diputar `45°` dan diskalakan memanjang (`scale.set(2.2, 1, 1.3)`), dengan satu sudut atap dibuat miring/runtuh beserta puing balok di tanah.
* **Balairung:** Dua sayap koridor dengan deretan pilar silinder segi-8 (`CylinderGeometry(0.45, 0.5, 7, 8)`), beberapa pilar dipatahkan pada ketinggian `3m`.
* **Tugu Jogja:** Pondasi persegi berundak $\rightarrow$ badan prisma persegi putih $\rightarrow$ leher berornamen emas $\rightarrow$ puncak kerucut segi-empat (`ConeGeometry(0.9, 3.2, 4)`) yang **terangkat melayang `1.2m` di udara** sambil berputar pelan mengelilingi bola kristal energi ungu-emas (`OctahedronGeometry`).
* **Avatar Ilmuwan (Remote Players):** Karakter humanoid Low-Poly bersegmen (`BoxGeometry` & `CylinderGeometry` bergaya karakter PS1 *Half-Life 1 / Metal Gear Solid 1*, sekitar `120 segitiga`): tubuh hazmat futuristik dengan warna aksen sesuai kelas (Biru=Physicist, Oranye=Engineer, Hijau=Bio-Chemist, Kuning=Archivist, Merah=Security), visor helm bercahaya (`emissive`), ransel indikator baterai di punggung (berubah warna Hijau $\rightarrow$ Kuning $\rightarrow$ Merah sesuai sisa baterai teman!), dan animasi jalan prosedural berbasis `Math.sin(walkPhase)` pada lengan & kaki.

---

## 4. Sistem Fisika FPS & Tabrakan Ringan (Custom AABB Physics)

Tidak perlu library fisika berat seperti Ammo.js/Rapier yang sering bermasalah dengan WASM di bundler:
* Gunakan **Capsule/Cylinder-to-AABB 2.5D Collision**:
  * Setiap Stage mendaftarkan array `colliders: Box3[]` (tembok, pilar, meja, pagar) dan `floorZones: { bounds: Box2, heightY: number }[]` (untuk tangga GSP, jembatan Lembah, atau lantai bertingkat).
  * Posisi pemain `(x, y, z)` memiliki radius horizontal `0.38m`. Resolusi tabrakan dihitung terpisah pada sumbu `X` lalu sumbu `Z` (*sliding collision*) sehingga pemain bisa meluncur mulus menyusuri dinding tanpa nyangkut.
  * Gunakan `THREE.Raycaster` hanya untuk:
    1. Interaksi tombol `E` jarak `2.8m` dari tengah kamera.
    2. Pengecekan *Line-of-Sight* antara mata pemain dan *Chrono-Stalker*.
    3. Penempatan titik *Ping* (`Tombol V`).

---

## 5. Arsitektur Multiplayer PeerJS (2–5 Pemain, Host-Authoritative)

### 5.1 Konvensi Kode Room Singkat (`UGM-XXXX`)
Agar pemain tidak perlu menyalin UUID panjang:
* Saat Host menekan **"BUAT ROOM"**, sistem mengacak 4 karakter alfanumerik huruf besar tanpa huruf membingungkan (`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`), contoh: `K7M9`.
* Kode yang ditampilkan di layar: **`UGM-K7M9`**.
* ID PeerJS internal yang didaftarkan Host ke server signaling PeerJS:
  `const peerId = "zp-bulaksumur-2345-room-" + code;`
* Saat Client mengetik `K7M9` (atau `UGM-K7M9`), Client menginisialisasi `new Peer()` dengan ID acak lalu memanggil `peer.connect("zp-bulaksumur-2345-room-K7M9", { reliable: true })`.
* Jika ID kebetulan terpakai (`peer.on('error', err => err.type === 'unavailable-id')`), otomatis generate ulang 4 karakter baru.

### 5.2 Konfigurasi ICE / STUN (Resiliensi Jaringan)
```ts
const PEER_CONFIG = {
  debug: 1,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:global.stun.twilio.com:3478' }
    ]
  }
};
```
*(Sediakan juga pembacaan opsional `import.meta.env.VITE_TURN_URL`, `VITE_TURN_USER`, `VITE_TURN_PASS` sehingga pemilik proyek bisa menambahkan kredensial TURN gratis di Environment Variables Vercel kapan saja tanpa ubah kode).*

### 5.3 Topologi & Otoritas Data
* **Topologi Bintang (Star Topology):** Maksimal **1 Host + 4 Client = 5 Pemain**.
* **Client Authority (Khusus Gerak Lokal Sendiri):** Untuk mencegah *input lag* yang bikin pusing di game First-Person, masing-masing Client menggerakkan kameranya sendiri secara langsung di `60 FPS` dan mengirimkan posisi + rotasi pandang + status senter/crouch/noise ke Host sebanyak **`20 kali/detik (50ms)`**.
* **Host Authority (Dunia, AI Monster, Puzzle, HP & Baterai):** Browser Host menjalankan *Master Simulation Loop (`20 Hz`)* yang memproses:
  * AI semua monster (*Time-Echoes*, *Siren Lembah*, *Chrono-Stalker*, *Void Hounds*).
  * Pengecekan *Observer-Lock* kuantum terhadap posisi & arah kamera semua pemain (`1..5`).
  * Hitungan damage, status *Downed/Revive*, progres puzzle, pintu terbuka, dan perpindahan Stage.
  * Host menyiarkan paket `WORLD_SNAPSHOT` ke seluruh Client setiap **`50ms (20 Hz)`**.
* **Client Interpolation:** Semua Client melakukan interpolasi linear (`THREE.Vector3.lerp` & sudut `lerpAngle` dengan faktor `12 * dt`) pada posisi rekan tim dan monster sehingga pergerakan terlihat halus di `60 FPS`.

### 5.4 Skema Protokol Paket TypeScript (`src/net/protocol.ts`)

```ts
export type ScientistRole = 'physicist' | 'engineer' | 'biochemist' | 'archivist' | 'security';

export interface PlayerNetState {
  id: string;
  name: string;
  role: ScientistRole;
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  flashlightOn: boolean;
  crouching: boolean;
  sprinting: boolean;
  noiseRadius: number;
  hp: number;          // 0..100
  battery: number;     // 0..125
  stability: number;   // 0..100
  downed: boolean;
  downedTimer: number;
}

export interface MonsterNetState {
  id: string;
  type: 'echo' | 'siren' | 'stalker' | 'hound';
  x: number;
  y: number;
  z: number;
  yaw: number;
  aiState: string; // 'LOOPING' | 'PATROL' | 'HUNT' | 'QUANTUM_LOCKED' | 'UNOBSERVED_SPRINT'
}

export type NetMessage =
  // Lobby Messages
  | { type: 'JOIN_REQ'; name: string; preferredRole?: ScientistRole }
  | { type: 'LOBBY_STATE'; roomCode: string; stageIndex: number; players: { id: string; name: string; role: ScientistRole; ready: boolean }[] }
  | { type: 'SELECT_ROLE'; role: ScientistRole; ready: boolean }
  | { type: 'START_STAGE'; stageIndex: number; seed: number; unlockedLogs: number[] }
  // High-Frequency Gameplay Sync (20Hz)
  | { type: 'CLIENT_INPUT'; x: number; y: number; z: number; yaw: number; pitch: number; flashlightOn: boolean; crouching: boolean; sprinting: boolean; noiseRadius: number }
  | { type: 'WORLD_SNAPSHOT'; tick: number; players: PlayerNetState[]; monsters: MonsterNetState[]; interactables: Record<string, string | number | boolean>; objectiveText: string; stormTimer?: number; portalCharge?: number }
  // Reliable Gameplay Events
  | { type: 'INTERACT_REQ'; targetId: string; payload?: string | number }
  | { type: 'USE_GADGET'; role: ScientistRole; origin: [number, number, number]; dir: [number, number, number] }
  | { type: 'PING_WORLD'; senderName: string; pos: [number, number, number]; label: string }
  | { type: 'RADIO_CHAT'; senderName: string; text: string; isMimicFake?: boolean }
  | { type: 'LOG_COLLECTED'; logId: number }
  | { type: 'GAME_ENDING'; endingId: 'A' | 'B' | 'C' };
```

### 5.5 Sistem Checkpoint Stage (`localStorage`) & Penanganan Disconnect
* Setiap kali tim menyelesaikan sebuah Stage, Host menyimpan state ke `localStorage` dengan key `zp_ugm_save_v1`:
  ```json
  {
    "highestStageUnlocked": 3,
    "collectedLogs": [1, 2, 3, 5, 6]
  }
  ```
* Di Lobby Host, Host dapat memilih memulai dari **Stage 1** atau **melanjutkan dari Stage terakhir yang sudah terbuka** bersama teman-temannya.
* Jika salah satu **Client** terputus di tengah permainan: avatar pemain tersebut dihapus dengan bersih tanpa menghentikan sesi pemain lain, dan ia bisa *re-join* di sela transisi Stage (atau langsung *hot-join* muncul di dekat Host dengan `50%` baterai).
* Jika **Host** terputus: Client menampilkan layar peringatan *"SINYAL KOMANDO TERPUTUS (HOST DISCONNECTED)"* dengan tombol kembali ke Menu Utama.
