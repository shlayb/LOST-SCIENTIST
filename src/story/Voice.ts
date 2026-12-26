import manifest from './voice.json';

/** One recorded line: the text it was recorded from and its length in seconds. */
interface Take {
  text: string;
  sec: number;
}

const TAKES = manifest as Record<string, Take>;
const files = new Map<string, Promise<ArrayBuffer | null>>();

export const voiceKey = (cut: string, shot: number): string => `${cut}-${shot}`;

/** The recording for a line, or null if there is none or the script changed after it was recorded. */
export function takeFor(cut: string, shot: number, text: string): Take | null {
  const take = TAKES[voiceKey(cut, shot)];
  return take && take.text === text ? take : null;
}

/** Downloads a recording once and keeps the compressed file. */
export function fetchVoice(key: string): Promise<ArrayBuffer | null> {
  let f = files.get(key);
  if (!f) {
    f = fetch(`${import.meta.env.BASE_URL}voice/${key}.mp3`)
      .then((r) => (r.ok && /audio|octet/.test(r.headers.get('content-type') ?? '') ? r.arrayBuffer() : null))
      .catch(() => null);
    files.set(key, f);
    // A failed download may be a hiccup: try again next time
    void f.then((b) => b || files.delete(key));
  }
  return f;
}
