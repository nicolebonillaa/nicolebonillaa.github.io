// GitHub Pages has no server-side routing. Copying index.html to 404.html makes
// direct links like /projects/simply-sip load the app, which then shows the right page.
// Vercel and Netlify don't need this, but it's harmless there.
import { copyFileSync, existsSync } from 'node:fs'

if (existsSync('dist/index.html')) {
  copyFileSync('dist/index.html', 'dist/404.html')
  console.log('Copied dist/index.html to dist/404.html')
}
