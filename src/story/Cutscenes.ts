import type { Speaker } from '../world/Missions';

export type V3 = [number, number, number];
export type Pose = 'stand' | 'walk' | 'run' | 'down' | 'kneel' | 'type';
export type CutFx = 'quake' | 'flash' | 'alarm' | 'blast' | 'glitch' | 'surge' | 'black' | 'thunder';

export interface Actor {
  who: Speaker | 'siren' | 'stalker' | 'hound';
  at: [number, number];
  /** Radians; 0 looks north. */
  yaw?: number;
  pose?: Pose;
}

export interface Shot {
  /** Camera travels from the first point to the second, looking from one target to another. */
  cam: [V3, V3];
  look: [V3, V3?];
  sec?: number;
  say?: [Speaker, string];
  /** Actors that move during this shot: destination and optional pose. */
  go?: Partial<Record<Actor['who'], { to?: [number, number]; yaw?: number; pose?: Pose }>>;
  fx?: CutFx;
  /** Text centred on black, for time and place cards. */
  card?: [string, string?];
  fov?: number;
}

export interface Cutscene {
  /** lab: the 2345 bunker. kota: the city at war outside. tunnel: inside the jump. stage: the current level. */
  set: 'lab' | 'kota' | 'tunnel' | 'stage';
  cast: Actor[];
  shots: Shot[];
  /** Portal charge on the lab set, 0..100. */
  power?: number;
  /** Plays straight on into another scene. */
  next?: string;
}

const crew = (x: number, z: number, yaw = 0, spread = 1.5): Actor[] => [
  { who: 'aris', at: [x, z], yaw },
  { who: 'maya', at: [x - spread, z + 0.7], yaw: yaw - 0.15 },
  { who: 'sari', at: [x + spread, z + 0.6], yaw: yaw + 0.15 },
  { who: 'raka', at: [x - spread * 1.9, z + 1.5], yaw: yaw - 0.25 },
  { who: 'bima', at: [x + spread * 1.9, z + 1.4], yaw: yaw + 0.25 }
];

