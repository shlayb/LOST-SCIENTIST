// Prints every cutscene line as JSON: [{ key, who, text }]
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const out = await build({ entryPoints: [`${root}src/story/Cutscenes.ts`], bundle: true, format: 'esm', write: false, logLevel: 'error' });
const { CUTSCENES } = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`);
const lines = [];
for (const [id, cut] of Object.entries(CUTSCENES)) cut.shots.forEach((s, i) => s.say && lines.push({ key: `${id}-${i}`, who: s.say[0], text: s.say[1] }));
process.stdout.write(JSON.stringify(lines, null, 1));
