import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const htmlPath = path.join(ROOT_DIR, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const match = html.match(/<script>([\s\S]*?)<\/script>/);
if (!match) {
  throw new Error('Inline <script> not found in index.html');
}
new Function(match[1]);

fs.rmSync(DIST_DIR, { recursive: true, force: true });
fs.mkdirSync(DIST_DIR, { recursive: true });
fs.cpSync(htmlPath, path.join(DIST_DIR, 'index.html'));

const audioDir = path.join(ROOT_DIR, 'audio');
if (fs.existsSync(audioDir)) {
  fs.cpSync(audioDir, path.join(DIST_DIR, 'audio'), { recursive: true });
}

console.log('Build complete: dist/ updated with index.html and audio assets.');
