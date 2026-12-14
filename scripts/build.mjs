import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');
fs.mkdirSync(distDir, { recursive: true });

// 1. Bundle the browser app JS into a single string
const uiResult = await esbuild.build({
  entryPoints: [path.join(root, 'src', 'ui', 'app.js')],
  bundle: true,
  minify: true,
  format: 'esm',
  target: ['es2022'],
  write: false,
});

const bundledJs = uiResult.outputFiles[0].text;
const templateHtml = fs.readFileSync(path.join(root, 'src', 'ui', 'template.html'), 'utf8');
// Use function replacement so '$' in minified JS isn't interpreted as a regex replacement pattern
const finalHtml = templateHtml.replace('/* __APP_BUNDLE__ */', () => bundledJs);
fs.writeFileSync(path.join(distDir, 'app.html'), finalHtml, 'utf8');

// 2. Bundle the MCP server into a single standalone Node ESM script (so the plugin dir doesn't even need node_modules!)
await esbuild.build({
  entryPoints: [path.join(root, 'src', 'server.mjs')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: ['node20'],
  outfile: path.join(distDir, 'server.mjs'),
  banner: {
    js: `import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);`,
  },
});

console.log('Build succeeded:', {
  htmlBytes: Buffer.byteLength(finalHtml, 'utf8'),
  serverPath: path.join(distDir, 'server.mjs'),
});
