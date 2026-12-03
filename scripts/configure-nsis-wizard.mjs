/**
 * Ensures NativePHP's electron-builder NSIS configuration uses an interactive
 * install & uninstall confirmation wizard (oneClick: false) before building.
 * Runs automatically via config/nativephp.php prebuild so it survives composer updates.
 */
import fs from 'node:fs';
import path from 'node:path';

const builderConfigPath = path.resolve(
  process.cwd(),
  'vendor/nativephp/desktop/resources/electron/electron-builder.mjs',
);

if (!fs.existsSync(builderConfigPath)) {
  console.log('Skipping NSIS wizard patch: electron-builder.mjs not found.');
  process.exit(0);
}

let content = fs.readFileSync(builderConfigPath, 'utf8');

if (content.includes('oneClick: false')) {
  console.log('NSIS wizard (oneClick: false) already configured.');
  process.exit(0);
}

const target = '    nsis: {\n';
const targetCrlf = '    nsis: {\r\n';
const replacement =
  '    nsis: {\n' +
  '        oneClick: false,\n' +
  '        allowToChangeInstallationDirectory: true,\n';

if (content.includes(targetCrlf)) {
  content = content.replace(targetCrlf, replacement.replace(/\n/g, '\r\n'));
} else if (content.includes(target)) {
  content = content.replace(target, replacement);
} else {
  console.error('Could not locate nsis block in electron-builder.mjs');
  process.exit(1);
}

fs.writeFileSync(builderConfigPath, content, 'utf8');
console.log('Configured NSIS installer wizard (oneClick: false, allowToChangeInstallationDirectory: true).');
