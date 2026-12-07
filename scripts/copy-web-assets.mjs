import { cp, mkdir, rm } from 'node:fs/promises';

const files = ['index.html', 'Style.css', 'scripts.js'];
await rm('www', { recursive: true, force: true });
await mkdir('www', { recursive: true });
for (const file of files) await cp(file, `www/${file}`);
console.log(`Assets listos para Android: ${files.join(', ')}`);
