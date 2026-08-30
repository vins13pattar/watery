# Website analytics

The GitHub Pages workflow injects Cloudflare Web Analytics into the exported web demo only when `CLOUDFLARE_WEB_ANALYTICS_TOKEN` is set as a GitHub Actions variable. Native apps and local Expo development are not tracked. The value is a public browser beacon token, not a secret.

Configure it with `gh variable set CLOUDFLARE_WEB_ANALYTICS_TOKEN --repo vins13pattar/watery --body "<token>"`; remove the variable to disable tracking. The integration records Cloudflare's standard page views only, adds no user identifiers or custom event data. After deployment, confirm page views in the Cloudflare Web Analytics dashboard.
