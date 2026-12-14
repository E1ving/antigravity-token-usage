import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

// 1. Run build first
execFileSync(process.execPath, [path.join(__dirname, 'build.mjs')], {
  cwd: root,
  stdio: 'inherit',
});

// 2. Read version from plugin.json
const pluginMeta = JSON.parse(fs.readFileSync(path.join(root, 'plugin.json'), 'utf8'));
const version = pluginMeta.version || '1.0.0';
const releaseDir = path.join(root, 'release');
fs.mkdirSync(releaseDir, { recursive: true });
const zipPath = path.join(releaseDir, `antigravity-token-usage-v${version}.zip`);

const files = [
  'plugin.json',
  'mcp_config.json',
  'README.md',
  'LICENSE',
  'assets/logo.svg',
  'dist/server.mjs',
  'dist/app.html',
];

// 3. Create zip via python3/python (cross-platform, no PowerShell Write-Progress issues)
const pyScript = `
import os, sys, zipfile
root, zip_path = sys.argv[1], sys.argv[2]
files = sys.argv[3:]
with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zf:
    for rel in files:
        zf.write(os.path.join(root, rel), rel)
print(f"Packed {zip_path} ({os.path.getsize(zip_path):,} bytes)")
`;

const pyCmd = process.platform === 'win32' ? 'python' : 'python3';
execFileSync(pyCmd, ['-c', pyScript, root, zipPath, ...files], {
  cwd: root,
  stdio: 'inherit',
});
