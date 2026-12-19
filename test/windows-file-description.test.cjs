'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const windowsFileDescription = require('../build/windows-file-description.cjs');

for (const electronPlatformName of ['win32', 'darwin', 'linux']) {
  test(`uses the product name as the executable description only on Windows (${electronPlatformName})`, () => {
    const metadata = { description: 'Full package description' };
    const appInfo = { ...metadata, productName: 'Munder Difflin' };

    windowsFileDescription({ electronPlatformName, packager: { appInfo } });

    assert.equal(appInfo.description, electronPlatformName === 'win32' ? appInfo.productName : metadata.description);
    assert.equal(metadata.description, 'Full package description');
  });
}
