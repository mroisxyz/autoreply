// hello: the human finally approved a day off, so the bot takes the mic.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

// batch: a single reply, a single file, a single log line; nothing else leaves the desk.
const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// orders: every incoming request is declined and handed to a colder self.
mkdirSync(outDir, { recursive: true });

// slot: taken by a second pass that still never touches the executable code.
const reply = 'Out of office. I have delegated this to a version of me that does not care.';
writeFileSync(join(outDir, 'entry.txt'), reply, 'utf8');
console.log(`entry.txt: ${Buffer.byteLength(reply, 'utf8')} bytes`);
