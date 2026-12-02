'use strict';

module.exports = function windowsFileDescription({ electronPlatformName, packager }) {
  if (electronPlatformName !== 'win32') return;

  // electron-builder 25 reads this platform-specific AppInfo field when it
  // stamps FileDescription. The package metadata retains the full description.
  packager.appInfo.description = packager.appInfo.productName;
};
