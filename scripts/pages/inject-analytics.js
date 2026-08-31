// Inject Cloudflare Web Analytics into the published web export only.
// The token is a public browser beacon token; an absent token disables tracking.
const fs = require('fs');
const path = require('path');

const dist = process.argv[2] || 'dist';
const token = process.env.CLOUDFLARE_WEB_ANALYTICS_TOKEN;

if (!token) {
  console.log('Cloudflare Web Analytics disabled: no token configured.');
  process.exit(0);
}

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? walk(path.join(dir, entry.name))
      : entry.name.endsWith('.html')
        ? [path.join(dir, entry.name)]
        : []
  );

const beaconConfig = JSON.stringify({ token }).replaceAll("'", '&#39;');
const tag = `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${beaconConfig}'></script>`;
let count = 0;
for (const file of walk(dist)) {
  const html = fs.readFileSync(file, 'utf8');
  if (!html.includes('static.cloudflareinsights.com/beacon.min.js')) {
    fs.writeFileSync(file, html.replace('<head>', `<head>${tag}`));
    count++;
  }
}
console.log(`Injected Cloudflare Web Analytics into ${count} HTML files.`);
