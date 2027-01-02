const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const yaml = require('js-yaml');
const AppImageTarget = require('app-builder-lib/out/targets/AppImageTarget').default;
const { LinuxTargetHelper } = require('app-builder-lib/out/targets/LinuxTargetHelper');

test('AppImage desktop metadata identifies the project and follows the build version', async () => {
  const config = yaml.load(fs.readFileSync(path.join(__dirname, '..', 'electron-builder.yml'), 'utf8'));
  // Exercise the desktop entry generator without packaging a Linux binary.
  const packager = {
    config,
    platformSpecificBuildOptions: config.linux,
    appInfo: { productName: config.productName, buildVersion: '1.2.3-test.4' },
    executableName: 'munder-difflin',
    fileAssociations: [],
  };
  const target = new AppImageTarget(null, packager, new LinuxTargetHelper(packager), '');
  const entry = await target.desktopEntry.value;
  const repo = 'https://github.com/HarnessMD/munder-difflin';
  for (const field of [
    'X-AppImage-Version=1.2.3-test.4',
    `X-AppImage-Name=${config.productName}`,
    'X-AppImage-Arch=x86_64',
    `X-AppImage-Homepage=${repo}`,
    `X-AppImage-UpdateURL=${repo}`,
  ]) {
    assert.ok(entry.split('\n').includes(field), `Missing ${field} in\n${entry}`);
  }
});
