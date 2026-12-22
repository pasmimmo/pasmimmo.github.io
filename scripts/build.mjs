import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const DIST_DIR = resolve('dist');
const SRC_DIR = resolve('src');

// 1. Clean output directory
rmSync(DIST_DIR, { recursive: true, force: true });
mkdirSync(resolve(DIST_DIR, 'assets'), { recursive: true });

// 2. Compile Tailwind CSS v4 (static, minified)
const tailwindBin = resolve('node_modules/.bin/tailwindcss');
execFileSync(tailwindBin, ['-i', resolve(SRC_DIR, 'styles/main.css'), '-o', resolve(DIST_DIR, 'assets/styles.css'), '--minify'], {
  stdio: 'inherit'
});

// 3. Copy static entry points and runtime assets
for (const file of ['index.html', '404.html', 'robots.txt', 'sitemap.xml']) {
  cpSync(resolve(SRC_DIR, file), resolve(DIST_DIR, file));
}

cpSync(resolve(SRC_DIR, 'assets'), resolve(DIST_DIR, 'assets'), { recursive: true });
cpSync(resolve(SRC_DIR, 'js'), resolve(DIST_DIR, 'js'), { recursive: true });
cpSync(resolve(SRC_DIR, 'data'), resolve(DIST_DIR, 'data'), { recursive: true });

// 3b. Copy self-hosted Latin variable webfonts into dist/assets/fonts/
const fontsDest = resolve(DIST_DIR, 'assets/fonts');
mkdirSync(fontsDest, { recursive: true });
const fontFiles = [
  'node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2',
  'node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2',
  'node_modules/@fontsource-variable/syne/files/syne-latin-wght-normal.woff2'
];
for (const fontRelPath of fontFiles) {
  const srcFont = resolve(fontRelPath);
  if (!existsSync(srcFont)) {
    console.error(`Build check failed: missing font file ${fontRelPath}`);
    process.exit(1);
  }
  const destName = srcFont.split(/[\\/]/).pop();
  cpSync(srcFont, resolve(fontsDest, destName));
}

// Ensure GitHub Pages serves static files without Jekyll processing
writeFileSync(resolve(DIST_DIR, '.nojekyll'), '', 'utf8');

// 4. Post-build verification
const cssPath = resolve(DIST_DIR, 'assets/styles.css');
if (!existsSync(cssPath) || statSync(cssPath).size < 1024) {
  console.error('Build check failed: dist/assets/styles.css is missing or unexpectedly small.');
  process.exit(1);
}

const builtHtml = readFileSync(resolve(DIST_DIR, 'index.html'), 'utf8');
if (builtHtml.includes('cdn.tailwindcss.com')) {
  console.error('Build check failed: dist/index.html still references cdn.tailwindcss.com.');
  process.exit(1);
}
if (builtHtml.includes('console.warn =')) {
  console.error('Build check failed: dist/index.html still contains console.warn override.');
  process.exit(1);
}

// Verify every local href/src attribute resolves to a file in dist/
const localRefs = [...builtHtml.matchAll(/(?:src|href)="(\.\/[^"#?]+)"/g)].map((m) => m[1]);
const missingRefs = localRefs.filter((ref) => !existsSync(resolve(DIST_DIR, ref.replace(/^\.\//, ''))));
if (missingRefs.length > 0) {
  console.error(`Build check failed: missing local asset reference(s): ${missingRefs.join(', ')}`);
  process.exit(1);
}

// Verify JSON data is valid
JSON.parse(readFileSync(resolve(DIST_DIR, 'data/cv.json'), 'utf8'));

// Verify zero external Google Fonts links remain
if (builtHtml.includes('fonts.googleapis.com') || builtHtml.includes('fonts.gstatic.com')) {
  console.error('Build check failed: dist/index.html still references external Google Fonts.');
  process.exit(1);
}

console.log(`Build complete: dist/ assembled cleanly (styles.css ${(statSync(cssPath).size / 1024).toFixed(1)} KB).`);
