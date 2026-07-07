// GitHub Pages cannot send the Cross-Origin-Opener-Policy /
// Cross-Origin-Embedder-Policy headers that expo-sqlite's wasm build needs
// for SharedArrayBuffer. coi-serviceworker re-enables cross-origin
// isolation client-side; this script injects it into every exported page.
// Run AFTER `expo export`. Usage: node scripts/pages/inject-coi.js <dist-dir> <base-url>
const fs = require('fs');
const path = require('path');

const dist = process.argv[2] || 'dist';
const baseUrl = process.argv[3] || '';

const swSource = require.resolve('coi-serviceworker/coi-serviceworker.min.js');
fs.copyFileSync(swSource, path.join(dist, 'coi-serviceworker.min.js'));

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? walk(path.join(dir, entry.name))
      : entry.name.endsWith('.html')
        ? [path.join(dir, entry.name)]
        : []
  );

const tag = `<script src="${baseUrl}/coi-serviceworker.min.js"></script>`;
let count = 0;
for (const file of walk(dist)) {
  const html = fs.readFileSync(file, 'utf8');
  if (!html.includes('coi-serviceworker')) {
    fs.writeFileSync(file, html.replace('<head>', `<head>${tag}`));
    count++;
  }
}
console.log(`Injected coi-serviceworker into ${count} HTML files`);