export const CUTSCENES: Record<string, Cutscene> = {
  // ------------------------------------------------------------------ Pembuka
  pembuka: {
    set: 'kota',
    cast: [],
    next: 'pembuka_lab',
    shots: [
      { card: ['Yogyakarta, 2345', 'Tahun ketujuh perang'], cam: [[0, 30, 60], [0, 30, 60]], look: [[0, 18, -60]], sec: 4 },
      { cam: [[-30, 30, 60], [14, 24, 52]], look: [[6, 20, -60], [16, 18, -60]], sec: 9, fx: 'thunder', say: ['aris', 'Tidak ada yang ingat siapa yang menembak lebih dulu.'] },
      { cam: [[26, 5, 26], [8, 3.4, 20]], look: [[-26, 20, -60], [-14, 18, -60]], sec: 8, fx: 'blast', say: ['aris', 'Yang kami tahu, setiap malam kota ini makin kecil.'] },
      { cam: [[-16, 17, 40], [-3, 3.6, 21]], look: [[0, 2, 4], [0, 2.6, 4]], sec: 7, say: ['aris', 'Jadi kami menggali. Tepat di bawah reruntuhan yang dulu bernama Bulaksumur.'] }
    ]
  },
  pembuka_lab: {
    set: 'lab',
    power: 20,
    next: 'lompatan',
    cast: [
      { who: 'maya', at: [-3.4, 2.4], yaw: 0.6, pose: 'type' },
      { who: 'aris', at: [0.4, 7.4], yaw: 0 },
      { who: 'sari', at: [4.6, 3.4], yaw: -0.5, pose: 'type' },
      { who: 'raka', at: [-6.2, 6.5], yaw: 0.62, pose: 'type' },
      { who: 'bima', at: [5.4, 9.6], yaw: Math.PI }
    ],
    shots: [
      { cam: [[-9, 3.2, 12], [-5, 2.4, 9.5]], look: [[0, 3, 0], [0, 3.4, 0]], sec: 7, say: ['maya', 'Rangka utama terkunci. Daya enam puluh persen. Dia benar-benar akan menyala, Ris.'] },
      { cam: [[2.6, 1.8, 4.6], [1.9, 1.75, 5]], look: [[0.4, 1.6, 7.4]], sec: 7, say: ['aris', 'Tujuan kita tahun 2338. Sehari sebelum tembakan pertama. Kita cegah perangnya, lalu pulang.'] },
      { cam: [[-8.4, 2, 5.2], [-7.6, 1.8, 5]], look: [[-6.2, 1.5, 6.4]], sec: 6, say: ['raka', 'Tujuh tahun aku menyimpan nama orang yang gugur. Aku ingin arsip itu kosong.'] },
      { cam: [[7, 1.8, 7.6], [6.6, 1.7, 8]], look: [[5.4, 1.5, 9.6]], sec: 5, fx: 'quake', say: ['bima', 'Pintu luar jebol! Mereka sudah di koridor!'] },
      { cam: [[6.6, 1.6, 1.8], [5.8, 1.6, 2.2]], look: [[4.6, 1.5, 3.4]], sec: 6, fx: 'alarm', say: ['sari', 'Tunggu, ada sinyal lain. Sesuatu di seberang sana sedang menarik kita.'] },
      { cam: [[-2, 1.6, 4.6], [-2.4, 1.6, 4.2]], look: [[-3.4, 1.5, 2.4]], sec: 5, fx: 'alarm', say: ['maya', 'Koordinatnya berubah sendiri! Aku tidak bisa menahannya!'] },
      { cam: [[0, 2.2, 13], [0, 2.6, 10]], look: [[0, 3.6, 0]], sec: 6, fx: 'surge', go: { bima: { to: [3, 6.4], pose: 'run' } }, say: ['bima', 'Kita lompat sekarang, atau kita mati di sini!'] },
      { cam: [[-3.5, 1.4, 8.5], [-2.5, 1.5, 6.5]], look: [[0, 2.4, 0]], sec: 5, fx: 'surge', go: { aris: { to: [0, 0.4], pose: 'run' }, maya: { to: [-0.8, 0.8], pose: 'run' }, sari: { to: [0.9, 1], pose: 'run' }, raka: { to: [-1.4, 1.8], pose: 'run' }, bima: { to: [1.2, 2], pose: 'run' } }, say: ['aris', 'Pegang satu sama lain. Jangan lepas!'] },
      { cam: [[0, 3.4, 9], [0, 3.6, 2]], look: [[0, 3.6, 0]], sec: 3.4, fx: 'flash' }
    ]
  },
  lompatan: {
    set: 'tunnel',
    cast: [
      { who: 'aris', at: [0, -8], yaw: 0.4, pose: 'down' },
      { who: 'maya', at: [-2, -11], yaw: 2, pose: 'down' },
      { who: 'sari', at: [2.2, -10], yaw: 1, pose: 'down' },
      { who: 'raka', at: [-1.4, -15], yaw: 3, pose: 'down' },
      { who: 'bima', at: [1.8, -16], yaw: 5, pose: 'down' }
    ],
    shots: [
      { cam: [[0, 0.6, 2], [0, 0.4, -2]], look: [[0, 0, -20]], sec: 6, fx: 'glitch', say: ['maya', 'Rangkanya retak! Portalnya ikut masuk bersama kita!'] },
      { cam: [[2, 1, -6], [-2, 0.6, -8]], look: [[0, 0, -14]], sec: 6, fx: 'glitch', say: ['sistem', 'Tahun 2338 terlewati. 2201. 2144. 2067. Jangkar tidak ditemukan.'] },
      { cam: [[0, 0, -4], [0, 0, -14]], look: [[0, 0, -40]], sec: 4, fx: 'flash', say: ['aris', 'Maya, hentikan! HENTIKAN!'] },
      { card: ['Lost Scientist', 'Bulaksumur 2345'], cam: [[0, 0, 0], [0, 0, 0]], look: [[0, 0, -10]], sec: 5, fx: 'black' }
    ]
  },

  // ------------------------------------------------------------------ Bab 1
  jatuh: {
    set: 'stage',
    cast: [
      { who: 'aris', at: [-2, 32], yaw: 0.6, pose: 'down' },
      { who: 'maya', at: [2.4, 31], yaw: 2.4, pose: 'down' },
      { who: 'sari', at: [-5, 35], yaw: 4, pose: 'down' },
      { who: 'raka', at: [5.4, 35.4], yaw: 1.4, pose: 'down' },
      { who: 'bima', at: [0.4, 37.4], yaw: 3.6, pose: 'down' }
    ],
    shots: [
      { cam: [[-9, 0.7, 40], [-6, 0.9, 38.6]], look: [[0, 3.4, 22]], sec: 6, fx: 'flash' },
      { cam: [[1, 1.1, 35], [0.4, 1.4, 35.4]], look: [[0.4, 0.6, 37.4], [0.4, 1.4, 37.4]], sec: 6, go: { bima: { pose: 'stand', yaw: 0 } }, say: ['bima', 'Absen. Sebut nama kalian. Sekarang.'] },
      { cam: [[-1, 1.3, 29], [-1.6, 1.5, 29.4]], look: [[0, 1, 33]], sec: 6, go: { aris: { pose: 'stand', yaw: 0 }, maya: { pose: 'stand', yaw: 0.3 }, sari: { pose: 'stand', yaw: -0.4 }, raka: { pose: 'stand', yaw: 0.8 } }, say: ['sari', 'Sari, hidup. Raka juga. Kepalaku berdengung, tapi kita semua di sini.'] },
      { cam: [[7, 1.7, 33], [6, 2.4, 34]], look: [[0, 3.4, 22], [0, 3.8, 22]], sec: 7, go: { maya: { to: [1, 27.6], yaw: 0, pose: 'walk' } }, say: ['maya', 'Portalnya ikut jatuh. Setengahnya. Separuh lagi entah di mana.'] },
      { cam: [[-12, 3, 44], [-16, 9, 50]], look: [[0, 6, -10], [-30, 20, -60]], sec: 9, say: ['aris', 'Gedung-gedung ini... ini bukan bunker kita. Ini kota yang sudah mati.'] },
      { cam: [[-2, 1.7, 36.4], [-2, 1.8, 36]], look: [[-20, 16, -60]], sec: 6, say: ['raka', 'Gunung itu berasap. Sari, tahun berapa Merapi terakhir meletus?'] }
    ]
  },
  tahun2026: {
    set: 'stage',
    cast: crew(-58, 50, Math.PI / 2, 1.3),
    shots: [
      { cam: [[-54, 1.7, 47], [-54.6, 1.7, 47.6]], look: [[-58, 1.5, 50]], sec: 7, say: ['raka', 'Ini koran. Kertas sungguhan. Tanggalnya 14 November 2026.'] },
      { cam: [[-55, 1.8, 53], [-55.6, 1.7, 52.6]], look: [[-58, 1.5, 50]], sec: 6, say: ['maya', 'Dua ribu dua puluh enam? Kita meleset tiga ratus dua belas tahun.'] },
      { cam: [[-60.5, 1.6, 47.6], [-60, 1.6, 48]], look: [[-56.5, 1.6, 50.6]], sec: 7, say: ['sari', 'Tapi kota ini tidak runtuh di tahun 2026. Aku hafal sejarahnya. Tidak ada catatan apa pun.'] },
      { cam: [[-55, 1.6, 49], [-55.4, 1.6, 49.4]], look: [[-60.8, 1.5, 51.5]], sec: 7, say: ['raka', 'Halaman depannya cuma satu kalimat. "Ledakan di bawah kampus, ribuan orang hilang dalam semalam."'] },
      { cam: [[-50, 5, 60], [-46, 9, 66]], look: [[-58, 1, 50], [-40, 6, 20]], sec: 8, say: ['aris', 'Perang belum ada. Kita pun belum lahir. Satu-satunya jalan pulang ada di lapangan itu, dan dia rusak.'] },
      { cam: [[-56, 1.7, 48], [-56, 1.7, 48.4]], look: [[-55.2, 1.6, 51.4]], sec: 5, say: ['bima', 'Kalau begitu kita perbaiki. Satu baut, satu hari. Kita pulang berlima.'] }
    ]
  },
  pesan_wijaya: {
    set: 'stage',
    cast: [...crew(0, -56.6, 0, 1.4), { who: 'wijaya', at: [0, -62.1], yaw: Math.PI }],
    shots: [
      { cam: [[-5, 2, -54.6], [-3.6, 1.9, -55.6]], look: [[0, 1.5, -60.6]], sec: 6, fx: 'glitch', say: ['wijaya', 'Ini Wijaya, Fisika Kuantum. Kalau ada yang mendengar, berarti mesin saya masih berputar.'] },
      { cam: [[1.4, 1.6, -58.6], [1, 1.6, -59.2]], look: [[0, 1.6, -62.1]], sec: 8, say: ['wijaya', 'Dua tahun lalu saya menerima cetak biru lewat gelombang takion. Pengirimnya menandai diri: NEO, dua tiga empat lima.'] },
      { cam: [[-1.6, 1.7, -58.4], [-1.2, 1.7, -58.4]], look: [[0, 1.6, -56.6]], sec: 5, say: ['maya', 'Itu nomor seri portal kita.'] },
      { cam: [[2.6, 1.8, -58.6], [2, 1.8, -59]], look: [[0, 1.6, -62.1]], sec: 8, say: ['wijaya', 'Saya membangunnya. Saya kira itu hadiah dari masa depan. Malam ini hadiah itu menelan kampus saya.'] },
      { cam: [[-2.6, 1.7, -59.6], [-2, 1.7, -60]], look: [[0, 1.6, -62.1]], sec: 8, fx: 'glitch', say: ['wijaya', 'Tiga penstabil masih bisa menahannya. Cari berkas Sumbu Nol. Tolong... jangan biarkan dia menyala lagi tanpa itu.'] },
      { cam: [[4, 2.4, -51.6], [6, 3.4, -48.6]], look: [[0, 1.6, -57.6]], sec: 6, say: ['aris', 'Tiga penstabil. Itu juga yang kita butuhkan untuk pulang.'] }
    ]
  },
  kemah: {
    set: 'stage',
    cast: [
      { who: 'aris', at: [-13.4, 34.6], yaw: -2.2 },
      { who: 'maya', at: [-14.6, 37.4], yaw: -1.4, pose: 'kneel' },
      { who: 'sari', at: [-12.6, 39.8], yaw: -0.5, pose: 'kneel' },
      { who: 'raka', at: [-9.4, 40.6], yaw: 0.4, pose: 'kneel' },
      { who: 'bima', at: [-6.4, 37], yaw: 1.5 }
    ],
    shots: [
      { cam: [[-18, 3, 44], [-16, 2.4, 43]], look: [[-10, 1.2, 37]], sec: 7, say: ['maya', 'Waktu kecil aku tidur di bengkel ayahku. Bunyi genset itu... seperti lagu nina bobo.'] },
      { cam: [[-10.4, 1.4, 36.4], [-10.8, 1.4, 36.8]], look: [[-12.6, 1.1, 39.8]], sec: 7, say: ['sari', 'Anakku umur empat waktu perang mulai. Dia pikir suara bom itu guntur. Aku tidak pernah membetulkannya.'] },
      { cam: [[-11, 1.5, 38], [-10.8, 1.5, 38.2]], look: [[-9.4, 1.2, 40.6]], sec: 8, say: ['raka', 'Dua juta empat ratus ribu nama. Aku mengetik semuanya. Kalau kita berhasil, tidak ada yang akan tahu mereka pernah hilang.'] },
      { cam: [[-9, 1.7, 36], [-8.6, 1.7, 36]], look: [[-6.4, 1.6, 37]], sec: 6, say: ['bima', 'Aku tahu tujuh puluh satu di antaranya. Itu peletonku.'] },
      { cam: [[-10.6, 1.7, 36], [-11, 1.7, 35.8]], look: [[-13.4, 1.6, 34.6]], sec: 8, say: ['aris', 'Akulah yang merancang senjata pertama dari kristal itu. Kukira untuk listrik. Jadi ya... aku harus pulang dan membereskannya.'] },
      { cam: [[-20, 5, 46], [-24, 10, 52]], look: [[-10, 2, 34], [-30, 20, -40]], sec: 8, say: ['sari', 'Tidurlah. Aku jaga giliran pertama.'] }
    ]
  },
  ke_lembah: {
    set: 'stage',
    cast: crew(112, 12, -Math.PI / 2, 1.3),
    shots: [
      { cam: [[104, 2, 16], [106, 2.4, 15]], look: [[116, 2, 12]], sec: 6, go: { bima: { to: [117, 13], pose: 'walk' } }, say: ['bima', 'Lampu kampus menyala lagi. Semua yang ada di luar sana sekarang tahu kita di sini.'] },
      { cam: [[114, 1.7, 9], [114, 1.7, 9.6]], look: [[112, 1.6, 12.6]], sec: 6, say: ['sari', 'Kalian cium itu? Tanah basah dan... manis. Ada yang tumbuh di bawah sana.'] },
      { cam: [[108, 6, 24], [112, 10, 30]], look: [[116, 1, 12]], sec: 6, go: { aris: { to: [119, 12], pose: 'walk' }, maya: { to: [118, 10.6], pose: 'walk' }, sari: { to: [118, 13.4], pose: 'walk' }, raka: { to: [116.6, 10], pose: 'walk' } }, say: ['aris', 'Pendinginnya dulu. Tetap berlima.'] }
    ]
  },

  // ------------------------------------------------------------------ Bab 2
  bab2: {
    set: 'stage',
    cast: crew(-104, 0, -Math.PI / 2, 1.4),
    shots: [
      { cam: [[-112, 3, 8], [-108, 2.4, 6]], look: [[-90, 4, 0]], sec: 7, say: ['raka', 'Peta lama menyebut tempat ini Lembah. Orang datang ke sini untuk duduk dan membaca.'] },
      { cam: [[-98, 1.8, -5], [-98.6, 1.8, -4]], look: [[-104, 1.6, 0]], sec: 6, say: ['sari', 'Sekarang pohonnya yang membaca kita.'] }
    ]
  },
  siren: {
    set: 'stage',
    cast: [...crew(16, 0, -Math.PI / 2, 1.2), { who: 'siren', at: [44, 10], yaw: Math.PI / 2 }],
    shots: [
      { cam: [[11, 1.8, 4], [12, 1.8, 3.4]], look: [[17, 1.5, 0]], sec: 5, say: ['maya', 'Semua lewat. Tidak ada yang jatuh. Aku butuh minum.'] },
      { cam: [[20, 1.6, 2], [19, 1.6, 1.6]], look: [[14, 1.6, 0]], sec: 5, say: ['sistem', '...Maya? Maya, ke sini sebentar...'] },
      { cam: [[13, 1.7, 1.4], [13, 1.7, 1]], look: [[15, 1.6, 0.7]], sec: 5, say: ['maya', 'Itu suara Bima.'] },
      { cam: [[18, 1.7, -3], [18.4, 1.7, -2.6]], look: [[16, 1.7, 1.4]], sec: 5, say: ['bima', '...Aku tidak bilang apa-apa.'] },
      { cam: [[30, 1.2, 3], [38, 1.4, 6]], look: [[44, 2.2, 10]], sec: 6, fx: 'glitch', go: { siren: { to: [38, 8], pose: 'walk' } } },
      { cam: [[20, 1.7, 3], [19.6, 1.7, 2.6]], look: [[17.4, 1.5, 0.6]], sec: 5, say: ['sari', 'Jangan bicara. Jangan lari. Dia tidak punya mata.'] }
    ]
  },
  ratna: {
    set: 'stage',
    cast: crew(81, -53, Math.PI / 2, 1.2),
    shots: [
      { cam: [[77, 1.7, -50], [77.6, 1.7, -50.6]], look: [[81, 1.5, -53]], sec: 7, say: ['sari', 'Catatan Dr. Ratna. "Hari ketiga. Mahasiswa saya menyatu dengan sporanya. Mereka masih memanggil nama saya."'] },
      { cam: [[84, 1.7, -50.6], [83.6, 1.7, -51]], look: [[81, 1.5, -53]], sec: 7, say: ['raka', 'Jadi makhluk di luar itu dulunya manusia.'] },
      { cam: [[77.8, 1.6, -55], [78, 1.6, -54.6]], look: [[81, 1.5, -53]], sec: 8, say: ['sari', '"Saya menulis resep ini di papan rumah kaca. Sian, sulfur, ungu. Kalau ada yang bisa memadamkan mesin itu, mungkin mereka bisa tidur."'] },
      { cam: [[75, 3, -47], [73, 4.4, -44]], look: [[81, 1.4, -53]], sec: 6, say: ['aris', 'Kita ambil pendinginnya. Dan kita padamkan mesinnya.'] }
    ]
  },
  ke_basement: {
    set: 'stage',
    cast: crew(102, 0, -Math.PI / 2, 1.2),
    shots: [
      { cam: [[95, 2, 5], [97, 2, 4]], look: [[108, 2.4, 0]], sec: 6, say: ['maya', 'Terowongan servis. Langsung ke bawah gedung MIPA.'] },
      { cam: [[105, 1.7, -3], [104.6, 1.7, -2.4]], look: [[102, 1.6, 0.6]], sec: 6, say: ['raka', 'Di bawah sini semuanya dimulai.'] },
      { cam: [[98, 3, -6], [96, 4, -8]], look: [[107, 1.6, 0]], sec: 6, go: { bima: { to: [109, 0.6], pose: 'walk' }, aris: { to: [107, 0], pose: 'walk' }, maya: { to: [106, -1], pose: 'walk' }, sari: { to: [106, 1.4], pose: 'walk' }, raka: { to: [104.6, -0.6], pose: 'walk' } }, say: ['bima', 'Nyalakan senter kalian. Aku jalan di depan.'] }
    ]
  },

  // ------------------------------------------------------------------ Bab 3
  bab3: {
    set: 'stage',
    cast: crew(0, 68, 0, 1.3),
    shots: [
      { cam: [[4, 1.7, 62], [3, 1.7, 63]], look: [[0, 1.5, 68]], sec: 6, say: ['maya', 'Udaranya kering. Statis. Rambutku berdiri semua.'] },
      { cam: [[0, 1.6, 73], [0, 1.6, 71.6]], look: [[0, 1.6, 40]], sec: 6, fx: 'quake', say: ['raka', 'Kalian lihat? Di ujung lorong. Ada yang berdiri di sana.'] }
    ]
  },
  stalker: {
    set: 'stage',
    cast: [...crew(-18, 0, Math.PI / 2, 1.1), { who: 'stalker', at: [-40, 0], yaw: -Math.PI / 2 }],
    shots: [
      { cam: [[-13, 1.7, 3], [-14, 1.7, 2.4]], look: [[-24, 1.7, 0]], sec: 5, say: ['bima', 'Ada patung di ujung lorong.'] },
      { cam: [[-24, 1.6, 0.6], [-28, 1.6, 0.4]], look: [[-40, 1.6, 0]], sec: 5, say: ['raka', 'Dwarapala. Penjaga gerbang candi. Apa yang dilakukannya di laboratorium?'] },
      { cam: [[-15, 1.7, -2.4], [-15.4, 1.7, -2]], look: [[-18, 1.6, 0]], sec: 3, fx: 'black' },
      { cam: [[-22, 1.6, 0.8], [-22, 1.6, 0.7]], look: [[-28, 1.6, 0]], sec: 4, fx: 'glitch', go: { stalker: { to: [-27, 0], pose: 'stand' } }, say: ['sari', '...Dia tadi tidak di situ.'] },
      { cam: [[-14.6, 1.7, 2], [-15, 1.7, 1.8]], look: [[-18, 1.6, 0.6]], sec: 6, say: ['aris', 'Terkunci pengamat. Dia hanya ada kalau tidak dilihat. Jangan ada yang berkedip bersamaan.'] }
    ]
  },
  rekaman: {
    set: 'stage',
    cast: [...crew(40, 33, 0, 1.2), { who: 'wijaya', at: [40, 28.6], yaw: Math.PI }],
    shots: [
      { cam: [[36, 1.8, 31], [37, 1.8, 30.6]], look: [[40, 1.5, 29]], sec: 7, fx: 'glitch', say: ['wijaya', 'Pita satu. Mesin menyala pukul 23.44. Awalnya indah sekali. Saya melihat lima orang di dalam cahaya.'] },
      { cam: [[42.4, 1.7, 31], [42, 1.7, 31]], look: [[40, 1.6, 28.6]], sec: 7, say: ['wijaya', 'Pita dua. Mereka jatuh menembus mesin saya. Mesin itu bukan pintu. Mesin itu yang menangkap mereka.'] },
      { cam: [[38.6, 1.7, 30.6], [38.8, 1.7, 30.4]], look: [[40, 1.6, 33]], sec: 5, say: ['sari', 'Lima orang.'] },
      { cam: [[41.4, 1.6, 30.6], [41, 1.6, 30]], look: [[40, 1.6, 28.6]], sec: 8, fx: 'glitch', say: ['wijaya', 'Pita tiga. Saat dua mesin bertemu di titik yang sama, tanah di atasnya robek. Ribuan orang. Mahasiswa saya.'] },
      { cam: [[38.4, 1.7, 34.4], [38.8, 1.7, 34]], look: [[40, 1.6, 33]], sec: 6, say: ['aris', 'Kita tidak tersesat ke reruntuhan. Kita yang membuatnya.'] },
      { cam: [[42, 1.7, 30], [41.6, 1.7, 29.8]], look: [[40, 1.6, 28.6]], sec: 8, say: ['wijaya', 'Pita empat. Kalau kalian berlima mendengar ini, saya tidak marah. Tapi selesaikan apa yang kita mulai.'] }
    ]
  },
  alarm: {
    set: 'stage',
    cast: crew(30, 0, Math.PI / 2, 1.1),
    shots: [
      { cam: [[34, 2, 3], [33, 1.9, 2.4]], look: [[30, 1.5, 0]], sec: 5, fx: 'alarm', say: ['maya', 'Kumparannya lepas. Dan... ya, alarmnya juga.'] },
      { cam: [[20, 1.7, 1], [21, 1.7, 0.8]], look: [[32, 1.6, 0]], sec: 5, fx: 'quake', say: ['bima', 'Sekat C terbuka. Itu jalan keluar, atau jalan masuk buat mereka. Lari!'] }
    ]
  },
  ke_tugu: {
    set: 'stage',
    cast: crew(0, -73, Math.PI, 0.9),
    shots: [
      { cam: [[0, 1.8, -66], [0, 1.8, -67]], look: [[0, 1.5, -73]], sec: 6, fx: 'quake', say: ['sari', 'Kalau kita yang menyebabkan semua ini, apa kita pantas pulang?'] },
      { cam: [[1.6, 1.6, -70.6], [1.2, 1.6, -71]], look: [[0, 1.6, -73]], sec: 7, say: ['aris', 'Kita pulang untuk menghentikan perang. Dan sebelum pergi, kita tutup luka yang kita buat di sini. Dua-duanya.'] },
      { cam: [[-1.8, 1.6, -70.4], [-1.4, 1.6, -70.8]], look: [[1.4, 1.6, -72.6]], sec: 5, say: ['bima', 'Ya. Kita pulang berlima.'] }
    ]
  },

  // ------------------------------------------------------------------ Bab 4
  badai: {
    set: 'stage',
    cast: crew(0, 170, 0, 1.5),
    shots: [
      { cam: [[-8, 2, 176], [-5, 2.6, 174]], look: [[0, 6, 100], [0, 10, 0]], sec: 8, say: ['raka', 'Tugu Pal Putih. Dari sini lurus ke Merapi. Orang dulu menyebutnya sumbu filosofis.'] },
      { cam: [[0, 9, 120], [0, 14, 40]], look: [[0, 8, -60]], sec: 8, fx: 'thunder' },
      { cam: [[3, 1.8, 166], [2.6, 1.8, 166.4]], look: [[0, 1.6, 170]], sec: 6, fx: 'quake', say: ['maya', 'Puncaknya melayang. Setiap beberapa detik dia membuang gelombang. Jangan berdiri di tempat terbuka.'] }
    ]
  },
  poster: {
    set: 'stage',
    cast: crew(-20, 52, Math.PI / 2, 1.3),
    shots: [
      { cam: [[-15, 1.8, 48], [-15.6, 1.8, 48.6]], look: [[-20, 1.6, 52]], sec: 7, say: ['raka', 'Dimas. Jaket kuning. Aku tulis. Semuanya aku tulis.'] },
      { cam: [[-23, 1.7, 49.4], [-22.6, 1.7, 49.8]], look: [[-19.4, 1.6, 53]], sec: 7, say: ['maya', 'Untuk apa, Ka? Kalau kita berhasil, mereka tidak pernah hilang.'] },
      { cam: [[-17, 1.7, 54.6], [-17.4, 1.7, 54.4]], look: [[-21.4, 1.6, 54]], sec: 7, say: ['raka', 'Dan kalau kita gagal, setidaknya ada satu orang yang tahu mereka pernah ada.'] }
    ]
  },
  jembatan: {
    set: 'stage',
    cast: crew(0, 20, 0, 1.4),
    shots: [
      { cam: [[-12, 3, 22], [-9, 2.4, 20]], look: [[0, 0, 8]], sec: 6, fx: 'surge', say: ['maya', 'Jembatannya kembali! Dia datang dari tahun sebelum ledakan.'] },
      { cam: [[3, 1.7, 17], [2.6, 1.7, 17.4]], look: [[0, 1.6, 20]], sec: 7, say: ['raka', 'Kalau sebuah jembatan bisa ditarik dari masa lalu, mungkin orang-orang itu juga belum benar-benar hilang.'] }
    ]
  },
  sumbu: {
    set: 'stage',
    cast: crew(0, -48, 0, 1.5),
    shots: [
      { cam: [[-7, 2, -46], [-5, 3, -47]], look: [[0, 9, -60]], sec: 7, fx: 'surge', say: ['raka', 'Prasastinya terbuka. "Yang membelah waktu akan diburu waktu."'] },
      { cam: [[2.6, 1.7, -50.6], [2.2, 1.7, -50.4]], look: [[-2, 1.6, -47]], sec: 8, say: ['raka', 'Tunggu. Kristal ini... di 2345 orang berperang memperebutkan kristal takion. Tambangnya ada di Bulaksumur. Di kawah ini.'] },
      { cam: [[-2.4, 1.7, -50.4], [-2, 1.7, -50.2]], look: [[0, 1.6, -48]], sec: 7, say: ['aris', 'Ledakan 2026 menciptakan kristalnya. Kristalnya menciptakan perang. Perang menciptakan portal kita.'] },
      { cam: [[3, 1.6, -45], [2.6, 1.6, -45.4]], look: [[1.5, 1.6, -47.4]], sec: 6, say: ['sari', 'Dan portal kita menciptakan ledakannya. Ini lingkaran.'] },
      { cam: [[0, 4, -40], [0, 7, -36]], look: [[0, 8, -60]], sec: 6, say: ['bima', 'Lingkaran bisa diputus. Ambil batunya.'] }
    ]
  },
  kembali: {
    set: 'stage',
    cast: crew(2, -146, 0, 1.1),
    shots: [
      { cam: [[12, 2.4, -138], [10, 2.2, -140]], look: [[8, 1.6, -150]], sec: 6, say: ['maya', 'Bus umur dua puluh tahun, aki bekas, ban gundul. Ini mahakaryaku.'] },
      { cam: [[-6, 2, -142], [-8, 4, -138]], look: [[0, 14, -190]], sec: 7, fx: 'quake', say: ['sari', 'Merapi. Dia bangun. Kita punya beberapa jam, kalau beruntung.'] }
    ]
  },

  // ------------------------------------------------------------------ Bab 5
  bab5: {
    set: 'stage',
    cast: crew(0, 48, 0, 1.6),
    shots: [
      { cam: [[-10, 3, 56], [-6, 2.4, 54]], look: [[0, 4, 22]], sec: 7, fx: 'thunder', say: ['aris', 'Pulang ke titik nol. Pasang semuanya. Malam ini kita selesaikan.'] },
      { cam: [[3, 1.7, 44], [2.6, 1.7, 44.4]], look: [[0, 1.6, 48]], sec: 6, say: ['maya', 'Kalau portalnya menyala penuh, semua anomali di kota ini akan mencium baunya.'] }
    ]
  },
  kebenaran: {
    set: 'stage',
    cast: crew(0, 32, 0, 1.4),
    shots: [
      { cam: [[-3, 1.7, 28.6], [-2.6, 1.7, 29]], look: [[0, 1.6, 32]], sec: 7, fx: 'glitch', say: ['raka', 'Kotak hitamnya berisi suara kita. "Siklus keempat. Kita pulang, tapi perangnya masih ada."'] },
      { cam: [[3, 1.7, 29], [2.6, 1.7, 29.4]], look: [[-1, 1.6, 32.6]], sec: 6, say: ['maya', 'Siklus keempat? Kita sudah pernah ke sini?'] },
      { cam: [[-3.4, 1.7, 30], [-3, 1.7, 30.2]], look: [[-2.7, 1.6, 33.4]], sec: 9, say: ['raka', '"Kalau hanya pulang, lingkarannya mulai lagi. Kalau tinggal dan menyegelnya, kalian hilang dari sejarah. Ada jalan ketiga. Lima angka di dasar Tugu."'] },
      { cam: [[0, 1.8, 28], [0, 1.8, 28.4]], look: [[0, 1.6, 32]], sec: 7, say: ['aris', 'Jadi versi kita yang lain meninggalkan pesan. Kali ini kita dengarkan.'] }
    ]
  },
  titipan: {
    set: 'stage',
    cast: crew(0, -57, 0, 1.5),
    shots: [
      { cam: [[-5, 2.2, -54], [-3.6, 2, -55]], look: [[0, 1.2, -62]], sec: 7, say: ['raka', 'Di sini. Dulu mereka berfoto di tangga ini, pakai toga.'] },
      { cam: [[2.4, 1.7, -60], [2, 1.7, -59.6]], look: [[-0.6, 1.6, -57]], sec: 7, say: ['sari', 'Maafkan kami. Kami tidak tahu. Kami akan membetulkannya.'] },
      { cam: [[0, 2.4, -50], [0, 4, -46]], look: [[0, 2, -62]], sec: 7, say: ['bima', 'Semuanya berdiri tegak. Kita beri mereka hormat.'] }
    ]
  },
  erupsi: {
    set: 'stage',
    cast: crew(0, 32, 0, 1.4),
    shots: [
      { cam: [[-14, 3, 44], [-18, 5, 46]], look: [[-40, 22, -60]], sec: 7, fx: 'blast', say: ['sari', 'MERAPI! Semuanya tiarap!'] },
      { cam: [[6, 2, 34], [5, 2, 33]], look: [[0, 3.6, 22]], sec: 6, fx: 'alarm', say: ['maya', 'Suhu rangkanya naik terus! Kita harus mendinginkannya atau portalnya meleleh bersama kita!'] },
      { cam: [[-2.6, 1.7, 29], [-2.2, 1.7, 29.4]], look: [[2.6, 1.6, 33]], sec: 5, say: ['bima', 'Katup air kampus. Aku tahu jalannya. Ayo!'] }
    ]
  },
  akhir: {
    set: 'stage',
    cast: crew(0, 33, 0, 1.4),
    shots: [
      { cam: [[0, 2, 40], [0, 2.2, 38]], look: [[0, 3.6, 22]], sec: 7, fx: 'surge', say: ['aris', 'Portal terbuka penuh. Di balik cahaya itu, tahun 2345.'] },
      { cam: [[-3, 1.7, 30], [-2.4, 1.7, 30]], look: [[1.4, 1.6, 33.6]], sec: 6, say: ['sari', 'Apa pun yang kita pilih, kita pilih berlima.'] }
    ]
  },

  // ------------------------------------------------------------------ Penutup
  akhir_A: {
    set: 'lab',
    power: 60,
    cast: crew(0, 3, Math.PI, 1.4),
    shots: [
      { cam: [[0, 2, 9], [0, 1.9, 8]], look: [[0, 1.6, 3]], sec: 6, fx: 'flash', say: ['maya', 'Kita pulang. Kita benar-benar pulang.'] },
      { cam: [[-3, 1.7, 6], [-2.6, 1.7, 5.6]], look: [[0, 1.6, 3]], sec: 6, fx: 'quake', say: ['bima', 'Pintu luar masih jebol. Suara tembakannya masih sama.'] },
      { cam: [[3, 1.7, 6], [2.4, 1.7, 5.8]], look: [[-2.6, 1.5, 4.4]], sec: 7, say: ['raka', 'Kotak hitamku merekam lagi. Siklus kelima.'] },
      { card: ['Akhir pertama', 'Lingkarannya belum terputus'], cam: [[0, 2, 8], [0, 2, 8]], look: [[0, 2, 0]], sec: 5, fx: 'black' }
    ]
  },
  akhir_B: {
    set: 'stage',
    cast: crew(0, 36, 0, 1.6),
    shots: [
      { cam: [[-8, 2, 42], [-6, 3, 40]], look: [[0, 3.6, 22]], sec: 7, fx: 'surge', say: ['aris', 'Polaritas dibalik. Kalau portalnya tidak pernah ada, ledakannya juga tidak.'] },
      { cam: [[3, 1.7, 33], [2.6, 1.7, 33.4]], look: [[0, 1.6, 36]], sec: 6, say: ['sari', 'Dan kita?'] },
      { cam: [[-3, 1.7, 33], [-2.6, 1.7, 33.4]], look: [[2, 1.6, 37]], sec: 6, fx: 'flash', say: ['bima', 'Kita jaga tempat ini. Seseorang harus melihat matahari terbit di sini.'] },
      { card: ['Akhir kedua', 'Perang itu tidak pernah terjadi. Tidak ada yang tahu siapa yang mencegahnya.'], cam: [[0, 2, 8], [0, 2, 8]], look: [[0, 2, 0]], sec: 7, fx: 'black' }
    ]
  },
  akhir_C: {
    set: 'stage',
    cast: [...crew(0, 36, 0, 1.6), { who: 'wijaya', at: [0, 28.4], yaw: Math.PI }],
    shots: [
      { cam: [[0, 1.6, 40], [0, 2, 38]], look: [[0, 3.6, 22]], sec: 6, fx: 'surge', say: ['raka', 'Dua, tiga, empat, lima. Kembali ke nol.'] },
      { cam: [[-8, 3, 44], [-14, 8, 50]], look: [[0, 6, 10]], sec: 8, fx: 'flash', say: ['maya', 'Gedung-gedungnya... mereka berdiri lagi. Dengar! Ada suara orang!'] },
      { cam: [[2, 1.7, 33], [1.6, 1.7, 32.6]], look: [[0, 1.6, 28.4]], sec: 7, say: ['wijaya', 'Jadi kalian orangnya. Terima kasih sudah kembali untuk kami.'] },
      { cam: [[-2, 1.7, 32], [-1.6, 1.7, 32.4]], look: [[0, 1.6, 36]], sec: 7, say: ['aris', 'Matikan mesinmu setelah kami lewat, Prof. Selamanya.'] },
      { cam: [[0, 3, 46], [0, 6, 54]], look: [[0, 3.6, 22]], sec: 8, fx: 'flash', go: { aris: { to: [0, 26], pose: 'walk' }, maya: { to: [-1, 27], pose: 'walk' }, sari: { to: [1, 27], pose: 'walk' }, raka: { to: [-1.6, 28], pose: 'walk' }, bima: { to: [1.6, 28], pose: 'walk' } } },
      { card: ['Yogyakarta, 2345', 'Tidak ada perang. Tidak pernah ada.'], cam: [[0, 2, 8], [0, 2, 8]], look: [[0, 2, 0]], sec: 7, fx: 'black' }
    ]
  }
};
