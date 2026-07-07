// Set expo.experiments.baseUrl so the web export works under the
// GitHub Pages subpath (https://<user>.github.io/<repo>/).
// Run BEFORE `expo export`. CI-only — do not run locally.
const fs = require('fs');

const baseUrl = process.argv[2];
if (!baseUrl || !baseUrl.startsWith('/')) {
  console.error('Usage: node scripts/pages/set-base-url.js /<repo-name>');
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync('app.json', 'utf8'));
config.expo.experiments = { ...config.expo.experiments, baseUrl };
fs.writeFileSync('app.json', JSON.stringify(config, null, 2) + '\n');
console.log(`baseUrl set to ${baseUrl}`);
