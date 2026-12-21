const { execFileSync } = require('node:child_process');
const { mkdirSync, copyFileSync } = require('node:fs');
const { resolve } = require('node:path');
const root = resolve(__dirname, '..');
execFileSync(process.execPath, [require.resolve('typescript/bin/tsc'), '--project', resolve(root, 'tsconfig.json')], { stdio: 'inherit' });
mkdirSync(resolve(root, 'dist'), { recursive: true });
for (const file of ['index.html', 'console.css', 'teaql.svg']) copyFileSync(resolve(root, 'src', file), resolve(root, 'dist', file));
